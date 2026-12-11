import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
    FLUSH,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
    REHYDRATE,
    persistReducer,
    persistStore,
} from "redux-persist";
import storage from "redux-persist/es/storage";
import homeReducer from "./slices/homeSlice";
import categoryReducer from "./slices/categoryAndFilterSlice";
import productDetailsReducer from "./slices/productDetailsSlice";
import registerReducer from "./slices/authSlice";
import wishListReducer from "./slices/wishListSlice"

const rootReducer = combineReducers({
    home: homeReducer,
    category: categoryReducer,
    productDetails: productDetailsReducer,
    authData: registerReducer,
    wishList: wishListReducer
});

const persistedReducer = persistReducer(
    { key: "root", storage },
    rootReducer
);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export const persistor = persistStore(store);

