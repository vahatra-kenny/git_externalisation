import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Drawer,
  List,
  ListItem,
} from "@mui/material";
import { Pie, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/");
    }
  }, [navigate]);

  const pieData = {
    labels: ["En attente", "Validées", "En cours", "Refusées"],
    datasets: [
      {
        data: [34, 22, 6, 2],
        backgroundColor: ["#fbc02d", "#4caf50", "#2196f3", "#f44336"],
      },
    ],
  };

  const lineData = {
    labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"],
    datasets: [
      {
        label: "Paiements (FCFA)",
        data: [50000, 80000, 60000, 90000, 120000, 125450],
        borderColor: "#2196f3",
        backgroundColor: "#2196f3",
        fill: false,
      },
    ],
  };

  const demandes = [
    {
      ref: "DEM-001",
      client: "TechNova",
      service: "Comptabilité",
      date: "24/04/2026",
      statut: "En attente",
    },
    {
      ref: "DEM-002",
      client: "RTS Global",
      service: "Paie",
      date: "23/04/2026",
      statut: "Validée",
    },
  ];

  const paiements = [
    {
      ref: "PAY-045",
      client: "TechNova",
      montant: "25 000 FCFA",
      date: "24/04/2026",
      statut: "Payé",
    },
    {
      ref: "PAY-044",
      client: "Global Services",
      montant: "15 500 FCFA",
      date: "23/04/2026",
      statut: "Payé",
    },
  ];

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar avec boutons */}
      <Drawer variant="permanent" anchor="left">
        <List style={{ width: "220px", padding: "10px" }}>
          <ListItem>
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/dashboard")}
            >
              Tableau de bord
            </Button>
          </ListItem>
          <ListItem>
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/service")}
            >
              services
            </Button>
          </ListItem>
          <ListItem>
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/clients")}
            >
              Clients
            </Button>
          </ListItem>
          <ListItem>
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/demande")}
            >
              Demandes de Service
            </Button>
          </ListItem>
          <ListItem>
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/paiements")}
            >
              Paiements
            </Button>
          </ListItem>
          <ListItem>
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/factures")}
            >
              Factures
            </Button>
          </ListItem>
          <ListItem>
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/utilisateurs")}
            >
              Utilisateurs
            </Button>
          </ListItem>
          <ListItem>
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/rapports")}
            >
              Rapports
            </Button>
          </ListItem>
          <ListItem>
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/parametres")}
            >
              Paramètres
            </Button>
          </ListItem>
        </List>
      </Drawer>

      {/* Contenu principal */}
      <div style={{ flexGrow: 1, padding: "30px", marginLeft: "220px" }}>
        <Typography variant="h4" gutterBottom>
          Bonjour, Administrateur !
        </Typography>

        {/* Résumé */}
        <Grid container spacing={3}>
          {[
            { title: "Clients", value: 128 },
            { title: "Demandes en attente", value: 34 },
            { title: "Paiements reçus ce mois", value: "125 450 FCFA" },
            { title: "Factures générées", value: 56 },
          ].map((item, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{item.title}</Typography>
                  <Typography variant="h5" color="primary">
                    {item.value}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Graphiques */}
        <Grid container spacing={3} style={{ marginTop: "30px" }}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6">Demandes par statut</Typography>
                <Pie data={pieData} />
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6">Évolution des paiements</Typography>
                <Line data={lineData} />
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Tables */}
        <Grid container spacing={3} style={{ marginTop: "30px" }}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6">Dernières demandes</Typography>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Référence</TableCell>
                      <TableCell>Client</TableCell>
                      <TableCell>Service</TableCell>
                      <TableCell>Date</TableCell>
                      <TableCell>Statut</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {demandes.map((row, i) => (
                      <TableRow key={i}>
                        <TableCell>{row.ref}</TableCell>
                        <TableCell>{row.client}</TableCell>
                        <TableCell>{row.service}</TableCell>
                        <TableCell>{row.date}</TableCell>
                        <TableCell>{row.statut}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6">Derniers paiements</Typography>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Référence</TableCell>
                      <TableCell>Client</TableCell>
                      <TableCell>Montant</TableCell>
                      <TableCell>Date</TableCell>
                      <TableCell>Statut</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {paiements.map((row, i) => (
                      <TableRow key={i}>
                        <TableCell>{row.ref}</TableCell>
                        <TableCell>{row.client}</TableCell>
                        <TableCell>{row.montant}</TableCell>
                        <TableCell>{row.date}</TableCell>
                        <TableCell>{row.statut}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </div>
    </div>
  );
}

export default Dashboard;
