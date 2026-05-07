import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Avatar,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login", form);

      alert("Connexion réussie ✔");
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.message || "Erreur connexion ❌");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#ffffff", // fond blanc
      }}
    >
      <Paper elevation={6} sx={{ p: 4, width: 400, textAlign: "center" }}>
        {/* Icône en haut */}
        <Avatar sx={{ bgcolor: "#1976d2", mx: "auto", mb: 2 }}>
          <LockOutlinedIcon />
        </Avatar>

        <Typography
          variant="h5"
          gutterBottom
          sx={{ fontWeight: "bold", color: "#1976d2" }}
        >
          Connexion
        </Typography>

        <TextField
          label="Email"
          name="email"
          type="email"
          fullWidth
          margin="normal"
          value={form.email}
          onChange={handleChange}
        />

        <TextField
          label="Mot de passe"
          name="password"
          type="password"
          fullWidth
          margin="normal"
          value={form.password}
          onChange={handleChange}
        />

        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2, py: 1.5, fontWeight: "bold" }}
          onClick={handleLogin}
        >
          Se connecter
        </Button>

        <Typography variant="body2" sx={{ mt: 3 }}>
          Pas encore de compte ?
        </Typography>
        <Button
          variant="text"
          color="secondary"
          fullWidth
          sx={{ mt: 1 }}
          onClick={() => navigate("/register")}
        >
          S'inscrire
        </Button>
      </Paper>
    </Box>
  );
}

export default Login;
