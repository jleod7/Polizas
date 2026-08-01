import { PolizaRepository } from '../../application/ports/PolizaRepository.js';
import { PolizaModel } from '../database/mongoose/PolizaModel.js';

export class MongoosePolizaRepository extends PolizaRepository {
  async guardar(poliza) {
    return PolizaModel.create(poliza);
  }

  async listar() {
    return PolizaModel.find().sort({ createdAt: -1 });
  }
}
