import { BASE_URL } from "@/api/baseUrl";

const apiBaseUrl = BASE_URL.replace(/\/+$/, "");

export async function fetchHomeData() {
    const response = await fetch(`${apiBaseUrl}/home`);
    if (!response.ok) {
        throw new Error(
            `Failed to load home (${response.status} ${response.statusText})`
        );
    }

    const homeData = await response.json();

    return {
        heroBanner: homeData.heroBanner ?? [],
        categories: homeData.categories ?? [],
        productDetails: homeData.productDetails ?? [],
        chooseYourLook: homeData.chooseYourLook ?? [],
        discoverOurCraft: homeData.discoverOurCraft ?? [],
        discoverReviwes: homeData.discoverReviwes ?? [],
        followUs: homeData.followUs ?? [],
    };
}
