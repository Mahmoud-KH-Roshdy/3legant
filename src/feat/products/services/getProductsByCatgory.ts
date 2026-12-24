import { collection, getDocs, query, where, QueryConstraint } from "firebase/firestore";
import { db } from "@/src/lib/firebase";
import { ProductBase } from "../types/productsTypes";

interface GetProductsOptions {
    category?: string;
    onlyNewArrivals?: boolean;
}

export async function getProducts({
    category,
    onlyNewArrivals = false,
}: GetProductsOptions = {}): Promise<ProductBase[]> {
    const productsRef = collection(db, "products");
    const constraints: QueryConstraint[] = [];

    if (onlyNewArrivals) {
        constraints.push(where("isNew", "==", true));
    }

    if (category && category !== "all") {
        constraints.push(where("category", "==", category));
    }

    const q = constraints.length > 0 ? query(productsRef, ...constraints) : productsRef;
    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<ProductBase, "id">),
    }));
}