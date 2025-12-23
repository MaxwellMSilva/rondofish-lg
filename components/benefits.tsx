"use client";

import Container from "./container";
import { motion } from "framer-motion";

const items = [
  {
    title: "Rico em Proteínas",
    desc: "Peixes selecionados e nutritivos para sua alimentação saudável.",
  },
  {
    title: "Baixo Teor de Gordura",
    desc: "Ideal para dietas equilibradas e refeições leves.",
  },
  {
    title: "Sustentabilidade",
    desc: "Origem controlada, respeito ao meio ambiente.",
  },
];

export default function Benefits() {
  return (
    <section id="beneficios" className="py-20 bg-gray-50">
      <Container>
        <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">
          Por que escolher a Rondofish?
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold text-blue-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
