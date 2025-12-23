"use client";

import Container from "./container";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const navItems = [
  { label: "Produtos", id: "produtos" },
  { label: "Benefícios", id: "beneficios" },
  { label: "Receitas", id: "receitas" },
  { label: "Sobre Nós", id: "sobre" },
  { label: "Contato", id: "contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // ====== HIDE ON SCROLL ======
  useEffect(() => {
    let lastY = window.scrollY;

    const updateScroll = () => {
      const currentY = window.scrollY;

      if (currentY > lastY && currentY > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastY = currentY;
    };

    window.addEventListener("scroll", updateScroll);
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  return (
    <>
      {/* ======= OVERLAY ESCURO ======= */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black z-40 md:hidden"
            onClick={() => setOpen(false)} // fecha ao clicar fora
          />
        )}
      </AnimatePresence>

      <motion.header
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="w-full py-3 shadow-lg fixed top-0 left-0 z-50"
        style={{ backgroundColor: "#002B5C" }}
      >
        <Container>
          <nav className="flex items-center justify-between">

            {/* LOGO */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src="/images/rondofish_log.png"
                alt="Rondofish"
                className="h-10 md:h-12 w-auto object-contain"
              />
            </button>

            {/* MENU DESKTOP */}
            <div className="hidden md:flex gap-8 text-white font-medium">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  whileTap={{ scale: 0.88 }}
                  whileHover={{ scale: 1.08 }}
                  className="hover:text-yellow-400 transition-colors"
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            {/* BOTÃO MOBILE */}
            <button
              className="md:hidden text-3xl text-white"
              onClick={() => setOpen(!open)}
              aria-label="Abrir menu"
            >
              {open ? <HiX /> : <HiMenu />}
            </button>

          </nav>

          {/* MENU MOBILE DROPDOWN */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="md:hidden mt-3 bg-white rounded-lg shadow-lg text-blue-900 relative z-50"
              >
                <ul className="grid gap-2 p-4">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        scrollToSection(item.id);
                        setOpen(false);
                      }}
                      className="py-2 px-3 text-left rounded-lg hover:bg-blue-100"
                    >
                      {item.label}
                    </button>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </motion.header>
    </>
  );
}
