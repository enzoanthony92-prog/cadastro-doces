
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB conectado!'))
    .catch(err => console.log('Erro MongoDB:', err));

const Doce = mongoose.model('Doce', new mongoose.Schema({
    nome: String,
    preco: Number,
    quantidade: Number,
    categoria: String
}));

app.get('/doces', async (req, res) => {
    const doces = await Doce.find();
    res.json(doces);
});

app.post('/doces', async (req, res) => {
    const doce = await Doce.create(req.body);
    res.json(doce);
});

app.put('/doces/:id', async (req, res) => {
    const doce = await Doce.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(doce);
});

app.delete('/doces/:id', async (req, res) => {
    await Doce.findByIdAndDelete(req.params.id);
    res.json({ mensagem: 'Doce excluído!' });
});

app.listen(process.env.PORT, () => {
    console.log('Servidor rodando na porta ' + process.env.PORT);
});
