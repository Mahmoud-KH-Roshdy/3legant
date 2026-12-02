"use client";
import Herobanner from "@/src/feat/products/components/Herobanner";
import ProductListing from "@/src/feat/products/components/ProductListing";
export default function ShopPage() {

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-20 space-y-10 sm:space-y-12">
            {/* 1. Shop Page Hero Banner */}
            <Herobanner />
            {/* 2. Sidebar + Products Grid */}
            <ProductListing />
        </main>
    );
}