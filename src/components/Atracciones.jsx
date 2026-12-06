import { useState, useEffect } from 'react';
import './Atracciones.css';
import promo1Img from '../assets/promo1.jfif';
import promo2Img from '../assets/promo2.jfif';
import trampolinImg from '../assets/trampolin.jpeg';
import bowlingImg from '../assets/bowling.jfif';
import tirolesaImg from '../assets/tirolesa.jpg';
import laserImg from '../assets/laser.jfif';

const PROMO_IMAGENES = [
  {
    src: promo1Img,
    alt: 'Promo 1 - Trampoline Park',
  },
  {
    src: promo2Img,
    alt: 'Promo 2 - XtremeFun',
  },
];

const mapearAtraccionId = (nombrePaquete) => {
  const n = nombrePaquete.toLowerCase();
  if (n.includes('trampoline')) return { id: 'trampoline', minutos: 60 };
  if (n.includes('bowling')) return { id: 'bowling', minutos: 45 };
  if (n.includes('tirolesa')) return { id: 'tirolesa', minutos: 15 };
  if (n.includes('láser') || n.includes('laser')) return { id: 'lasertag', minutos: 15 };
  return { id: 'trampoline', minutos: 60 };
};

const Atracciones = ({
  abrirModalGlobal,
  clienteActual,
  onRequiereLoginCliente,
  onIniciarPagoQr,
}) => {
  const [carrito, setCarrito] = useState([]);
  const [promoIndex, setPromoIndex] = useState(0);

  // Cambio automático cada 4 segundos
  useEffect(() => {
    const intervalo = setInterval(() => {
      setPromoIndex((prev) => (prev + 1) % PROMO_IMAGENES.length);
    }, 4000);
    return () => clearInterval(intervalo);
  }, []);

  const irPromoAnterior = () => {
    setPromoIndex((prev) => (prev === 0 ? PROMO_IMAGENES.length - 1 : prev - 1));
  };

  const irPromoSiguiente = () => {
    setPromoIndex((prev) => (prev + 1) % PROMO_IMAGENES.length);
  };

  const paquetes = [
    {
      id: 1,
      nombre: 'Trampoline Park',
      precio: 50,
      desc: '1 Hora de salto en todas las zonas.',
      img: trampolinImg,
    },
    {
      id: 2,
      nombre: 'Bowling',
      precio: 40,
      desc: '1 Turno completo. Incluye calzados.',
      img: bowlingImg,
    },
    {
      id: 3,
      nombre: 'Tirolesa Extrema',
      precio: 60,
      desc: 'Descenso completo con equipo de seguridad.',
      img: tirolesaImg,
    },
    {
      id: 4,
      nombre: 'Láser Tag',
      precio: 45,
      desc: 'Partida de 15 minutos por equipos.',
      img: laserImg,
    },
  ];

  const agregarAlCarrito = (producto) => {
    const existe = carrito.find((item) => item.id === producto.id);
    if (existe) {
      setCarrito(
        carrito.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        )
      );
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const eliminarDelCarrito = (id) => {
    setCarrito(carrito.filter((item) => item.id !== id));
  };

  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  const finalizarCompra = () => {
    if (carrito.length === 0) {
      alert('Tu carrito está vacío. ¡Elige una atracción!');
      return;
    }

    if (!clienteActual) {
      if (onRequiereLoginCliente) {
        onRequiereLoginCliente();
      } else {
        alert('Ingrese a su cuenta para realizar el pago.');
      }
      return;
    }

    const pasesPorAtraccion = carrito.map((item) => {
      const meta = mapearAtraccionId(item.nombre);
      return {
        atraccionId: meta.id,
        nombre: item.nombre,
        total: item.cantidad,
        restantes: item.cantidad,
        minutos: meta.minutos,
      };
    });

    if (onIniciarPagoQr) {
      onIniciarPagoQr({
        tipo: 'atracciones',
        items: carrito,
        montoTotal: total,
        pasesPorAtraccion,
        mostrarFacturaDirecta: true,
      });
    } else {
      abrirModalGlobal(
        '¡Compra Exitosa!',
        `Has comprado ${carrito.reduce((acc, item) => acc + item.cantidad, 0)} paquetes por un total de Bs. ${total}.`,
        true
      );
    }

    setCarrito([]);
  };

  return (
    <div className="atracciones-page">
      <div className="promo-banner-light">
        <div className="promo-content">
          <span className="promo-tag">🔥 PROMO DE LA SEMANA</span>
          <h2>
            ¡Ven con tus amigos y <span className="highlight">salten juntos!</span>
          </h2>
          <p>Compra 2 horas de Trampoline Park y llévate gratis 1 refresco grande.</p>
          <button
            type="button"
            className="btn-primary"
            onClick={() =>
              abrirModalGlobal(
                'Promoción Especial',
                'Válido solo los días viernes de 15:00 a 18:00. Muestra este código en caja para reclamar tu bebida.'
              )
            }
          >
            Reclamar Beneficio
          </button>
        </div>

        <div className="promo-carousel">
          <img
            src={PROMO_IMAGENES[promoIndex].src}
            alt={PROMO_IMAGENES[promoIndex].alt}
            className="promo-img"
          />

          <button
            type="button"
            className="promo-carousel-btn prev"
            onClick={irPromoAnterior}
            aria-label="Imagen anterior"
          >
            ‹
          </button>

          <button
            type="button"
            className="promo-carousel-btn next"
            onClick={irPromoSiguiente}
            aria-label="Siguiente imagen"
          >
            ›
          </button>

          <div className="promo-carousel-dots">
            {PROMO_IMAGENES.map((img, index) => (
              <button
                key={img.alt}
                type="button"
                className={`promo-dot ${index === promoIndex ? 'active' : ''}`}
                onClick={() => setPromoIndex(index)}
                aria-label={`Ver promoción ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="seccion-header">
        <h2 className="title">
          Elige tu <span className="highlight">Aventura</span>
        </h2>
        <p className="description">Selecciona tus atracciones favoritas y prepárate para la diversión.</p>
      </div>

      <div className="paquetes-grid-light">
        {paquetes.map((paq) => (
          <div key={paq.id} className="paquete-card-light">
            <div className="card-img-container">
              <img src={paq.img} alt={paq.nombre} />
            </div>
            <div className="card-info">
              <h3>{paq.nombre}</h3>
              <p className="desc">{paq.desc}</p>
              <p className="precio-light">Bs. {paq.precio.toFixed(2)}</p>

              <button type="button" className="btn-add-con-imagen" onClick={() => agregarAlCarrito(paq)}>
                <img src={paq.img} alt="icon" className="btn-thumb" />
                <span>Agregar al Carrito 🛒</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {carrito.length > 0 && (
        <div className="carrito-flotante-light">
          <div className="carrito-header">
            <h3>Tu Carrito 🛒</h3>
            <span>{carrito.reduce((acc, item) => acc + item.cantidad, 0)} items</span>
          </div>
          <div className="carrito-items">
            {carrito.map((item) => (
              <div key={item.id} className="carrito-item">
                <span>
                  {item.cantidad}x {item.nombre}
                </span>
                <span>Bs. {item.precio * item.cantidad}</span>
                <button
                  type="button"
                  onClick={() => eliminarDelCarrito(item.id)}
                  className="btn-delete"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <div className="carrito-footer">
            <div className="total">
              <span>Total:</span>
              <span className="total-precio">Bs. {total}</span>
            </div>
            <button type="button" className="btn-primary btn-full" onClick={finalizarCompra}>
              Pagar y Generar QR 📱
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Atracciones;