import { GoogleGenAI, Type } from "@google/genai";
import { Recipe, Category } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const RECIPE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "The name of the recipe." },
    description: { type: Type.STRING, description: "A brief, appetizing description." },
    ingredients: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "List of ingredients with measurements (e.g., '2 cups flour')." 
    },
    instructions: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "Step-by-step cooking instructions, very detailed for beginners." 
    },
    prepTime: { type: Type.STRING, description: "Preparation time (e.g., '15 mins')." },
    cookingTime: { type: Type.STRING, description: "Actual cooking time (e.g., '30 mins')." },
    servings: { type: Type.NUMBER, description: "Number of servings." },
    calories: { type: Type.NUMBER, description: "Approximate calories per serving." },
    difficulty: { type: Type.STRING, description: "One of: Beginner, Intermediate, Pro" },
    rating: { type: Type.NUMBER, description: "A realistic rating between 4.0 and 5.0." },
    reviews: { type: Type.NUMBER, description: "Number of community reviews (random 10-500)." },
    nutritionalInfo: {
      type: Type.OBJECT,
      properties: {
        protein: { type: Type.STRING },
        carbs: { type: Type.STRING },
        fat: { type: Type.STRING }
      }
    },
    substitutions: {
      type: Type.OBJECT,
      description: "Potential ingredient substitutions for key items.",
      properties: {} 
    },
    tips: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Pro cooking tips for this specific dish."
    },
    hacks: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Time-saving or beginner hacks."
    },
    category: { 
      type: Type.STRING, 
      description: "One of: Breakfast, Lunch, Dinner, Dessert, Snack, Healthy, Drinks" 
    },
    dietaryInfo: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "Tags like Vegan, Vegetarian, Keto, Paleo." 
    }
  },
  required: ["title", "description", "ingredients", "instructions", "cookingTime", "prepTime", "servings", "calories", "category", "difficulty", "tips", "hacks"]
};

export async function generateRecipe(ingredients: string[], preferences: string[] = [], category?: Category): Promise<Recipe> {
  const prompt = `Act as a world-class professional chef. Generate an exceptional recipe using some or all of these ingredients: ${ingredients.join(', ')}. 
  User preferences: ${preferences.join(', ')}. 
  ${category ? `Category: ${category}.` : ''}
  
  Instructions should be extremely detailed, explaining 'how' and 'why' for beginners. 
  Include specific measurements, temperatures (F/C), and visual cues (e.g., 'until golden brown').
  Provide 3-5 pro tips and 2-3 genius hacks for beginners.
  Ensure the recipe is creative and visually appealing for image generation.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: RECIPE_SCHEMA
    }
  });

  const recipeData = JSON.parse(response.text || '{}');
  return {
    ...recipeData,
    id: Math.random().toString(36).substring(7),
    isFavorite: false
  };
}

export async function generateRecipeImage(recipeTitle: string): Promise<string> {
  const prompt = `A highly realistic, professional food photography shot of ${recipeTitle}. 
  Beautifully plated, morning natural light, depth of field, warm and appetizing aesthetic, 
  high resolution, 4k, gourmet styling.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: [{ text: prompt }],
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("Failed to generate image");
}
