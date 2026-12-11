export interface AICreditsMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface AICreditsChatOptions {
  model?: string;
  messages: AICreditsMessage[];
  temperature?: number;
  maxTokens?: number;
}

const AICREDITS_API_URL = "https://api.aicredits.in/v1/chat/completions";
export const AICREDITS_DEFAULT_MODEL = "google/gemini-2.5-flash";

/**
 * Calls the AIcredits OpenAI-compatible chat completions endpoint.
 */
export async function callAICreditsChat(
  options: AICreditsChatOptions,
): Promise<string> {
  const apiKey = process.env.AICREDITS_API_KEY;
  if (!apiKey) {
    throw new Error("AI Integration Error: AICREDITS_API_KEY is missing.");
  }

  const response = await fetch(AICREDITS_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: options.model || AICREDITS_DEFAULT_MODEL,
      messages: options.messages,
      ...(options.temperature !== undefined
        ? { temperature: options.temperature }
        : {}),
      ...(options.maxTokens !== undefined
        ? { max_tokens: options.maxTokens }
        : {}),
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `AIcredits API error (${response.status}): ${errorText || response.statusText}`,
    );
  }

  const data = (await response.json()) as {
    choices?: Array<{
      message?: {
        content?: string | Array<{ type?: string; text?: string }>;
      };
    }>;
  };

  const content = data.choices?.[0]?.message?.content;
  if (typeof content === "string") {
    return content;
  }

  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part?.text === "string" ? part.text : ""))
      .join("");
  }

  throw new Error("AIcredits API returned an empty response.");
}

/**
 * Convenience helper for single-prompt text generation via AIcredits.
 */
export async function generateAICreditsText(
  prompt: string,
  systemPrompt?: string,
): Promise<string> {
  const messages: AICreditsMessage[] = [];
  if (systemPrompt) {
    messages.push({ role: "system", content: systemPrompt });
  }
  messages.push({ role: "user", content: prompt });

  return callAICreditsChat({
    model: AICREDITS_DEFAULT_MODEL,
    messages,
  });
}
