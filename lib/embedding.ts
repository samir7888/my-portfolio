import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";



let embeddings: GoogleGenerativeAIEmbeddings;

export async function embedChunks(
  chunks: Array<{ id: string; content: string; metadata: Record<string, string> }>
) {
  if (!embeddings) {
    embeddings = new GoogleGenerativeAIEmbeddings({
      model: "gemini-embedding-001",
      apiKey: process.env.GOOGLE_API_KEY!
    });
  }

  const contents = chunks.map((c) => c.content);
  const vectors = await embeddings.embedDocuments(contents);

  const embedded = chunks.map((chunk, i) => ({
    ...chunk,
    embedding: vectors[i],
  }));

  return embedded;
}

export async function embedQuery(query: string) {
  if (!embeddings) {
    embeddings = new GoogleGenerativeAIEmbeddings({
      model: "gemini-embedding-001",
      apiKey: process.env.GOOGLE_API_KEY!
    });
  }
  return await embeddings.embedQuery(query);
}
