TypeError: Cannot read properties of undefined (reading 'parts')
    at mapGenerateContentResultToChatResult (file:///G:/Ai-Langchain/Day1/server/node_modules/@langchain/google-genai/src/utils/common.ts:530:42)
    at ChatGoogleGenerativeAI._generate (file:///G:/Ai-Langchain/Day1/server/node_modules/@langchain/google-genai/src/chat_models.ts:888:30)
    at processTicksAndRejections (node:internal/process/task_queues:103:5)
    at async file:///G:/Ai-Langchain/Day1/server/node_modules/@langchain/core/src/language_models/chat_models.ts:529:35
    at async Promise.allSettled (index 0)
    at async ChatGoogleGenerativeAI._generateUncached (file:///G:/Ai-Langchain/Day1/server/node_modules/@langchain/core/src/language_models/chat_models.ts:527:23)
    at async ChatGoogleGenerativeAI.invoke (file:///G:/Ai-Langchain/Day1/server/node_modules/@langchain/core/src/language_models/chat_models.ts:278:20)
    at async baseHandler (file:///G:/Ai-Langchain/Day1/server/node_modules/langchain/src/agents/nodes/AgentNode.ts:308:25)
    at async AgentNode.#run (file:///G:/Ai-Langchain/Day1/server/node_modules/langchain/src/agents/nodes/AgentNode.ts:213:22)
    at async AgentNode.invoke (file:///G:/Ai-Langchain/Day1/server/node_modules/langchain/src/agents/RunnableCallable.ts:71:25) {
  pregelTaskId: 'cd9c04ae-e87c-54b2-bd30-481e4991f751'
}
=========

```typescript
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

    const user = await User.findById({
        _id: userid
    })
    console.log(user)
    return user
        ? `User found: <${user.email}>`
        : "No matching user found in database.";
},
    {
        name: "get_user_from_db",
        description: "Search for a user byMongoDB userid. Use when user provides.",
        schema: z.object({
            userid: z.string().describe("MongoDB ObjectId of the user"),
        })
    })


```


```typescript

```