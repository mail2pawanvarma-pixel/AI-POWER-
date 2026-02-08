
import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const improveSummary = async (summary: string, role: string) => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are an expert executive resume writer. Rewrite the following professional summary to be more impactful, concise, and tailored for a ${role} position. Use strong action verbs and highlight potential outcomes.

Summary: "${summary}"`,
  });
  return response.text;
};

export const improveExperience = async (description: string, role: string) => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are an expert career coach. Transform the following job description points into high-impact, achievement-oriented bullet points using the STAR (Situation, Task, Action, Result) method where possible. Focus on measurable results for a ${role} role.

Description:
"${description}"`,
  });
  return response.text;
};

export const suggestSkills = async (role: string) => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Provide a comma-separated list of the top 10 most relevant technical and soft skills for a candidate applying for the role of "${role}". Only return the skills, no other text.`,
  });
  return response.text?.split(',').map(s => s.trim()) || [];
};
