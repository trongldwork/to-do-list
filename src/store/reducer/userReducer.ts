import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { User } from "../../types/User";
import { fetchUsers } from "../../api/user";

export const fetchUsersAsync = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
        const users = await fetchUsers();
        return users;
    } catch (error) {
        return rejectWithValue("Failed to fetch users");
    }
    }
);

const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [] as User[],
    loading: false,
    error: null as string | null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(fetchUsersAsync.pending, (state) => {
            state.loading = true;
            state.error = null;
        }
        )
        .addCase(fetchUsersAsync.fulfilled, (state, action) => {
            state.loading = false;
            state.users = action.payload;
        }
        )
        .addCase(fetchUsersAsync.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        }
        );
    },
});

export default userSlice.reducer;