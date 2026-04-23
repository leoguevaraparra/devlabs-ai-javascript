import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Exercise, EvaluationResult } from "../types";

// Helper to clean JSON string if markdown blocks are present
const cleanJsonString = (text: string): string => {
  let clean = text.trim();
  if (clean.startsWith('```json')) {
    clean = clean.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (clean.startsWith('```')) {
    clean = clean.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  return clean;
};

export const evaluateCode = async (
  exercise: Exercise,
  userCode: string
): Promise<EvaluationResult> => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY; // Use import.meta.env for Vite

  if (!apiKey) {
    throw new Error("API Key is missing. Please check your configuration.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Schema definition for structured output
  const evaluationSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      passed: { type: Type.BOOLEAN, description: "Whether the code is correct and follows JavaScript best practices." },
      score: { type: Type.NUMBER, description: "A score from 0 to 100." },
      feedback: { type: Type.STRING, description: "General feedback." },
      consoleOutput: { type: Type.STRING, description: "Simulated execution output or error trace." },
      suggestions: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "List of ESLint-style suggestions (e.g., no-unused-vars: Variable 'x' is defined but never used)."
      }
    },
    required: ["passed", "score", "feedback", "consoleOutput", "suggestions"]
  };

  const prompt = `
    Act as an advanced JavaScript Static Code Analyzer (like ESLint + JSHint) and an Instructor.
    
    Exercise: ${exercise.title}
    Description: ${exercise.description}
    Requirements: 
    ${exercise.instructions}

    ---
    Student Code (JavaScript ES2024):
    ${userCode}
    ---

    Task:
    1. ANALYZE syntax, logic, and adherence to modern JavaScript best practices (ESLint recommended rules).
    2. EXECUTE the code mentally in a Node.js / browser environment. Capture console.log output.
    3. VALIDATE if it solves the exercise instructions.
    4. CHECK for "Clean Code" principles: meaningful camelCase names, proper use of const/let (no var), arrow functions where appropriate, template literals, destructuring, and proper indentation.
    
    Output Rules:
    - 'consoleOutput': The result of running the code. If syntax error, show the error trace (e.g., "SyntaxError: Unexpected token...").
    - 'suggestions': Provide specific ESLint-like rule names if applicable (e.g., "no-var: Unexpected var, use let or const instead", "prefer-const: 'x' is never reassigned. Use 'const' instead", "no-unused-vars: 'y' is defined but never used", "eqeqeq: Expected '===' and instead saw '=='").
    - 'score': Deduct points for bad styling even if logic works. Deduct points for using var instead of const/let, not using strict equality (===), missing semicolons per project style.
    - Language: Spanish.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', // Using latest flash model if available or fallback
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: evaluationSchema,
        temperature: 0.1
      }
    });

    // Log estructurado de uso de tokens con estimación de costos
    if (response.usageMetadata) {
      const inputTokens = response.usageMetadata.promptTokenCount;
      const outputTokens = response.usageMetadata.candidatesTokenCount;
      const totalTokens = response.usageMetadata.totalTokenCount;

      // Tarifas de ejemplo (USD por millón de tokens). 
      // NOTA: Debes verificar los precios actuales de gemini-2.5-flash en la documentación oficial de Google.
      const CostoPorMillonInputInfo = 0.15; // Ejemplo: 15 centavos por millón
      const CostoPorMillonOutputInfo = 0.60; // Ejemplo: 60 centavos por millón

      // Cálculo del costo en dólares
      const estimatedCostUSD = (inputTokens / 1000000) * CostoPorMillonInputInfo +
        (outputTokens / 1000000) * CostoPorMillonOutputInfo;

      // Log en formato JSON para fácil análisis o importación a Excel/Bases de datos
      const usageLog = {
        event: "gemini_api_usage",
        timestamp: new Date().toISOString(),
        model: "gemini-2.5-flash", // Importante si luego cambias el modelo dinámicamente
        exerciseTitle: exercise.title, // Para saber qué ejercicio gastó cuántos tokens
        inputTokens,
        outputTokens,
        totalTokens,
        estimatedCostUSD: parseFloat(estimatedCostUSD.toFixed(6)) // Redondeado a 6 decimales
      };

      // Se imprime en una sola línea de JSON
      console.log(JSON.stringify(usageLog));
    }

    const resultText = response.text;

    if (!resultText) {
      throw new Error("No response from AI evaluator.");
    }

    const parsedResult = JSON.parse(cleanJsonString(resultText)) as EvaluationResult;
    return parsedResult;

  } catch (error) {
    console.error("Evaluation Error:", error);
    return {
      passed: false,
      score: 0,
      feedback: "Error de conexión con el motor de análisis estático.",
      consoleOutput: `Uncaught Error: ${error}\n    at evaluate (evaluator.js:1:1)\n    at Module._compile (node:internal/modules/cjs/loader:1)`,
      suggestions: []
    };
  }
};