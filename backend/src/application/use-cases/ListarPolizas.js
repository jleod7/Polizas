export class ListarPolizas {
  constructor(polizaRepository) {
    this.polizaRepository = polizaRepository;
  }

  async ejecutar() {
    return this.polizaRepository.listar();
  }
}
