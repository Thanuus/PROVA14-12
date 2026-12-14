import { Router } from 'express';
import { listarFuncionarios, buscarFuncionario, cadastrarFuncionario, atualizarFuncionario, excluirFuncionario } from '../controllers/funcionarioController.js';

export const funcionarioRoutes = Router();
funcionarioRoutes.get('/', listarFuncionarios);
funcionarioRoutes.get('/:id', buscarFuncionario);
funcionarioRoutes.post('/', cadastrarFuncionario);
funcionarioRoutes.put('/:id', atualizarFuncionario);
funcionarioRoutes.delete('/:id', excluirFuncionario);
