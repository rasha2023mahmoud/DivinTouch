import { BASE_URL } from "@/api/baseUrl";

const apiBaseUrl = BASE_URL.replace(/\/+$/, "");
// categoryPage endPoint 
export async function fetchCategoryData() {
    const response = await fetch(`${apiBaseUrl}/productList`);
    if (!response.ok) {
        throw new Error(
            `Failed to load category (${response.status} ${response.statusText})`
        )
    }

    const data = await response.json();
    const categoryData = Array.isArray(data)
        ? data
        : data?.productList ?? data?.categoryData;

    if (!Array.isArray(categoryData)) {
        throw new Error("Invalid product list response");
    }

    return { categoryData };
};

// filtersFile endPoint
export async function fetchFilterOptions() {
    try {
        const response = await fetch(`${apiBaseUrl}/filterOptions`);
        if (!response.ok) {
            throw new Error(
                `Failed to load filter options (${response.status} ${response.statusText})`
            );
        }

        const data = await response.json();
        const source = data?.filterOptions ?? data ?? {};
        const normalizeOptions = (options) =>
            (Array.isArray(options) ? options : []).map((option) =>
                typeof option === "string"
                    ? { label: option, value: option }
                    : { label: option.label ?? option.value ?? "", value: option.value ?? option.label ?? "" }
            );

        const priceRanges = Array.isArray(source.priceRanges) ? source.priceRanges : [];
        const minimumPrice = priceRanges.length
            ? Math.min(...priceRanges.map((range) => Number(range.min) || 0))
            : 0;
        const maximumPrice = priceRanges.length
            ? Math.max(...priceRanges.map((range) => Number(range.max) || 0))
            : 500;

        return {
            filterOptions: {
                Categories: normalizeOptions(source.categories ?? source.Categories),
                SkinTypes: normalizeOptions(source.skinTypes ?? source.SkinTypes),
                ProductTypes: normalizeOptions(source.productsTypes ?? source.productTypes ?? source.ProductTypes),
                Price: [minimumPrice, maximumPrice],
            },
        };
    } catch (error) {
        console.error("Network error or server unreachable:", error);
        throw error;
    }
};


