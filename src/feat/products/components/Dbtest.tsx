import { db } from "@/src/lib/firebase";
import { collection, doc, getDocs, writeBatch } from "firebase/firestore";

export interface ProductSeedItem {
    id: string;
    title: string;
    description: string;
    category: string;
    price: number;
    oldPrice?: number;
    discountText?: string;
    isNew?: boolean;
    rating: number;
    image: string;
}

export const PRODUCTS_SEED: ProductSeedItem[] = [
    {
        id: "loveseat-sofa",
        title: "Loveseat Sofa",
        description:
            "Compact two-seater sofa with soft fabric upholstery and supportive cushions, ideal for apartments and cozy living rooms.",
        category: "living-room",
        price: 299.99,
        oldPrice: 399.99,
        discountText: "-25%",
        isNew: true,
        rating: 4.8,
        image: "/products/sofa.png",
    },
    {
        id: "luxury-sofa",
        title: "Luxury Sofa",
        description:
            "Tufted accent sofa with refined legs and generous seating depth designed to anchor modern interiors.",
        category: "furnishings",
        price: 399.99,
        oldPrice: 549.99,
        discountText: "-27%",
        isNew: true,
        rating: 4.9,
        image: "/products/luxury-sofa.png",
    },
    {
        id: "table-lamp",
        title: "Table Lamp",
        description:
            "Minimalist sculptural table lamp casting a warm, glare-free glow for sideboards, desks, and nightstands.",
        category: "lighting",
        price: 79.99,
        oldPrice: 110,
        discountText: "-27%",
        isNew: true,
        rating: 4.6,
        image: "/products/lamp-1.png",
    },
    {
        id: "white-drawer-unit",
        title: "White Drawer Unit",
        description:
            "Clean multi-drawer storage cabinet with smooth-gliding compartments for organizing clothes, files, or home essentials.",
        category: "furnishings",
        price: 189.99,
        oldPrice: 240,
        discountText: "-21%",
        isNew: true,
        rating: 4.7,
        image: "/products/white-drawer-unit.png",
    },
    {
        id: "black-tray-table",
        title: "Black Tray Table",
        description:
            "Matte black side table with a lift-off tray top for serving snacks, drinks, or keeping daily items within reach.",
        category: "living-room",
        price: 129.99,
        oldPrice: 199.99,
        discountText: "-35%",
        isNew: true,
        rating: 4.9,
        image: "/products/tray-table.png",
    },
    {
        id: "tripod-floor-lamp",
        title: "Lamp",
        description:
            "Tall tripod floor lamp combining warm wood legs with a neutral shade to brighten corners effortlessly.",
        category: "lighting",
        price: 159.99,
        oldPrice: 220,
        discountText: "-27%",
        isNew: true,
        rating: 4.8,
        image: "/products/tripod-lamp.png",
    },
    {
        id: "light-beige-pillow",
        title: "Light Beige Pillow",
        description:
            "Plush woven throw pillow in a versatile neutral tone that adds softness and texture to sofas or beds.",
        category: "living-room",
        price: 29.99,
        oldPrice: 45,
        discountText: "-33%",
        isNew: true,
        rating: 4.5,
        image: "/products/beige-pillow.png",
    },
    {
        id: "glass-table-lamp",
        title: "Glass Table Lamp",
        description:
            "Ribbed glass accent lamp paired with a brushed brass base for warm bedside or console illumination.",
        category: "lighting",
        price: 89.99,
        oldPrice: 130,
        discountText: "-31%",
        isNew: true,
        rating: 4.8,
        image: "/products/lamp-2.png",
    },
    {
        id: "bamboo-basket",
        title: "Bamboo Basket",
        description:
            "Handwoven natural bamboo basket suitable for kitchen storage, pantry items, or everyday tabletop organization.",
        category: "kitchen",
        price: 24.99,
        oldPrice: 50,
        discountText: "-50%",
        isNew: true,
        rating: 5,
        image: "/products/basket.png",
    },
];

export async function resetAndSeedProducts(): Promise<void> {
    const colRef = collection(db, "products");
    const snapshot = await getDocs(colRef);

    const batch = writeBatch(db);

    snapshot.docs.forEach((document) => {
        batch.delete(document.ref);
    });

    PRODUCTS_SEED.forEach((product) => {
        const { id, ...data } = product;
        batch.set(doc(colRef, id), data);
    });

    await batch.commit();
}