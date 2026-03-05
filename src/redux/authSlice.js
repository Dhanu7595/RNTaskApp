
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ username, password }) => {

    const response = await fetch(
      "https://apihrms.cdat.work/token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `grant_type=password&Username=${username}&Password=${password}&ApplicationType=APK`
      }
    )

    const data = await response.json()

    return data
  }
)

const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: null,
    loading: false,
    error: null
  },

  reducers: {},

  extraReducers: builder => {
    builder

      .addCase(loginUser.pending, state => {
        state.loading = true
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
      })

      .addCase(loginUser.rejected, state => {
        state.loading = false
        state.error = "Login Failed"
      })
  }
})

export default authSlice.reducer;