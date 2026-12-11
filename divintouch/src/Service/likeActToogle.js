import { createAsyncThunk } from "@reduxjs/toolkit";
import { BASE_URL } from "@/api/baseUrl";
import axios from "axios";

const likeActToggle = createAsyncThunk("wishlist/actlikeToggle",
    async (id, { getState, rejectWithValue, signal }) => {
        const userId = getState().authData.register?.id;
        if (userId === undefined || userId === null) {
            return rejectWithValue("You must be logged in to update wishlist")
        }
        try {
            const isRecordExist = await axios.get(`${BASE_URL}wishList?userId=${userId}&productId=${id}`,
                { signal }
            );
            if (isRecordExist.data.length > 0) {
                await axios.delete(`${BASE_URL}wishList/${isRecordExist.data[0].id}`,
                    { signal }
                );
                return { operation: "remove", id }
            } else {
                await axios.post(`${BASE_URL}wishList`, { userId: String(userId), productId: id },
                    { signal });
                return { operation: "add", id }
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                return rejectWithValue(error.response?.data?.message || error.message)
            } else {
                return rejectWithValue("An unexpected token")
            }
        }
    }

)

export default likeActToggle;

