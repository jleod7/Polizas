import { ValidationError } from '../errors/ValidationError.js';

export class Poliza {
  constructor(datos) {
    if (typeof datos.cliente !== 'string' || !datos.cliente.trim()) {
      throw new ValidationError('El nombre del cliente es obligatorio');
    }

    this.cliente = datos.cliente.trim();
    this.capital = datos.capital;
    this.plazoDias = datos.plazoDias;
    this.renovacion = Boolean(datos.renovacion);
    this.polizaAnteriorVencida = Boolean(datos.polizaAnteriorVencida);
    this.mantieneCapital = Boolean(datos.mantieneCapital);
    this.dentroCincoDias = Boolean(datos.dentroCincoDias);
    this.sinObligacionesPendientes = Boolean(datos.sinObligacionesPendientes);
    this.tasaFinal = datos.tasaFinal;
    this.interesNeto = datos.interesNeto;
    this.montoVencimiento = datos.montoVencimiento;
  }
}
