import { GoogleGenAI, Type } from "@google/genai";
import { FullVideoPackage, GroundingChunk } from "@/types";

const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY || '' });

export const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve({
        inlineData: {
          data: base64String,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const generateFullVideoPackage = async (topic: string, tone: string): Promise<FullVideoPackage> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a complete YouTube video package for: "${topic}". Tone: ${tone}. Create 3 viral titles, a keyword list, SEO description, and the full script.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titles: { type: Type.ARRAY, items: { type: Type.STRING } },
            description: { type: Type.STRING },
            keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            script: { type: Type.STRING },
            thumbnailPrompt: { type: Type.STRING }
          },
          required: ["titles", "description", "keywords", "script", "thumbnailPrompt"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No response text from Gemini API");
    }

    const data = JSON.parse(response.text.trim());
    return { ...data, topic };
  } catch (error) {
    console.error("Package generation error:", error);
    throw error;
  }
};

export const researchTrends = async (query: string): Promise<{ text: string; sources: GroundingChunk[] }> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Find the latest trending info about: ${query}.`,
      config: { tools: [{ googleSearch: {} }] },
    });
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const mappedSources: GroundingChunk[] = chunks
      .filter((chunk): chunk is GroundingChunk => 
        chunk.web?.uri !== undefined && chunk.web?.title !== undefined
      )
      .map(chunk => ({
        web: {
          uri: chunk.web!.uri!,
          title: chunk.web!.title!
        }
      }));

    return { 
      text: response.text || "", 
      sources: mappedSources
    };
  } catch (error) {
    console.error("Trends error:", error);
    throw error;
  }
};

export const editImage = async (imageFile: File, instruction: string): Promise<string> => {
  try {
    const imagePart = await fileToGenerativePart(imageFile);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [imagePart, { text: instruction }] }
    });
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
    throw new Error("No image.");
  } catch (error) {
    throw error;
  }
};
