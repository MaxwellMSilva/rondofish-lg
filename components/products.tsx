"use client";

import Container from "./container";
import { motion } from "framer-motion";

const products = [
  { name: "Tambaqui", img: "/images/about-fish.png" },
  { name: "Pirarucu", img: "/images/pirarucu.png" },
  { name: "Pintado", img: "/images/pintado.png" },
];

export default function Products() {
  return (
    <section id="produtos" className="py-24 bg-white">
      <Container>

        <h2 className="text-4xl font-bold text-center text-blue-900 mb-14">
          Principais Espécies Trabalhadas
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              viewport={{ once: true }}
              className="
                relative shine-effect
                rounded-2xl 
                shadow-lg 
                overflow-hidden 
                bg-white 
                cursor-pointer 
                flex flex-col 
                transform 
                transition-all 
                duration-300
                border-2
                border-transparent
                hover:border-[#002B5C]
                hover:shadow-[0_0_25px_8px_rgba(0,43,92,0.5)]
                hover:-translate-y-4 
                hover:scale-100
              "
            >

              {/* BRILHO ANIMADO NA BORDA */}
              <span
                className="
                  absolute inset-0 rounded-2xl
                  pointer-events-none
                  border-2 border-transparent
                  before:content-[''] 
                  before:absolute before:inset-0
                  before:rounded-2xl
                  before:bg-gradient-to-r 
                  before:from-[#002B5C] before:via-white before:to-[#002B5C]
                  before:opacity-0 
                  before:animate-none
                  hover:before:opacity-30 
                  hover:before:animate-shine
                  before:blur-sm
                "
              />

              {/* WRAPPER DA IMAGEM */}
              <div className="w-full h-52 bg-white flex items-center justify-center z-10 relative">
                <img
                  src={p.img}
                  alt={p.name}
                  className="max-h-full max-w-full object-contain object-center"
                />
              </div>

              {/* TEXTO */}
              <div className="p-6 z-10 relative">
                <h3 className="text-2xl font-bold text-blue-900 text-center">
                  {p.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

      </Container>
    </section>
  );
}
