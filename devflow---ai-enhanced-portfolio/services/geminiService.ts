import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export interface TechSolution {
  title: string;
  architecture: string[];
  techStack: string[];
  creativeTwist: string;
  estimatedEffort: string;
}

export interface ScalingStrategy {
  bottleneck: string;
  strategy: string;
  technologies: string[];
  verdict: string;
}

export const generateTechSolution = async (problemStatement: string): Promise<TechSolution> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const response = await ai.models.generateContent({
      model,
      contents: `You are Thabang Frans Mojapelo, a Software Developer from Tembisa, South Africa.
      You are an expert in HTML, CSS, JavaScript, Bootstrap, and jQuery.
      The user will provide a problem. Propose a robust technical solution.
      
      Problem: "${problemStatement}"
      
      Provide the output as JSON matching the schema. Be professional and highlight your specific stack (Bootstrap/jQuery/JS).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A catchy name for the solution" },
            architecture: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "3-4 bullet points on high-level architecture"
            },
            techStack: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "List of technologies (Prioritize your stack: Bootstrap, jQuery, JS, etc)"
            },
            creativeTwist: { type: Type.STRING, description: "A unique, creative feature that makes this special" },
            estimatedEffort: { type: Type.STRING, description: "Time estimate" }
          },
          required: ["title", "architecture", "techStack", "creativeTwist", "estimatedEffort"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as TechSolution;
    }
    throw new Error("No response generated");

  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      title: "System Offline",
      architecture: ["Please check API configuration"],
      techStack: ["Error Handling"],
      creativeTwist: "The AI is currently taking a nap.",
      estimatedEffort: "0h"
    };
  }
};

export const generateScalingStrategy = async (projectTitle: string, projectDesc: string): Promise<ScalingStrategy> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are Thabang Frans Mojapelo, simulating a Site Reliability Engineer role. 
      A user just simulates a traffic spike of 1,000,000 concurrent users on your project: "${projectTitle}: ${projectDesc}".
      Identify the immediate bottleneck and propose a scaling solution.
      
      Output JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bottleneck: { type: Type.STRING, description: "The first thing to break (e.g., Database connections, bandwidth)." },
            strategy: { type: Type.STRING, description: "A 2-sentence solution (e.g., implement Redis caching, switch to CDN)." },
            technologies: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Tools to fix it (e.g. Docker, Kubernetes, Cloudflare)." },
            verdict: { type: Type.STRING, description: "A short professional sign-off (e.g., 'System Stabilized')." }
          }
        }
      }
    });

    if (response.text) return JSON.parse(response.text) as ScalingStrategy;
    throw new Error("No response");
  } catch (e) {
    return {
      bottleneck: "API Connection",
      strategy: "The AI is overloaded. Try again later.",
      technologies: ["Retry"],
      verdict: "Failed"
    };
  }
};

export const generateFutureQuote = async (skills: string[]): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a short, professional, yet impressive testimonial from the year 2030 about "Thabang Mojapelo", a developer who mastered ${skills.join(', ')}. 
      Attributed to a generic "Tech CEO" or "CTO". Keep it under 20 words.`,
    });
    return response.text || "Thabang defines the standard for resilient software engineering.";
  } catch (e) {
    return "Building the backbone of the digital economy.";
  }
};