// store/services/googleAiClient.js
import { MEALS } from '../../../data/dummy-data';
const API_KEY = "AIzaSyCSDKGIJWdsiClaFhGhbzDuNvgcnltKiOg"; // 👈 pega aquí tu clave real

// Usa el modelo actual gemini-2.5-flash
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

/**
 * Envía un mensaje al modelo y espera SIEMPRE un JSON:
 * {
 *   "message": "texto para mostrar en el chat",
 *   "meal": {
 *      "name": "Lomo Saltado",
 *      "category": "c1",
 *      "description": "Plato criollo peruano...",
 *      "imageUrl": "https://...",
 *      "duration": 30,
 *      "difficulty": "Fácil",
 *      "priceLevel": "Moderado"
 *   } | null
 * }
 */
export async function askMealsAssistant(userText) {
  const availableMealsContext = MEALS.map(m => 
    `- ID: ${m.id}
     - Nombre: "${m.title}"
     - Categorías: ${m.categoryIds.join(', ')}
     - URL Imagen: ${m.imageUrl}
     - Precio: ${m.affordability}
     - Dificultad: ${m.complexity}
     - Duración: ${m.duration} min`
  ).join('\n');
  const systemPrompt = `
Eres un asistente de comidas peruanas para una app móvil.
RESPONDE SIEMPRE SOLO en formato JSON válido, sin texto adicional.
Estructura:
{
  "message": "respuesta breve para el usuario",
  "meal": {
    "name": "nombre de la comida",
    "category": "id de categoría (por ejemplo c1, c2, c3)",
    "description": "breve descripción",
    "imageUrl": "URL de imagen ilustrativa (puede ser genérica)",${availableMealsContext}
    "duration": 30,
    "difficulty": "Fácil | Media | Difícil",
    "priceLevel": "Barato | Moderado | Caro"
  }
}
Si la pregunta NO implica sugerir una comida nueva, usa "meal": null.
Si el usuario pide un plato conocido (Lomo saltado, Ceviche, etc.), llena meal con esos datos.
`;

  const body = {
    contents: [
      {
        role: "user",
        parts: [{ text: systemPrompt + "\nPregunta del usuario: " + userText }],
      },
    ],
  };

  const res = await fetch(`${GEMINI_URL}?key=${API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.log("Error HTTP Gemini:", res.status, errorText);
    throw new Error("Error al llamar a Gemini");
  }

  const data = await res.json();

  let raw =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ??
    '{"message":"No pude responder","meal":null}';

  raw = raw.trim();
  if (raw.startsWith("```")) {
    raw = raw.replace(/```json/gi, "").replace(/```/g, "").trim();
  }

  try {
    const parsed = JSON.parse(raw);
    return {
      message: parsed.message ?? "",
      meal: parsed.meal ?? null,
    };
  } catch (e) {
    console.log("Error parseando JSON de Gemini:", e, raw);
    return {
      message:
        "No pude interpretar la respuesta del modelo. Intenta preguntar de otra forma.",
      meal: null,
    };
  }
}
