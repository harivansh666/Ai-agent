dbConnect()
import { dbConnect, GetAllUsers, GetDbTool } from "./callTool.ts";
dotenv.config()
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import dotenv from "dotenv";
import { createAgent, tool } from "langchain";
import z from "zod";

console.log(process.env.GOOGLE_API_KEY)

const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash-lite",
    temperature: 0.6,
    maxOutputTokens: 300,
})

const agent = createAgent({
    model: model,
    tools: [GetDbTool, GetAllUsers]
})

const main = async () => {
    try {

        const res = await agent.invoke({
            messages: [{
                // role: "user", content: "Search the database for customers name is Pedro Silva and give me full data of that user"
                role: "user", content: "i want users who exist in my database"
            }]
        });
        console.log("Agent Response:");
        console.log(res);
    } catch (error) {
        console.log(error)
    }
}
main()