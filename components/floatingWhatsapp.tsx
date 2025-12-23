import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsapp() {
  return (
    <a
      href="https://wa.me/5500000000000"
      className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-xl hover:bg-green-500 transition z-50"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}
