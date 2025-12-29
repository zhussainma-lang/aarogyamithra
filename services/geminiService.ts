
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function analyzeSymptomsAndMatchHospitals(query: string, availableHospitals: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Context: You are a medical assistant for 'Aarogya Mitra Connect'. 
      User Query: "${query}"
      Available Hospitals Data (JSON): ${availableHospitals}
      
      Task: 
      1. Briefly explain the potential specialty required.
      2. Match the user with the top 2 hospitals from the list that provide this care.
      3. Explain why (e.g., insurance coverage, specialty rating).
      
      Format the response in clear Markdown.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble matching hospitals right now. Please use the manual filters or call our concierge.";
  }
}

export async function interpretMedicalReport(fileName: string, fileContent: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user has uploaded a medical report titled: ${fileName}. 
      Analysis goal: Summarize the findings in simple layman terms for the patient and identify the medical specialty they should consult. 
      Do NOT give final medical advice, always suggest consulting a doctor.`,
      config: {
        systemInstruction: "You are a professional medical report interpreter for patients in India. Be empathetic and accurate."
      }
    });
    return response.text;
  } catch (error) {
    return "Error interpreting report. Our medical team will review it manually.";
  }
}
