import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    fetchCategoryData as loadCategoryData,   //تغيير الاسم هنا مجرد تنظيم، مش شرط تقني.
    fetchFilterOptions as loadFilterOptions,
} from "@/Service/categoryAndFiltersPage";

export const fetchCategoryData = createAsyncThunk(
    "category/fetchCategoryData",
    loadCategoryData,
    {
        // Fetch once per category, while allowing navigation between category routes.
        condition: (categoryName, { getState }) => {
            const category = getState().category;
            const alreadyLoadedForPrefix =
                category?.categoryState === "succeeded" &&
                Array.isArray(category.products) &&
                category.products.length > 0 &&
                category.loadedPrefix === (categoryName ?? null);
            return category?.categoryState !== "loading" && !alreadyLoadedForPrefix;
        },
    },
);

export const fetchFilterOptions = createAsyncThunk(
    "category/fetchFilterOptions",
    loadFilterOptions,
);

const initialState = {
    categoryData: [],  //لتصنيف  للمنتجات على حسب طبيعة كل كاتيجوري 
    products: [], // جمع كل المنتجات اللي في كل الكاتيجوري مع بعض 
    categoryState: 'idle',
    categoryError: null,
    loadedPrefix: null,

    // filterOptions: [],
    // filterStatus: 'idle',
    // filterError: null
    filterOptions: {
        Categories: [],
        SkinTypes: [],
        ProductTypes: [],
        Price: [],
    },

    filterStatus: "idle",
    filterError: null,

};


// categoryPage slice
const categorySlice = createSlice({
    name: 'category',
    initialState,
    // لضمان عدم تكرار الطلب في الريدوكس عند التنقل بين الصفحات 
    reducers: {
        resetCategoryState: (state) => { //لتفريغ حالة الطلب في ريدوكس عند التنقل بين الصفحات، بحيث لو رجعنا للصفحة تاني نقدر نعمل طلب جديد.
            state.categoryState = 'idle';
            state.categoryError = null;
            state.categoryData = [];
            state.products = [];
            state.loadedPrefix = null;
        }
    },
    // category status
    extraReducers: (builder) => {
        builder.addCase(fetchCategoryData.pending, (state) => {
            state.categoryState = 'loading';
            state.categoryError = null
        });
        builder.addCase(fetchCategoryData.fulfilled, (state, action) => {
            state.categoryState = 'succeeded';
            state.categoryData = action.payload.categoryData ?? []; //لأن Service بترجع:state.categoryData = action.payload.categoryData; لان الاند بونيت بترجع: return { categoryData };
            state.products = action.payload.categoryData ?? [];
            state.loadedPrefix = action.meta.arg ?? null;
            state.categoryError = null
        });
        builder.addCase(fetchCategoryData.rejected, (state, action) => {
            state.categoryState = 'failed';
            state.categoryError = action.error.message || "Failed to load category data";
        });
        // filter status
        builder.addCase(fetchFilterOptions.pending, (state) => {
            state.filterStatus = 'loading';
            state.filterError = null
        });
        builder.addCase(fetchFilterOptions.fulfilled, (state, action) => {
            state.filterStatus = 'succeeded';
            state.filterOptions = action.payload.filterOptions ?? [];
            state.filterError = null
        });
        builder.addCase(fetchFilterOptions.rejected, (state, action) => {
            state.filterStatus = 'failed';
            state.filterError = action.error.message || "Failed to load filter options";
        });

    }
});

export const { resetCategoryState } = categorySlice.actions;

export default categorySlice.reducer;