import { createSlice } from "@reduxjs/toolkit";

const expensesSlice = createSlice({
  name: "expenses",
  initialState: {
    list: [],
    editingExpense: null,
  },
  reducers: {
    addExpense(state, action) {
      state.list.push({ id: Date.now(), ...action.payload });
    },
    deleteExpense(state, action) {
      state.list = state.list.filter((e) => e.id !== action.payload);
    },
    setEditingExpense(state, action) {
      state.editingExpense = action.payload;
    },
    updateExpense(state, action) {
      const index = state.list.findIndex((e) => e.id === action.payload.id);
      if (index !== -1) state.list[index] = action.payload;
      state.editingExpense = null;
    },
  },
});

export const { addExpense, deleteExpense, setEditingExpense, updateExpense } =
  expensesSlice.actions;
export default expensesSlice.reducer;
