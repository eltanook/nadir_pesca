import { Fish, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Fish className="h-8 w-8 text-nadir-red" />
              <span className="text-xl font-bold">Nadir Pescas</span>
            </div>
            <p className="text-gray-400 text-sm">
              Tu destino para la pesca deportiva en la Patagonia. Productos de
              calidad y cursos con Johann Nadir.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  href="/"
                  className="hover:text-nadir-red transition-colors text-inherit"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-nadir-red transition-colors text-inherit"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-nadir-red transition-colors text-inherit"
                >
                  Productos
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="hover:text-nadir-red transition-colors text-inherit"
                >
                  Cursos
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4">Productos</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  href="/products?category=cañas"
                  className="hover:text-nadir-red transition-colors text-inherit"
                >
                  Cañas de Pescar
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=reels"
                  className="hover:text-nadir-red transition-colors text-inherit"
                >
                  Reels
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=señuelos"
                  className="hover:text-nadir-red transition-colors text-inherit"
                >
                  Señuelos
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=accesorios"
                  className="hover:text-nadir-red transition-colors text-inherit"
                >
                  Accesorios
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>2994022167</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>nadirmoscas@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Neuquén, Capital</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} Nadir Pescas. Todos los derechos
            reservados.
          </p>
          <p className="mt-1">
            Desarrollado y diseñado por <a href="https://nexiumsolutions.online/" target="_blank" className="text-[#01c38e] hover:text-[#05e2a7] transition-all duration-300 ease-in-out">Nexium Solutions y DiTiero</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
