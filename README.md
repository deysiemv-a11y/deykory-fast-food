# Deykory Fast Food — Aplicación Web v3

Aplicación web responsiva y optimizada para móviles de **Deykory Fast Food**, diseñada con identidad visual en tonos negro carbón, rojo vibrante, dorado y crema, logo oficial, ilustraciones estilo mascota urbana y formulario completo de pedido para entrega en salón universitario o recojo en puesto.

## Características incluidas (v3)
- **Identidad visual oficial:** Logo integrado en encabezado, portada y pie de página con temática oscura en carbón, rojo, dorado y crema.
- **Menú único a S/ 5.00:** Hamburguesa de Pollo, Hamburguesa de Carne, Hamburguesa con Huevo, Hamburguesa con Hot Dog y Salchipapa Clásica.
- **Formulario completo de pedido:**
  - **Nombres** y **Apellidos**
  - **Carrera / Escuela Profesional**
  - **Piso** y **Número de salón** (activos para entrega gratuita en salón; opcionales o deshabilitados en recojo en puesto)
  - **DNI o Código de estudiante** (validación de 8 dígitos)
  - **Celular** (9 dígitos)
  - **Modalidad de entrega:** Delivery gratis en salón universitario o Recojo en puesto
  - **Método de pago:** Yape o Efectivo
- **Integración con WhatsApp Business:** Genera el ticket detallado del pedido listo para enviar con un clic.

## Instalación y ejecución local

```bash
npm install
cp .env.example .env
npm run dev
```

## Despliegue en Vercel
1. Sube este repositorio a GitHub o impórtalo directamente en Vercel.
2. Configura las variables de entorno definidas en `.env.example`.
3. Ejecuta el despliegue (`npm run build`).
