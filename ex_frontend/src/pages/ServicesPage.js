import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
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

function ServicesPage() {
  const [services, setServices] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [newService, setNewService] = useState({
    service: "",
    description: "",
    prix: "",
  });
  const [editService, setEditService] = useState(null);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/services")
      .then((res) => setServices(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleAddService = () => {
    axios
      .post("http://127.0.0.1:8000/api/services", newService)
      .then((res) => {
        setServices([...services, res.data]);
        setOpenAdd(false);
        setNewService({ service: "", description: "", prix: "" });
      })
      .catch((err) =>
        console.error(
          "Erreur lors de l’ajout :",
          err.response?.data || err.message,
        ),
      );
  };

  const handleDelete = (id) => {
    axios
      .delete(`http://127.0.0.1:8000/api/services/${id}`)
      .then(() => setServices(services.filter((s) => s.id !== id)))
      .catch((err) => console.error(err));
  };

  const handleEdit = (service) => {
    setEditService(service);
    setOpenEdit(true);
  };

  const handleUpdateService = () => {
    axios
      .put(`http://127.0.0.1:8000/api/services/${editService.id}`, editService)
      .then((res) => {
        setServices(services.map((s) => (s.id === res.data.id ? res.data : s)));
        setOpenEdit(false);
        setEditService(null);
      })
      .catch((err) =>
        console.error(
          "Erreur lors de la modification :",
          err.response?.data || err.message,
        ),
      );
  };

  const filteredServices = services.filter(
    (s) =>
      s.service?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.description?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <Paper elevation={4} sx={{ padding: 3 }}>
      <Typography
        variant="h5"
        sx={{ fontWeight: "bold", mb: 2, color: "#1976d2" }}
      >
        📋 Gestion des Services
      </Typography>

      <Typography variant="subtitle1" sx={{ mb: 2 }}>
        Définissez les services proposés
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <TextField
          label="🔍 Rechercher un service"
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ flex: 1, mr: 2 }}
        />
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#2e7d32;",
            "&:hover": { backgroundColor: "#119343" },
          }}
          onClick={() => setOpenAdd(true)}
        >
          + Ajouter un service
        </Button>
      </Box>

      <Table>
        <TableHead sx={{ backgroundColor: "#1976d2" }}>
          <TableRow>
            {["Service", "Description", "Prix (FCFA)", "Actions"].map((col) => (
              <TableCell key={col} sx={{ color: "white", fontWeight: "bold" }}>
                {col}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredServices.map((s) => (
            <TableRow key={s.id} hover>
              <TableCell>{s.service}</TableCell>
              <TableCell>{s.description}</TableCell>
              <TableCell>{s.prix}</TableCell>
              <TableCell>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <IconButton
                    color="priymar"
                    size="small"
                    onClick={() => handleEdit(s)}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    color="error"
                    size="small"
                    onClick={() => handleDelete(s.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Modal d’ajout */}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)} fullWidth>
        <DialogTitle>➕ Ajouter un service</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              label="Service"
              fullWidth
              variant="outlined"
              margin="normal"
              value={newService.service}
              onChange={(e) =>
                setNewService({ ...newService, service: e.target.value })
              }
            />
            <TextField
              label="Description"
              fullWidth
              variant="outlined"
              margin="normal"
              multiline
              rows={2}
              value={newService.description}
              onChange={(e) =>
                setNewService({ ...newService, description: e.target.value })
              }
            />
            <TextField
              label="Prix (FCFA)"
              fullWidth
              variant="outlined"
              margin="normal"
              value={newService.prix}
              onChange={(e) =>
                setNewService({ ...newService, prix: e.target.value })
              }
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAdd(false)}>Annuler</Button>
          <Button
            onClick={handleAddService}
            variant="contained"
            sx={{ backgroundColor: "#1976d2" }}
          >
            Ajouter
          </Button>
        </DialogActions>
      </Dialog>

      {/* Modal d’édition */}
      <Dialog open={openEdit} onClose={() => setOpenEdit(false)} fullWidth>
        <DialogTitle>✏️ Modifier un service</DialogTitle>
        <DialogContent>
          {editService && (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <TextField
                label="Service"
                fullWidth
                variant="outlined"
                margin="normal"
                value={editService.service}
                onChange={(e) =>
                  setEditService({ ...editService, service: e.target.value })
                }
              />
              <TextField
                label="Description"
                fullWidth
                variant="outlined"
                margin="normal"
                multiline
                rows={2}
                value={editService.description}
                onChange={(e) =>
                  setEditService({
                    ...editService,
                    description: e.target.value,
                  })
                }
              />
              <TextField
                label="Prix (FCFA)"
                fullWidth
                variant="outlined"
                margin="normal"
                value={editService.prix}
                onChange={(e) =>
                  setEditService({ ...editService, prix: e.target.value })
                }
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>Annuler</Button>
          <Button
            onClick={handleUpdateService}
            variant="contained"
            sx={{ backgroundColor: "#1976d2" }}
          >
            Modifier
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}

export default ServicesPage;
