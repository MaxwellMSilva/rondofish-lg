"use client";

import Container from "./container";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="w-full bg-white text-blue-900 py-20 md:py-32">
      <Container>
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* TEXTO */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Qualidade e <span className="text-yellow-400">Excelência</span> em <br/>
              Peixes da <span className="text-[#0B5D2A]">Amazônia</span>
            </h1>

            <p className="text-lg md:text-xl text-black opacity-90">
              Da nossa estrutura até sua mesa — confiança, segurança e sabor incomparável.
            </p>

            <a
              href="#produtos"
              className="inline-block mt-2 bg-yellow-400 text-white font-bold px-6 py-3 rounded-xl hover:bg-[#0B5D2A] transition"
            >
              Ver Produtos
            </a>
          </motion.div>

          {/* IMAGEM LATERAL */}
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="w-full h-72 md:h-96 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/imagem_empresa.png"
                alt="Unidade Rondofish"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
