const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '.')));

const mongoURI = process.env.MONGO_URI || "mongodb+srv://yael24571_db_user:y12345@cluster0.86hmorz.mongodb.net/ClimaDB?appName=Cluster0";

mongoose.connect(mongoURI)
  .then(() => console.log("Conectado a MongoDB Atlas"))
  .catch(err => console.log("Error:", err));

const Clima = mongoose.model('Clima', new mongoose.Schema({
    ciudad: String,
    temperatura: Number,
    humedad: Number,
    descripcion: String
}));

app.get('/api/clima/:ciudad', async (req, res) => {
    try {
        const resultado = await Clima.findOne({ ciudad: new RegExp(`^${req.params.ciudad}$`, 'i') });
        if (resultado) res.json(resultado);
        else res.status(404).json({ error: "No existe" });
    } catch (e) { 
        res.status(500).json({ error: "Error" }); 
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));