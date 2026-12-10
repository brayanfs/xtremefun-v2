import { useState } from 'react';
import './InformeProyecto.css';
import fig13Img from '../assets/13.png';
import fig14Img from '../assets/14.png';
import fig15Img from '../assets/15.png';
import fig16Img from '../assets/16.png';
import fig17Img from '../assets/17.png';
import fig18Img from '../assets/18.png';
import fig19Img from '../assets/19.png';
import fig20Img from '../assets/20.png';
import fig21Img from '../assets/21.png';
import fig22Img from '../assets/22.png';
import fig23Img from '../assets/23.png';
import fig24Img from '../assets/24.png';
import fig25Img from '../assets/25.png';

// =========================================================================
// ESPACIO PARA IMPORTAR TUS DIAGRAMAS DESDE src/assets/
import dfd0Img from '../assets/diagrama1.jfif';
import dfd1Img from '../assets/diagrama4.jfif';
import dfd2Img from '../assets/diagrama5.jfif';
import derImg from '../assets/diagrama6.jpeg';
import dtsImg from '../assets/diagrama7.jfif';
import casosUsoImg from '../assets/diagrama8.jpeg';
import conceptualImg from '../assets/diagrama9.jpeg';
import secuenciaImg from '../assets/diagrama10.jpeg';
import actividadesImg from '../assets/diagrama11.jfif';
import clasesImg from '../assets/diagrama12.jpeg';
// =========================================================================

// =========================================================================
// IMPORTACIÓN DEL VIDEO LOCAL DESDE src/assets/
// Guarda tu archivo (ej. demo_xtremefun.mp4) en src/assets/ y ajusta el nombre si cambia:
import videoLocal from '../assets/diagram1.mp4';
// =========================================================================

// Convierte automáticamente enlaces normales de YouTube (watch, shorts, youtu.be) a formato /embed/
const obtenerUrlEmbed = (url) => {
  if (!url) return '';
  const matchYt = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (matchYt) {
    return `https://www.youtube.com/embed/${matchYt[1]}`;
  }
  return url;
};

const VIDEOS_PROYECTO = [
  {
    id: 'video-local',
    etiqueta: 'Video 1 • Local',
    titulo: 'Demostración de diagrama del Sistema Xtreme Fun',
    descripcion:
      'explicacion sobre diagrama usado en el proyecto, mostrando la arquitectura y flujo operativo en xtreme fun.',
    tipo: 'local',
    src: videoLocal,
  },
  {
    id: 'video-enlace',
    etiqueta: 'Video 2 • Enlace',
    titulo: 'Presentación de diagramas en Línea del Proyecto',
    descripcion:
      'Explicación audiovisual alojada en línea sobre la arquitectura y flujo operativo en xtremefun .',
    tipo: 'enlace',
    // Reemplaza con tu enlace de YouTube o enlace directo .mp4:
    url: 'https://www.youtube.com/watch?v=SRXH9AbT280&list=RDG1uR4_OGpTk&index=8',
  },
];

// Generador de marcador visual SVG mientras conectas tus diagramas reales en src/assets/
const crearPlaceholderDiagrama = (codigo, titulo, subtitulo, colorFondo = '#2C3E50') => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="500" viewBox="0 0 900 500">
    <rect width="900" height="500" fill="${colorFondo}" rx="16"/>
    <rect x="28" y="28" width="844" height="444" fill="none" stroke="#F4B41A" stroke-width="2" stroke-dasharray="10 6" rx="12"/>
    <rect x="55" y="55" width="140" height="34" fill="#F4B41A" rx="17"/>
    <text x="125" y="77" font-family="sans-serif" font-size="14" font-weight="bold" fill="#2C3E50" text-anchor="middle">${codigo}</text>
    <text x="450" y="225" font-family="sans-serif" font-size="28" font-weight="bold" fill="#FFFFFF" text-anchor="middle">${titulo}</text>
    <text x="450" y="268" font-family="sans-serif" font-size="17" fill="#CBD5E1" text-anchor="middle">${subtitulo}</text>
    <text x="450" y="340" font-family="sans-serif" font-size="14" fill="#F4B41A" text-anchor="middle">Reemplaza esta imagen importando el archivo desde src/assets/</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const INTEGRANTES = [
  'Carvajal Quisbert Valeria Nayely',
  'Choque Pericon Beymar Brayan',
  'Choque Pillco Celeste Zomer',
  'Hino Flores Luis Arturo',
  'Huchani Vargas Yasmin Carla',
  'Rios Larico Adriana',
];

const TARIFAS = [
  { servicio: '30 minutos', precio: 'Bs. 50', obs: 'Por persona' },
  { servicio: '1 hora', precio: 'Bs. 65', obs: 'Por persona' },
  { servicio: '2 horas', precio: 'Bs. 85', obs: 'Por persona' },
  { servicio: 'Ilimitado', precio: 'Bs. 100', obs: 'Por persona' },
  { servicio: 'Calcetines tobilleras', precio: 'Bs. 25', obs: 'Obligatorios para saltar' },
  { servicio: 'Calcetines largos', precio: 'Bs. 35', obs: 'Obligatorios para saltar' },
  { servicio: 'Paquete Saltarín', precio: 'Promoción', obs: '4 personas por 1 hora, tiempo duplicado' },
  { servicio: 'Jueves 2x1', precio: 'Descuento', obs: 'Promoción semanal' },
];

const CRONOGRAMA = [
  { n: 1, fase: 'Levantamiento de información', inicio: '01/10/2026', fin: '16/10/2026', duracion: '15 días', estado: 'Completado' },
  { n: 2, fase: 'Parte I: Planteamiento', inicio: '05/10/2026', fin: '25/10/2026', duracion: '20 días', estado: 'Completado' },
  { n: 3, fase: 'Parte II: Análisis estructurado', inicio: '19/10/2026', fin: '16/11/2026', duracion: '28 días', estado: 'Completado' },
  { n: 4, fase: 'Parte III: Análisis y diseño OO', inicio: '02/11/2026', fin: '23/11/2026', duracion: '21 días', estado: 'Completado' },
  { n: 5, fase: 'Desarrollo del sistema', inicio: '02/11/2026', fin: '30/11/2026', duracion: '28 días', estado: 'Completado' },
  { n: 6, fase: 'Pruebas y correcciones', inicio: '23/11/2026', fin: '04/12/2026', duracion: '11 días', estado: 'Completado' },
  { n: 7, fase: 'Informe final e impresión', inicio: '25/11/2026', fin: '07/12/2026', duracion: '12 días', estado: 'Completado' },
  { n: 8, fase: 'Defensa del proyecto', inicio: '08/12/2026', fin: '09/12/2026', duracion: '1 día', estado: 'Pendiente' },
];

const DIAGRAMAS_ESTRUCTURADOS = [
  {
    id: 'dfd0',
    figura: 'Figura 3',
    titulo: 'Diagrama de Contexto (Nivel 0)',
    descripcion: 'Entidades externas (Cliente, Cajero, Operador, Gerente, Pasarela, WhatsApp API, SIN) y flujos principales del sistema.',
    src: dfd0Img,
  },
  {
    id: 'dfd1',
    figura: 'Figura 4',
    titulo: 'DFD Nivel 1: Lista de Procesos',
    descripcion: '6 procesos principales: Registrar Venta, Gestionar Exención, Registrar Pago, Emitir Factura/Tickets, Controlar Ingreso y Reportar.',
    src: dfd1Img,
  },
  {
    id: 'dfd2',
    figura: 'Figura 5',
    titulo: 'DFD Nivel 2: Proceso 1 Registrar Venta',
    descripcion: 'Descomposición en subprocesos: 1.1 Consultar Disponibilidad, 1.2 Identificar/Registrar Cliente, 1.3 Calcular Monto y 1.4 Guardar Venta.',
    src: dfd2Img,
  },
  {
    id: 'der',
    figura: 'Figura 6',
    titulo: 'Diagrama Entidad-Relación (DER)',
    descripcion: '13 entidades normalizadas en 3FN: Cliente, ExencionResponsabilidad, VentaTicket, Producto, DetalleVenta, Factura, Pago, TicketEntrada, etc.',
    src: derImg,
  },
  {
    id: 'dts',
    figura: 'Figura 7',
    titulo: 'Diagrama de Transición de Estados (DTS)',
    descripcion: 'Ciclo de vida de una venta: Pendiente → Con exención firmada → Pagada → En uso → Finalizada (o Cancelada / Expirada).',
    src: dtsImg,
  },
];

const DIAGRAMAS_UML = [
  {
    id: 'uc',
    figura: 'Figura 8',
    titulo: 'Diagrama de Casos de Uso (UML)',
    descripcion: 'Módulos de Atención al Cliente y Ventas (UC1.1–UC1.9), Control de Ingreso (UC2.1–UC2.3) y Administración (UC3.1–UC3.3).',
    src: casosUsoImg,
  },
  {
    id: 'conceptual',
    figura: 'Figura 9',
    titulo: 'Modelo Conceptual del Dominio',
    descripcion: 'Clases del dominio del negocio con sus asociaciones y multiplicidades principales.',
    src: conceptualImg,
  },
  {
    id: 'secuencia',
    figura: 'Figura 10',
    titulo: 'Diagrama de Secuencia: Venta, Contrato, Pago y Factura',
    descripcion: 'Interacción cronológica entre Cajero, UI, ControladorVenta, ExencionResponsabilidad, VentaTicket, Pago, Factura, BD y WhatsApp.',
    src: secuenciaImg,
  },
  {
    id: 'actividades',
    figura: 'Figura 11',
    titulo: 'Diagrama de Actividades (Carriles)',
    descripcion: 'Flujo operativo dividido en 4 carriles: Cliente, Cajero/Personal, Sistema XtremeFun y Servicios Externos (Pagos, SIN, WhatsApp).',
    src: actividadesImg,
  },
  {
    id: 'clases',
    figura: 'Figura 12',
    titulo: 'Diagrama de Clases de Diseño',
    descripcion: 'Atributos tipados, claves PK/FK y métodos de negocio (+verificarExencion(), +calcularMontoTotal(), +generarCodigoQR(), +validarVigencia()).',
    src: clasesImg,
  },
];

const PROTOTIPOS_PANTALLAS = [
  {
    figura: 'Figura 13',
    titulo: 'Pantalla de identificación del cliente por CI',
    descripcion: 'Ingreso del número de Cédula de Identidad para verificar si el cliente ya está registrado.',
    src: fig13Img,
  },
  {
    figura: 'Figura 14',
    titulo: 'Registro de nuevo cliente',
    descripcion: 'Formulario de alta con CI, nombre, apellido, teléfono y correo electrónico.',
    src: fig14Img,
  },
  {
    figura: 'Figura 15',
    titulo: 'Exención de responsabilidad (waiver) y firma del cliente',
    descripcion: 'Lectura de términos y firma digital obligatoria antes de continuar con el pago.',
    src: fig15Img,
  },
  {
    figura: 'Figura 16',
    titulo: 'Confirmación de la exención firmada',
    descripcion: 'Visualización del ID de exención generado, vigencia y firma registrada.',
    src: fig16Img,
  },
  {
    figura: 'Figura 17',
    titulo: 'Pantalla de inicio de XtremeFun',
    descripcion: 'Vista principal del sistema con navegación hacia reservas, eventos y panel administrativo.',
    src: fig17Img,
  },
  {
    figura: 'Figura 18',
    titulo: 'Tienda y paquetes de XtremeFun',
    descripcion: 'Selección de atracciones y planes (Trampoline Park, Bowling, Tirolesa Extrema, Láser Tag) y extras.',
    src: fig18Img,
  },
  {
    figura: 'Figura 19',
    titulo: 'Carrito de compras',
    descripcion: 'Resumen de ítems agregados, cantidades y total parcial antes del cobro.',
    src: fig19Img,
  },
  {
    figura: 'Figura 20',
    titulo: 'Módulo de ventas: resumen de compra y selección del método de pago',
    descripcion: 'Confirmación del monto a cobrar y elección de método de pago (Efectivo, QR Simple o Tarjeta).',
    src: fig20Img,
  },
  {
    figura: 'Figura 21',
    titulo: 'Venta y cobro exitoso con ticket y código QR',
    descripcion: 'Generación del código de venta, código QR de acceso y confirmación de envío.',
    src: fig21Img,
  },
  {
    figura: 'Figura 22',
    titulo: 'Factura comercial',
    descripcion: 'Comprobante de XTREMEFUN S.R.L. con NIT/CI, detalle de ítems, subtotal y total a pagar.',
    src: fig22Img,
  },
  {
    figura: 'Figura 23',
    titulo: 'Control de acceso: validación del código QR o ID de venta',
    descripcion: 'Verificación de pase por atracción ingresando el código QR o ID de venta.',
    src: fig23Img,
  },
  {
    figura: 'Figura 24',
    titulo: 'Pase activado y manilla asignada',
    descripcion: 'Confirmación de ingreso con asignación de manilla física (por ejemplo, M-407).',
    src: fig24Img,
  },
  {
    figura: 'Figura 25',
    titulo: 'Monitoreo en vivo de tiempos de la atracción',
    descripcion: 'Seguimiento en tiempo real del cliente activo, hora de ingreso/salida y tiempo restante.',
    src: fig25Img,
  },
];

const ACONTECIMIENTOS = [
  { n: 1, evento: 'El cliente consulta precios y cupos', respuesta: 'Muestra tarifas, promociones y disponibilidad', tipo: 'Flujo de datos' },
  { n: 2, evento: 'El cajero o cliente registra una venta', respuesta: 'Calcula tarifa, extras y promoción; crea venta Pendiente', tipo: 'Flujo de datos' },
  { n: 3, evento: 'El cliente (o tutor) firma la exención', respuesta: 'Registra exención con fecha, hora, firmante, menores e IP; pasa a Con exención', tipo: 'Flujo de datos' },
  { n: 4, evento: 'El cliente elige medio de pago y paga', respuesta: 'Verifica exención, registra el pago y pasa venta a Pagada', tipo: 'Flujo de datos' },
  { n: 5, evento: 'Se completa el pago de una venta', respuesta: 'Emite factura, valida con SIN y genera tickets con pulsera y QR', tipo: 'Control' },
  { n: 6, evento: 'El sistema confirma la venta', respuesta: 'Envía confirmación con QR por WhatsApp', tipo: 'Flujo de datos' },
  { n: 7, evento: 'El cliente llega con su pulsera o QR', respuesta: 'Valida el ticket y autoriza el ingreso', tipo: 'Flujo de datos' },
  { n: 8, evento: 'Ocurre un accidente o incidente', respuesta: 'Registra el incidente asociado a la atracción y al cliente', tipo: 'Flujo de datos' },
  { n: 9, evento: 'El administrador actualiza tarifas/promos/personal', respuesta: 'Actualiza el catálogo', tipo: 'Flujo de datos' },
  { n: 10, evento: 'El administrador solicita un reporte', respuesta: 'Genera reporte de ventas, ocupación o incidentes', tipo: 'Flujo de datos' },
  { n: 11, evento: 'Vence el plazo de una venta pendiente', respuesta: 'Cambia la venta a Expirada', tipo: 'Temporal' },
];

const REQUISITOS = [
  { cod: 'RF1', categoria: 'Funcional', desc: 'Consultar tarifas, promociones y disponibilidad.' },
  { cod: 'RF2', categoria: 'Funcional', desc: 'Registrar ventas presenciales y en línea.' },
  { cod: 'RF3', categoria: 'Funcional', desc: 'Exigir firma de exención de responsabilidad (tutor si hay menores) antes del pago.' },
  { cod: 'RF4', categoria: 'Funcional', desc: 'Calcular tarifas, calcetines y promociones (Jueves 2x1, Paquete Saltarín).' },
  { cod: 'RF5', categoria: 'Funcional', desc: 'Registrar pagos en Efectivo, Tarjeta, Pago QR y Pago posterior.' },
  { cod: 'RF6', categoria: 'Funcional', desc: 'Emitir factura en PDF con numeración correlativa.' },
  { cod: 'RF7', categoria: 'Funcional', desc: 'Generar tickets con pulsera y código QR y validar el ingreso.' },
  { cod: 'RF8', categoria: 'Funcional', desc: 'Registrar incidentes asociados a atracciones y clientes.' },
  { cod: 'RF9', categoria: 'Funcional', desc: 'Generar reportes de ventas, ocupación e incidentes.' },
  { cod: 'RF10', categoria: 'Funcional', desc: 'Gestionar usuarios con roles de administrador y cajero.' },
  { cod: 'RNF1', categoria: 'No Funcional', desc: 'Interfaz web responsiva para computadora y celular.' },
  { cod: 'RNF2', categoria: 'No Funcional', desc: 'Autenticación y control de acceso por roles.' },
  { cod: 'RNF3', categoria: 'No Funcional', desc: 'Tiempo de respuesta menor a 3 segundos en operaciones de caja.' },
  { cod: 'RNF4', categoria: 'No Funcional', desc: 'Respaldo diario de la base de datos.' },
  { cod: 'RNF5', categoria: 'No Funcional', desc: 'Facturación desacoplada mediante interfaz para cambiar de facturador.' },
];

const DICCIONARIO_DATOS = [
  { dato: 'datos_cliente', def: 'ci + nombre + apellido + telefono + (email) + (fecha_nacimiento)' },
  { dato: 'solicitud_venta', def: 'datos_cliente + {atraccion + tarifa + personas} + {extra} + fecha_programada' },
  { dato: 'firma_exencion', def: 'firmante + ci_firmante + (nombre_tutor) + cantidad_menores + fecha_hora + ip + firma_digital' },
  { dato: 'medio_pago', def: '[ Efectivo | Tarjeta | Pago QR | Pago posterior ]' },
  { dato: 'venta', def: 'id + subtotal + descuento + monto_total + estado' },
  { dato: 'factura', def: 'numero + nit_ci + codigo_control + monto_total + fecha_emision' },
  { dato: 'ticket_entrada', def: 'codigo_pulsera + atraccion + tarifa + hora_inicio + hora_fin' },
  { dato: 'estado_venta', def: '[ Pendiente | Con exención | Pagada | En uso | Finalizada | Cancelada | Expirada ]' },
  { dato: 'incidente', def: 'atraccion + (cliente) + empleado + descripcion + gravedad + fecha_hora + acciones_tomadas' },
];

function CarruselInforme({ tituloSeccion, items, onAmpliarImagen }) {
  const [indice, setIndice] = useState(0);
  const actual = items[indice];

  const anterior = () => setIndice((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  const siguiente = () => setIndice((prev) => (prev + 1) % items.length);

  return (
    <div className="inf-carousel-card">
      <div className="inf-carousel-topbar">
        <div>
          <span className="inf-badge-figura">{actual.figura}</span>
          <h4>{actual.titulo}</h4>
        </div>
        <div className="inf-carousel-counter">
          {indice + 1} / {items.length}
        </div>
      </div>

      <p className="inf-carousel-desc">{actual.descripcion}</p>

      <div className="inf-carousel-stage">
        <img
          src={actual.src}
          alt={actual.titulo}
          className="inf-carousel-img"
          onClick={() => onAmpliarImagen(actual)}
          title="Haz clic para ampliar el diagrama"
        />

        <button
          type="button"
          className="inf-carousel-arrow prev"
          onClick={anterior}
          aria-label={`Anterior en ${tituloSeccion}`}
        >
          ‹
        </button>
        <button
          type="button"
          className="inf-carousel-arrow next"
          onClick={siguiente}
          aria-label={`Siguiente en ${tituloSeccion}`}
        >
          ›
        </button>

        <button
          type="button"
          className="inf-zoom-btn"
          onClick={() => onAmpliarImagen(actual)}
        >
          🔍 Ampliar diagrama
        </button>
      </div>

      <div className="inf-carousel-tabs">
        {items.map((item, idx) => (
          <button
            key={item.titulo}
            type="button"
            className={`inf-tab-pill ${idx === indice ? 'active' : ''}`}
            onClick={() => setIndice(idx)}
          >
            {item.figura}: {item.titulo.split(':')[0]}
          </button>
        ))}
      </div>
    </div>
  );
}

const InformeProyecto = ({ volverAlInicio }) => {
  const [seccionActiva, setSeccionActiva] = useState('parte1');
  const [filtroCronograma, setFiltroCronograma] = useState('Todos');
  const [filtroReq, setFiltroReq] = useState('Todos');
  const [busquedaDiccionario, setBusquedaDiccionario] = useState('');
  const [imagenModal, setImagenModal] = useState(null);

  const cronogramaFiltrado =
    filtroCronograma === 'Todos'
      ? CRONOGRAMA
      : CRONOGRAMA.filter((item) => item.estado === filtroCronograma);

  const requisitosFiltrados =
    filtroReq === 'Todos'
      ? REQUISITOS
      : REQUISITOS.filter((r) => r.categoria === filtroReq);

  const diccionarioFiltrado = DICCIONARIO_DATOS.filter(
    (d) =>
      d.dato.toLowerCase().includes(busquedaDiccionario.toLowerCase()) ||
      d.def.toLowerCase().includes(busquedaDiccionario.toLowerCase())
  );

  const irASeccion = (id) => {
    setSeccionActiva(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="informe-page">
      <nav className="informe-navbar">
        <div className="informe-nav-brand">
          <span className="inf-dot-brand" />
          <span>INFORME TÉCNICO • INF-241</span>
        </div>

        <div className="informe-nav-links">
          <button
            type="button"
            className={seccionActiva === 'caratula' ? 'active' : ''}
            onClick={() => irASeccion('caratula')}
          >
            Carátula
          </button>
          <button
            type="button"
            className={seccionActiva === 'parte1' ? 'active' : ''}
            onClick={() => irASeccion('parte1')}
          >
            Parte I: Planteamiento
          </button>
          <button
            type="button"
            className={seccionActiva === 'parte2' ? 'active' : ''}
            onClick={() => irASeccion('parte2')}
          >
            Parte II: Estructurado
          </button>
          <button
            type="button"
            className={seccionActiva === 'parte3' ? 'active' : ''}
            onClick={() => irASeccion('parte3')}
          >
            Parte III: UML y Diseño
          </button>
          <button
            type="button"
            className={seccionActiva === 'prototipos' ? 'active' : ''}
            onClick={() => irASeccion('prototipos')}
          >
            Prototipos y Cierre
          </button>
          <button
            type="button"
            className={seccionActiva === 'videos' ? 'active' : ''}
            onClick={() => irASeccion('videos')}
          >
            Videos
          </button>
        </div>

        {volverAlInicio && (
          <button type="button" className="btn-volver-app" onClick={volverAlInicio}>
            ← Volver a la App
          </button>
        )}
      </nav>

      <section id="caratula" className="caratula-hero">
        <div className="caratula-card">
          <div className="caratula-institucion">
            <span className="caratula-tag">UNIVERSIDAD MAYOR DE SAN ANDRÉS</span>
            <p>FACULTAD DE CIENCIAS PURAS Y NATURALES • CARRERA DE INFORMÁTICA</p>
            <p className="caratula-materia">INF-241 • Análisis y Diseño de Sistemas de Información</p>
          </div>

          <h1 className="caratula-titulo">
            SISTEMA DE VENTAS, EXENCIÓN DE RESPONSABILIDAD Y FACTURACIÓN PARA{' '}
            <span>XTREME FUN</span>
          </h1>
          <p className="caratula-subtitulo">(Parque de Trampolines – Megacenter)</p>

          <div className="caratula-meta-grid">
            <div className="caratula-box">
              <span className="caratula-label">Docente</span>
              <strong>Mgr. Miguel Cotaña Mier</strong>
            </div>
            <div className="caratula-box">
              <span className="caratula-label">Lugar y Gestión</span>
              <strong>La Paz - Bolivia • Gestión 2026</strong>
            </div>
          </div>

          <div className="caratula-integrantes">
            <h3>Integrantes del Equipo</h3>
            <div className="integrantes-grid">
              {INTEGRANTES.map((nombre, idx) => (
                <div key={nombre} className="integrante-pill">
                  <span className="integrante-num">{idx + 1}</span>
                  <span>{nombre}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="caratula-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => irASeccion('parte1')}
            >
              Explorar Informe Completo ↓
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => irASeccion('parte3')}
            >
              Ir directo a Diagramas UML
            </button>
          </div>
        </div>
      </section>

      <div className="informe-contenido">
        <section id="parte1" className="informe-seccion">
          <div className="seccion-titulo-bloque">
            <span className="parte-badge">PARTE I</span>
            <h2>Planteamiento del Proyecto</h2>
            <p>Contexto empresarial, problemática actual, objetivos, alcances y planificación.</p>
          </div>

          <div className="grid-dos-columnas">
            <div className="info-card">
              <h3>1. Introducción y Antecedentes (XTREMEFUN S.R.L.)</h3>
              <p>
                <strong>Xtreme Fun</strong> opera en el complejo <strong>Megacenter</strong> (La Paz)
                ofreciendo trampolines por tiempo de uso, calcetines antideslizantes obligatorios y
                promociones como el <strong>Jueves 2x1</strong> y el <strong>Paquete Saltarín</strong>.
              </p>
              <p>
                El proyecto sigue la norma <strong>ISO/IEC 12207</strong> y la normativa de
                facturación en línea del <strong>SIN</strong>, integrando ventas, exención legal
                firmada antes del cobro, facturación y control de ingreso con pulsera y QR.
              </p>
            </div>

            <div className="info-card">
              <h3>Tabla 1. Tarifas Vigentes del Parque</h3>
              <div className="tabla-wrapper">
                <table className="informe-tabla">
                  <thead>
                    <tr>
                      <th>Servicio</th>
                      <th>Precio</th>
                      <th>Observación</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TARIFAS.map((t) => (
                      <tr key={t.servicio}>
                        <td><strong>{t.servicio}</strong></td>
                        <td><span className="precio-badge">{t.precio}</span></td>
                        <td>{t.obs}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3>3. Planteamiento y Árbol de Problemas</h3>
            <p className="problema-pregunta">
              <strong>Formulación del problema:</strong> ¿Cómo integrar la venta, la exención de
              responsabilidad firmada antes del pago, la facturación y el control de ingreso en un
              sistema que reduzca las pérdidas por mal control del tiempo y el riesgo legal por
              accidentes en Xtreme Fun?
            </p>

            <div className="arbol-problemas-grid">
              <div className="arbol-nivel efectos">
                <h4>EFECTOS</h4>
                <div className="arbol-chips">
                  <span>Sobreventa de turnos</span>
                  <span>Pérdidas por tiempo mal controlado</span>
                  <span>Riesgo legal ante accidentes</span>
                  <span>Atención lenta y filas en caja</span>
                  <span>Facturación inconsistente</span>
                </div>
              </div>

              <div className="arbol-nivel central">
                <h4>PROBLEMA CENTRAL</h4>
                <p>
                  Gestión manual y poco integrada de reservas, ventas, facturación y descargos de
                  responsabilidad en Xtreme Fun.
                </p>
              </div>

              <div className="arbol-nivel causas">
                <h4>CAUSAS</h4>
                <div className="arbol-chips">
                  <span>Reservas por teléfono o mensajes</span>
                  <span>Sin control de cupo por turno</span>
                  <span>Contratos de descargo en papel</span>
                  <span>Cobro y factura sin sistema único</span>
                  <span>Sin registro de incidentes</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid-dos-columnas">
            <div className="info-card">
              <h3>4. Objetivo General y Específicos</h3>
              <p className="objetivo-destacado">
                <strong>Objetivo General:</strong> Analizar y diseñar un sistema de información web
                para Xtreme Fun (Megacenter) que gestione ventas, exija la firma de la exención
                antes del pago, emita facturas, entregue tickets con pulsera/QR y controle el
                ingreso bajo los paradigmas estructurado y orientado a objetos.
              </p>
              <ul className="lista-check">
                <li>Levantar requisitos operativos de venta, pago y facturación.</li>
                <li>Modelar con Análisis Estructurado (Yourdon, DFD, DER, DTS).</li>
                <li>Modelar con UML (Casos de uso, Secuencia, Actividades, Estados, Clases).</li>
                <li>Implementar prototipo en React 19 + Vite con servicios desacoplados.</li>
                <li>Garantizar que ninguna venta se cobre sin exención firmada y vigente.</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>5. Alcances, Límites y Stack Tecnológico</h3>
              <ul className="lista-check">
                <li><strong>Alcance:</strong> Parque de trampolines Megacenter; clientes, tarifas, promos, ventas, waiver digital, facturación, QR, ingreso e incidentes.</li>
                <li><strong>Límite operativo:</strong> No incluye bowling, restaurante ni otras sedes en el alcance formal del documento.</li>
                <li><strong>Límite de integración:</strong> Pagos QR/tarjeta, WhatsApp API y facturación SIN operan detrás de interfaces simuladas.</li>
                <li><strong>Herramientas:</strong> PlantUML, Graphviz, React 19, Vite, React Router, qrcode.react y GitHub.</li>
              </ul>
            </div>
          </div>

          <div className="info-card">
            <div className="card-header-flex">
              <h3>6. Planificación y Cronograma de Actividades (Gantt)</h3>
              <div className="filtros-grupo">
                {['Todos', 'Completado', 'Pendiente'].map((estado) => (
                  <button
                    key={estado}
                    type="button"
                    className={`filtro-btn ${filtroCronograma === estado ? 'active' : ''}`}
                    onClick={() => setFiltroCronograma(estado)}
                  >
                    {estado}
                  </button>
                ))}
              </div>
            </div>

            <div className="tabla-wrapper">
              <table className="informe-tabla">
                <thead>
                  <tr>
                    <th>N°</th>
                    <th>Fase / Actividad</th>
                    <th>Inicio</th>
                    <th>Fin</th>
                    <th>Duración</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {cronogramaFiltrado.map((item) => (
                    <tr key={item.n}>
                      <td>{item.n}</td>
                      <td><strong>{item.fase}</strong></td>
                      <td>{item.inicio}</td>
                      <td>{item.fin}</td>
                      <td>{item.duracion}</td>
                      <td>
                        <span className={`estado-pill ${item.estado.toLowerCase()}`}>
                          {item.estado}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="parte2" className="informe-seccion">
          <div className="seccion-titulo-bloque">
            <span className="parte-badge">PARTE II</span>
            <h2>Análisis y Diseño Estructurado</h2>
            <p>Modelo esencial (notación Yourdon), DFD por niveles, DER, DTS y Modelo Relacional 3FN.</p>
          </div>

          <CarruselInforme
            tituloSeccion="Diagramas Estructurados"
            items={DIAGRAMAS_ESTRUCTURADOS}
            onAmpliarImagen={setImagenModal}
          />

          <div className="grid-dos-columnas" style={{ marginTop: '1.75rem' }}>
            <div className="info-card">
              <h3>7.1.c) Lista de Acontecimientos (11 Eventos)</h3>
              <div className="tabla-wrapper tabla-scroll-vertical">
                <table className="informe-tabla">
                  <thead>
                    <tr>
                      <th>N°</th>
                      <th>Acontecimiento</th>
                      <th>Respuesta del Sistema</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ACONTECIMIENTOS.map((ev) => (
                      <tr key={ev.n}>
                        <td>{ev.n}</td>
                        <td><strong>{ev.evento}</strong></td>
                        <td>{ev.respuesta}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="info-card">
              <div className="card-header-flex">
                <h3>7.2.e) Diccionario de Datos</h3>
                <input
                  type="text"
                  className="inf-search-input"
                  placeholder="Filtrar dato..."
                  value={busquedaDiccionario}
                  onChange={(e) => setBusquedaDiccionario(e.target.value)}
                />
              </div>
              <div className="tabla-wrapper tabla-scroll-vertical">
                <table className="informe-tabla">
                  <thead>
                    <tr>
                      <th>Dato</th>
                      <th>Composición (Notación Yourdon)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {diccionarioFiltrado.map((d) => (
                      <tr key={d.dato}>
                        <td><code>{d.dato}</code></td>
                        <td>{d.def}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="info-card" style={{ marginTop: '1.75rem' }}>
            <h3>8. Modelo Relacional Normalizado (3FN - 13 Tablas)</h3>
            <div className="relacional-grid">
              <div className="rel-item"><strong>clientes</strong><span>ci (PK), nombre, apellido, telefono, email, fecha_nacimiento, fecha_registro</span></div>
              <div className="rel-item"><strong>personal</strong><span>empleado_id (PK), ci, nombre, rol</span></div>
              <div className="rel-item"><strong>atracciones</strong><span>atraccion_id (PK), nombre, tipo, capacidad_turno, duracion_turno_min, estado</span></div>
              <div className="rel-item"><strong>tarifas</strong><span>tarifa_id (PK), atraccion_id (FK), nombre, minutos, precio</span></div>
              <div className="rel-item"><strong>promociones</strong><span>promocion_id (PK), nombre, regla, porcentaje, dia_semana</span></div>
              <div className="rel-item"><strong>exenciones</strong><span>exencion_id (PK), cliente_ci (FK), fecha_firma, firma_digital_url, ip_firma, nombre_tutor, cantidad_menores, vigente</span></div>
              <div className="rel-item"><strong>ventas</strong><span>venta_id (PK), cliente_ci (FK), cajero_id (FK), exencion_id (FK), promocion_id (FK), subtotal, descuento, monto_total, estado_venta, codigo_qr</span></div>
              <div className="rel-item"><strong>productos</strong><span>producto_id (PK), nombre, categoria, precio, stock</span></div>
              <div className="rel-item"><strong>detalle_ventas</strong><span>detalle_id (PK), venta_id (FK), producto_id (FK), cantidad, precio_unitario</span></div>
              <div className="rel-item"><strong>tickets_entrada</strong><span>ticket_id (PK), venta_id (FK), atraccion_id (FK), tarifa_id (FK), codigo_pulsera, hora_inicio, hora_fin</span></div>
              <div className="rel-item"><strong>pagos</strong><span>pago_id (PK), venta_id (FK), cajero_id (FK), monto, metodo_pago, fecha_pago</span></div>
              <div className="rel-item"><strong>facturas</strong><span>factura_id (PK), venta_id (FK), nro_factura, nit_ci, codigo_control, fecha_emision</span></div>
              <div className="rel-item"><strong>incidentes</strong><span>incidente_id (PK), atraccion_id (FK), cliente_ci (FK), empleado_id (FK), fecha_hora, descripcion, gravedad, acciones_tomadas</span></div>
            </div>
          </div>
        </section>

        <section id="parte3" className="informe-seccion">
          <div className="seccion-titulo-bloque">
            <span className="parte-badge">PARTE III</span>
            <h2>Análisis y Diseño Orientado a Objetos (UML)</h2>
            <p>Requisitos RF/RNF, Casos de Uso, Modelo Conceptual, Secuencia, Actividades, Clases y Arquitectura.</p>
          </div>

          <CarruselInforme
            tituloSeccion="Diagramas UML"
            items={DIAGRAMAS_UML}
            onAmpliarImagen={setImagenModal}
          />

          <div className="info-card" style={{ marginTop: '1.75rem' }}>
            <div className="card-header-flex">
              <h3>9.1. Especificación de Requisitos (RF y RNF)</h3>
              <div className="filtros-grupo">
                {['Todos', 'Funcional', 'No Funcional'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filtro-btn ${filtroReq === cat ? 'active' : ''}`}
                    onClick={() => setFiltroReq(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="req-grid">
              {requisitosFiltrados.map((req) => (
                <div key={req.cod} className="req-item">
                  <span className={`req-badge ${req.categoria === 'Funcional' ? 'rf' : 'rnf'}`}>
                    {req.cod}
                  </span>
                  <p>{req.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-dos-columnas" style={{ marginTop: '1.75rem' }}>
            <div className="info-card">
              <h3>Tabla 10. Caso de Uso: «Completar venta»</h3>
              <ul className="lista-cu">
                <li><strong>Actor principal:</strong> Cajero (o Cliente en línea).</li>
                <li><strong>Precondición:</strong> Cliente registrado o dado de alta durante la venta.</li>
                <li><strong>Flujo principal:</strong> Seleccionar atracciones/tarifa/extras → Calcular monto y promos → Firmar exención (o tutor) → Elegir medio de pago → Verificar exención y cobrar → Emitir factura, tickets con pulsera/QR y WhatsApp.</li>
                <li><strong>Flujo alterno 3a:</strong> Si el cliente no firma, se bloquea el pago y la venta queda <em>Pendiente</em>.</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>Tabla 11. Caso de Uso: «Validar ingreso»</h3>
              <ul className="lista-cu">
                <li><strong>Actor principal:</strong> Operador de Atracción.</li>
                <li><strong>Precondición:</strong> Venta en estado <em>Pagada</em> y exención vigente registrada.</li>
                <li><strong>Flujo principal:</strong> Escanear pulsera o QR → Verificar fecha, hora y estado → Cambiar venta a <em>En uso</em> e iniciar conteo → Mostrar hora de término.</li>
                <li><strong>Flujo alterno 2a:</strong> Ticket inválido o fuera de horario → Rechazar ingreso.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="prototipos" className="informe-seccion">
          <div className="seccion-titulo-bloque">
            <span className="parte-badge">IMPLEMENTACIÓN Y CIERRE</span>
            <h2>10.4. Prototipos de Interfaz, Conclusiones y Repositorio</h2>
            <p>Flujo completo del prototipo web en React + Vite, conclusiones del análisis y enlace oficial.</p>
          </div>

          <CarruselInforme
            tituloSeccion="Prototipos del Sistema"
            items={PROTOTIPOS_PANTALLAS}
            onAmpliarImagen={setImagenModal}
          />

          <div className="grid-dos-columnas" style={{ marginTop: '1.75rem' }}>
            <div className="info-card">
              <h3>11. Conclusiones</h3>
              <p>
                La combinación del <strong>Análisis Estructurado</strong> (modelo esencial, DFD, DER y
                DTS) y el <strong>Modelado Orientado a Objetos con UML</strong> permitió resolver la
                gestión desconectada de Xtreme Fun en una aplicación web integrada en React.
              </p>
              <p>
                La regla crítica de negocio implementada impide registrar cualquier cobro sin una
                <strong> exención de responsabilidad firmada</strong>, reduciendo el riesgo legal y
                las pérdidas por tiempo excedido.
              </p>
            </div>

            <div className="info-card anexo-card">
              <h3>12. Bibliografía y Anexo del Proyecto</h3>
              <p>
                Basado en Yourdon (1993), Larman (2003), Pressman (2010), Sommerville (2011),
                norma ISO/IEC 12207 y normativa de facturación del SIN Bolivia.
              </p>
              <div className="repo-box">
                <span>Repositorio Oficial GitHub:</span>
                <a
                  href="https://github.com/brayanfs/xtremefun-v2.git"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://github.com/brayanfs/xtremefun-v2.git ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="videos" className="informe-seccion">
          <div className="seccion-titulo-bloque">
            <span className="parte-badge">MULTIMEDIA</span>
            <h2>Videos del Proyecto</h2>
            <p>Demostración local y presentación en línea del sistema Xtreme Fun.</p>
          </div>

          <div className="grid-dos-columnas">
            {VIDEOS_PROYECTO.map((vid) => {
              const esArchivoDirecto =
                vid.tipo === 'enlace' && /\.(mp4|webm|ogg)(\?.*)?$/i.test(vid.url || '');
              const embedSrc = vid.tipo === 'enlace' ? obtenerUrlEmbed(vid.url) : '';

              return (
                <div key={vid.id} className="info-card">
                  <div className="card-header-flex">
                    <span className="inf-badge-figura">{vid.etiqueta}</span>
                    {vid.tipo === 'enlace' && vid.url && (
                      <a
                        href={vid.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inf-video-ext-link"
                      >
                        Abrir enlace ↗
                      </a>
                    )}
                  </div>

                  <h3 style={{ marginTop: '0.5rem' }}>{vid.titulo}</h3>
                  <p>{vid.descripcion}</p>

                  <div className="inf-video-wrapper">
                    {vid.tipo === 'local' ? (
                      <video
                        src={vid.src}
                        controls
                        preload="metadata"
                        className="inf-video-frame"
                      >
                        Tu navegador no soporta la reproducción de video HTML5.
                      </video>
                    ) : esArchivoDirecto ? (
                      <video
                        src={vid.url}
                        controls
                        preload="metadata"
                        className="inf-video-frame"
                      >
                        Tu navegador no soporta la reproducción de video HTML5.
                      </video>
                    ) : (
                      <iframe
                        src={embedSrc}
                        title={vid.titulo}
                        className="inf-video-frame"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {imagenModal && (
        <div className="inf-lightbox-overlay" onClick={() => setImagenModal(null)}>
          <div className="inf-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="inf-lightbox-header">
              <div>
                <span className="inf-badge-figura">{imagenModal.figura}</span>
                <h3>{imagenModal.titulo}</h3>
              </div>
              <button
                type="button"
                className="inf-lightbox-close"
                onClick={() => setImagenModal(null)}
              >
                ✕
              </button>
            </div>
            <img src={imagenModal.src} alt={imagenModal.titulo} className="inf-lightbox-img" />
            <p className="inf-lightbox-caption">{imagenModal.descripcion}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default InformeProyecto;