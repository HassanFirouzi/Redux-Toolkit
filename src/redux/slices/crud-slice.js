import { createSlice } from "@reduxjs/toolkit";
import { INITIAL_TASKS } from "../../utils/constants";

const crudeSlice = createSlice({
  name: "crud",
  initialState: { tasks: INITIAL_TASKS },
  reducers: {
    createTask: (state, action) => {
      // kaydedilecek task'e id ekle
      action.payload.id = new Date().getTime();

      // task'i diziye ekle
      state.tasks.push(action.payload);

      // state.tasks.splice(0, 0, action.payload); (splice ile ekleme)
    },

    deleteTask: (state, action) => {
      // silinecek elemanın sırasını bul
      const index = state.tasks.findIndex((i) => i.id === action.payload);

      // task'i diziden kaldır
      state.tasks.splice(index, 1);
    },

    updateTask: (state, action) => {
      // silinecek elamanın sırasını bul
      const index = state.tasks.findIndex((item) => item.id === action.payload.id);

      // tasks dizisini güncelle
      state.tasks.splice(index, 1, action.payload);
    },
  },
});

export const { createTask, deleteTask, updateTask } = crudeSlice.actions;

export default crudeSlice.reducer;
