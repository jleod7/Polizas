import { CrearPoliza } from '../application/use-cases/CrearPoliza.js';
import { ListarPolizas } from '../application/use-cases/ListarPolizas.js';
import { MongoosePolizaRepository } from '../infrastructure/repositories/MongoosePolizaRepository.js';
import { PolizaController } from '../infrastructure/http/controllers/PolizaController.js';
import { crearPolizaRouter } from '../infrastructure/http/routes/polizaRoutes.js';

const polizaRepository = new MongoosePolizaRepository();
const crearPoliza = new CrearPoliza(polizaRepository);
const listarPolizas = new ListarPolizas(polizaRepository);
const polizaController = new PolizaController(crearPoliza, listarPolizas);

export const polizaRouter = crearPolizaRouter(polizaController);
