import { NextRequest, NextResponse } from "next/server";
import { queryCatalogEngine } from "@/lib/ai-catalog-engine";
import { productsData } from "@/data/products";
import { companyData } from "@/data/company";
import { getAIEscalationUrl } from "@/lib/whatsapp";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, messages } = body;

    const userQuery = message || (messages && messages[messages.length - 1]?.content) || "";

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
          messages && messages.length > 0
            ? messages.map((m: { role: string; content: string }) => ({
                role: m.role === "assistant" ? "model" : "user",
                parts: [{ text: m.content }],
              }))
            : [{ role: "user", parts: [{ text: userQuery }] }];

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`,
          {
            method: "POST",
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
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openAiApiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: systemPrompt },
              ...(messages || [{ role: "user", content: userQuery }]),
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
