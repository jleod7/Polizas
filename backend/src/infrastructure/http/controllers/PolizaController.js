export class PolizaController {
  constructor(crearPoliza, listarPolizas) {
    this.crearPoliza = crearPoliza;
    this.listarPolizas = listarPolizas;
  }

  crear = async (req, res, next) => {
    try {
      const resultado = await this.crearPoliza.ejecutar(req.body);
      res.status(201).json(resultado);
    } catch (error) {
      next(error);
    }
  };

  listar = async (_req, res, next) => {
    try {
      res.json(await this.listarPolizas.ejecutar());
    } catch (error) {
      next(error);
    }
  };
}
