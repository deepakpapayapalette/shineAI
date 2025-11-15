// import { GoogleGenAI } from "@google/genai";


// const API_KEY = process.env.GEMINI_API_KEY;


// let ai: GoogleGenAI | null = null;
// if (API_KEY) {
//     ai = new GoogleGenAI({ apiKey: API_KEY });
// }

// export const generateImage = async (prompt: string): Promise<string> => {
//     if (!API_KEY) {
//         throw new Error("Cannot generate image: Gemini API Key is missing. Please create a .env file in the root directory with GEMINI_API_KEY=your_api_key_here");
//     }

//     if (!ai) {
//         throw new Error("Cannot generate image: GoogleGenAI client not initialized. Please check your API key configuration.");
//     }

//     try {
//         const response = await ai.models.generateImages({
//             model: 'imagen-3.0-generate-002',
//             prompt: prompt,
//             config: {
//               numberOfImages: 1,
//               outputMimeType: 'image/jpeg',
//               aspectRatio: '1:1',
//             },
//         });

//         if (response.generatedImages && response.generatedImages.length > 0) {
//             const base64ImageBytes = response.generatedImages[0].image.imageBytes;
//             return `data:image/jpeg;base64,${base64ImageBytes}`;
//         } else {
//             throw new Error("No image was generated. The response may have been blocked due to safety settings or an invalid prompt.");
//         }
//     } catch (error) {
//         console.error("Error generating image:", error);
//         if (error instanceof Error) {

//             if (error.message.includes('API key not valid')) {
//                  throw new Error(`Authentication failed. Please check if your Gemini API key is correct in services/geminiService.ts.`);
//             }
//             throw new Error(`Failed to generate image: ${error.message}`);
//         }
//         throw new Error("An unknown error occurred during image generation.");
//     }
// };
