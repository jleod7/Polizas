import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularPoliza } from '../src/domain/services/calcularPoliza.js';
import { ValidationError } from '../src/domain/errors/ValidationError.js';

test('calcula tasa, retención e interés para una póliza normal', () => {
  const resultado = calcularPoliza({ capital: 10000, plazoDias: 180 });
  assert.equal(resultado.tasaBase, 6.5);
  assert.equal(resultado.bonificacionMonto, 0.3);
  assert.equal(resultado.tasaFinal, 6.8);
  assert.equal(resultado.interesBruto, 340);
  assert.equal(resultado.retencion, 6.8);
  assert.equal(resultado.interesNeto, 333.2);
  assert.equal(resultado.montoVencimiento, 10333.2);
});

test('aplica 0.20 únicamente cuando cumple todas las condiciones de renovación', () => {
  const completa = calcularPoliza({ capital: 5000, plazoDias: 60, renovacion: true,
    polizaAnteriorVencida: true, mantieneCapital: true, dentroCincoDias: true,
    sinObligacionesPendientes: true });
  const incompleta = calcularPoliza({ capital: 5000, plazoDias: 60, renovacion: true,
    polizaAnteriorVencida: true, mantieneCapital: true, dentroCincoDias: false,
    sinObligacionesPendientes: true });
  assert.equal(completa.bonificacionRenovacion, 0.2);
  assert.equal(incompleta.bonificacionRenovacion, 0);
});

test('rechaza capital y plazo fuera de rango', () => {
  assert.throws(() => calcularPoliza({ capital: 499, plazoDias: 30 }), ValidationError);
  assert.throws(() => calcularPoliza({ capital: 500, plazoDias: 721 }), ValidationError);
});
