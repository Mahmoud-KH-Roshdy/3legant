"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export interface ProductItem {
    id: string;
    title: string;
    price: number;
    oldPrice?: number;
    image: string;
    rating?: number;
    isNew?: boolean;
    discountText?: string;
}

interface ProductCardProps {
    product: ProductItem;
    onAddToCart?: (product: ProductItem) => void;
}

const HOLD_DURATION_MS = 450;

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
    const [isHoldActive, setIsHoldActive] = useState(false);
    const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const safeRating = Math.min(5, Math.max(0, Math.round(product.rating ?? 5)));
    const safePrice = Number(product.price ?? 0);
    const safeOldPrice =
        product.oldPrice !== undefined ? Number(product.oldPrice) : undefined;

    const clearHoldTimer = () => {
        if (holdTimerRef.current) {
            clearTimeout(holdTimerRef.current);
            holdTimerRef.current = null;
        }
    };

    const startHold = () => {
        clearHoldTimer();
        holdTimerRef.current = setTimeout(() => {
            setIsHoldActive(true);
        }, HOLD_DURATION_MS);
    };

    const cancelHold = () => {
        clearHoldTimer();
        setIsHoldActive(false);
    };

    useEffect(() => {
        return () => clearHoldTimer();
    }, []);

    return (
        <div
            onPointerDown={startHold}
            onPointerUp={cancelHold}
            onPointerCancel={cancelHold}
            onPointerLeave={cancelHold}
            onContextMenu={(e) => {
                if (isHoldActive) e.preventDefault();
            }}
            className="group flex flex-col gap-3 select-none"
        >
            <div className="relative bg-neutral-02 aspect-4/5 w-full overflow-hidden flex items-center justify-center p-4 sm:p-6">
                <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                    {product.isNew && (
                        <span className="bg-white text-neutral-07 text-[11px] font-bold uppercase px-3 py-0.5 rounded-sm shadow-xs">
                            NEW
                        </span>
                    )}
                    {product.discountText && (
                        <span className="bg-emerald-500 text-white text-[11px] font-bold px-3 py-0.5 rounded-sm">
                            {product.discountText}
                        </span>
                    )}
                </div>

                <button
                    type="button"
                    aria-label="Add to wishlist"
                    className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white flex items-center justify-center text-neutral-07 shadow-xs opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                    ♡
                </button>

                <div className="relative w-full h-full">
                    {product.image ? (
                        <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                            className="object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                    ) : null}
                </div>

                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart?.(product);
                        cancelHold();
                    }}
                    className={`
                        absolute bottom-3 left-3 right-3 z-10
                        bg-neutral-07 text-white text-xs sm:text-sm font-medium py-2 sm:py-2.5 rounded-lg
                        transition-all duration-200 cursor-pointer hover:bg-black
                        ${isHoldActive
                            ? "opacity-100 translate-y-0 pointer-events-auto"
                            : "opacity-0 translate-y-2 pointer-events-none"
                        }
                        md:opacity-0 md:translate-y-2 md:pointer-events-none
                        md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-hover:pointer-events-auto
                    `}
                >
                    Add to cart
                </button>
            </div>

            <div className="flex flex-col gap-1">
                <div
                    className="text-xs text-neutral-07 tracking-wider"
                    aria-label={`Rating ${safeRating} out of 5`}
                >
                    {"★".repeat(safeRating)}
                    {"☆".repeat(5 - safeRating)}
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-neutral-07 truncate">
                    {product.title}
                </h3>

                <div className="flex items-center gap-3 text-sm">
                    <span className="font-semibold text-neutral-07">
                        ${safePrice.toFixed(2)}
                    </span>
                    {safeOldPrice !== undefined && !Number.isNaN(safeOldPrice) && (
                        <span className="text-neutral-04 line-through">
                            ${safeOldPrice.toFixed(2)}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}