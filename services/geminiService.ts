import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { LoanData } from "../types";

// Helper to convert File to Base64
export const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove data url prefix (e.g. "data:application/pdf;base64,")
      const base64Data = base64String.split(",")[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

const PROMPT = `
Analyze this loan document and extract the following fields in JSON format:
1. borrower_name
2. lender_names (array)
3. facility_amount
4. interest_rate_margin
5. maturity_date
6. financial_covenants (array of objects with name and threshold)
7. key_definitions (object with definition names as keys)
8. prepayment_terms
9. governing_law
10. document_type (term_sheet or facility_agreement)

Return ONLY valid JSON. Do not include markdown formatting.
`;

export const analyzeDocument = async (
  file: File,
  typeHint: "term_sheet" | "facility_agreement"
): Promise<LoanData> => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "API Key is missing. Please set VITE_GEMINI_API_KEY in .env.local"
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const base64Data = await fileToGenerativePart(file);

    const modelName = "gemini-2.5-flash-latest";

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Data,
            },
          },
          {
            text: `${PROMPT}. This document is likely a ${typeHint}.`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    // Clean potential markdown code blocks if the model ignores the mime type instruction
    const cleanedText = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const data = JSON.parse(cleanedText) as LoanData;
    return data;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
