"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { queryCatalogEngine, ChatMessage } from "@/lib/ai-catalog-engine";
import { getAIEscalationUrl } from "@/lib/whatsapp";

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputQuery, setInputQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const initialMessage: ChatMessage = {
    role: "assistant",
    content: "Browse T-shirt fibers and knits, compare shirt, suit and pant brands, or ask about fabric swatches.",
    whatsappUrl: getAIEscalationUrl("Clothing catalogue enquiry"),
    suggestedQuestions: ["Which T-shirt fabrics do you offer?", "Which shirt brands do you carry?", "Which brands offer pants?"],

  };

  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query || loading) return;

    setInputQuery("");

    // Append user message
    const userMsg: ChatMessage = { role: "user", content: query };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, data]);
      } else {
        const fallback = queryCatalogEngine(query);
        setMessages((prev) => [...prev, fallback]);
      }
    } catch {
      const fallback = queryCatalogEngine(query);
      setMessages((prev) => [...prev, fallback]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="site-chat fixed bottom-6 right-6 z-50 font-sans">
      {/* Trigger Button - Sleek Circular Icon Button */}
      {!isOpen && (
        <div className="relative group flex items-center">
          <div className="floating-contact-tooltip">Ask our concierge</div>
          <button
            onClick={() => setIsOpen(true)}
            className="floating-contact-button floating-chat-button"
            aria-label="Open RoozTextile Catalogue Concierge"
            aria-expanded={isOpen}
            aria-controls="rooz-concierge"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 5.75h14a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-7l-4.25 3v-3H5a2 2 0 0 1-2-2v-7.5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M7.5 10h9M7.5 13.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}

      {/* Slide-Up Chat Window */}
      {isOpen && (
        <div id="rooz-concierge" className="w-[360px] sm:w-[420px] h-[590px] max-h-[85vh] bg-[#FDFBF7] rounded-[2rem] shadow-2xl border border-[#E5DDD0] flex flex-col overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="bg-[#6F8FA8] text-white p-4 border-b border-[#56758D] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="concierge-mark" aria-hidden="true">R</div>
              <div>
                <h3 className="font-editorial-heading text-base font-normal tracking-wide text-white flex items-center gap-1.5">
                  RoozTextile Concierge
                </h3>
                <p className="text-[10px] text-white/80 uppercase tracking-widest font-light">
                  Clothing catalogue
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-white/80 hover:text-white rounded-full hover:bg-white/10 transition"
                aria-label="Close chat window"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div data-lenis-prevent className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#FAF7F0] text-xs">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl p-3.5 shadow-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#11161F] text-white"
                      : "bg-[#FFFFFF] text-[#11161F] border border-[#E5DDD0]"
                  }`}
                >
                  <div className="whitespace-pre-line prose-xs font-light">
                    {msg.content.split("\n").map((line, lIdx) => {
                      if (line.startsWith("• ") || line.startsWith("- ")) {
                        return (
                          <div key={lIdx} className="ml-2 my-0.5">
                            {line}
                          </div>
                        );
                      }
                      if (line.startsWith("1. ") || line.startsWith("2. ") || line.startsWith("3. ") || line.startsWith("4. ")) {
                        return (
                          <div key={lIdx} className="ml-2 my-0.5 font-medium">
                            {line}
                          </div>
                        );
                      }
                      return (
                        <p key={lIdx} className="my-1">
                          {line}
                        </p>
                      );
                    })}
                  </div>

                  {/* Matched Products Preview */}
                  {msg.matchedProducts && msg.matchedProducts.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-[#E5DDD0] space-y-2">
                      <span className="block text-[9px] font-bold text-[#6F8FA8] uppercase tracking-wider">
                        Catalogue matches
                      </span>
                      {msg.matchedProducts.map((p, pIdx) => (
                        <div
                          key={pIdx}
                          className="flex items-center gap-2 p-1.5 bg-[#FAF7F0] rounded-xl border border-[#E5DDD0]"
                        >
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-neutral-300">
                            {p.image && <Image src={p.image} alt={p.name} fill className="object-cover" />}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-neutral-900 truncate text-[11px]">
                              {p.name}
                            </div>
                            <div className="text-[10px] text-neutral-500">
                              {p.categoryLabel}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Inline WhatsApp Escalation Button */}
                  {msg.whatsappUrl && msg.role === "assistant" && (
                    <div className="mt-3 pt-2.5 border-t border-[#E5DDD0]">
                      <a
                        href={msg.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#11161F] text-white hover:bg-[#6F8FA8] rounded-full font-semibold text-[10px] uppercase tracking-wider transition w-full justify-center shadow-xs"
                      >
                        <span>Chat with Specialist on WhatsApp</span>
                        <span>→</span>
                      </a>
                    </div>
                  )}
                </div>

                {/* Suggested prompt chips */}
                {msg.suggestedQuestions && index === messages.length - 1 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[90%]">
                    {msg.suggestedQuestions.map((chip, chipIdx) => (
                      <button
                        key={chipIdx}
                        onClick={() => handleSendMessage(chip)}
                        className="text-[10px] text-[#11161F] bg-white hover:bg-[#FAF7F0] border border-[#6F8FA8]/60 hover:border-[#6F8FA8] px-3 py-1 rounded-full font-medium transition cursor-pointer text-left shadow-2xs"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-neutral-500 italic text-[11px] p-2 bg-white rounded-full w-max border border-neutral-200">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6F8FA8] animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#6F8FA8] animate-bounce delay-100" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#6F8FA8] animate-bounce delay-200" />
                <span>Checking the fabric catalogue…</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-white border-t border-[#E5DDD0] flex items-center gap-2"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask about T-shirt fabrics or clothing brands…"
              className="flex-1 px-3.5 py-2 text-xs bg-[#FAF7F0] border border-[#D3CBBF] rounded-full focus:outline-none focus:border-[#6F8FA8] text-[#11161F]"
            />
            <button
              type="submit"
              disabled={loading || !inputQuery.trim()}
              className="px-4 py-2 bg-[#11161F] text-white hover:bg-[#6F8FA8] disabled:opacity-40 rounded-full font-semibold text-xs transition uppercase tracking-wider"
              aria-label="Send message"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
