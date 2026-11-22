"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import ProductCard, { ProductItem } from "./ProductCard";

const mockProducts: ProductItem[] = [
    {
        id: "1",
        title: "Loveseat Sofa",
        price: 199.0,
        oldPrice: 400.0,
        image: "/products/sofa.png",
        rating: 5,
        isNew: true,
        discountText: "-50%",
    },
    {
        id: "2",
        title: "Table Lamp",
        price: 24.99,
        image: "/products/lamp-1.png",
        rating: 5,
        isNew: true,
        discountText: "-50%",
    },
    {
        id: "3",
        title: "Beige Table Lamp",
        price: 24.99,
        image: "/products/lamp-2.png",
        rating: 5,
        isNew: true,
        discountText: "-50%",
    },
    {
        id: "4",
        title: "Bamboo basket",
        price: 24.99,
        image: "/products/basket.png",
        rating: 5,
        isNew: true,
        discountText: "-50%",
    },
    {
        id: "5",
        title: "Toaster",
        price: 224.99,
        image: "/products/toaster.png",
        rating: 5,
        isNew: true,
        discountText: "-50%",
    },
];

export default function NewArrivals() {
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

    const handleAddToCart = (product: ProductItem) => {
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
            <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                className="
          flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3
          [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none
          md:grid md:grid-cols-3 lg:grid-cols-5 md:gap-6 md:overflow-visible md:pb-0
        "
            >
                {mockProducts.map((product) => (
                    <div
                        key={product.id}
                        className="w-[62%] sm:w-[45%] shrink-0 snap-start md:w-auto md:shrink"
                    >
                        <ProductCard product={product} onAddToCart={handleAddToCart} />
                    </div>
                ))}
            </div>
            <div className="mt-4 h-0.5 w-full bg-neutral-03 rounded-full overflow-hidden md:hidden">
                <div
                    className="h-full bg-neutral-07 transition-all duration-150 ease-out"
                    style={{ width: `${Math.min(100, Math.max(25, scrollProgress * 100))}%` }}
                />
            </div>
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