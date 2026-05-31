import { useState, useRef } from 'react';

// SVG del ojo abierto
const OjoAbierto = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

// SVG del ojo tachado (oculto)
const OjoTachado = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

function App() {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    clave: '',
    frecuencia: '',
    terminos: false
  });

  const [errors, setErrors] = useState({
    nombre: '',
    correo: '',
    clave: ''
  });

  const [mostrarClave, setMostrarClave] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' }); // tipo: 'exito' | 'error'
  
  const mensajeRef = useRef(null);

  const correoValido = (valor) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(valor);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({ ...prev, [name]: val }));

    // Validación en vivo
    if (name === 'nombre') {
      if (val.trim().length > 0 && val.trim().length < 3) {
        setErrors(prev => ({ ...prev, nombre: 'El nombre debe tener al menos 3 caracteres.' }));
      } else {
        setErrors(prev => ({ ...prev, nombre: '' }));
      }
    }

    if (name === 'correo') {
      if (val.length > 0 && !correoValido(val)) {
        setErrors(prev => ({ ...prev, correo: 'Ingresa un correo válido (ejemplo@dominio.com).' }));
      } else {
        setErrors(prev => ({ ...prev, correo: '' }));
      }
    }

    if (name === 'clave') {
      if (val.length > 0 && val.length < 6) {
        setErrors(prev => ({ ...prev, clave: 'Debe tener al menos 6 caracteres.' }));
      } else {
        setErrors(prev => ({ ...prev, clave: '' }));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formValido = 
      formData.nombre.trim().length >= 3 &&
      correoValido(formData.correo) &&
      formData.clave.length >= 6 &&
      formData.frecuencia !== '' &&
      formData.terminos;

    if (!formValido) {
      setMensaje({
        texto: 'Revisa los campos: hay datos incompletos o incorrectos.',
        tipo: 'error'
      });
      return;
    }

    setEnviando(true);
    setMensaje({ texto: '', tipo: '' });

    setTimeout(() => {
      setMensaje({
        texto: `Gracias por suscribirte, ${formData.nombre}. Te enviaremos el boletín a ${formData.correo} (${formData.frecuencia}).`,
        tipo: 'exito'
      });
      setFormData({
        nombre: '',
        correo: '',
        clave: '',
        frecuencia: '',
        terminos: false
      });
      setEnviando(false);
      
      if (mensajeRef.current) {
        mensajeRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 800);
  };

  return (
    <>
      <header className="encabezado">
        <div className="contenedor">
          <p className="encabezado__edicion">Edición Nº 12 · Mayo 2026</p>
          <h1 className="encabezado__titulo">
            Web de <em>Cucho</em>
          </h1>
          <p className="encabezado__subtitulo">
            Un boletín simple y directo, cada cierto tiempo en tu correo.
          </p>

          <nav className="navegacion">
            <a href="#sobre">Sobre nosotros</a>
            <a href="#suscripcion">Suscribirse</a>
          </nav>
        </div>
      </header>

      <main className="contenedor">
        <article id="sobre" className="sobre">
          <span className="sobre__etiqueta">¿Qué es esto?</span>
          <h2 className="sobre__titulo">Historias, ideas y enlaces curados.</h2>
          <p className="sobre__texto">
            Web de Cucho es un espacio sin algoritmos ni notificaciones.
            Llega directo a tu correo con la frecuencia que tú elijas:
            diaria, semanal o mensual. Sin spam, sin enredos.
          </p>
        </article>

        <section id="suscripcion" className="suscripcion">
          <div className="suscripcion__cabecera">
            <h2>Suscríbete</h2>
            <p>Completa el formulario y te enviamos la próxima edición.</p>
          </div>

          <form id="formulario" onSubmit={handleSubmit} noValidate>
            <div className="campo">
              <label htmlFor="nombre">Nombre</label>
              <input 
                type="text" 
                id="nombre" 
                name="nombre"
                placeholder="Tu nombre" 
                required 
                minLength="3"
                value={formData.nombre}
                onChange={handleChange}
                className={errors.nombre ? 'invalido' : ''}
              />
              <small className="campo__error">{errors.nombre}</small>
            </div>

            <div className="campo">
              <label htmlFor="correo">Correo electrónico</label>
              <input 
                type="email" 
                id="correo" 
                name="correo"
                placeholder="tucorreo@ejemplo.com" 
                required
                value={formData.correo}
                onChange={handleChange}
                className={errors.correo ? 'invalido' : ''}
              />
              <small className="campo__error">{errors.correo}</small>
            </div>

            <div className="campo">
              <label htmlFor="clave">Contraseña</label>
              <div className="campo__clave">
                <input 
                  type={mostrarClave ? 'text' : 'password'} 
                  id="clave" 
                  name="clave"
                  placeholder="Mínimo 6 caracteres" 
                  required 
                  minLength="6"
                  value={formData.clave}
                  onChange={handleChange}
                  className={errors.clave ? 'invalido' : ''}
                />
                <button 
                  type="button" 
                  className="boton-ojo" 
                  aria-label={mostrarClave ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  onClick={() => setMostrarClave(!mostrarClave)}
                >
                  {mostrarClave ? <OjoTachado /> : <OjoAbierto />}
                </button>
              </div>
              <small className="campo__error">{errors.clave}</small>
            </div>

            <fieldset className="campo">
              <legend>¿Con qué frecuencia?</legend>
              <div className="opciones">
                <label className="opcion">
                  <input 
                    type="radio" 
                    name="frecuencia" 
                    value="diaria" 
                    required 
                    checked={formData.frecuencia === 'diaria'}
                    onChange={handleChange}
                  />
                  <span>Diaria</span>
                </label>
                <label className="opcion">
                  <input 
                    type="radio" 
                    name="frecuencia" 
                    value="semanal"
                    checked={formData.frecuencia === 'semanal'}
                    onChange={handleChange}
                  />
                  <span>Semanal</span>
                </label>
                <label className="opcion">
                  <input 
                    type="radio" 
                    name="frecuencia" 
                    value="mensual"
                    checked={formData.frecuencia === 'mensual'}
                    onChange={handleChange}
                  />
                  <span>Mensual</span>
                </label>
              </div>
            </fieldset>

            <label className="terminos">
              <input 
                type="checkbox" 
                id="terminos" 
                name="terminos" 
                required 
                checked={formData.terminos}
                onChange={handleChange}
              />
              <span>Acepto recibir correos y los términos del servicio.</span>
            </label>

            <button type="submit" className="boton-enviar" disabled={enviando}>
              <span>{enviando ? 'Enviando...' : 'Suscribirme'}</span>
            </button>

            <div 
              ref={mensajeRef}
              className={`mensaje ${mensaje.texto ? 'activo' : ''} ${mensaje.tipo}`} 
              role="status"
            >
              {mensaje.texto}
            </div>
          </form>
        </section>
      </main>

      <footer className="pie">
        <div className="contenedor">
          <p><em>Hecho con cariño</em> · Web de Cucho © 2026</p>
        </div>
      </footer>
    </>
  );
}

export default App;
