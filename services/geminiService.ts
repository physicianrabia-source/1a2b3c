import { GoogleGenAI, Type } from "@google/genai";
import { GameSettings, Question } from '../types';

// This check is moved inside the function to avoid a top-level crash.
// if (!process.env.API_KEY) {
//   throw new Error("API_KEY environment variable not set");
// }

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const questionSchema = {
  type: Type.OBJECT,
  properties: {
    question: {
      type: Type.STRING,
      description: "The trivia question text."
    },
    answer: {
      type: Type.STRING,
      description: "The correct answer to the question. The answer should be concise and easy to type."
    }
  },
  required: ["question", "answer"]
};

export const generateQuestions = async (settings: GameSettings, count: number): Promise<Question[]> => {
  if (!process.env.API_KEY) {
    console.error("API_KEY environment variable not set. Returning fallback data.");
    // Return an empty array to be handled by the UI, preventing a crash.
    return [];
  }

  try {
    const prompt = `Generate ${count} quiz questions for a game.
    The questions must be direct-answer, not multiple choice.
    Subject: ${settings.subject}
    Grade Level: ${settings.grade}
    Difficulty: ${settings.difficulty}
    Provide only the JSON array of questions.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: questionSchema
        }
      }
    });

    const jsonText = response.text;
    const questions = JSON.parse(jsonText);
    
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error("API did not return a valid array of questions.");
    }

    return questions;
  } catch (error) {
    console.error("Error generating questions:", error);
    // Fallback with dummy data in case of API error
    return Array.from({ length: count }, (_, i) => ({
      question: `This is a fallback question #${i + 1} due to an API error. The answer is 'test'.`,
      answer: 'test',
    }));
  }
};