
import { GoogleGenAI, Type } from "@google/genai";
import { Question } from '../types';
import { BNS_TEXT } from '../constants/bnsText';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const quizSchema = {
    type: Type.OBJECT,
    properties: {
        questions: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    questionText: { type: Type.STRING },
                    options: { 
                        type: Type.ARRAY,
                        items: { type: Type.STRING }
                    },
                    correctAnswerIndex: { type: Type.INTEGER },
                    explanation: { type: Type.STRING }
                },
                required: ["questionText", "options", "correctAnswerIndex", "explanation"]
            }
        }
    },
    required: ["questions"]
};

const BNS_QUIZ_PROMPT = `
You are an expert quiz generator and legal scholar specializing in the Bharatiya Nyaya Sanhita (BNS), 2023. Your task is to create 10 high-quality, multiple-choice questions (MCQs) based on the provided text of the Act.

Style the questions in the engaging and progressively challenging format of the game show "Who Wants to Be a Millionaire?". Use clear, precise, and legally accurate language suitable for law students and professionals in India.

For each question:
1.  Formulate a clear question based on a specific section or concept from the BNS text.
2.  Provide four answer choices.
3.  Ensure only one answer is correct. The incorrect options (distractors) should be plausible but clearly wrong based on the Act.
4.  The correct answer must be at a random index between 0 and 3.
5.  Provide a concise explanation for the correct answer, citing the relevant section number (e.g., "Explanation: As per Section 100 of the BNS...").
6.  Vary the topics to cover different chapters and sections from the provided text to ensure a comprehensive and non-repetitive quiz experience.

Here is the text of the Bharatiya Nyaya Sanhita, 2023:
---
${BNS_TEXT}
---

Generate the output as a JSON object that adheres to the provided schema. Ensure there are exactly 10 questions in the array.
`;


export const generateBnsQuiz = async (): Promise<Question[]> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: BNS_QUIZ_PROMPT,
            config: {
                responseMimeType: "application/json",
                responseSchema: quizSchema,
                temperature: 0.8,
            },
        });
        
        const jsonText = response.text.trim();
        const parsedJson = JSON.parse(jsonText);

        if (parsedJson && parsedJson.questions && Array.isArray(parsedJson.questions)) {
            return parsedJson.questions as Question[];
        } else {
            throw new Error("Invalid JSON structure received from API.");
        }
    } catch (error) {
        console.error("Error generating quiz:", error);
        throw new Error("Failed to generate quiz questions. Please check your API key and connection.");
    }
};
