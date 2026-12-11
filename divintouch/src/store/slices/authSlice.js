import registerApi from "@/Service/registerApi";
import apiLogIn from "@/Service/logInApi";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    loading: 'idle',
    error: null,
    accessToken: null,
    register: null
}

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        // مسح اي رسالة خطأ سابقة اثناء تسجيل الدخول او عمل حساب جديد 
        resetUi: (state) => {
            state.loading = 'idle';
            state.error = null
        },
        // تسجيل خروج
        logOut: (state) => {
            state.loading = 'idle';
            state.error = null;
            state.accessToken = null;
            state.register = null;
        }
    },
    extraReducers: (builder) => {
        // registerApi
        builder.addCase(registerApi.pending, (state) => {
            state.loading = "pending";
            state.error = null
        });
        builder.addCase(registerApi.fulfilled, (state, action) => {
            state.loading = 'succeeded';
            state.error = null;
            state.register = action.payload;
        });
        builder.addCase(registerApi.rejected, (state, action) => {
            state.loading = 'failed';
            state.error = 'failed';
            if (typeof action.payload === 'string') {
                state.error = action.payload
            }
        })
        // apiLogIn
        builder.addCase(apiLogIn.pending, (state) => {
            state.loading = "pending";
            state.error = null;
        });
        builder.addCase(apiLogIn.fulfilled, (state, action) => {
            state.loading = "succeeded";
            state.error = null;
            // save token after log in 
            state.accessToken = action.payload?.accessToken ?? null;
            state.register = action.payload?.register ?? null;
        });
        builder.addCase(apiLogIn.rejected, (state, action) => {
            state.loading = "failed";
            state.error = typeof action.payload === "string"
                ? action.payload
                : action.error.message ?? "Login failed";
        });
    }
});


export default authSlice.reducer;
export const { logOut, resetUi } = authSlice.actions;