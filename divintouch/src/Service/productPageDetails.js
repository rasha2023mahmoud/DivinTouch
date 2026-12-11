import { BASE_URL } from "@/api/baseUrl";
const apiBaseUrl = BASE_URL.replace(/\/+$/, "");

export async function FetchProductPageData() {
    const response = await fetch(`${apiBaseUrl}/productDetails`);
    if (!response.ok) {
        throw new Error(
            `Faild to load product page details (${response.status} ${response.statusText})`
        )
    }

    const pageDetailsData = await response.json();
    return {
        pageDetailsData
    }
}