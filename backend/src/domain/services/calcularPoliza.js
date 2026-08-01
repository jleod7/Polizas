import { ValidationError } from '../errors/ValidationError.js';

function obtenerTasaBase(plazoDias) {
  if (plazoDias <= 59) return 5;
  if (plazoDias <= 89) return 5.5;
  if (plazoDias <= 179) return 6;
  if (plazoDias <= 359) return 6.5;
  if (plazoDias <= 539) return 7;
  return 7.5;
}

function obtenerBonificacionMonto(capital) {
  if (capital < 5000) return 0;
  if (capital < 10000) return 0.15;
  if (capital < 25000) return 0.3;
  if (capital < 50000) return 0.45;
  return 0.6;
}

export function calcularPoliza({
  capital,
  plazoDias,
  renovacion = false,
  polizaAnteriorVencida = false,
  mantieneCapital = false,
  dentroCincoDias = false,
  sinObligacionesPendientes = false
}) {
  const capitalNumerico = Number(capital);
  const plazoNumerico = Number(plazoDias);

  if (!Number.isFinite(capitalNumerico) || capitalNumerico < 500) {
    throw new ValidationError('El capital mínimo debe ser USD 500');
  }
  if (!Number.isInteger(plazoNumerico) || plazoNumerico < 30 || plazoNumerico > 720) {
    throw new ValidationError('El plazo debe ser un número entero entre 30 y 720 días');
  }

  const cumpleCondicionesRenovacion = Boolean(
    renovacion && polizaAnteriorVencida && mantieneCapital &&
    dentroCincoDias && sinObligacionesPendientes
  );
  const tasaBase = obtenerTasaBase(plazoNumerico);
  const bonificacionMonto = obtenerBonificacionMonto(capitalNumerico);
  const bonificacionRenovacion = cumpleCondicionesRenovacion ? 0.2 : 0;
  const tasaFinal = tasaBase + bonificacionMonto + bonificacionRenovacion;
  const interesBruto = capitalNumerico * (tasaFinal / 100) * (plazoNumerico / 360);
  const retencion = interesBruto * 0.02;
  const interesNeto = interesBruto - retencion;

  return {
    capital: capitalNumerico,
    plazoDias: plazoNumerico,
    tasaBase,
    bonificacionMonto,
    bonificacionRenovacion,
    cumpleCondicionesRenovacion,
    tasaFinal,
    interesBruto: Number(interesBruto.toFixed(2)),
    retencion: Number(retencion.toFixed(2)),
    interesNeto: Number(interesNeto.toFixed(2)),
    montoVencimiento: Number((capitalNumerico + interesNeto).toFixed(2))
  };
}
