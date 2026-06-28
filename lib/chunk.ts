import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 200,
});

export async function chunkText(
  text: string,
  source: string
) {
  const docs = await splitter.createDocuments(
    [text],
    [{ source }]
  );

  return docs.map((doc, index) => ({
    id: `${source}-${index}`,
    content: doc.pageContent,
    metadata: doc.metadata,
  }));
}