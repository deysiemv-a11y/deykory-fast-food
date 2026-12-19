import React, { useState, useMemo } from 'react';
import {
  ShoppingBag,
  Plus,
  Minus,
  MapPin,
  Store,
  Send,
  Sparkles,
  CheckCircle2,
  CreditCard,
  Banknote,
  User,
  GraduationCap,
  Building2,
  Hash,
  IdCard,
  Phone,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { BrandLogo, MascotIllustration } from './components.jsx';

const MENU_ITEMS = [
  {
    id: 'hamburguesa-pollo',
    name: 'Hamburguesa de Pollo',
    description: 'Filete de pollo jugoso a la plancha, lechuga fresca, papas al hilo y cremas especiales.',
    price: 5.50,
    type: 'pollo',
  },
  {
    id: 'hamburguesa-carne',
    name: 'Hamburguesa de Carne',
    description: 'Carne sazonada al estilo urbano, queso fundido, vegetales frescos y salsas de la casa.',
    price: 5.50,
    type: 'carne',
  },
  {
    id: 'hamburguesa-huevo',
    name: 'Hamburguesa con Huevo',
    description: 'Hamburguesa clásica coronada con huevo frito dorado, papas al hilo y cremas.',
    price: 4.50,
    type: 'huevo',
  },
  {
    id: 'hamburguesa-hotdog',
    name: 'Hamburguesa con Hot Dog',
    description: 'Combinación doble de carne y hot dog dorado a la plancha con todas las cremas.',
    price: 4.50,
    type: 'hotdog',
  },
  {
    id: 'salchipapa-clasica',
    name: 'Salchipapa Clásica',
    description: 'Papas doradas crujientes con rodajas de hot dog seleccionadas y cremas al gusto.',
    price: 5.0,
    type: 'salchipapa',
  },
];

const CARRERAS_SUGERIDAS = [
  'Economía',
  'Ingeniería de IA y Ciencia de Datos',
  'Ingeniería Industrial',
  'Ingeniería Ambiental y Forestal',
  'Ingeniería de Software y Sistemas',
  'Ingeniería en Energías Renovables',
  'Ingeniería Textil y de Confecciones',
  'Gestión Pública y Desarrollo Social',
  'Otra carrera',
];

export default function App() {
  const [cart, setCart] = useState({
    'hamburguesa-pollo': 1,
  });

  const [deliveryMode, setDeliveryMode] = useState('salon'); // 'salon' | 'puesto'
  const [paymentMethod, setPaymentMethod] = useState('yape'); // 'yape' | 'efectivo'

  // Todos los campos solicitados por el usuario
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    carrera: '',
    piso: '',
    numeroSalon: '',
    dniOCodigo: '',
    celular: '',
    notas: '',
  });
  // Eleccion de cremas
  const [selectedCremas, setSelectedCremas] = useState([]);

  const [errors, setErrors] = useState({});
  const [submittedPreview, setSubmittedPreview] = useState(false);

  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '51944154559';
  const yapeNumber = import.meta.env.VITE_YAPE_NUMBER || '910 623 284';
  const yapeOwner = import.meta.env.VITE_YAPE_OWNER || 'Deysi Mam';
  const pickupLocation = import.meta.env.VITE_PICKUP_LOCATION || 'Puesto Principal - Campus UNAJ';

  const updateQuantity = (id, delta) => {
    setCart((prev) => {
      const nextQty = (prev[id] || 0) + delta;
      if (nextQty <= 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const selectedItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => (cart[item.id] || 0) > 0).map((item) => ({
      ...item,
      quantity: cart[item.id],
      subtotal: item.price * cart[item.id],
    }));
  }, [cart]);

  const totalItems = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.quantity, 0),
    [selectedItems]
  );

  const totalAmount = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.subtotal, 0),
    [selectedItems]
  );

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (totalItems === 0) {
      newErrors.cart = 'Agrega al menos un producto a tu pedido.';
    }
    if (!formData.nombres.trim()) {
      newErrors.nombres = 'Ingresa tus nombres.';
    }
    if (!formData.apellidos.trim()) {
      newErrors.apellidos = 'Ingresa tus apellidos.';
    }
    if (!formData.carrera.trim()) {
      newErrors.carrera = 'Selecciona o escribe tu carrera.';
    }
    if (!formData.dniOCodigo.trim()) {
      newErrors.dniOCodigo = 'Ingresa tu DNI o código de estudiante.';
    } else if (!/^[0-9]{8,12}$/.test(formData.dniOCodigo.trim())) {
      newErrors.dniOCodigo = 'Debe contener entre 8 y 12 dígitos.';
    }

    if (deliveryMode === 'salon') {
      if (!formData.piso.trim()) {
        newErrors.piso = 'Indica el piso.';
      }
      if (!formData.numeroSalon.trim()) {
        newErrors.numeroSalon = 'Indica el número de salón.';
      }
    }

    if (formData.celular.trim() && !/^[0-9]{9}$/.test(formData.celular.trim())) {
      newErrors.celular = 'El celular debe tener 9 dígitos.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const buildWhatsAppMessage = () => {
  const lines = [
    '🍔 *NUEVO PEDIDO - DEYKORY FAST FOOD* 🔥',
    '----------------------------------',
    '*DETALLE DEL PEDIDO:*',
    ...selectedItems.map(
      (item) => `• ${item.quantity}x ${item.name} — S/ ${item.subtotal.toFixed(2)}`
    ),
    `💰 *TOTAL A PAGAR: S/ ${totalAmount.toFixed(2)}*`,
    '----------------------------------',
    '*DATOS DEL CLIENTE:*',
    `👤 *Nombres y Apellidos:* ${formData.nombres.trim()} ${formData.apellidos.trim()}`,
    `🎓 *Carrera:* ${formData.carrera.trim()}`,
    `🪪 *DNI / Código:* ${formData.dniOCodigo.trim()}`,
  ];

  if (formData.celular.trim()) {
    lines.push(`📱 *Celular:* ${formData.celular.trim()}`);
  }

  lines.push('----------------------------------');
  lines.push('*ENTREGA Y PAGO:*');

  if (deliveryMode === 'salon') {
    lines.push('🏫 *Modalidad:* Delivery GRATIS en salón');
    lines.push(`🏢 *Piso:* ${formData.piso.trim()} | *Salón:* ${formData.numeroSalon.trim()}`);
  } else {
    lines.push(`📍 *Modalidad:* Recojo en puesto (${pickupLocation})`);
  }

  lines.push(
    `💳 *Método de pago:* ${paymentMethod === 'yape/plin' ? `Yape/Plin (${yapeNumber})` : 'Efectivo contra entrega'}`
  );

  lines.push('----------------------------------');
  lines.push('*CREMAS SELECCIONADAS:*');

  lines.push(
    selectedCremas.length > 0
      ? `🥫 ${selectedCremas.join(', ')}`
      : 'Sin cremas'
  );

  if (formData.notas.trim()) {
    lines.push(`📝 *Indicaciones adicionales:* ${formData.notas.trim()}`);
  }
return lines.join('\n');
 };

  const handleSendOrder = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      const formEl = document.getElementById('formulario-pedido');
      if (formEl) formEl.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    setSubmittedPreview(true);
    const text = encodeURIComponent(buildWhatsAppMessage());
    const url = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#111111] text-[#FFF8EE] flex flex-col">
      {/* Encabezado Sticky */}
      <header className="sticky top-0 z-40 bg-[#111111]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo className="w-11 h-11" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black tracking-wider text-base sm:text-lg text-[#FFF8EE]">
                  DEYKORY
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-extrabold rounded bg-[#E11D2E] text-white uppercase">
                  Fast Food
                </span>
              </div>
              <p className="text-xs text-[#F59E0B] font-medium">
                Todo el menú desde S/ 4.50 a S/ 5.50 • Delivery gratis en salón
              </p>
            </div>
          </div>

          <a
            href="#formulario-pedido"
            className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#E11D2E] hover:bg-[#B91523] text-white font-bold text-sm transition shadow-lg shadow-[#E11D2E]/25"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>S/ {totalAmount.toFixed(2)}</span>
            {totalItems > 0 && (
              <span className="ml-0.5 px-1.5 py-0.2 text-xs font-black rounded-full bg-[#F59E0B] text-[#111111]">
                {totalItems}
              </span>
            )}
          </a>
        </div>
      </header>

      {/* Hero / Portada */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#1C1A19] to-[#111111]">
        <div className="max-w-3xl mx-auto px-4 py-8 sm:py-10 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="relative shrink-0">
            <div className="absolute inset-0 bg-[#E11D2E]/25 blur-2xl rounded-full" />
            <BrandLogo className="relative w-28 h-28 sm:w-32 sm:h-32 drop-shadow-2xl" />
          </div>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PRECIOS UNIVERSITARIOS  • S/ 4.50 a S/ 5.50</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#FFF8EE] leading-tight">
              Sabor urbano directo hasta tu <span className="text-[#E11D2E]">salón de clases</span>
            </h1>

            <p className="text-sm text-[#FFF8EE]/75 max-w-xl">
              Elige tus hamburguesas favoritas o salchipapa clásica con precios
              desde{' '}
              <strong className="text-[#F59E0B]">S/ 4.50 hasta S/ 5.50</strong>.
              Entrega gratuita en tu piso y salón o recojo rápido en puesto.
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#242120] border border-white/10 text-[#FFF8EE]">
                <MapPin className="w-3.5 h-3.5 text-[#E11D2E]" /> Delivery gratis en salón
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#242120] border border-white/10 text-[#FFF8EE]">
                <Clock className="w-3.5 h-3.5 text-[#F59E0B]" /> Atención rápida entre clases
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Contenido Principal */}
      <main className="max-w-3xl w-full mx-auto px-4 py-6 space-y-8 flex-1 pb-28">
        {/* Sección Menú */}
        <section id="menu" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-[#FFF8EE]">Menú Deykory</h2>
              <p className="text-xs text-[#FFF8EE]/65">
                Todos nuestros productos tienen precio de S/ 4.50 a S/ 5.50
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#E11D2E]/15 border border-[#E11D2E]/40 text-[#E11D2E] text-xs font-extrabold">
              5 opciones • S/ 4.50 a S/ 5.50 c/u
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {MENU_ITEMS.map((item) => {
              const qty = cart[item.id] || 0;
              return (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-2xl bg-[#1C1A19] border transition flex items-center gap-3.5 ${
                    qty > 0
                      ? 'border-[#F59E0B]/60 shadow-lg shadow-[#F59E0B]/5'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  <MascotIllustration type={item.type} />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-extrabold text-base text-[#FFF8EE] leading-snug">
                        {item.name}
                      </h3>
                      <span className="shrink-0 font-black text-base text-[#F59E0B]">
                        S/ {item.price.toFixed(2)}
                      </span>
                    </div>

                    <p className="text-xs text-[#FFF8EE]/70 mt-1 line-clamp-2">
                      {item.description}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#E11D2E] hover:bg-[#B91523] text-white text-xs font-bold transition"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Agregar
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2.5 bg-[#111111] border border-[#F59E0B]/40 rounded-xl px-2 py-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label="Disminuir cantidad"
                            className="w-7 h-7 rounded-lg bg-[#242120] hover:bg-[#E11D2E] text-[#FFF8EE] flex items-center justify-center transition"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-black text-sm min-w-[1.25rem] text-center text-[#F59E0B]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label="Aumentar cantidad"
                            className="w-7 h-7 rounded-lg bg-[#E11D2E] hover:bg-[#B91523] text-white flex items-center justify-center transition"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      {qty > 0 && (
                        <span className="text-xs font-bold text-[#FFF8EE]/80">
                          Subtotal: <strong className="text-[#F59E0B]">S/ {(qty * item.price).toFixed(2)}</strong>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Formulario Completo de Pedido */}
        <section
          id="formulario-pedido"
          className="rounded-2xl bg-[#1C1A19] border border-white/10 p-4 sm:p-6 space-y-5"
        >
          <div className="border-b border-white/10 pb-3">
            <h2 className="text-lg sm:text-xl font-black text-[#FFF8EE]">
              Completa tus datos para el pedido
            </h2>
            <p className="text-xs text-[#FFF8EE]/65 mt-0.5">
              Completa tus datos personales y de ubicación para ubicarte rápido en el campus.
            </p>
          </div>

          {errors.cart && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-[#E11D2E]/15 border border-[#E11D2E] text-xs text-[#FFF8EE]">
              <AlertCircle className="w-4 h-4 text-[#E11D2E] shrink-0" />
              <span>{errors.cart}</span>
            </div>
          )}

          <form onSubmit={handleSendOrder} className="space-y-4" noValidate>
            {/* Modalidad de entrega */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                1. Modalidad de entrega
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeliveryMode('salon')}
                  className={`p-3 rounded-xl border text-left transition flex items-start gap-3 ${
                    deliveryMode === 'salon'
                      ? 'bg-[#E11D2E]/15 border-[#E11D2E] text-[#FFF8EE]'
                      : 'bg-[#111111] border-white/10 text-[#FFF8EE]/70 hover:border-white/25'
                  }`}
                >
                  <MapPin className="w-5 h-5 text-[#E11D2E] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm">Delivery GRATIS en salón</div>
                    <div className="text-[11px] opacity-80">
                      Te lo llevamos a tu piso y número de salón
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMode('puesto')}
                  className={`p-3 rounded-xl border text-left transition flex items-start gap-3 ${
                    deliveryMode === 'puesto'
                      ? 'bg-[#F59E0B]/15 border-[#F59E0B] text-[#FFF8EE]'
                      : 'bg-[#111111] border-white/10 text-[#FFF8EE]/70 hover:border-white/25'
                  }`}
                >
                  <Store className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm">Recojo en puesto</div>
                    <div className="text-[11px] opacity-80">{pickupLocation}</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Nombres y Apellidos */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                2. Identificación del estudiante / cliente
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#FFF8EE]/85 mb-1">
                    Nombres <span className="text-[#E11D2E]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#FFF8EE]/45 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Ej. Fulanito Juanito"
                      value={formData.nombres}
                      onChange={(e) => handleInputChange('nombres', e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#111111] border border-white/15 focus:border-[#F59E0B] focus:outline-none text-sm text-[#FFF8EE] placeholder:text-[#FFF8EE]/35"
                    />
                  </div>
                  {errors.nombres && (
                    <p className="text-[11px] text-[#E11D2E] mt-1">{errors.nombres}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#FFF8EE]/85 mb-1">
                    Apellidos <span className="text-[#E11D2E]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#FFF8EE]/45 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Ej. Mengano Mengano"
                      value={formData.apellidos}
                      onChange={(e) => handleInputChange('apellidos', e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#111111] border border-white/15 focus:border-[#F59E0B] focus:outline-none text-sm text-[#FFF8EE] placeholder:text-[#FFF8EE]/35"
                    />
                  </div>
                  {errors.apellidos && (
                    <p className="text-[11px] text-[#E11D2E] mt-1">{errors.apellidos}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Carrera y DNI / Código */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#FFF8EE]/85 mb-1">
                  Carrera <span className="text-[#E11D2E]">*</span>
                </label>
                <div className="relative">
                  <GraduationCap className="w-4 h-4 text-[#FFF8EE]/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />

                 <select
                    value={formData.carrera}
                    onChange={(e) => handleInputChange('carrera', e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#111111] border border-white/15 focus:border-[#F59E0B] focus:outline-none text-sm text-[#FFF8EE]"
                 >
                    <option value="">Selecciona tu carrera</option>
                    <option value="ECONOMÍA">ECONOMÍA</option>
                    <option value="ADMINISTRACIÓN">ADMINISTRACIÓN</option>
                    <option value="GESTIÓN PÚBLICA">GESTIÓN PÚBLICA</option>
                    <option value="ING. MECATRÓNICA">ING. MECATRÓNICA</option>
                    <option value="ING. SOFTWARE">ING. SOFTWARE</option>
                    <option value="ING. INDUSTRIAL">ING. INDUSTRIAL</option>
                 </select>
                </div>
                {errors.carrera && (
                  <p className="text-[11px] text-[#E11D2E] mt-1">{errors.carrera}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#FFF8EE]/85 mb-1">
                  DNI o Código de estudiante <span className="text-[#E11D2E]">*</span>
                </label>
                <div className="relative">
                  <IdCard className="w-4 h-4 text-[#FFF8EE]/45 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={12}
                    placeholder="Ej. 12345678 o código universitario"
                    value={formData.dniOCodigo}
                    onChange={(e) =>
                      handleInputChange('dniOCodigo', e.target.value.replace(/\D/g, ''))
                    }
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#111111] border border-white/15 focus:border-[#F59E0B] focus:outline-none text-sm text-[#FFF8EE] placeholder:text-[#FFF8EE]/35"
                  />
                </div>
                {errors.dniOCodigo && (
                  <p className="text-[11px] text-[#E11D2E] mt-1">{errors.dniOCodigo}</p>
                )}
              </div>
            </div>

            {/* Piso, Número de salón y Celular */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#FFF8EE]/85 mb-1">
                  Piso {deliveryMode === 'salon' && <span className="text-[#E11D2E]">*</span>}
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-[#FFF8EE]/45 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Ej. 2do piso"
                    value={formData.piso}
                    onChange={(e) => handleInputChange('piso', e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#111111] border border-white/15 focus:border-[#F59E0B] focus:outline-none text-sm text-[#FFF8EE] placeholder:text-[#FFF8EE]/35"
                  />
                </div>
                {errors.piso && <p className="text-[11px] text-[#E11D2E] mt-1">{errors.piso}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#FFF8EE]/85 mb-1">
                  Número de salón{' '}
                  {deliveryMode === 'salon' && <span className="text-[#E11D2E]">*</span>}
                </label>
                <div className="relative">
                  <Hash className="w-4 h-4 text-[#FFF8EE]/45 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Ej. 204 / Aula B"
                    value={formData.numeroSalon}
                    onChange={(e) => handleInputChange('numeroSalon', e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#111111] border border-white/15 focus:border-[#F59E0B] focus:outline-none text-sm text-[#FFF8EE] placeholder:text-[#FFF8EE]/35"
                  />
                </div>
                {errors.numeroSalon && (
                  <p className="text-[11px] text-[#E11D2E] mt-1">{errors.numeroSalon}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#FFF8EE]/85 mb-1">
                  Celular (opcional)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#FFF8EE]/45 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={9}
                    placeholder="Ej. 912345678"
                    value={formData.celular}
                    onChange={(e) =>
                      handleInputChange('celular', e.target.value.replace(/\D/g, ''))
                    }
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#111111] border border-white/15 focus:border-[#F59E0B] focus:outline-none text-sm text-[#FFF8EE] placeholder:text-[#FFF8EE]/35"
                  />
                </div>
                {errors.celular && (
                  <p className="text-[11px] text-[#E11D2E] mt-1">{errors.celular}</p>
                )}
              </div>
            </div>

            {/* Método de pago */}
            <div className="space-y-2 pt-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                3. Método de pago
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('yape/plin')}
                  className={`p-3 rounded-xl border text-left transition flex items-center gap-2.5 ${
                    paymentMethod === 'yape/plin'
                      ? 'bg-[#742284]/25 border-[#A855F7] text-[#FFF8EE]'
                      : 'bg-[#111111] border-white/10 text-[#FFF8EE]/70'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-[#C084FC] shrink-0" />
                  <div>
                    <div className="font-bold text-sm">Yape/Plin</div>
                    <div className="text-[11px] opacity-80">{yapeNumber}</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('efectivo')}
                  className={`p-3 rounded-xl border text-left transition flex items-center gap-2.5 ${
                    paymentMethod === 'efectivo'
                      ? 'bg-emerald-500/15 border-emerald-500 text-[#FFF8EE]'
                      : 'bg-[#111111] border-white/10 text-[#FFF8EE]/70'
                  }`}
                >
                  <Banknote className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <div className="font-bold text-sm">Efectivo</div>
                    <div className="text-[11px] opacity-80">Al recibir pedido</div>
                  </div>
                </button>
              </div>

              {paymentMethod === 'yape/plin' && (
                <div className="p-3 rounded-xl bg-[#111111] border border-[#A855F7]/40 text-xs text-[#FFF8EE]/85 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    Yapea al <strong className="text-[#F59E0B]">{yapeNumber}</strong> ({yapeOwner})
                    y adjunta tu captura en WhatsApp.
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#A855F7]/20 text-[#D8B4FE] font-bold">
                    Monto: S/ {totalAmount.toFixed(2)}
                  </span>
                </div>
              )}
            </div>

           {/* Selección de cremas */}
           <div>
             <label className="block text-xs font-semibold text-[#FFF8EE]/85 mb-2">
               Elige tus cremas (sin costo adicional)
             </label>

             <div className="grid grid-cols-2 gap-2">
               {['Mayonesa', 'Kétchup', 'Mostaza', 'Ají'].map((crema) => (
                 <label
                   key={crema}
                   className="flex items-center gap-2 p-2.5 rounded-xl bg-[#111111] border border-white/15 text-sm text-[#FFF8EE] cursor-pointer"
                >
                 <input
                   type="checkbox"
                   checked={selectedCremas.includes(crema)}
                   onChange={(e) => {
                     setSelectedCremas((prev) =>
                       e.target.checked
                         ? [...prev, crema]
                         : prev.filter((item) => item !== crema)
                    );
                  }}
                  className="accent-[#F59E0B]"
                />
                {crema}
              </label>
            ))}
          </div>
        </div>

        {/* Indicaciones adicionales */}
        <div>
          <label className="block text-xs font-semibold text-[#FFF8EE]/85 mb-1">
            Indicaciones adicionales (opcional)
          </label>
          <input
            type="text"
            placeholder="Ej. Sin sal, sin ají..."
            value={formData.notas}
            onChange={(e) => handleInputChange('notas', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-white/15 focus:border-[#F59E0B] focus:outline-none text-sm text-[#FFF8EE] placeholder:text-[#FFF8EE]/35"
         />
      </div>

            {/* Resumen del carrito */}
            <div className="p-3.5 rounded-xl bg-[#111111] border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs text-[#FFF8EE]/70">
                <span>Productos seleccionados ({totalItems})</span>
                <span>Delivery: S/ 0.00 (Gratis)</span>
              </div>
              {selectedItems.length > 0 ? (
                <ul className="space-y-1 text-xs">
                  {selectedItems.map((item) => (
                    <li key={item.id} className="flex justify-between text-[#FFF8EE]/90">
                      <span>
                        {item.quantity}x {item.name}
                      </span>
                      <span className="font-semibold">S/ {item.subtotal.toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-[#FFF8EE]/45">Aún no has agregado productos.</p>
              )}
              <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                <span className="font-bold text-sm">Total a pagar</span>
                <span className="font-black text-xl text-[#F59E0B]">
                  S/ {totalAmount.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Botón principal de envío */}
            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-xl bg-[#E11D2E] hover:bg-[#B91523] text-white font-black text-sm sm:text-base flex items-center justify-center gap-2 transition shadow-lg shadow-[#E11D2E]/30"
            >
              <Send className="w-4 h-4" />
              <span>Enviar pedido por WhatsApp • S/ {totalAmount.toFixed(2)}</span>
            </button>

            {submittedPreview && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-200 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">¡Ticket generado con éxito!</p>
                  <p className="opacity-85 mt-0.5">
                    Si WhatsApp no se abrió automáticamente, revisa el bloqueo de ventanas emergentes
                    de tu navegador.
                  </p>
                </div>
              </div>
            )}
          </form>
        </section>
      </main>

      {/* Pie de página con Logo Oficial */}
      <footer className="border-t border-white/10 bg-[#1C1A19] py-6 px-4">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <BrandLogo className="w-10 h-10" />
            <div>
              <p className="font-black text-sm text-[#FFF8EE]">DEYKORY FAST FOOD</p>
              <p className="text-xs text-[#FFF8EE]/60">
                Hamburguesas y salchipapas a S/ 5.00 • Campus universitario
              </p>
            </div>
          </div>
          <p className="text-xs text-[#FFF8EE]/50">
            © {new Date().getFullYear()} Deykory Fast Food. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* Barra flotante inferior en móvil */}
      {totalItems > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-30 p-3 bg-[#111111]/95 backdrop-blur-md border-t border-white/10 sm:hidden">
          <a
            href="#formulario-pedido"
            className="w-full py-3 px-4 rounded-xl bg-[#E11D2E] text-white font-extrabold text-sm flex items-center justify-between shadow-lg shadow-[#E11D2E]/30"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Completar pedido ({totalItems})
            </span>
            <span className="px-2.5 py-0.5 rounded-lg bg-[#111111] text-[#F59E0B] font-black">
              S/ {totalAmount.toFixed(2)}
            </span>
          </a>
        </div>
      )}
    </div>
  );
}
