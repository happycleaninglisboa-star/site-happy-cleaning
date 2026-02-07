import { MapPin, Phone, Mail } from "lucide-react"
import { getContactContent } from "@/lib/supabase/queries"

export async function Footer() {
  const contactContent = await getContactContent()

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-serif font-bold text-xl text-primary mb-4">Happy Cleaning</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Serviços de limpeza profissional com qualidade e confiança há mais de 10 anos.
            </p>
            <div className="flex items-center gap-2 text-gray-300">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm">Lisboa – Grande Lisboa</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Nossos Serviços</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Limpeza Residencial</li>
              <li>Limpeza de Escritórios</li>
              <li>Pós-Obra</li>
              <li>Limpeza Profunda</li>
            </ul>
          </div>

          {/* Contact - Now using data from Supabase contact_content */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contacto</h4>
            <div className="space-y-3 text-gray-300">
              {contactContent?.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="text-sm">{contactContent.phone}</span>
                </div>
              )}
              {contactContent?.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  <span className="text-sm">{contactContent.email}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">© 2025 Happy Cleaning. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
