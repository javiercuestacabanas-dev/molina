"use client";
import Image from "next/image";
import { useState } from "react";

export default function Page() {
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-10">
      <header className="relative h-80 w-full rounded-2xl overflow-hidden shadow-2xl">
        <Image
          src="/images/miguel-casco.png"
          alt="Miguel Ángel Molina con casco espacial"
          fill
          style={{ objectFit: "cover" }}
          className="opacity-80"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-center p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">
            Enviemos a Miguel Ángel al Espacio
          </h1>
        </div>
      </header>

      <section className="text-center space-y-4">
        <h2 className="text-2xl md:text-3xl font-semibold">Una misión de gratitud</h2>
        <p className="text-lg text-gray-300">
          Miguel Ángel Molina ha dedicado su carrera al desarrollo del sector espacial. Ahora tiene
          la oportunidad de ir al espacio, y tú puedes ayudar a hacerlo posible.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl p-6 bg-white/5 backdrop-blur-sm border border-white/10 shadow-lg space-y-4">
          <h3 className="text-xl font-semibold text-center">Contribuye a su sueño</h3>
          <div className="space-y-3">
            <input
              type="number"
              placeholder="Cantidad en €"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-xl px-4 py-3 bg-black/60 border border-white/15 outline-none focus:ring focus:ring-white/20"
            />
            <textarea
              placeholder="Mensaje para Miguel Ángel (opcional)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="w-full rounded-xl px-4 py-3 bg-black/60 border border-white/15 outline-none focus:ring focus:ring-white/20"
            />
            <a
              href="https://www.paypal.com/donate?hosted_button_id=XXXXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <button className="w-full rounded-2xl px-6 py-3 font-semibold bg-white text-black hover:bg-gray-200 transition">
                Donar con PayPal
              </button>
            </a>
            {submitted && (
              <p className="text-green-400 text-center font-medium">
                ¡Gracias por tu apoyo! Miguel Ángel está más cerca del espacio.
              </p>
            )}
          </div>
          <p className="text-xs text-gray-400 text-center">
            * El formulario es informativo; el pago se realiza de forma segura en PayPal.
          </p>
        </div>

        <div className="rounded-2xl p-6 bg-white/5 backdrop-blur-sm border border-white/10 shadow-lg space-y-4">
          <h3 className="text-xl font-semibold">Sobre la campaña</h3>
          <p className="text-gray-300">
            Este crowdfunding busca cubrir el coste de la inscripción en un vuelo suborbital,
            entrenamiento de astronauta ciudadano y gastos de viaje. Cada euro cuenta.
          </p>
          <div className="relative w-full h-56 rounded-xl overflow-hidden">
            <Image
              src="/images/space-vision.png"
              alt="Vista del espacio"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl p-6 bg-white/5 backdrop-blur-sm border border-white/10 shadow-lg space-y-6">
        <h3 className="text-xl font-semibold text-center">Miguel Ángel Molina</h3>
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-white/20 shadow-lg">
            <Image
              src="/images/miguel-perfil.png"
              alt="Foto de Miguel Ángel"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
          <p className="text-gray-300 text-center max-w-2xl">
            Ingeniero, pionero del sector espacial europeo y mentor de nuevas generaciones.
            Su sueño es ver el planeta desde fuera de él. Ayúdalo a despegar.
          </p>
        </div>
      </section>

      <footer className="text-center text-gray-400 text-sm py-8">
        Web creada por amigos, compañeros y soñadores del espacio. ¡Gracias por ayudar! ✨
      </footer>
    </main>
  );
}