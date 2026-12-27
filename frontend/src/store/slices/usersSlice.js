import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "@/lib/api";

export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const start = performance.now();
  const { data, status } = await api.get("api/v1/users/list");
  return {
    items: data,
    code: status,
    ms: Math.round(performance.now() - start),
  };
});

const usersSlice = createSlice({
  name: "users",
  initialState: { items: [], status: "idle", code: null, ms: null, count: 0 },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
        state.count += 1;
      })
      .addCase(fetchUsers.fulfilled, (state, { payload }) => {
        Object.assign(state, payload, { status: "succeeded" });
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default usersSlice.reducer;
