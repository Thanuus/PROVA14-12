import { DataTypes } from 'sequelize';
import { sequelize } from '../database.js';

export const Funcionario = sequelize.define('Funcionario', {
    nome: DataTypes.STRING,
    cpf: DataTypes.STRING,
    cargo: DataTypes.STRING,
    setor: DataTypes.STRING
}, { tableName: 'funcionarios' });
