"use client";
import ProductCard from "@/src/feat/products/components/ProductCard";
import ProductsGridSkeleton from "./ProductsGridSkeleton";
import ShopErrorState from "./ShopErrorState";
import { INITIAL_VISIBLE_COUNT, } from "../services/shopConfig";
import useShopFilters from "../hooks/useShopFilters";
import ProductsFiltersSidebar from "./ProductsFiltersSidebar";
import MobileFilterToggle from "./MobileFilterToggle";
export default function ProductListing() {
    const {
        selectedCategory,
        selectedPriceId,
        sortBy,
        isMobileFilterOpen,
        isLoading,
        isError,
        activeCategoryLabel,
        filteredProducts,
        visibleProducts,
        hasMore,
        handleCategoryChange,
        handlePriceChange,
        handleSortChange,
        setIsMobileFilterOpen,
        handleAddToCart,
        setVisibleCount,
    } = useShopFilters();
    return (
        <div className="flex flex-col md:flex-row gap-8 lg:gap-10 items-start">
            <MobileFilterToggle
                isOpen={isMobileFilterOpen}
                setIsOpen={setIsMobileFilterOpen}
            />
            <ProductsFiltersSidebar
                selectedCategory={selectedCategory}
                selectedPriceId={selectedPriceId}
                isMobileFilterOpen={isMobileFilterOpen}
                filteredProductsCount={filteredProducts.length}
                onCategoryChange={handleCategoryChange}
                onPriceChange={handlePriceChange}
                onCloseMobileFilter={() => setIsMobileFilterOpen(false)}
            />
            <div className="flex-1 w-full">
                {/* شريط اسم الفئة و Sort by */}
                <div className="flex items-center justify-between gap-4 mb-6">
                    <h2 className="text-lg sm:text-xl font-semibold text-neutral-07">
                        {activeCategoryLabel}
                    </h2>

                    <select
                        aria-label="Sort products"
                        value={sortBy}
                        onChange={(e) => handleSortChange(e.target.value)}
                        className="text-sm font-medium text-neutral-07 bg-transparent border border-neutral-03 rounded px-3 py-1.5 focus:outline-none focus:border-neutral-07"
                    >
                        <option value="default">Sort by</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                    </select>
                </div>
                {/*  Loading*/}
                {isLoading && <ProductsGridSkeleton />}
                {/*  Error */}
                {isError && <ShopErrorState message=" There's an error " />}
                {/* شبكة المنتجات */}
                {!isLoading && !isError && (
                    <>
                        {visibleProducts.length === 0 ? (
                            <ShopErrorState message="مفيش منتجات مطابقة للفلاتر المختارة" />
                        ) : (
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                                {visibleProducts.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        onAddToCart={handleAddToCart}
                                    />
                                ))}
                            </div>
                        )}

                        {hasMore && (
                            <div className="mt-12 flex justify-center">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setVisibleCount((prev) => prev + INITIAL_VISIBLE_COUNT)
                                    }
                                    className="px-10 py-2.5 rounded-full border border-neutral-07 text-sm font-medium text-neutral-07 hover:bg-neutral-07 hover:text-white transition-colors"
                                >
                                    Show more
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>)
}
