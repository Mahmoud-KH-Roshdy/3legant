"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import { useProducts } from "../hooks/useProducts";
import { ProductBase } from "../types/productsTypes";

export default function NewArrivals() {
    const {
        data: products = [],
        isLoading,
        isError,
    } = useProducts({ onlyNewArrivals: true });

    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [scrollProgress, setScrollProgress] = useState(0.25);

    const handleScroll = () => {
        const el = scrollContainerRef.current;
        if (!el) return;

        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll <= 0) {
            setScrollProgress(1);
            return;
        }

        const ratio = el.scrollLeft / maxScroll;
        setScrollProgress(0.25 + ratio * 0.75);
    };

    const handleAddToCart = (product: ProductBase) => {
        console.log("Added to cart:", product.id);
    };

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-end justify-between mb-8">
                <h2 className="text-3xl sm:text-[40px] font-medium leading-tight tracking-tight text-neutral-07">
                    New <br /> Arrivals
                </h2>
                <Link
                    href="/shop"
                    className="hidden md:inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-neutral-07 border-b border-neutral-07 pb-1 hover:opacity-70 transition-opacity"
                >
                    More Products &rarr;
                </Link>
            </div>
            {isLoading && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                    {Array.from({ length: 5 }).map((_, idx) => (
                        <div key={idx} className="flex flex-col gap-3 animate-pulse">
                            <div className="bg-neutral-02 aspect-4/5 w-full" />
                            <div className="h-3 w-20 bg-neutral-02 rounded" />
                            <div className="h-4 w-3/4 bg-neutral-02 rounded" />
                            <div className="h-4 w-1/2 bg-neutral-02 rounded" />
                        </div>
                    ))}
                </div>
            )}

            {isError && (
                <p className="text-sm text-red-600 py-6">
                    Error in New Arrivals.
                </p>
            )}
            {!isLoading && !isError && (
                <>
                    <div
                        ref={scrollContainerRef}
                        onScroll={handleScroll}
                        className="
              flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3
              [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-width:none
              md:grid md:grid-cols-3 lg:grid-cols-5 md:gap-6 md:overflow-visible md:pb-0
            "
                    >
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="w-[62%] sm:w-[45%] shrink-0 snap-start md:w-auto md:shrink"
                            >
                                <ProductCard product={product} onAddToCart={handleAddToCart} />
                            </div>
                        ))}
                    </div>

                    {products.length > 0 && (
                        <div className="mt-4 h-0.5 w-full bg-neutral-03 rounded-full overflow-hidden md:hidden">
                            <div
                                className="h-full bg-neutral-07 transition-all duration-150 ease-out"
                                style={{
                                    width: `${Math.min(100, Math.max(25, scrollProgress * 100))}%`,
                                }}
                            />
                        </div>
                    )}
                </>
            )}

            <div className="mt-6 md:hidden">
                <Link
                    href="/shop"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-07 border-b border-neutral-07 pb-1 hover:opacity-70 transition-opacity"
                >
                    More Products &rarr;
                </Link>
            </div>
        </section>
    );
}