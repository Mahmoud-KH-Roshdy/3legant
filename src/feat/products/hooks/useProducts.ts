"use client";

import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/getProductsByCatgory";

interface UseProductsOptions {
    category?: string;
    onlyNewArrivals?: boolean;
}

export function useProducts({
    category,
    onlyNewArrivals = false,
}: UseProductsOptions = {}) {
    return useQuery({
        queryKey: ["products", { category: category ?? "all", onlyNewArrivals }],
        queryFn: () => getProducts({ category, onlyNewArrivals }),
    });
}