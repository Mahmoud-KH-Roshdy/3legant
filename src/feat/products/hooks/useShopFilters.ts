import { useMemo, useState } from "react";
import { CATEGORIES, INITIAL_VISIBLE_COUNT, PRICE_RANGES } from "../services/shopConfig";
import { ProductItem } from "../components/ProductCard";
import { useProducts } from "./useProducts";

function useShopFilters() {
    const [selectedCategory, setSelectedCategory] = useState<string>("all");
    const [selectedPriceId, setSelectedPriceId] = useState<string>("all");
    const [sortBy, setSortBy] = useState<string>("default");
    const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

    const {
        data: products = [],
        isLoading,
        isError,
    } = useProducts({ category: selectedCategory });

    const activeCategoryLabel =
        CATEGORIES.find((category) => category.value === selectedCategory)?.label ??
        "All Rooms";

    const filteredProducts = useMemo(() => {
        const selectedRange =
            PRICE_RANGES.find((range) => range.id === selectedPriceId) ?? PRICE_RANGES[0];

        const productsByPrice = products.filter((item) => {
            const price = Number(item.price ?? 0);
            return price >= selectedRange.min && price <= selectedRange.max;
        });

        if (sortBy === "price-asc") {
            return [...productsByPrice].sort((a, b) => Number(a.price) - Number(b.price));
        }

        if (sortBy === "price-desc") {
            return [...productsByPrice].sort((a, b) => Number(b.price) - Number(a.price));
        }

        return productsByPrice;
    }, [products, selectedPriceId, sortBy]);

    const handleCategoryChange = (value: string) => {
        setSelectedCategory(value);
        setVisibleCount(INITIAL_VISIBLE_COUNT);
        setIsMobileFilterOpen(false);
    };

    const handlePriceChange = (id: string) => {
        setSelectedPriceId((prev) => (prev === id ? "all" : id));
        setVisibleCount(INITIAL_VISIBLE_COUNT);
    };

    const handleSortChange = (value: string) => {
        setSortBy(value);
        setVisibleCount(INITIAL_VISIBLE_COUNT);
    };

    const handleShowMore = () => {
        setVisibleCount((prev) => prev + INITIAL_VISIBLE_COUNT);
    };

    const toggleMobileFilter = () => {
        setIsMobileFilterOpen((prev) => !prev);
    };

    const handleAddToCart = (product: ProductItem) => {
        console.log("Added to cart:", product.id);
    };

    const visibleProducts = filteredProducts.slice(0, visibleCount);
    const hasMore = visibleCount < filteredProducts.length;

    return {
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
        handleShowMore,
        toggleMobileFilter,
        setIsMobileFilterOpen,
        handleAddToCart,
        visibleCount,
        setVisibleCount,
    };
}

export default useShopFilters;