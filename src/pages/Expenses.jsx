import { useDispatch, useSelector } from "react-redux";
import { deleteExpense, setEditingExpense } from "../features/expensesSlice";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardActions,
  Button,
  Typography,
  Grid,
  Chip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function Expenses() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const expenses = useSelector((state) => state.expenses.list);

  if (expenses.length === 0) {
    return (
      <Typography variant="h5" align="center" sx={{ mt: 10, color: "gray" }}>
        No expenses
      </Typography>
    );
  }

  return (
    <>
      <Typography variant="h4" gutterBottom align="center" sx={{ mt: 4 }}>
        All Expenses
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {expenses.map((exp) => (
          <Grid item xs={12} sm={6} md={4} key={exp.id}>
            <Card elevation={3}>
              <CardContent>
                <Typography variant="h6" component="div">
                  {exp.description}
                </Typography>
                <Typography variant="h4" color="error" sx={{ my: 1 }}>
                  {exp.amount}-/
                </Typography>
                {exp.date && (
                  <Chip label={exp.date} size="small" color="primary" />
                )}
              </CardContent>
              <CardActions>
                <Button
                  startIcon={<EditIcon />}
                  variant="contained"
                  color="primary"
                  onClick={() => {
                    dispatch(setEditingExpense(exp));
                    navigate("/");
                  }}
                >
                  Edit
                </Button>
                <Button
                  startIcon={<DeleteIcon />}
                  variant="outlined"
                  onClick={() => dispatch(deleteExpense(exp.id))}
                >
                  Remove Bro
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
