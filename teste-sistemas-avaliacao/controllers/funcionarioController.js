import nodemon from 'nodemon';
import { Funcionario } from '../models/Funcionario.js';

const limiteCpf = 14;
const FUNCIONARIO_NAO_ENCONTRADO = 'Funcionário não encontrado.'

export async function listarFuncionarios(req, res) {
    try {
        const funcionarios = await Funcionario.findAll({ order: [['id', 'ASC']]})
        return res.status(200).json(funcionarios);
    } catch (erro) {
        return res.status(500)
            .json ({ mensagem: 'Erro ao listar funcionários'})
    }
}

export async function buscarFuncionario(req, res) {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id < 1){
            return res.status(400)
                .json({ mensagem: 'ID de funcionário inválido.' })
        }

    try{
        const funcionario = await Funcionario.findByPk(id)

        if (!funcionario) {
            return res.status(404)
                .json({ mensagem: 'Funcionário não encontrado.'})
        }

        return res.status(200).json(funcionario)
    } catch (erro) {
        return res.status(500)
            .json({ mensagem: 'Erro ao buscar funcionário.'})
    }
    
}

export async function cadastrarFuncionario(req, res) {
    const funcionario = {
    nome: req.body.nome,
    cpf: req.body.cpf.trim(),
    cargo: req.body.cargo,
    setor: req.body.setor
   } 

   if (typeof funcionario.nome !== 'string'
        || !funcionario.nome.trim()
        || funcionario.nome.length > 255
        || typeof funcionario.cpf !== 'string'
        || !funcionario.cpf.trim()
        || funcionario.cpf.length > 14
        || typeof funcionario.cargo !== 'string'
        || !funcionario.cargo.trim()
        || funcionario.cargo.length > 255
        || typeof funcionario.setor !== 'string'
        || !funcionario.setor.trim()
        || funcionario.setor.length > 255) {
            return res.status(400)
                .json ({ mensagem: 'Atributos incorretos'})
    }

   
    try {
        funcionario.nome = funcionario.nome.trim()
        funcionario.cpf = funcionario.cpf.trim()
        funcionario.cargo = funcionario.cargo.trim()
        funcionario.setor = funcionario.setor.trim()

        const funcionarioExiste = await Funcionario.findOne({
            where: { cpf: funcionario.cpf}
        })

        if (funcionarioExiste) {
            return res.status(409).json({
                mensagem: 'Funcinário já cadastrado'
            })
        }

        const funcionarioCadastrado = await Funcionario.create(funcionario)

        return res.status(201).json(funcionarioCadastrado)
    } catch (erro) {
        return res.status(500)
            .json({ mensagem: 'Erro ao cadastrar funcionário.'})
    }
}

export async function atualizarFuncionario(req, res) {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400)
            .json({ mensagem: 'ID de produto inválido.' });
    }

    const funcionario = {
        nome: req.body.nome,
        cpf: req.body.cpf.trim(),
        cargo: req.body.cargo,
        setor: req.body.setor
    }

    if (typeof funcionario.nome !== 'string'
        || !funcionario.nome.trim()
        || funcionario.nome.length > 255
        || typeof funcionario.cpf !== 'string'
        || !funcionario.cpf.trim()
        || funcionario.cpf.length > 14
        || typeof funcionario.cargo !== 'string'
        || !funcionario.cargo.trim()
        || funcionario.cargo.length > 255
        || typeof funcionario.setor !== 'string'
        || !funcionario.setor.trim()
        || funcionario.setor.length > 255) {
            return res.status(400)
                .json ({ mensagem: 'Atributos incorretos'})
    }

    try {

        

        funcionario.nome = funcionario.nome.trim()
        funcionario.cpf = funcionario.cpf.trim()
        funcionario.cargo = funcionario.cargo.trim()
        funcionario.setor = funcionario.setor.trim()

        const funcionarioExiste = await Funcionario.findOne({
            where: { cpf: funcionario.cpf}
        })

        if (funcionarioExiste && funcionarioExiste.id !== id) {
            return res.status(409)
                .json({ mensagem: 'Funcionário já cadastrado.'})
        }

        

        const funcionarioEncontrado = await Funcionario.findByPk(id)

        if (!funcionarioEncontrado) {
            return res.status(404)
                .json({ mensagem: 'Funcionário não encontrado.'})
        }

        await funcionarioEncontrado.update(funcionario)

        return res.status(200).json(funcionarioEncontrado)
    } catch (erro) {
        return res.status(500)
            .json({ mensagem: 'Erro ao atualizar funcionário'})
    }
}

export async function excluirFuncionario(req, res) {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400)
            .json({ mensagem: 'ID de produto inválido.' });
    }

    try{

        const funcionarioEncontrado = await Funcionario.findByPk(id)

        if (!funcionarioEncontrado) {
            return res.status(404)
                .json({ mensagem: 'Funcionário não encontrado.'})
        }

        const registroExcluidos = await Funcionario.destroy({
            where: { id: id}
        })

        if (registroExcluidos === 0) {
            return res.status(404)
                .json({ mensagem: 'Funcionário nao encontrado.'})
        }

        return res.status(204).end()
    } catch (erro) {
        return res.status(500)
            .json({ mensagem: 'Erro ao excluir funcionário.'})
    }
}
