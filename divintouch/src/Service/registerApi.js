import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { BASE_URL } from "@/api/baseUrl";

const registerApi = createAsyncThunk(
    "auth/register",
    async (accountData, { rejectWithValue }) => {
        try {
            const response = await axios.post(`${BASE_URL}register`, accountData);
            return response.data;
        } catch (error) {
            const message = axios.isAxiosError(error)
                ? error.response?.data?.message || error.message
                : error instanceof Error
                    ? error.message
                    : "Registration failed";
            return rejectWithValue(String(message));
        }
    }
);

export default registerApi;