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
                return { ids: [], products: [] };
            }

            const productIds = ids
                .map((id) => `id=${encodeURIComponent(String(id))}`)
                .join("&");
            const response = await axios.get(
                `${BASE_URL}productList?${productIds}`,
                { signal }
            );

            return {
                ids,
                products: response.data,
            };
        } catch (error) {
            if (axios.isAxiosError(error)) {
                return rejectWithValue(error.response?.data?.message || error.message);
            }

            return rejectWithValue(
                error instanceof Error ? error.message : "An unexpected error"
            );
        }
    }
);

export default wishListApi;