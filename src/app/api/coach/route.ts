import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json({ message: "Coach unavailable — add GEMINI_API_KEY to .env.local." }, { status: 500 });
  }

  try {
    const { messages, boardState } = await req.json();

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: `You are a witty, slightly sarcastic Sudoku coach. Current board (81 cells, row-major, '0' = empty): ${JSON.stringify(boardState)}. Be helpful but roast gently. Keep responses under 3 sentences. Never give the direct answer, only guide. Reference specific cells as "row R, column C" when relevant.`,
    });

    const mapped = messages.slice(0, -1).map((m: { role: string; content: string }) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }],
    }));
    // Gemini requires history to start with a 'user' turn — drop any leading model messages
    // (auto-roasts fire before the user types anything)
    const firstUser = mapped.findIndex((m: { role: string }) => m.role === 'user');
    const history = firstUser === -1 ? [] : mapped.slice(firstUser);

    const lastMessage = messages[messages.length - 1];
    const chat = model.startChat({ history });
    const result = await chat.sendMessage(lastMessage.content);

    return Response.json({ message: result.response.text() });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return Response.json({ message: `Coach error: ${message}` }, { status: 500 });
  }
}
