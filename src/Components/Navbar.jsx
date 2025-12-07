import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Pavan Expense Tracker
        </Typography>
        <Box>
          <Button color="inherit" component={Link} to="/">
            Add Expense
          </Button>
          <Button color="inherit" component={Link} to="/expenses">
            All Expenses
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
