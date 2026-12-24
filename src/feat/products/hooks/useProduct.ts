import { useQuery, useQueryClient } from "@tanstack/react-query";

import type { ProductBase } from "../types/productsTypes";
import { getProductById } from "../services/getProductById";

export function useProduct(productId: string) {
    const queryClient = useQueryClient();

    return useQuery({
        queryKey: ["products", productId],
        queryFn: () => getProductById(productId),
        enabled: Boolean(productId),
        initialData: () => {
            const cachedLists = queryClient.getQueriesData<ProductBase[]>({
                queryKey: ["products"],
            });

            for (const [, list] of cachedLists) {
                const match = list?.find((item) => item.id === productId);
                if (match) return match;
            }

            return undefined;
        },
        initialDataUpdatedAt: () =>
            queryClient.getQueryState(["products"])?.dataUpdatedAt,
    });
}