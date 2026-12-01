import { productsData, type Product } from "../data/products";
import { getAIEscalationUrl } from "./whatsapp";

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
  whatsappUrl?: string;
  suggestedQuestions?: string[];
  matchedProducts?: Pick<Product, "name" | "categoryLabel" | "image">[];
}

export function queryCatalogEngine(userQuery: string, catalogue = productsData): ChatMessage {
  const query = userQuery.toLowerCase();
  const category = /t[ -]?shirts?|tees?\b/.test(query) ? "t-shirts"
    : /pants?|trousers?/.test(query) ? "pants" : /shirts?/.test(query) ? "shirts" : /\bsuits?\b/.test(query) ? "suits" : undefined;
  const entries = catalogue.filter(p => !category || p.category === category);
  const specific = entries.filter(p => {
    const term = (p.fabric || p.brand || p.name).toLowerCase();
    return term.split(/\s+\/\s+|\s+\(|\)\s*/).some(word => word && query.includes(word));
  });
  const matches = specific.length ? specific : category ? entries : [];
  let content = "Browse T-shirts by fiber content or knit structure, and shirts, suits and pants by brand. Ask our team about current swatches, quantities and wholesale prices.";
  if (specific.length) content = specific.map(p => p.name + " — " + p.description).join("\n\n");
  else if (matches.length) content = matches[0].categoryLabel + " in the catalogue include " + matches.map(p => p.fabric || p.brand || p.name).join(", ") + ".";
  return {
    role: "assistant", content, whatsappUrl: getAIEscalationUrl(userQuery),
    matchedProducts: matches.slice(0, 3).map(({name, image, categoryLabel}) => ({name, image, categoryLabel})),
    suggestedQuestions: ["Which T-shirt fabrics are listed?", "Which shirt brands are listed?", "Which pants brands are listed?"],
  };
}
