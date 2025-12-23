"use client";

import Container from "./container";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contato" className="py-24 bg-white" >
      <Container>

        <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">
          Entre em Contato
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* FORMULÁRIO */}
          <motion.form
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <input
              type="text"
              placeholder="Seu nome"
              className="w-full p-4 border rounded-lg placeholder-gray-600 placeholder-opacity-100 text-lg text-black"
            />

            <input
              type="email"
              placeholder="Seu email"
              className="w-full p-4 border rounded-lg placeholder-gray-600 placeholder-opacity-100 text-lg text-black"
            />

            <textarea
              rows={5}
              placeholder="Mensagem"
              className="w-full p-4 border rounded-lg placeholder-gray-600 placeholder-opacity-100 text-lg text-black"
            />

            <button className="w-full bg-blue-900 text-white py-3 rounded-lg font-bold hover:bg-blue-800 transition cursor-pointer">
              Enviar mensagem
            </button>
          </motion.form>

          {/* CONTATO + WHATSAPP */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4 text-lg text-gray-700"
          >
            <p><strong>Telefone:</strong> (00) 00000-0000</p>
            <p><strong>Email:</strong> comercial@rondofish.com.br</p>
            <p><strong>Endereço:</strong> Endereço da Empresa</p>

            <a
              href="https://wa.me/5500000000000"
              className="inline-flex items-center gap-3 bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-500 transition"
            >
              <FaWhatsapp className="text-2xl" />
              Chamar no WhatsApp
            </a>
          </motion.div>

        </div>

      </Container>
    </section>
  );
}
