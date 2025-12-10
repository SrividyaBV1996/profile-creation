import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profileFormValues: {}
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setProfileFormValues: (state, action) => {
      state.profileFormValues = action.payload;
    }
  },
});

export const {
  setProfileFormValues
} = profileSlice.actions;
export default profileSlice.reducer;
