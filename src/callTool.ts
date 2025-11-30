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


export const GetDbTool = tool(async ({ userid }) => {
    console.log("userid: in tool:", userid)
    const user = await User.findById(userid)
    console.log(user)
    return user
        ? `User found: <${user}>`
        : "No matching user found in database.";
},
    {
        name: "get_user_from_db",
        description: "Search for a user byMongoDB userid. Use when user provides.",
        schema: z.object({
            userid: z.string().describe("MongoDB ObjectId of the user"),
        })
    })