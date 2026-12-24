export interface ProductBase {
    id: string;
    title: string;
    price: number;
    oldPrice?: number;
    image: string;
    rating?: number;
    isNew?: boolean;
    discountText?: string;
    description: string;
    category: string;
}
