interface MobileFilterToggleProps {
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function MobileFilterToggle({
    isOpen,
    setIsOpen,
}: MobileFilterToggleProps) {
    return (
        <div className="w-full md:hidden">
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)} aria-expanded={isOpen}
                aria-controls="shop-filters-sidebar"
                className="w-full flex items-center justify-between border border-neutral-04 rounded-lg px-4 py-2.5 text-sm font-semibold text-neutral-07 bg-white cursor-pointer"
            >
                <span>Filter</span>
                <span className="text-base leading-none">{isOpen ? "-" : "+"}</span>
            </button>
        </div>
    );
}