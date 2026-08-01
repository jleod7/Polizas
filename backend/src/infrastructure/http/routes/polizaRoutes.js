import { Router } from 'express';

export function crearPolizaRouter(controller) {
  const router = Router();
  router.post('/', controller.crear);
  router.get('/', controller.listar);
  return router;
}
