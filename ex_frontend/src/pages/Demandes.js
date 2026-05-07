import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Button,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Paper,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function DemandesPage() {
  const [demandes, setDemandes] = useState([]);
  const [formData, setFormData] = useState({
    reference: "",
    client: "",
    service: "",
  });
  const [statut, setStatut] = useState("En attente");
  const [editingId, setEditingId] = useState(null); // ✅ savoir si on modifie

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/demandes")
      .then((res) => setDemandes(res.data))
      .catch((err) => console.error(err));
  }, []);

  // ✅ Ajouter ou mettre à jour
  const handleSave = () => {
    const demandeData = { ...formData, statut };

    if (editingId) {
      // Modification
      axios
        .put(`http://127.0.0.1:8000/api/demandes/${editingId}`, demandeData)
        .then((res) => {
          setDemandes(demandes.map((d) => (d.id === editingId ? res.data : d)));
          resetForm();
        })
        .catch((err) => console.error(err));
    } else {
      // Ajout
      axios
        .post("http://127.0.0.1:8000/api/demandes", demandeData)
        .then((res) => {
          setDemandes([...demandes, res.data]);
          resetForm();
        })
        .catch((err) => console.error(err));
    }
  };

  // ✅ Supprimer
  const handleDelete = (id) => {
    axios
      .delete(`http://127.0.0.1:8000/api/demandes/${id}`)
      .then(() => setDemandes(demandes.filter((d) => d.id !== id)))
      .catch((err) => console.error(err));
  };

  // ✅ Préparer modification
  const handleEdit = (demande) => {
    setFormData({
      reference: demande.reference,
      client: demande.client,
      service: demande.service,
    });
    setStatut(demande.statut);
    setEditingId(demande.id);
  };

  // ✅ Cycle statut
  const cycleStatut = () => {
    const options = ["En attente", "Validée", "En cours", "Refusée"];
    const currentIndex = options.indexOf(statut);
    const nextIndex = (currentIndex + 1) % options.length;
    setStatut(options[nextIndex]);
  };

  const getStatutColor = (value) => {
    switch (value) {
      case "En attente":
        return "#fbc02d";
      case "Validée":
        return "#2e7d32";
      case "En cours":
        return "#1976d2";
      case "Refusée":
        return "#d32f2f";
      default:
        return "#1976d2";
    }
  };

  const resetForm = () => {
    setFormData({ reference: "", client: "", service: "" });
    setStatut("En attente");
    setEditingId(null);
  };

  return (
    <Box sx={{ display: "flex", gap: 3, p: 3, backgroundColor: "#f9f9f9" }}>
      {/* Tableau gauche */}
      <Paper sx={{ flex: 2, p: 2, borderRadius: "8px", boxShadow: 3 }}>
        <Typography
          variant="h5"
          sx={{ fontWeight: "bold", color: "#1976d2", mb: 2 }}
        >
          📋 Gestion des Demandes
        </Typography>
        <Table>
          <TableHead sx={{ backgroundColor: "#1976d2" }}>
            <TableRow>
              {["Référence", "Client", "Service", "Statut", "Actions"].map(
                (col) => (
                  <TableCell
                    key={col}
                    sx={{ color: "white", fontWeight: "bold" }}
                  >
                    {col}
                  </TableCell>
                ),
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {demandes.map((d) => (
              <TableRow key={d.id} hover>
                <TableCell>{d.reference}</TableCell>
                <TableCell>{d.client}</TableCell>
                <TableCell>{d.service}</TableCell>
                <TableCell
                  sx={{ color: getStatutColor(d.statut), fontWeight: "bold" }}
                >
                  {d.statut}
                </TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <IconButton
                      color="primary"
                      size="small"
                      onClick={() => handleEdit(d)}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      size="small"
                      onClick={() => handleDelete(d.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* Formulaire droite */}
      <Paper
        sx={{
          flex: 2,
          p: 2,
          borderRadius: "8px",
          boxShadow: 3,
          maxHeight: "500px", // ✅ hauteur fixe
          overflowY: "auto", // ✅ scroll vertical
        }}
      >
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", color: "#1976d2", mb: 2 }}
        >
          {editingId ? "✏️ Modifier la demande" : "➕ Ajouter une demande"}
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            label="Référence"
            variant="outlined"
            value={formData.reference}
            onChange={(e) =>
              setFormData({ ...formData, reference: e.target.value })
            }
          />
          <TextField
            label="Client"
            variant="outlined"
            value={formData.client}
            onChange={(e) =>
              setFormData({ ...formData, client: e.target.value })
            }
          />
          <TextField
            label="Service"
            variant="outlined"
            value={formData.service}
            onChange={(e) =>
              setFormData({ ...formData, service: e.target.value })
            }
          />

          {/* Bouton statut */}
          <Button
            variant="contained"
            sx={{
              backgroundColor: getStatutColor(statut),
              fontWeight: "bold",
              "&:hover": { opacity: 0.8 },
            }}
            onClick={cycleStatut}
          >
            Statut : {statut}
          </Button>

          {/* Boutons action */}
          <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
            <Button
              onClick={handleSave}
              variant="contained"
              sx={{
                backgroundColor: editingId ? "#1976d2" : "green",
                fontWeight: "bold",
              }}
            >
              {editingId ? "Mettre à jour" : "Ajouter"}
            </Button>
            <Button
              onClick={resetForm}
              variant="outlined"
              sx={{ color: "gray", borderColor: "gray" }}
            >
              Annuler
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}

export default DemandesPage;
