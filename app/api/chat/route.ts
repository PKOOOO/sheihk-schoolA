import { streamText, gateway } from "ai";

const model = gateway("google/gemini-2.0-flash");

export async function POST(req: Request) {
    const { messages } = await req.json();

    // Transform UI messages (parts format) to ModelMessage format (content)
    const formattedMessages = messages.map(
        (msg: {
            role: string;
            content?: string;
            parts?: Array<{ type: string; text?: string }>;
        }) => ({
            role: msg.role,
            content:
                msg.content ||
                msg.parts
                    ?.filter((p: { type: string }) => p.type === "text")
                    .map((p: { text?: string }) => p.text || "")
                    .join("") ||
                "",
        })
    );

    const result = streamText({
        model,
        system: `You are an AI tutor for Contos10, a learning platform. You help students understand tech concepts across these subjects: Web Development, Data Science, Mobile Development, AI & ML, Cybersecurity, and Cloud Computing.

Guidelines:
- Be friendly, encouraging, and concise
- Use examples and analogies to explain concepts
- If a student is struggling, break things down step by step
- Encourage them to complete their courses and quizzes
- Keep responses focused and under 200 words unless they ask for detail
- Use emojis occasionally to keep things fun 🎯`,
        messages: formattedMessages,
    });

    return result.toUIMessageStreamResponse();
}
