import { Poliza } from '../../domain/entities/Poliza.js';
import { calcularPoliza } from '../../domain/services/calcularPoliza.js';

export class CrearPoliza {
  constructor(polizaRepository) {
    this.polizaRepository = polizaRepository;
  }

  async ejecutar(datos) {
    const calculo = calcularPoliza(datos);
    const poliza = new Poliza({ ...datos, ...calculo });
    const polizaGuardada = await this.polizaRepository.guardar(poliza);
    return { poliza: polizaGuardada, calculo };
  }
}
