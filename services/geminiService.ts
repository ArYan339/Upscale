
import { GoogleGenAI, Modality } from "@google/genai";
import { EnhancementOption } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getEnhancementPrompt = (option: EnhancementOption): string => {
  switch (option) {
    case '2k':
      return 'Upscale and enhance this image to crisp 2K (2048x1080) resolution. Focus on sharpening details, improving clarity, and enriching colors without creating artifacts.';
    case '4k':
      return 'Upscale and enhance this image to stunning 4K (3840x2160) resolution. Dramatically increase detail, texture, and color depth for a photorealistic result. Remove noise and compression artifacts.';
    case '8k':
      return 'Upscale and enhance this image to breathtaking 8K (7680x4320) resolution. This is a professional-grade enhancement. Maximize detail to an extreme level, perfect color fidelity, and ensure the final image is incredibly sharp and clean.';
    case 'hq':
    default:
      return 'Enhance this image to the highest possible quality. Improve lighting, color balance, sharpness, and overall clarity. Remove any imperfections like noise or blur. Make the image look professionally edited and vibrant.';
  }
};

export const enhanceImage = async (
  base64ImageData: string,
  mimeType: string,
  enhancementType: EnhancementOption
): Promise<string> => {
  try {
    const prompt = getEnhancementPrompt(enhancementType);

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error('No image was returned from the API.');
  } catch (error) {
    console.error('Error enhancing image:', error);
    throw new Error('Failed to enhance the image. Please check the console for details.');
  }
};
