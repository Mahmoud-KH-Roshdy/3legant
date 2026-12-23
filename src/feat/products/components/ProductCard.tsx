"use client";
import Image from "next/image";
import Link from "next/link";
import { RatingStars } from "./RatingStars";

export interface ProductItem {
    id: string;
    title: string;
    price: number;
    oldPrice?: number;
    image: string;
    rating?: number;
    isNew?: boolean;
    discountText?: string;
    description: string
    category: string;
}

interface ProductCardProps {
    product: ProductItem;
    onAddToCart?: (product: ProductItem) => void;
}


export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
    const safePrice = Number(product.price ?? 0);
    const safeOldPrice =
        product.oldPrice !== undefined ? Number(product.oldPrice) : undefined;
    return (
        <div
            className="group flex flex-col gap-3 select-none"
        >
            <Link href={`/shop/${product.id}`} className="block">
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

                </div>

                <div className="flex flex-col gap-1 pt-2">
                    <RatingStars rating={product.rating ?? 0} sizeClassName="text-lg" />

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
            </Link>
        </div >
    );
}