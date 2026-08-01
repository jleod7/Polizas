import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const condiciones = [
  ['polizaAnteriorVencida', 'La póliza anterior está vencida'],
  ['mantieneCapital', 'Mantiene al menos el mismo capital'],
  ['dentroCincoDias', 'Renueva dentro de los cinco días'],
  ['sinObligacionesPendientes', 'No tiene obligaciones pendientes']
];
const inicial = { cliente: '', capital: 500, plazoDias: 30, renovacion: false,
  polizaAnteriorVencida: false, mantieneCapital: false, dentroCincoDias: false,
  sinObligacionesPendientes: false };
const dinero = new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' });

export default function App() {
  const [formulario, setFormulario] = useState(inicial);
  const [resultado, setResultado] = useState(null);
  const [polizas, setPolizas] = useState([]);
  const [mensaje, setMensaje] = useState('');
  const [guardando, setGuardando] = useState(false);

  const cargarPolizas = async () => {
    try {
      const respuesta = await fetch(`${API_URL}/polizas`);
      if (!respuesta.ok) throw new Error('No se pudo cargar el historial');
      setPolizas(await respuesta.json());
    } catch (error) {
      setMensaje(error.message);
    }
  };

  useEffect(() => { cargarPolizas(); }, []);

  const cambiar = ({ target }) => {
    const valor = target.type === 'checkbox' ? target.checked : target.value;
    setFormulario((actual) => ({ ...actual, [target.name]: valor }));
  };

  const enviar = async (evento) => {
    evento.preventDefault();
    setMensaje('');
    setGuardando(true);
    try {
      const respuesta = await fetch(`${API_URL}/polizas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formulario)
      });
      const datos = await respuesta.json();
      if (!respuesta.ok) throw new Error(datos.mensaje || 'No se pudo simular la póliza');
      setResultado(datos.calculo);
      setFormulario(inicial);
      await cargarPolizas();
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <main className="sitio">
      <header className="encabezado"><h1>Simulador de pólizas</h1></header>

      <section className="hero" id="inicio">
        <form onSubmit={enviar} className="panel-formulario">
          <div className="cabecera-panel"><div><h2>Nueva simulación</h2><p>Complete todos los campos requeridos</p></div></div>
          <label>Cliente<input name="cliente" value={formulario.cliente} onChange={cambiar} maxLength="120" required /></label>
          <div className="dos-columnas">
            <label>Capital (USD)<input type="number" name="capital" value={formulario.capital} onChange={cambiar} min="500" step="0.01" required /></label>
            <label>Plazo (días)<input type="number" name="plazoDias" value={formulario.plazoDias} onChange={cambiar} min="30" max="720" step="1" required /></label>
          </div>
          <label className="check"><input type="checkbox" name="renovacion" checked={formulario.renovacion} onChange={cambiar} /> Es renovación</label>
          {formulario.renovacion && <fieldset><legend>Condiciones de renovación</legend>{condiciones.map(([nombre, texto]) =>
            <label className="check" key={nombre}><input type="checkbox" name={nombre} checked={formulario[nombre]} onChange={cambiar} /> {texto}</label>
          )}</fieldset>}
          {mensaje && <p className="error" role="alert">{mensaje}</p>}
          <button disabled={guardando}>{guardando ? 'Calculando…' : 'Calcular y guardar'}</button>
        </form>
      </section>

      <section className={`resultado ${resultado ? 'resultado-activo' : ''}`}>
        <div className="titulo-seccion"><div><h2>Resultado de la simulación</h2><p>Detalle de valores calculados</p></div></div>
        {!resultado ? <p className="vacio">Tu proyección aparecerá aquí cuando completes la calculadora.</p> : <>
          <div className="monto"><small>Monto al vencimiento</small><strong>{dinero.format(resultado.montoVencimiento)}</strong><span>Plazo: {resultado.plazoDias} días</span></div>
          <dl>
            <div><dt>Tasa base</dt><dd>{resultado.tasaBase.toFixed(2)}%</dd></div>
            <div><dt>Bonificación por monto</dt><dd>+{resultado.bonificacionMonto.toFixed(2)}%</dd></div>
            <div><dt>Bonificación renovación</dt><dd>+{resultado.bonificacionRenovacion.toFixed(2)}%</dd></div>
            <div className="destacado"><dt>Tasa final</dt><dd>{resultado.tasaFinal.toFixed(2)}%</dd></div>
            <div><dt>Interés bruto</dt><dd>{dinero.format(resultado.interesBruto)}</dd></div>
            <div><dt>Retención (2%)</dt><dd>-{dinero.format(resultado.retencion)}</dd></div>
            <div><dt>Interés neto</dt><dd>{dinero.format(resultado.interesNeto)}</dd></div>
          </dl>
        </>}
      </section>

      <section className="historial" id="historial">
        <div className="titulo-seccion"><div><h2>Seguimiento comercial</h2><p>Listado de pólizas registradas</p></div></div>
        {polizas.length === 0 ? <p className="vacio">Aún no hay pólizas registradas.</p> : <div className="tabla"><table><thead><tr><th>Cliente</th><th>Capital</th><th>Plazo</th><th>Tasa</th><th>Vencimiento</th></tr></thead><tbody>
          {polizas.map((poliza) => <tr key={poliza._id}><td>{poliza.cliente}</td><td>{dinero.format(poliza.capital)}</td><td>{poliza.plazoDias} días</td><td>{poliza.tasaFinal.toFixed(2)}%</td><td>{dinero.format(poliza.montoVencimiento)}</td></tr>)}
        </tbody></table></div>}
      </section>
      <footer><p>Simulador de pólizas · Desarrollo de Software II</p></footer>
    </main>
  );
}
