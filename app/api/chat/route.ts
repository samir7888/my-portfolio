import { z } from 'zod';
import { NextRequest, NextResponse } from 'next/server';
import { createUIMessageStreamResponse } from 'ai';
import { toUIMessageStream } from '@ai-sdk/langchain';
import { embedQuery } from '@/lib/embedding';
import { index } from '@/lib/pinecone';
import { generateRagAnswer } from '@/lib/llm';

const textPartSchema = z.object({
  type: z.literal('text'),
  text: z.string(),
});

const messageSchema = z.object({
  role: z.enum(['user', 'assistant', 'system', 'tool']),
  parts: z.array(textPartSchema).optional(),
  content: z.string().optional(),
});

const requestSchema = z.object({
  messages: z.array(messageSchema).min(1),
});

function getMessageText(message: z.infer<typeof messageSchema>): string {
  if (message.parts && message.parts.length > 0) {
    return message.parts.map((p) => p.text).join('');
  }
  return message.content ?? '';
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages } = requestSchema.parse(body);

    // Extract the last user message as the question
    const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');
    if (!lastUserMessage) {
      return NextResponse.json(
        { error: "No user message found" },
        { status: 400 }
      );
    }

    const question = getMessageText(lastUserMessage);

    // 1. Embed the user's question
    const queryEmbedding = await embedQuery(question);

    // 2. Search Pinecone for similar chunks
    const searchResponse = await index.query({
      vector: queryEmbedding,
      topK: 3,
      includeMetadata: true,
    });

    // 3. Extract the context from the search results
    const contexts = searchResponse.matches
      .map((match) => match.metadata?.content as string)
      .filter((content) => !!content);

    const contextText = contexts.join('\n\n---\n\n');

    // 4. Generate the answer stream using the LLM
    const stream = await generateRagAnswer(question, contextText);

    // 5. Stream the response using Vercel AI SDK
    return createUIMessageStreamResponse({
      stream: toUIMessageStream(stream),
      headers: {
        'x-sources': JSON.stringify(contexts)
      }
    });

  } catch (error) {
    console.error("Error in chat endpoint:", error);
    return NextResponse.json(
      { error: "Failed to process the request" },
      { status: 500 }
    );
  }
}