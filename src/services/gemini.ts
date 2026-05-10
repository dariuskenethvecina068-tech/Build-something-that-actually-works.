import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface BusinessInput {
  model: string;
  skills: string;
  interests: string;
  availability: string;
  goal: string;
}

export async function generateBusinessPlan(input: BusinessInput) {
  const prompt = `
    You are an expert business strategist who helps people build sustainable, legitimate side-hustles and businesses.
    The user wants to pursue the following model: ${input.model}

    User Profile:
    - Skills: ${input.skills}
    - Interests: ${input.interests}
    - Availability: ${input.availability} hours per week
    - Short-term Goal: ${input.goal}

    Based on the context of the "${input.model}" model, generate a concrete, REALISTIC 30-day execution plan.
    Avoid jargon and "get rich quick" promises. Focus on building foundations.

    The plan should include:
    1. **Strategic Foundation**: Why this fits them and what the narrow niche should be.
    2. **Week 1-4 Milestones**: Break it down into weekly focus areas.
    3. **Daily Action Routine**: A sample morning/evening routine given their ${input.availability}h/week availability.
    4. **Top 3 Tools**: Real, standard tools (e.g., Upwork, Shopify, Canva, Notion) they should start with.
    5. **The First Sale**: Exactly what the first offer looks like and where to post it TODAY.
    6. **Avoid these Pitfalls**: Specific risks for this model.

    Format the response in clean Markdown. Use headings, bold text, and lists.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Failed to generate your plan. Please try again.");
  }
}
