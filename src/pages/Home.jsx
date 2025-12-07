import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addExpense,
  updateExpense,
  setEditingExpense,
} from "../features/expensesSlice";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Paper, Typography, Box } from "@mui/material";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const editingExpense = useSelector((state) => state.expenses.editingExpense);

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (editingExpense) {
      setDescription(editingExpense.description);
      setAmount(editingExpense.amount);
      setDate(editingExpense.date);
    } else {
      setDescription("");
      setAmount("");
      setDate("");
    }
  }, [editingExpense]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return;

    if (editingExpense) {
      dispatch(
        updateExpense({
          id: editingExpense.id,
          description,
          amount: +amount,
          date,
        })
      );
    } else {
      dispatch(addExpense({ description, amount: +amount, date }));
    }
    navigate("/expenses");
  };

  return (
    <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        {editingExpense ? "Edit Expense" : "Add New Expense"}
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
        <TextField
          label="Description"
          fullWidth
          margin="normal"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <TextField
          label="Amount"
          type="number"
          fullWidth
          margin="normal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <TextField
          type="date"
          fullWidth
          margin="normal"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <Box sx={{ mt: 3, display: "flex", gap: 2 }}>
          <Button type="submit" variant="contained" size="large" fullWidth>
            {editingExpense ? "Update" : "Add"} Expense
          </Button>
          {editingExpense && (
            <Button
              variant="outlined"
              color="error"
              onClick={() => {
                dispatch(setEditingExpense(null));
                navigate("/");
              }}
            >
              Cancel
            </Button>
          )}
        </Box>
      </Box>
    </Paper>
  );
}
