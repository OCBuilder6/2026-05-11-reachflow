import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { companyName, prospectRole, productDescription, tone } =
      await req.json();

    if (!companyName || !prospectRole || !productDescription) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const toneInstruction =
      tone === "casual"
        ? "casual and conversational"
        : tone === "bold"
        ? "bold and direct"
        : tone === "formal"
        ? "formal and professional"
        : "friendly and professional";

    const prompt = `You are an expert B2B sales email writer. Generate a highly personalized cold email for the following scenario:

- Target Company: ${companyName}
- Prospect's Job Title: ${prospectRole}
- Our Product/Service: ${productDescription}
- Desired tone: ${toneInstruction}

Generate a cold email that includes:
1. A compelling subject line (prefix with "Subject: ")
2. A personalized opening hook that references something specific about their role or likely challenges at ${companyName}
3. A clear value proposition connecting our product to their pain points
4. A soft, specific CTA (call-to-action)
5. A professional sign-off

Keep the email under 150 words. Make it feel genuinely researched and human — not templated. Separate each section with a blank line. Format the output as a ready-to-send email.`;

    const message = await client.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response type");
    }

    return NextResponse.json({ email: content.text });
  } catch (error) {
    console.error("Error generating email:", error);
    return NextResponse.json(
      { error: "Failed to generate email" },
      { status: 500 }
    );
  }
}
