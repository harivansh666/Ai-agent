dbConnect()
import { dbConnect, GetDbTool, User } from "./callTool.ts";
dotenv.config()
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import dotenv from "dotenv";
import { createAgent, tool } from "langchain";
import z from "zod";

console.log(process.env.GOOGLE_API_KEY)

// const GetDbTool = tool(async ({ userid }) => {
//     console.log("userid: in tool:", userid)
//     const user = await User.findById(userid)
//     console.log(user)
//     return user
//         ? `User found: <${user.email}>`
//         : "No matching user found in database.";
// },
//     {
//         name: "get_user_from_db",
//         description: "Search for a user byMongoDB userid. Use when user provides.",
//         schema: z.object({
//             userid: z.string().describe("MongoDB ObjectId of the user"),
//         })
//     })

const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash-lite",
    temperature: 0.6,
    maxOutputTokens: 300,
})

const agent = createAgent({
    model: model,
    tools: [GetDbTool]
})

const main = async () => {
    try {

        const res = await agent.invoke({
            messages: [{
                role: "user", content: "Search the database for customers related ID is  6856da39c36f7511906c045f and give me full data of that user"
            }]
        }); 

        console.log("Agent Response:");
        console.log(res);
    } catch (error) {
        console.log(error)
    }
}
main()