import express from 'express';
import { funcionarioRoutes } from './routes/funcionarioRoutes.js';

export const app = express();
app.use(express.json());
app.use('/funcionarios', funcionarioRoutes);
