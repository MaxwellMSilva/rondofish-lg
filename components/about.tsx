"use client";

import Container from "./container";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="sobre" className="py-24 bg-gray-50">
      <Container>
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* TEXTO */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 leading-tight mb-6">
              Sobre a <span className="text-yellow-500">Rondofish</span>
            </h2>

            <p className="text-lg text-gray-700 mb-4">
              A Rondofish é uma empresa especializada em oferecer peixes de alta
              qualidade, congelados ou frescos, com origem controlada e foco em
              sustentabilidade. Nosso compromisso é levar o verdadeiro sabor da
              Amazônia até você — com segurança, frescor e excelência.
            </p>

            <p className="text-lg text-gray-700 mb-4">
              Trabalhamos com Tambaqui, Pintado, Pirarucu e outras espécies
              selecionadas, garantindo produtos com alto valor nutricional e
              sabor incomparável.
            </p>

            <p className="text-lg text-gray-700">
              Nossa missão é impulsionar o mercado com opções saudáveis,
              práticas e saborosas, fortalecendo a cadeia produtiva e entregando
              confiança em cada produto.
            </p>
          </motion.div>

          {/* IMAGEM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="w-full h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/images/about-fish.png"
                alt="Rondofish Peixes"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
