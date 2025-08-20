# Crowdfunding para Miguel Ángel Molina

Proyecto de web independiente (Next.js + Tailwind) para recaudar fondos y enviar a Miguel Ángel Molina, un referente del sector espacial, en un viaje al espacio. 🚀

## 💳 Donaciones con PayPal
1. Crea un botón de donación en https://www.paypal.com/donate/buttons
2. Copia el `hosted_button_id` generado
3. Sustituye en `app/page.tsx` el valor `XXXXXXXXXXXX` por tu ID real

## 🚀 Despliegue rápido
- **Vercel**: importa el repositorio y despliega.
- **Netlify**: soporta Next.js 14; configura build con `next build` y publish `.next`.

## 📁 Imágenes
Sustituye los PNG de `/public/images/` por tus fotos reales (mismos nombres).

## ▶️ Desarrollo local
```bash
npm install
npm run dev
```