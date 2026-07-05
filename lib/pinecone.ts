import dotenv from "dotenv";
dotenv.config();

import { Pinecone } from "@pinecone-database/pinecone";

export const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY!,
});

export const index = pinecone.index({
    host: process.env.PINECONE_INDEX_HOST!,
    name: process.env.PINECONE_INDEX_NAME!
});