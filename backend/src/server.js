import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const PORT = process.env.PORT || 3000;

if (!process.env.MONGODB_URI) {
  console.error('Falta la variable MONGODB_URI');
  process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`API disponible en http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error('No se pudo conectar con MongoDB:', error.message);
    process.exit(1);
  });
