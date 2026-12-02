import { CATEGORIES, PRICE_RANGES } from "../services/shopConfig";

interface ProductsFiltersSidebarProps {
    selectedCategory: string;
    selectedPriceId: string;
    isMobileFilterOpen: boolean;
    filteredProductsCount: number;
    onCategoryChange: (value: string) => void;
    onPriceChange: (id: string) => void;
    onCloseMobileFilter: () => void;
}

export default function ProductsFiltersSidebar({
    selectedCategory,
    selectedPriceId,
    isMobileFilterOpen,
    filteredProductsCount,
    onCategoryChange,
    onPriceChange,
    onCloseMobileFilter,
}: ProductsFiltersSidebarProps) {
    return (
        <aside
            id="shop-filters-sidebar"
            className={`${isMobileFilterOpen ? "block" : "hidden"
                } md:block w-full md:w-60 lg:w-64 shrink-0 space-y-8 border-b md:border-b-0 border-neutral-03 pb-6 md:pb-0`}
        >
            <div className="hidden md:flex items-center gap-2 text-neutral-07 font-semibold text-base">
                <span>Filter</span>
            </div>

            <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-07 mb-4">
                    Categories
                </h2>
                <ul className="space-y-2.5">
                    {CATEGORIES.map((category) => {
                        const isActive = selectedCategory === category.value;
                        return (
                            <li key={category.value}>
                                <button
                                    type="button"
                                    onClick={() => onCategoryChange(category.value)}
                                    className={`text-sm transition-colors text-left cursor-pointer ${isActive
                                            ? "text-neutral-07 font-semibold underline underline-offset-4"
                                            : "text-neutral-04 hover:text-neutral-07"
                                        }`}
                                >
                                    {category.label}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-07 mb-4">
                    Price
                </h2>
                <ul className="space-y-2.5">
                    {PRICE_RANGES.map((range) => {
                        const isChecked = selectedPriceId === range.id;
                        return (
                            <li key={range.id}>
                                <label className="flex items-center justify-between gap-3 text-sm cursor-pointer select-none">
                                    <span
                                        className={
                                            isChecked
                                                ? "text-neutral-07 font-semibold"
                                                : "text-neutral-04 hover:text-neutral-07"
                                        }
                                    >
                                        {range.label}
                                    </span>
                                    <input
                                        type="checkbox"
                                        checked={isChecked}
                                        onChange={() => onPriceChange(range.id)}
                                        className="h-4 w-4 rounded border-neutral-04 accent-neutral-07 cursor-pointer"
                                    />
                                </label>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {isMobileFilterOpen && (
                <div className="pt-2 md:hidden">
                    <button
                        type="button"
                        onClick={onCloseMobileFilter}
                        className="w-full py-2 rounded-lg bg-neutral-07 text-white text-sm font-medium cursor-pointer"
                    >
                        Show Results ({filteredProductsCount})
                    </button>
                </div>
            )}
        </aside>
    );
}