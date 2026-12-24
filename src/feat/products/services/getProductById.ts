import { doc, getDoc } from "firebase/firestore";
import { ProductBase } from "../types/productsTypes";
import { db } from "@/src/lib/firebase";


export async function getProductById(id: string): Promise<ProductBase | null> {
    const cleanId = id.trim();
    if (!cleanId) return null;

    const snap = await getDoc(doc(db, "products", cleanId));
    if (!snap.exists()) return null;

    const data = snap.data() as Omit<ProductBase, "id">;

    return {
        id: snap.id,
        ...data,
    };
}