
export default function ProductsGridSkeleton() {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="flex flex-col gap-3 animate-pulse">
                    <div className="bg-neutral-02 aspect-4/5 w-full" />
                    <div className="h-3 w-20 bg-neutral-02 rounded" />
                    <div className="h-4 w-3/4 bg-neutral-02 rounded" />
                    <div className="h-4 w-1/2 bg-neutral-02 rounded" />
                </div>
            ))}
        </div>)
}
