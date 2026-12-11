import axios from "axios";
import { BASE_URL } from "@/api/baseUrl";
import { createAsyncThunk } from "@reduxjs/toolkit";

const apiLogIn = createAsyncThunk("auth/login",
    async (accountLogin, { rejectWithValue }) => {
        try {
            const response = await axios.post(`${BASE_URL}login`, accountLogin)
            return response.data
        } catch (error) {
            const message = axios.isAxiosError(error)
                ? error.response?.data?.message || error.message :
                error instanceof Error
                    ? error.message
                    : "login failed"
            return rejectWithValue(String(message))

        }
    })
export default apiLogIn;
