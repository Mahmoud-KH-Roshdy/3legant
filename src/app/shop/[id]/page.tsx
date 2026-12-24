import { Suspense } from "react";
import ProductDetails from "@/src/feat/products/components/ProductDetails";
import ProductDetailsSkeleton from "@/src/feat/products/components/ProductDetailsSkeleton";

interface ProductPageProps {
    params: Promise<{ id: string }>;
}

async function ProductDetailsLoader({ params }: ProductPageProps) {
    const { id } = await params;
    return <ProductDetails productId={id} />;
}

export default function ProductPage({ params }: ProductPageProps) {
    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <Suspense fallback={<ProductDetailsSkeleton/>}>
                <ProductDetailsLoader params={params} />
            </Suspense>
        </main>
    );
}