import express from 'express';
import cors from 'cors';
import { polizaRouter } from './config/container.js';
import { ValidationError } from './domain/errors/ValidationError.js';

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/polizas', polizaRouter);

app.use((_req, res) => res.status(404).json({ mensaje: 'Recurso no encontrado' }));
app.use((error, _req, res, _next) => {
  if (error instanceof ValidationError || error.name === 'ValidationError') {
    return res.status(400).json({ mensaje: error.message });
  }
  console.error('Error no controlado:', error.message);
  return res.status(500).json({ mensaje: 'Ocurrió un error interno' });
});

export default app;
