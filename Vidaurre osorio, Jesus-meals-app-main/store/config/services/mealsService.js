import { db } from "../store/config/firebaseConfig";
import { collection, addDoc } from "firebase/firestore";


export async function addMealToFirebase(meal) {
  const docRef = await addDoc(collection(db, "meals"), {
    title: meal.name,
    categoryId: meal.category,      
    description: meal.description,
    imageUrl: meal.imageUrl,
    duration: meal.duration,
    difficulty: meal.difficulty,
    priceLevel: meal.priceLevel,
    createdAt: new Date().toISOString(),
  });

  return docRef.id;
}
