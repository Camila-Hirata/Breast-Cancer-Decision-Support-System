"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Importações
var express = require("express");
var bodyParser = require("body-parser");
var app = express();
var cors = require('cors');
var corsOptions = { origin: '*' };
app.use(cors(corsOptions));
// Configurações para o uso do bodyParser()
// Permite a extraçao dos dados obtidos com o método POST
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
var port = process.env.PORT || 8080; // Definir a porta
var mongoose = require('mongoose'); // Conexão com a base de dados (MongoDB)
mongoose.connect('mongodb+srv://1211471:Amfn1910@bears.qf4nf3i.mongodb.net/INFME?retryWrites=true&w=majority&appName=bears');
// verificações de conexão
mongoose.connection.on('connected', function () {
    console.log('Mongoose conectado ao MongoDB');
});
mongoose.connection.on('error', function (err) {
    console.error('Erro de conexão Mongoose:', err);
});
mongoose.connection.on('disconnected', function () {
    console.log('Mongoose desconectado');
});
// Registar as rotas (defininas no ficheiro UserRoutes)
var AlertaRoutes = require('./routes/AlertaRoutes');
app.use('/med', AlertaRoutes);
var InqueritoRoutes = require('./routes/InqueritoRoutes');
app.use('/med', InqueritoRoutes);
var RecomendacaoRoutes = require('./routes/RecomendacaoRoutes');
app.use('/med', RecomendacaoRoutes);
var UtilizadorRoutes = require('./routes/UtilizadorRoutes');
app.use('/med', UtilizadorRoutes);
// Iniciar o servidor
app.listen(port);
console.log('Aplicação iniciada na porta ' + port);
