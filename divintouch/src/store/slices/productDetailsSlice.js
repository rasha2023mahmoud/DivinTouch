import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { FetchProductPageData as fetchProductsData } from "@/Service/productPageDetails";

export const fetchProductPageData = createAsyncThunk(
    "productDetails/fetch",
    fetchProductsData,
    {
        condition: (_, { getState }) => {
            const productDetails = getState().productDetails;
            const alreadyLoaded =
                productDetails?.productsDetailsState === "succeeded" &&
                productDetails.productsData.length > 0;
            return productDetails?.productsDetailsState !== "loading" && !alreadyLoaded;
        }
    }
)

const initialState = {
    productsDetailsState: 'idle',
    productsData: [],
    productsError: null
}

// product details slice
const productSlice = createSlice({
    name: 'productDetails',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchProductPageData.pending, (state) => {
            state.productsDetailsState = 'loading';
            state.productsError = null;
        });
        builder.addCase(fetchProductPageData.fulfilled, (state, action) => {
            state.productsDetailsState = 'succeeded';
            state.productsData = action.payload.pageDetailsData ?? [];
            state.productsError = null
        });
        builder.addCase(fetchProductPageData.rejected, (state, action) => {
            state.productsDetailsState = 'failed';
            state.productsError = action.payload ?? action.error.message;
        })
    }
});

export default productSlice.reducer;