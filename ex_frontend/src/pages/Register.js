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
  InputAdornment,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    prenom: "",
    email: "",
    telephone: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://127.0.0.1:8000/api/register", form);
      alert("Inscription réussie !");
      navigate("/");
    } catch (error) {
      console.log(error.response);
      alert(error.response?.data?.message || "Erreur inscription");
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
      <Paper elevation={6} sx={{ p: 4, width: 450, textAlign: "center" }}>
        {/* Icône en haut */}
        <Avatar sx={{ bgcolor: "#1976d2", mx: "auto", mb: 2 }}>
          <LockOutlinedIcon />
        </Avatar>

        <Typography
          variant="h5"
          gutterBottom
          sx={{ fontWeight: "bold", color: "#1976d2" }}
        >
          Inscription
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Nom"
            name="name"
            fullWidth
            margin="normal"
            value={form.name}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="Prénom"
            name="prenom"
            fullWidth
            margin="normal"
            value={form.prenom}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="Email"
            name="email"
            type="email"
            fullWidth
            margin="normal"
            value={form.email}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="Téléphone"
            name="telephone"
            fullWidth
            margin="normal"
            value={form.telephone}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PhoneIcon />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="Mot de passe"
            name="password"
            type="password"
            fullWidth
            margin="normal"
            value={form.password}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockOutlinedIcon />
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 3, py: 1.5, fontWeight: "bold" }}
          >
            S'inscrire
          </Button>
        </form>

        <Typography variant="body2" sx={{ mt: 3 }}>
          Déjà un compte ?
        </Typography>
        <Button
          variant="text"
          color="secondary"
          fullWidth
          sx={{ mt: 1 }}
          onClick={() => navigate("/")}
        >
          Retour connexion
        </Button>
      </Paper>
    </Box>
  );
}

export default Register;
