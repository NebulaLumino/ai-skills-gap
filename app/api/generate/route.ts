import { NextRequest, NextResponse } from "next/server";

let openaiClient: import("openai").default | null = null;

async function getClient() {
  if (!openaiClient) {
    const OpenAI = (await import("openai")).default;
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });
  }
  return openaiClient;
}

const SYSTEM_PROMPT = `You are a career development expert and skills analyst. Analyze the skills gap between the user's current role and target role. Generate a comprehensive report including:
1) Skills translatability matrix (which current skills transfer directly, which need adaptation, which are gaps)
2) Priority-ordered gap list with difficulty/effort ratings for each missing skill
3) Curated course and certification recommendations for each gap (mention specific platforms like Coursera, Udemy, LinkedIn Learning)
4) A month-by-month reskilling roadmap with weekly focus areas
5) Labor market demand context for target role skills (which are most sought-after)
6) Portfolio project ideas to demonstrate new competencies to employers
Format with clear sections, tables where appropriate, and actionable timelines.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });
    const text = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ text });
  } catch (err: unknown) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Generation failed. Please try again." }, { status: 500 });
  }
}
