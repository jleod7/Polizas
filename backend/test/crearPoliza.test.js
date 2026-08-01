import test from 'node:test';
import assert from 'node:assert/strict';
import { CrearPoliza } from '../src/application/use-cases/CrearPoliza.js';

test('CrearPoliza calcula y guarda mediante el puerto del repositorio', async () => {
  let recibido;
  const repository = {
    guardar: async (poliza) => {
      recibido = poliza;
      return { _id: '1', ...poliza };
    }
  };
  const casoDeUso = new CrearPoliza(repository);

  const resultado = await casoDeUso.ejecutar({
    cliente: 'Cliente prueba', capital: 5000, plazoDias: 60
  });

  assert.equal(recibido.cliente, 'Cliente prueba');
  assert.equal(recibido.tasaFinal, 5.65);
  assert.equal(resultado.poliza._id, '1');
  assert.equal(resultado.calculo.bonificacionMonto, 0.15);
});
