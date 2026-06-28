import { readdir, readFile } from "fs/promises";
import path from "path";
import { chunkText } from "./lib/chunk.ts";

async function buildKnowledgeChunks() {
  const knowledgeDir = path.join(process.cwd(), "knowledge");
  const files = (await readdir(knowledgeDir, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name)
    .sort();

  const allChunks: Array<{ id: string; content: string; metadata:  Record<string, string> }> = [];

  for (const file of files) {
    const filePath = path.join(knowledgeDir, file);
    const content = await readFile(filePath, "utf8");
    const chunks = await chunkText(content, file);
    allChunks.push(...chunks);
  }

  return allChunks;
}

buildKnowledgeChunks()
  .then((chunks) => {
    console.log(`Processed ${chunks.length} chunks from knowledge files.`);
    console.log(chunks.slice(0, 3));
  })
  .catch((error) => {
    console.error("Failed to build knowledge chunks:", error);
    process.exit(1);
  });