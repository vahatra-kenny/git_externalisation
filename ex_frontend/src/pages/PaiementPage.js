import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Paper,
  Typography,
  Button,
  LinearProgress,
  TextField,
} from "@mui/material";

function PaiementPage() {
  const [paiements, setPaiements] = useState([]);
  const [paiement, setPaiement] = useState(null);
  const [formData, setFormData] = useState({
    reference: "",
    date: "",
    prix_total: "",
    tranche_actuelle: "",
    tranches_total: "",
    montant_a_payer: "",
    reste_a_payer: "",
    progression: "",
    prochaine_echeance: "",
    statut: "En cours",
  });

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/paiements")
      .then((res) => {
        setPaiements(res.data);
        if (Array.isArray(res.data) && res.data.length > 0) {
          setPaiement(res.data[res.data.length - 1]);
        }
      })
      .catch((err) => console.error("Erreur API paiements :", err));
  }, []);

  const handleSave = () => {
    const data = {
      ...formData,
      methode: [
        { nom: "Mobile Money (Mvola)", numero: "+261 34 12 345 67" },
        { nom: "Orange Money", numero: "+261 32 45 678 90" },
        { nom: "Airtel Money", numero: "+261 33 78 910 11" },
      ],
    };

    axios
      .post("http://127.0.0.1:8000/api/paiements", data)
      .then((res) => {
        setPaiements([...paiements, res.data]);
        setPaiement(res.data);
        setFormData({
          reference: "",
          date: "",
          prix_total: "",
          tranche_actuelle: "",
          tranches_total: "",
          montant_a_payer: "",
          reste_a_payer: "",
          progression: "",
          prochaine_echeance: "",
          statut: "En cours",
        });
      })
      .catch((err) => console.error("Erreur création paiement :", err));
  };

  const handleCancel = () => {
    setFormData({
      reference: "",
      date: "",
      prix_total: "",
      tranche_actuelle: "",
      tranches_total: "",
      montant_a_payer: "",
      reste_a_payer: "",
      progression: "",
      prochaine_echeance: "",
      statut: "En cours",
    });
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, p: 3 }}>
      {/* Formulaire Paiement */}
      <Paper sx={{ p: 3, borderRadius: "8px", boxShadow: 3 }}>
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", color: "#1976d2", mb: 2 }}
        >
          ➕ Nouveau Paiement
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {[
            "reference",
            "date",
            "prix_total",
            "tranche_actuelle",
            "tranches_total",
            "montant_a_payer",
            "reste_a_payer",
            "progression",
            "prochaine_echeance",
            "statut",
          ].map((field) => (
            <TextField
              key={field}
              label={field.replace("_", " ").toUpperCase()}
              type={field.includes("date") ? "date" : "text"}
              InputLabelProps={field.includes("date") ? { shrink: true } : {}}
              value={formData[field]}
              onChange={(e) =>
                setFormData({ ...formData, [field]: e.target.value })
              }
            />
          ))}
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button variant="contained" color="success" onClick={handleSave}>
              Générer le paiement
            </Button>
            <Button variant="outlined" color="error" onClick={handleCancel}>
              Annuler
            </Button>
          </Box>
        </Box>
      </Paper>

      {paiement && (
        <>
          {/* Informations générales */}
          <Paper sx={{ p: 3, borderRadius: "8px", boxShadow: 3 }}>
            <Typography
              variant="h5"
              sx={{ fontWeight: "bold", color: "#1976d2" }}
            >
              💳 Paiement
            </Typography>
            <Typography>Date : {paiement.date}</Typography>
            <Typography>Référence : {paiement.reference}</Typography>
          </Paper>

          {/* Détails du paiement */}
          <Paper sx={{ p: 3, borderRadius: "8px", boxShadow: 3 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", color: "#1976d2", mb: 2 }}
            >
              📊 Détails du paiement
            </Typography>
            <Typography>Prix total : {paiement.prix_total} Ar</Typography>
            <Typography>
              Tranche : {paiement.tranche_actuelle} / {paiement.tranches_total}
            </Typography>
            <Typography>
              Montant à payer : {paiement.montant_a_payer} Ar
            </Typography>
            <Typography>Reste à payer : {paiement.reste_a_payer} Ar</Typography>
            <Typography>
              Progression du paiement : {paiement.progression}% payé
            </Typography>
            <LinearProgress
              variant="determinate"
              value={paiement.progression}
              sx={{ height: 10, borderRadius: 5, mt: 1, mb: 2 }}
            />
          </Paper>

          {/* Méthodes de paiement */}
          <Paper sx={{ p: 3, borderRadius: "8px", boxShadow: 3 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", color: "#1976d2", mb: 2 }}
            >
              💰 Méthodes de paiement
            </Typography>
            {Array.isArray(paiement.methode) && paiement.methode.length > 0 ? (
              paiement.methode.map((m, i) => (
                <Typography key={i}>
                  {m.nom} — {m.numero}
                </Typography>
              ))
            ) : (
              <Typography>Aucune méthode de paiement enregistrée</Typography>
            )}
            <Button
              variant="contained"
              sx={{ mt: 2, backgroundColor: "green" }}
              onClick={() =>
                alert(`Suivi du paiement ${paiement.reference} en cours...`)
              }
            >
              Suivre le paiement
            </Button>
          </Paper>

          {/* Échéance et statut */}
          <Paper sx={{ p: 3, borderRadius: "8px", boxShadow: 3 }}>
            <Typography>
              Prochaine échéance : {paiement.prochaine_echeance}
            </Typography>
            <Typography>Statut : {paiement.statut}</Typography>
          </Paper>
        </>
      )}
    </Box>
  );
}

export default PaiementPage;
