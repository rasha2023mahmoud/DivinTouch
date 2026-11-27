import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchHomeData } from "@/Service/homeApi"

const getHomeContent = createAsyncThunk('/home/getHomeContent',
    async (_, { rejectWithValue }) => {
        try {
            return await fetchHomeData()
        } catch (error) {
            return rejectWithValue(error.message || "Cannot loading data")
        }
    })

const homeSlice = createSlice({
    name: "home",
    initialState: {
        heroBanner: [],
        categories: [],
        productDetails: [],
        chooseYourLook: [],
        discoverOurCraft: [],
        discoverReviwes: "all",
        followUs: [],
        selectedCategory: 'all',
        status: 'idle',
        error: null
    },
    reducers: {
        setSelectedCategory(state, action) {
            state.selectedCategory = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getHomeContent.pending, (state) => {
            state.status = 'loading',
                state.error = null
        });
        builder.addCase(getHomeContent.fulfilled, (state, action) => {
            state.status = 'succeeded',
                state.heroBanner = action.payload.heroBanner ?? [];
            state.categories = action.payload.categories ?? [];
            state.productDetails = action.payload.productDetails ?? [];
            state.chooseYourLook = action.payload.chooseYourLook ?? [];
            state.discoverOurCraft = action.payload.discoverOurCraft ?? [];
            state.discoverReviwes = action.payload.discoverReviwes ?? [];
            state.followUs = action.payload.followUs ?? [];
            state.error = null
        });
        builder.addCase(getHomeContent.rejected, (state, action) => {
            state.status = 'failed',
                state.error = action.payload
        });
    }
});

export { getHomeContent };
export const { setSelectedCategory } = homeSlice.actions;
export default homeSlice.reducer;


