import Link from "next/link";

export default function ProductNotFound() {
    return (
        <div className="py-16 text-center space-y-4">
            <p className="text-lg font-medium text-neutral-07">The product does not exist.</p>
            <Link
                href="/shop"
                className="inline-block px-6 py-2.5 rounded-lg bg-neutral-07 text-white text-sm font-medium"
            >
            return to shop
            </Link>
        </div>
    )
}
