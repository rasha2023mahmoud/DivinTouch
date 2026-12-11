import { createSlice } from "@reduxjs/toolkit";
import wishListApi from "@/Service/wishListApi";
import likeActToggle from "@/Service/likeActToogle";
import { logOut } from "./authSlice";

const initialState = {
    itemsId: [],
    products: [],
    error: null,
    loading: "idle",
};

const wishListSlice = createSlice({
    name: "wishList",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(likeActToggle.pending, (state) => {
                state.error = null;
            })
            .addCase(likeActToggle.fulfilled, (state, action) => {
                const { operation, id } = action.payload;
                if (
                    operation === "add" &&
                    !state.itemsId.some((itemId) => String(itemId) === String(id))
                ) {
                    state.itemsId.push(id);
                } else if (operation === "remove") {
                    state.itemsId = state.itemsId.filter(
                        (itemId) => String(itemId) !== String(id)
                    );
                    state.products = state.products.filter(
                        (product) => String(product.id) !== String(id)
                    );
                }
            })
            .addCase(likeActToggle.rejected, (state, action) => {
                state.error =
                    typeof action.payload === "string"
                        ? action.payload
                        : action.error.message ?? "Failed to update wishlist";
            })
            .addCase(wishListApi.pending, (state) => {
                state.error = null;
                state.loading = "pending";
            })
            .addCase(wishListApi.fulfilled, (state, action) => {
                state.loading = "succeeded";
                state.itemsId = action.payload.ids;
                state.products = action.payload.products;
                state.error = null;
            })
            .addCase(wishListApi.rejected, (state, action) => {
                state.loading = "failed";
                state.error =
                    typeof action.payload === "string"
                        ? action.payload
                        : action.error.message ?? "Failed to load wishlist";
            })
            .addCase(logOut, () => initialState);
    },
});

export default wishListSlice.reducer;