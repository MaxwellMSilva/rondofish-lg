import Container from "./container";
import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white pt-16 pb-8 mt-20" style={{ backgroundColor: "#002B5C" }}>
      <Container>
        <div className="grid md:grid-cols-4 gap-12">

          {/* LOGO + DESCRIÇÃO */}
          <div>
            <h2 className="text-3xl font-extrabold mb-4">Rondofish</h2>
            <p className="text-gray-200 leading-relaxed">
              A Rondofish oferece peixes de alta qualidade, com frescor,
              segurança e sabor incomparável da Amazônia direto para você.
            </p>
          </div>

          {/* NAVEGAÇÃO */}
          <div>
            <h3 className="text-xl font-bold mb-3 text-yellow-400"> Navegação </h3>
            <ul className="space-y-2 text-gray-200">
              <li><a href="#sobre" className="hover:text-yellow-400">Sobre Nós</a></li>
              <li><a href="#produtos" className="hover:text-yellow-400">Produtos</a></li>
              <li><a href="#beneficios" className="hover:text-yellow-400">Benefícios</a></li>
              <li><a href="#contato" className="hover:text-yellow-400">Contato</a></li>
            </ul>
          </div>

          {/* CONTATO */}
          <div>
            <h3 className="text-xl font-bold mb-3 text-yellow-400"> Contato </h3>
            <ul className="space-y-2 text-gray-200">
              <li>📞 (00) 00000-0000</li>
              <li>📧 comercial@rondofish.com.br</li>
              <li>📍 Endereço da Empresa</li>
            </ul>
          </div>

          {/* REDES SOCIAIS */}
          <div>
            <h3 className="text-xl font-bold mb-3 text-yellow-400"> Redes Sociais </h3>
            <div className="flex gap-5 text-2xl">
              <a href="#" className="hover:text-yellow-400"><FaInstagram /></a>
              <a href="#" className="hover:text-yellow-400"><FaFacebook /></a>
              <a href="#" className="hover:text-yellow-400"><FaWhatsapp /></a>
            </div>
          </div>

        </div>

        {/* LINHA FINAL */}
        <div className="border-t border-white/20 mt-12 pt-6 text-center text-gray-300">
          © {new Date().getFullYear()} Rondofish — Todos os direitos reservados.
        </div>
      </Container>
    </footer>
  );
}
