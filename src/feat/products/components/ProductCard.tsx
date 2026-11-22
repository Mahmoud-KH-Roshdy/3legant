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

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
    return (
        <div className="group flex flex-col gap-3">
            <div className="relative bg-neutral-02 aspect-4/5 w-full overflow-hidden flex items-center justify-center p-6">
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
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                </div>
                <button
                    type="button"
                    onClick={() => onAddToCart?.(product)}
                    className="
            absolute bottom-3 left-3 right-3 z-10
            bg-neutral-07 text-white text-sm font-medium py-2.5 rounded-lg
            opacity-100 md:opacity-0 md:translate-y-2
            md:group-hover:opacity-100 md:group-hover:translate-y-0
            transition-all duration-200 cursor-pointer hover:bg-black
          "
                >
                    Add to cart
                </button>
            </div>
            <div className="flex flex-col gap-1">
                <div className="text-xs text-neutral-07 tracking-wider">
                    {"★".repeat(product.rating ?? 5)}
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-neutral-07 truncate">
                    {product.title}
                </h3>
                <div className="flex items-center gap-3 text-sm">
                    <span className="font-semibold text-neutral-07">
                        ${product.price.toFixed(2)}
                    </span>
                    {product.oldPrice !== undefined && (
                        <span className="text-neutral-04 line-through">
                            ${product.oldPrice.toFixed(2)}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}