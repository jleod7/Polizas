import mongoose from 'mongoose';

const polizaSchema = new mongoose.Schema({
  cliente: { type: String, required: true, trim: true, maxlength: 120 },
  capital: { type: Number, required: true, min: 500 },
  plazoDias: { type: Number, required: true, min: 30, max: 720 },
  renovacion: { type: Boolean, default: false },
  polizaAnteriorVencida: { type: Boolean, default: false },
  mantieneCapital: { type: Boolean, default: false },
  dentroCincoDias: { type: Boolean, default: false },
  sinObligacionesPendientes: { type: Boolean, default: false },
  tasaFinal: { type: Number, required: true },
  interesNeto: { type: Number, required: true },
  montoVencimiento: { type: Number, required: true }
}, { timestamps: true });

export const PolizaModel = mongoose.model('Poliza', polizaSchema);
