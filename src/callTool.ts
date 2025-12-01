import mongoose from "mongoose";
import dotenv from "dotenv"
import { tool } from "@langchain/core/tools";
import z from "zod";
dotenv.config()
export const dbConnect = async (): Promise<void> => {
    try {
        await mongoose.connect(process.env.DB_URL as string)
        console.log("db connented")
    } catch (error) {
        console.log(error)
        console.log("while db connecting Error !!!")
    }
}


export const userModel = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    }
})


export const User = mongoose.model("User", userModel)


export const GetDbTool = tool(async ({ userid, name }) => {
    console.log("userid: in tool:", userid)
    console.log("name: in tool:", name)
    if (name) {
        const user = await User.findOne({ fullName: name })
        return user
            ? `User found: <${user}>`
            : "No matching user found in database.";

    }
    if (userid) {
        const user = await User.findById(userid)
        return user
            ? `User found: <${user}>`
            : "No matching user found in database.";
    }

},
    {
        name: "get_user_from_db",
        description: "Search for a user byMongoDB userid and fullName. Use when user provides.",
        schema: z.object({
            userid: z.string().optional().describe("MongoDB ObjectId of the user"),
            name: z.string().optional().describe("name of user"),
        })
    })