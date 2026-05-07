import { useEffect, useState } from "react";
import axios from "axios";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

function ClientsPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [openEdit, setOpenEdit] = useState(false);
  const [openAdd, setOpenAdd] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [newUser, setNewUser] = useState({
    name: "",
    prenom: "",
    email: "",
    telephone: "",
    password: "",
  });

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredUsers = (users || []).filter((u) => {
    if (!u) return false;
    const fullName = ((u.name || "") + " " + (u.prenom || "")).toLowerCase();
    return fullName.includes(search.toLowerCase());
  });

  const handleDelete = (id) => {
    axios
      .delete(`http://127.0.0.1:8000/api/users/${id}`)
      .then(() => setUsers(users.filter((u) => u.id !== id)))
      .catch((err) => console.error(err));
  };

  const handleEdit = (user) => {
    setCurrentUser(user);
    setOpenEdit(true);
  };

  const handleUpdate = () => {
    axios
      .put(`http://127.0.0.1:8000/api/users/${currentUser.id}`, currentUser)
      .then((res) => {
        setUsers(users.map((u) => (u.id === currentUser.id ? res.data : u)));
        setOpenEdit(false);
      })
      .catch((err) => console.error(err));
  };

  const handleAddClient = () => {
    axios
      .post("http://127.0.0.1:8000/api/register", newUser)
      .then((res) => {
        setUsers([...users, res.data.user]); // ajoute le nouveau client
        setOpenAdd(false);
        setNewUser({
          name: "",
          prenom: "",
          email: "",
          telephone: "",
          password: "",
        });
      })
      .catch((err) => console.error(err));
  };

  return (
    <Box sx={{ p: 4, backgroundColor: "#f5f7fa", minHeight: "100vh" }}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: "bold", color: "#1976d2" }}
      >
        Gestion des Clients
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <TextField
          label="🔍Rechercher un client"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ flex: 1, mr: 2 }}
        />
        <Button
          variant="contained"
          color="success"
          startIcon={<AddIcon />}
          onClick={() => setOpenAdd(true)}
        >
          Ajouter Client
        </Button>
      </Box>

      <Paper elevation={20} sx={{ p: 5 }}>
        <Table>
          <TableHead sx={{ backgroundColor: "#1976d2" }}>
            <TableRow>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Nom
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Prénom
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Email
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Téléphone
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredUsers.map((u) => (
              <TableRow
                key={u.id}
                hover
                sx={{ backgroundColor: "white", boxShadow: 1 }}
              >
                <TableCell sx={{ py: 2, px: 3 }}>{u?.name}</TableCell>
                <TableCell sx={{ py: 2, px: 3 }}>{u?.prenom}</TableCell>
                <TableCell sx={{ py: 2, px: 3 }}>{u?.email}</TableCell>
                <TableCell sx={{ py: 2, px: 3 }}>{u?.telephone}</TableCell>
                <TableCell sx={{ py: 2, px: 3 }}>
                  <Button
                    variant="outlined"
                    color="primary"
                    size="small"
                    sx={{ mr: "75px" }} // marge plus grande
                    onClick={() => handleEdit(u)}
                  >
                    <EditIcon />
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => handleDelete(u.id)}
                  >
                    <DeleteIcon />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* Modal Update */}
      <Dialog open={openEdit} onClose={() => setOpenEdit(false)}>
        <DialogTitle>Modifier Client</DialogTitle>
        <DialogContent>
          <TextField
            label="Nom"
            fullWidth
            margin="dense"
            value={currentUser?.name || ""}
            onChange={(e) =>
              setCurrentUser({ ...currentUser, name: e.target.value })
            }
          />
          <TextField
            label="Prénom"
            fullWidth
            margin="dense"
            value={currentUser?.prenom || ""}
            onChange={(e) =>
              setCurrentUser({ ...currentUser, prenom: e.target.value })
            }
          />
          <TextField
            label="Email"
            fullWidth
            margin="dense"
            value={currentUser?.email || ""}
            onChange={(e) =>
              setCurrentUser({ ...currentUser, email: e.target.value })
            }
          />
          <TextField
            label="Téléphone"
            fullWidth
            margin="dense"
            value={currentUser?.telephone || ""}
            onChange={(e) =>
              setCurrentUser({ ...currentUser, telephone: e.target.value })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>Annuler</Button>
          <Button onClick={handleUpdate} variant="contained" color="primary">
            Sauvegarder
          </Button>
        </DialogActions>
      </Dialog>

      {/* Modal Ajouter */}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)}>
        <DialogTitle>Ajouter Client</DialogTitle>
        <DialogContent>
          <TextField
            label="Nom"
            fullWidth
            margin="dense"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
          />
          <TextField
            label="Prénom"
            fullWidth
            margin="dense"
            value={newUser.prenom}
            onChange={(e) => setNewUser({ ...newUser, prenom: e.target.value })}
          />
          <TextField
            label="Email"
            fullWidth
            margin="dense"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
          />
          <TextField
            label="Téléphone"
            fullWidth
            margin="dense"
            value={newUser.telephone}
            onChange={(e) =>
              setNewUser({ ...newUser, telephone: e.target.value })
            }
          />
          <TextField
            label="Mot de passe"
            type="password"
            fullWidth
            margin="dense"
            value={newUser.password}
            onChange={(e) =>
              setNewUser({ ...newUser, password: e.target.value })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAdd(false)}>Annuler</Button>
          <Button onClick={handleAddClient} variant="contained" color="success">
            Ajouter
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default ClientsPage;
