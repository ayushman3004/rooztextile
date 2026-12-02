import { NextRequest, NextResponse } from "next/server";
import { queryCatalogEngine } from "@/lib/ai-catalog-engine";
import { productsData } from "@/data/products";
import { companyData } from "@/data/company";
import { getAIEscalationUrl } from "@/lib/whatsapp";
import { rateLimit, readLimitedJson } from "@/lib/request-protection";

export async function POST(req: NextRequest) {
  const limited = rateLimit("chat", 120, 60 * 1000);
  if (limited) return limited;
  let body: unknown;
  try { body = await readLimitedJson(req, 24 * 1024); }
  catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  try {
    const { message, messages } = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
    if ((message !== undefined && (typeof message !== "string" || message.length > 2000)) ||
        (messages !== undefined && (!Array.isArray(messages) || messages.length > 10 || messages.some((m) =>
          !m || typeof m !== "object" || !["user", "assistant"].includes(m.role) || typeof m.content !== "string" || m.content.length > 2000)))) {
      return NextResponse.json({ error: "Invalid message content." }, { status: 400 });
    }
    const history = messages as { role: "user" | "assistant"; content: string }[] | undefined;

    const userQuery = (message as string | undefined) || history?.[history.length - 1]?.content || "";

    if (!userQuery) {
      return NextResponse.json(
        { error: "Message content is required" },
        { status: 400 }
      );
    }

    // Check for Google Gemini API Key first, then OpenAI / fallback
    const geminiApiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    const openAiApiKey = process.env.OPENAI_API_KEY || process.env.LLM_API_KEY;

    const systemPrompt = `You are RoozTextile’s wholesale clothing concierge. Use the supplied catalogue to answer questions about T-shirts, shirts, suits and pants. Distinguish example blend ratios from confirmed article specifications. Refer questions about current stock, MOQ, weights, prices, delivery and swatches to the team on WhatsApp.
Catalogue: ${JSON.stringify(productsData.map(({ name, categoryLabel, description }) => ({ name, categoryLabel, description })))}
Contact: ${companyData.displayPhone}`;

    // 1. Google Gemini API Call
    if (geminiApiKey) {
      try {
        const contents =
          history && history.length > 0
            ? history.map((m) => ({
                role: m.role === "assistant" ? "model" : "user",
                parts: [{ text: m.content }],
              }))
            : [{ role: "user", parts: [{ text: userQuery }] }];

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`,
          {
            method: "POST",
            signal: AbortSignal.timeout(15000),
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: systemPrompt }],
              },
              contents,
              generationConfig: {
                temperature: 0.7,
              },
            }),
          }
        );

        if (response.ok) {
          const data = await response.json();
          const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
          if (reply) {
            return NextResponse.json({
              role: "assistant",
              content: reply,
              whatsappUrl: getAIEscalationUrl(userQuery, "AI Assistance Escalation"),
              suggestedQuestions: ["Which shirt brands are listed?", "Tell me about single jersey", "Request a fabric swatch"],
            });
          }
        } else {
          const errorText = await response.text();
          console.warn("Google Gemini API error response:", errorText);
        }
      } catch (err) {
        console.warn("Google Gemini API call failed, falling back to catalog engine:", err);
      }
    }

    // 2. OpenAI API Fallback
    if (openAiApiKey) {
      try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          signal: AbortSignal.timeout(15000),
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openAiApiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: systemPrompt },
              ...(history || [{ role: "user", content: userQuery }]),
            ],
            temperature: 0.7,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const reply = data.choices[0]?.message?.content || "";
          return NextResponse.json({
            role: "assistant",
            content: reply,
            whatsappUrl: getAIEscalationUrl(userQuery, "AI Assistance Escalation"),
            suggestedQuestions: ["Which shirt brands are listed?", "Tell me about single jersey", "Request a fabric swatch"],
          });
        }
      } catch (err) {
        console.warn("OpenAI API call failed, falling back to catalog engine:", err);
      }
    }

    // Default intelligent offline catalog engine (zero downtime, high accuracy)
    const result = queryCatalogEngine(userQuery);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        role: "assistant",
        content:
          "Thank you for contacting RoozTextile. Our procurement specialists are ready to assist with fabric samples, clothing brands and wholesale quotes directly on WhatsApp.",
        whatsappUrl: getAIEscalationUrl("General Inquiry"),
      },
      { status: 200 }
    );
  }
}
