export const CATEGORIES = [
    { label: "All Rooms", value: "all" },
    { label: "Kitchen", value: "kitchen" },
    { label: "Furnishings", value: "furniture" },
    { label: "Ligth", value: "lighting" },
] as const;

export const PRICE_RANGES = [
    { id: "all", label: "All Price", min: 0, max: Infinity },
    { id: "0-99", label: "$0.00 - 99.99", min: 0, max: 99.99 },
    { id: "100-199", label: "$100.00 - 199.99", min: 100, max: 199.99 },
    { id: "200-299", label: "$200.00 - 299.99", min: 200, max: 299.99 },
    { id: "300-399", label: "$300.00 - 399.99", min: 300, max: 399.99 },
    { id: "400+", label: "$400.00+", min: 400, max: Infinity },
] as const;

export const INITIAL_VISIBLE_COUNT = 9;