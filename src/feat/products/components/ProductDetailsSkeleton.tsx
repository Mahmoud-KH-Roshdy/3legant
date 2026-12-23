export default function ProductDetailsSkeleton() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 animate-pulse">
            <div className="aspect-square bg-neutral-02 rounded-lg" />
            <div className="space-y-4">
                <div className="h-7 w-2/3 bg-neutral-02 rounded" />
                <div className="h-5 w-1/3 bg-neutral-02 rounded" />
                <div className="h-24 w-full bg-neutral-02 rounded" />
            </div>
        </div>
    )
}
