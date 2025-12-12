import express = require('express');
import mongoose = require('mongoose');
import jwt = require('jsonwebtoken');
import bcrypt = require('bcryptjs');
import bodyParser = require("body-parser");

var recomendacaoModel = require("../models/Recomendacao")
var utenteModel = require("../models/Utente");
var inqueritoModel = require("../models/Inquerito");
var medicoModel = require("../models/Medico");
var VerifyToken = require("../auth/VerifyToken");


// esta interface estende o express.request para incluir o campo user (que é usado para armazenar dados)
interface CustomRequest extends express.Request {
    user?: any;  // ou defina o tipo apropriado, por exemplo, user?: { id: string }
}

var router = express.Router();

// Rota para criar recomendações - POST http://localhost:8080/med/Register/Recomendacao
router.post('/Register/Recomendacao', async function(req, res) {
    try {
        const { medico: idMedico, inquerito: idInquerito, utente: idUtente, sugestao, data } = req.body;

        // Verificar se o médico existe
        const medico = await medicoModel.findById(idMedico);
        if (!medico) {
            return res.status(404).json({ error: 'Médico não encontrado.' });
        }

        // Verificar se o utente existe
        const utente = await utenteModel.findById(idUtente);
        if (!utente) {
            return res.status(404).json({ error: 'Utente não encontrado.' });
        }

        // Verificar se o inquérito existe
        const inquerito = await inqueritoModel.findById(idInquerito);
        if (!inquerito) {
            return res.status(404).json({ error: 'Inquérito não encontrado.' });
        }

        // Imprimir o ID do inquérito, do médico e do utente recebidos
        //console.log('ID do inquérito recebido:', idInquerito);
        //console.log('ID do médico recebido:', idMedico);
        //console.log('ID do utente recebido:', idUtente);

        // Criar uma nova recomendação
        const newRecomendacao = new recomendacaoModel({
            medico: idMedico,
            inquerito: idInquerito,
            utente: idUtente,
            sugestao,
            data
        });

        // Salvar a nova recomendação no banco de dados
        await newRecomendacao.save();

        // Retornar uma mensagem de sucesso junto com a nova recomendação
        res.status(201).json({ message: 'Recomendação registrada com sucesso!', recomendacao: newRecomendacao });
    } catch (err) {
        // Em caso de erro, retornar um erro do servidor
        console.error('Erro ao registrar recomendação:', err);
        res.status(500).json({ error: 'Erro do servidor' });
    }
});


// Rota para alterar recomendação - PUT http://localhost:8080/med/Recomendacoes/:idRecomendacao
router.put('/Recomendacoes/:idRecomendacao', async function(req, res) {
    try {
        const { idRecomendacao } = req.params;

        // Verificar se a recomendação existe
        const recomendacao = await recomendacaoModel.findById(idRecomendacao);
        if (!recomendacao) {
            return res.status(404).json({ error: 'Recomendação não encontrada.' });
        }

        // Verificar se os IDs de médico, inquérito e utente fornecidos correspondem aos associados à recomendação
        const { medico: idMedico, inquerito: idInquerito, utente: idUtente, sugestao, data } = req.body;
        if (
            idMedico !== recomendacao.medico.toString() ||
            idInquerito !== recomendacao.inquerito.toString() ||
            idUtente !== recomendacao.utente.toString()
        ) {
            return res.status(400).json({ error: 'Os IDs fornecidos não correspondem à recomendação especificada.' });
        }

        // Atualizar os campos da recomendação com os dados fornecidos
        recomendacao.sugestao = sugestao;
        recomendacao.data = data;

        // Salvar a recomendação atualizada no banco de dados
        await recomendacao.save();

        // Retornar a recomendação atualizada como resposta
        res.status(200).json({ message: 'Recomendação atualizada com sucesso!', recomendacao });
    } catch (err) {
        // Em caso de erro, retornar um erro do servidor
        console.error('Erro ao atualizar recomendação:', err);
        res.status(500).json({ error: 'Erro do servidor' });
    }
});



//todas as recomendaçoes que foram feitas para um utente
// GET - http://localhost:8080/med/Utente/:idUtente/Recomendacoes
router.get('/Utente/:idUtente/Recomendacoes',  async function(req: CustomRequest, res: express.Response) {
    try {
        // Extrai o ID do (utente)
        //const utenteId = req.user?.id;

        const idUtente = req.params.idUtente;

        // Encontra as recomendações associadas ao ID do usuário
        //const recomendacoes = await recomendacaoModel.find({ utente: utenteId });
        const recomendacoes = await recomendacaoModel.find({ utente: idUtente });

        // Verifica se foram encontradas recomendações
        if (!recomendacoes || recomendacoes.length === 0) {
            return res.status(404).json({ message: 'Nenhuma recomendação encontrada para este utente.' });
        }

        // Retorna as recomendações encontradas
        res.status(200).json({ recomendacoes });
    } catch (err) {
        // Em caso de erro, retorna um erro do servidor
        res.status(500).json({ error: 'Erro do servidor' });
    }
});



// !!!! uma recomendacao especifica de um utente
// GET - hhttp://localhost:8080/med/Utente/:idUtente/Recomendacoes/:idRecomendacao
router.get('/Utente/:idUtente/Recomendacoes/:idRecomendacao', VerifyToken, async function(req: CustomRequest, res: express.Response) {
    try {
        // Extrai o ID do usuário (utente)
        //const utenteId = req.user?.id;

        const idUtente = req.params.idUtente;

        // Extrai o ID da recomendação da URL
        const idRecomendacao = req.params.idRecomendacao;

        // Consulta ao banco de dados para encontrar a recomendação específica
        const recomendacao = await recomendacaoModel.findOne({ _id: idRecomendacao, utente: idUtente });

        // Verifica se a recomendação foi encontrada e se está associada ao utente
        if (!recomendacao) {
            return res.status(404).json({ error: 'Recomendação não encontrada ou não associada a este utente.' });
        }

        // Verifica se a recomendação também está associada ao médico (opcional)
        /*if (recomendacao.medico !== utenteId) {
            return res.status(403).json({ error: 'Acesso negado. Esta recomendação não está associada ao medico em login.' });
        }*/

        // Retorna a recomendação encontrada
        res.status(200).json({ recomendacao });
    } catch (err) {
        // Em caso de erro, retorna um erro do servidor
        res.status(500).json({ error: 'Erro do servidor' });
    }
});

module.exports = router;