// store/services/firestoreMeals.js
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../config/firebaseConfig";

// Guarda una comida en la colección "meals" y devuelve el id del documento
export async function saveMealToFirestore(meal) {
  // Por seguridad, crea un objeto limpio (para que no reviente si falta algo)
  const mealData = {
    name: meal.name ?? "",
    category: meal.category ?? "c1",
    description: meal.description ?? "",
    imageUrl: meal.imageUrl ?? "",
    duration: meal.duration ?? 0,
    difficulty: meal.difficulty ?? "",
    priceLevel: meal.priceLevel ?? "",
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, "meals"), mealData);
  return docRef.id; // lo usamos para mostrar el id en el chat
}
