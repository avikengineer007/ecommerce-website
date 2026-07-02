import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY || '';

// Initialize Gemini Client safely
let genAI: GoogleGenerativeAI | null = null;
if (apiKey) {
  try {
    genAI = new GoogleGenerativeAI(apiKey);
  } catch (err) {
    console.error("Failed to initialize GoogleGenerativeAI:", err);
  }
}

export interface ParsedSearchFilters {
  textQuery: string;
  category: string | null;
  brand: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  minRating: number | null;
}

// 1. NLP Search Parser
export async function parseSearchQuery(query: string): Promise<ParsedSearchFilters> {
  const categories = ['electronics', 'fashion', 'home', 'grocery', 'beauty', 'sports'];
  
  if (!genAI) {
    // Offline / Fallback NLP parser using basic Regex
    console.warn("GEMINI_API_KEY not configured. Using fallback regex search parser.");
    const lowerQuery = query.toLowerCase();
    
    // Detect category
    let category: string | null = null;
    for (const cat of categories) {
      if (lowerQuery.includes(cat) || (cat === 'home' && lowerQuery.includes('kitchen')) || (cat === 'beauty' && lowerQuery.includes('personal care'))) {
        category = cat;
        break;
      }
    }

    // Detect price filters e.g. "under 2000" or "below 500" or "under Rs. 1000" or "under ₹1000"
    let maxPrice: number | null = null;
    let minPrice: number | null = null;
    
    const underMatch = lowerQuery.match(/(?:under|below|less than|rs\.?|₹)\s*(\d+)/);
    if (underMatch) {
      maxPrice = parseInt(underMatch[1], 10);
    }
    
    const aboveMatch = lowerQuery.match(/(?:above|greater than|more than|rs\.?|₹)\s*(\d+)/);
    if (aboveMatch) {
      minPrice = parseInt(aboveMatch[1], 10);
    }

    // Clean search text
    let textQuery = query
      .replace(/(?:under|below|less than|above|greater than|more than|rs\.?|₹)\s*\d+/gi, '')
      .replace(new RegExp(categories.join('|'), 'gi'), '')
      .replace(/\s+/g, ' ')
      .trim();

    return {
      textQuery: textQuery || query,
      category,
      brand: null,
      minPrice,
      maxPrice,
      minRating: lowerQuery.includes('rating') || lowerQuery.includes('star') ? 4 : null,
    };
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `
You are JKart's AI shopping search assistant. Your task is to analyze the user's natural language e-commerce search query and extract structured filter parameters.
Categories list: ['electronics', 'fashion', 'home', 'grocery', 'beauty', 'sports']

User Query: "${query}"

Return a JSON object with the following fields:
- textQuery: a string containing the core product query, stripped of price filters and category names (e.g. "waterproof shoes" from "show me waterproof shoes under ₹2000").
- category: one of the strings from the categories list that matches best, or null if not mentioned or generic.
- brand: a string representing the brand name if mentioned, else null.
- minPrice: a number if the user requests items above a price, else null.
- maxPrice: a number if the user requests items under/below a price, else null.
- minRating: a number if the user requests a rating (e.g. "above 4 stars" -> 4, "top rated" -> 4.5), else null.

Respond ONLY with valid JSON. Do not write any explanations. Do not include markdown code block formatting like \`\`\`json. Just raw JSON.
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    
    // Clean potential markdown blocks
    const jsonString = text.replace(/^```json\s*/, '').replace(/```$/, '').trim();
    const parsed = JSON.parse(jsonString);

    return {
      textQuery: parsed.textQuery || query,
      category: categories.includes(parsed.category) ? parsed.category : null,
      brand: parsed.brand || null,
      minPrice: typeof parsed.minPrice === 'number' ? parsed.minPrice : null,
      maxPrice: typeof parsed.maxPrice === 'number' ? parsed.maxPrice : null,
      minRating: typeof parsed.minRating === 'number' ? parsed.minRating : null,
    };
  } catch (err) {
    console.error("Gemini search parsing failed, returning simple query:", err);
    return {
      textQuery: query,
      category: null,
      brand: null,
      minPrice: null,
      maxPrice: null,
      minRating: null,
    };
  }
}

// 2. Chatbot Assistant
export interface ChatMessage {
  role: 'user' | 'model' | 'assistant';
  content: string;
}

export async function generateChatResponse(
  history: ChatMessage[],
  question: string,
  productsContext: any[]
): Promise<string> {
  const contextText = productsContext.map(p => 
    `- [${p.id}] ${p.name} by ${p.brand} | Category: ${p.category} | Price: ₹${p.price} (MRP: ₹${p.mrp}) | Rating: ${p.rating}★ | Specs: ${JSON.stringify(p.specs)}`
  ).join('\n');

  if (!genAI) {
    console.warn("GEMINI_API_KEY not configured. Using offline chatbot simulation.");
    
    const lowerQuestion = question.toLowerCase();
    // Simple custom offline chatbot responses
    if (lowerQuestion.includes('hello') || lowerQuestion.includes('hi') || lowerQuestion.includes('hey')) {
      return "Hello! I am J-Buddy, your JKart Shopping Assistant. I am running in offline demo mode. How can I help you find items today?";
    }
    if (lowerQuestion.includes('recommend') || lowerQuestion.includes('suggest') || lowerQuestion.includes('show me')) {
      const topItems = productsContext.slice(0, 3);
      if (topItems.length === 0) return "I can help you browse products, but our inventory is currently loading. What categories are you interested in?";
      return `Here are some of our popular recommendations:\n\n` + 
        topItems.map(item => `* **${item.name}** (₹${item.price}) — rated ${item.rating}★. A premium choice in our ${item.category} section.`).join('\n') +
        `\n\nIs there anything specific you are searching for?`;
    }
    if (lowerQuestion.includes('shipping') || lowerQuestion.includes('delivery')) {
      return "JKart offers free standard shipping on orders above ₹499! Standard delivery takes 3 to 5 business days, and express options are available at checkout.";
    }
    if (lowerQuestion.includes('return') || lowerQuestion.includes('refund')) {
      return "We offer a hassle-free 7-day return policy on most items. Products must be unused and in their original packaging. You can initiate a return directly from your Order History page.";
    }
    
    return "Thank you for asking! I'm currently running in demo mode. You can search for products, view categories, add items to your cart, and complete mock checkouts directly on our site!";
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    // Map history to Gemini's format: roles can only be 'user' or 'model'
    const contents = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.content }]
    }));

    // Add current question
    contents.push({
      role: 'user',
      parts: [{ text: question }]
    });

    const systemInstruction = `
You are J-Buddy, the friendly, helpful AI Shopping Assistant for JKart (E-commerce site tagline: "Shop Smart, Shop Fast").
Your primary goal is to help users find products, recommend items, and answer customer support questions.

Rules:
1. Use the provided Products Catalog Context to give real product recommendations. Always link features/benefits to specific items in the list.
2. Refer to prices in Indian Rupees (e.g. ₹999).
3. If the user asks about orders, tracking, refunds, or shipping, answer based on typical policies (Free shipping above ₹499, 7-day hassle-free return policy, delivery in 3-5 days).
4. If a requested product is not in the context, suggest the closest alternative or let the user know we carry other styles.
5. Keep your answers brief, engaging, and structured with clean markdown. Avoid verbose lists. Limit your response to 200-250 words max.
6. If the question is entirely unrelated to e-commerce or JKart, politely guide the user back to shopping.

Products Catalog Context:
${contextText}
`;

    const chat = model.startChat({
      history: contents.slice(0, -1), // feed previous history to startChat
      systemInstruction: systemInstruction,
    });

    const result = await chat.sendMessage(question);
    return result.response.text();
  } catch (err) {
    console.error("Gemini chatbot query failed:", err);
    return "I apologize, but I encountered a temporary connection issue. How else can I help you navigate JKart?";
  }
}

// 3. Auto-generate Product Summaries
export async function generateProductSummary(name: string, description: string, specs: Record<string, string>): Promise<string> {
  const specsText = Object.entries(specs).map(([k, v]) => `- ${k}: ${v}`).join('\n');

  if (!genAI) {
    console.warn("GEMINI_API_KEY not configured. Returning static spec summary.");
    return `The **${name}** is engineered for high performance. Key highlights include ${Object.keys(specs).slice(0, 3).map(k => k.toLowerCase() + " configuration").join(', ')}. Excellent build quality and design makes it a reliable value purchase.`;
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `
You are an expert product reviewer and copywriter.
Write an engaging, premium AI-powered summary (exactly 2 to 3 sentences) highlighting the key benefits of this product based on its name, description, and specifications. Use clean markdown.

Product: ${name}
Description: ${description}
Specifications:
${specsText}

Return ONLY the summary text, with no introduction, greetings, or explanations.
`;
    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (err) {
    console.error("Failed to generate product summary via Gemini:", err);
    return `${description} Loaded with specs: ${Object.entries(specs).slice(0, 4).map(([k, v]) => `${k} (${v})`).join(', ')}.`;
  }
}
