"use client";

import { useState } from "react";
import Link from "next/link";
import { useProducts } from "../hooks/useProducts";
import type { ProductItem } from "./ProductCard";
import { RatingStars } from "./RatingStars";
import ProductNotFound from "./ProductNotFound";
import ProductDetailsSkeleton from "./ProductDetailsSkeleton";
interface ProductDetailsProps {
    productId: string;
}

export default function ProductDetails({ productId }: ProductDetailsProps) {
    const { data: products = [], isLoading, isError } = useProducts({ category: "all" });
    const [quantity, setQuantity] = useState(1);

    const product: ProductItem | undefined = products.find(
        (item) => String(item.id) === String(productId)
    );

    if (isLoading) { return <ProductDetailsSkeleton />; }
    if (isError || !product) { return <ProductNotFound /> }

    const handleAddToCart = () => {
        console.log("Add to cart:", { id: product.id, title: product.title, quantity });
    };

    return (
        <div className="space-y-6">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-neutral-04">
                <Link href="/" className="hover:text-neutral-07">
                    Home
                </Link>
                <span>&gt;</span>
                <Link href="/shop" className="hover:text-neutral-07">
                    Shop
                </Link>
                {product.category && (
                    <>
                        <span>&gt;</span>
                        <span className="capitalize">{product.category}</span>
                    </>
                )}
                <span>&gt;</span>
                <span className="text-neutral-07 font-medium truncate">{product.title}</span>
            </nav>

            {/* Layout: Image + Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
                {/* Image */}
                <div className="relative aspect-square bg-neutral-02 rounded-lg overflow-hidden flex items-center justify-center">
                    {product.image ? (
                        <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <span className="text-sm text-neutral-04">No image</span>
                    )}
                </div>

                {/* Details */}
                <div className="space-y-5">
                    <RatingStars rating={product.rating ?? 0} sizeClassName="text-lg" />
                    <h1 className="text-2xl sm:text-3xl font-semibold text-neutral-07">
                        {product.title}
                    </h1>

                    {product.description && (
                        <p className="text-sm sm:text-base text-neutral-04 leading-relaxed">
                            {product.description}
                        </p>
                    )}

                    <div className="flex items-baseline gap-3 pt-1">
                        <span className="text-2xl font-semibold text-neutral-07">
                            ${Number(product.price ?? 0).toFixed(2)}
                        </span>
                    </div>

                    <hr className="border-neutral-03" />

                    {/* Quantity + Add to Cart */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <div className="flex items-center justify-between border border-neutral-04 rounded-lg px-3 py-2 sm:w-32">
                            <button
                                type="button"
                                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                className="text-lg font-medium text-neutral-07 cursor-pointer"
                                aria-label="Decrease quantity"
                            >
                                -
                            </button>
                            <span className="text-sm font-semibold text-neutral-07">{quantity}</span>
                            <button
                                type="button"
                                onClick={() => setQuantity((q) => q + 1)}
                                className="text-lg font-medium text-neutral-07 cursor-pointer"
                                aria-label="Increase quantity"
                            >
                                +
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={handleAddToCart}
                            className="flex-1 py-3 px-6 rounded-lg bg-neutral-07 text-white text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}