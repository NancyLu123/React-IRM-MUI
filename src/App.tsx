import {
  Box,
  Paper,
  Grid,
  Typography,
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
  Stack
} from "@mui/material";
import { styled } from '@mui/material/styles';
import './App.sass'
const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#F4F8F9 ',
  width:'300px',
  height: '350px',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

function App() {

  return (
    <>
      <Box sx={{
        minHeight: "100vh",
        minWidth: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f7f8fa",
      }}>
        <Paper
          sx={{
            minWidth: "700px",
            minHeight: "400px",
            p: 4,
            borderRadius: 3,
            backgroundColor: "#dae6f7",
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
         }}
        >
          <Grid container spacing={4}>
            <Grid size={8}>
              <Item>size=8</Item>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </>
  )
}

export default App
