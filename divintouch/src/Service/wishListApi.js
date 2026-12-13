import { createAsyncThunk } from "@reduxjs/toolkit";
import { BASE_URL } from "@/api/baseUrl";
import axios from "axios";


const wishListApi = createAsyncThunk("wishlist/wishListApi",
    async (_, thunkApi) => {
        const { getState, rejectWithValue, signal } = thunkApi;
        const userId = getState().authData.register?.id;
        if (userId === undefined || userId === null) {
            return rejectWithValue("Unable to load wishlist for the current user");
        }

        try {
            const userWishList = await axios.get(
                `${BASE_URL}wishList?userId=${userId}`,
                { signal }
            );
            const ids = [...new Set(userWishList.data.map((item) => item.productId))];

            if (ids.length === 0) {
                return { ids: [], products: [], ownerId: userId };
            }

            const response = await axios.get(`${BASE_URL}productList`, { signal });
            const allProducts = Array.isArray(response.data)
                ? response.data
                : response.data?.productList ?? [];
            const wishlistIds = new Set(ids.map((id) => String(id)));
            const products = allProducts.filter((product) =>
                wishlistIds.has(String(product.id))
            );

            return {
                ids,
                products,
                ownerId: userId,
            };
        } catch (error) {
            if (axios.isAxiosError(error)) {
                return rejectWithValue(error.response?.data?.message || error.message);
            }

            return rejectWithValue(
                error instanceof Error ? error.message : "An unexpected error"
            );
        }
    },
    {
        condition: (_, { getState }) => {
            const state = getState();
            const userId = state.authData.register?.id;

            if (userId === undefined || userId === null) {
                return false;
            }

            if (state.wishList.loading === "pending") {
                return false;
            }

            return state.wishList.loading !== "succeeded"
                || state.wishList.ownerId !== String(userId);
        }
    }
);

export default wishListApi;