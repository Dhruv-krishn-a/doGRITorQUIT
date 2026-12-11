import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth-server";
import { aicredits } from "@gritorquit/domain";
import { aiRateLimit } from "@/lib/ratelimit";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const user = await getServerUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
      const { success } = await aiRateLimit.limit(user.id);
      if (!success) {
        return NextResponse.json(
          { error: "Too many requests. Please wait." },
          { status: 429 },
        );
      }
    } catch (err) {
      console.warn("Rate limit check failed:", err);
    }

    const body = (await req.json().catch(() => ({}))) as { content?: string };
    const content = typeof body.content === "string" ? body.content.trim() : "";

    if (!content) {
      return NextResponse.json(
        { error: "Note content is required" },
        { status: 400 },
      );
    }

    const refinedContent = await aicredits.callAICreditsChat({
      model: aicredits.AICREDITS_DEFAULT_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are a concise, clear technical editor. Refine and structure the user's Markdown note while preserving all original meaning, facts, and links. Output ONLY the refined Markdown.",
        },
        {
          role: "user",
          content,
        },
      ],
      temperature: 0.4,
    });

    return NextResponse.json({
      success: true,
      refinedContent: refinedContent.trim(),
    });
  } catch (error) {
    console.error("[API /api/ai/refine-note] Error:", error);
    const msg =
      error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
