import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { PromptTemplate } from '@langchain/core/prompts';
import { RunnableSequence } from '@langchain/core/runnables';

let llm: ChatGoogleGenerativeAI;

export function getLLM() {
  if (!llm) {
    llm = new ChatGoogleGenerativeAI({
      model:"gemini-2.5-flash",
    });
  }
  return llm;
}

const ragPromptTemplate = `You are a helpful AI assistant chatbot. Use the following pieces of context to answer the user's question.
If you don't know the answer, just say that you don't know, don't try to make up an answer.
and try to reponse with in 50-60 words, dont make long paragraph and if its link, just send that link, i will click on it, i dont want you to describe that in words.

Context:
{context}

Question: {question}

Answer:`;

/**
 * Generates an answer to the user's question based on the provided context.
 * This utilizes LangChain Expression Language (LCEL) for building the chain.
 */
export async function generateRagAnswer(question: string, contextText: string) {
  const model = getLLM();
  const prompt = PromptTemplate.fromTemplate(ragPromptTemplate);

  // Create a LangChain sequence (LCEL)
  const chain = RunnableSequence.from([
    prompt,
    model
  ]);

  const stream = await chain.stream({
    context: contextText,
    question: question,
  });
  
  return stream;
}
