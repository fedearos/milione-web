import { MapPin, Phone, Clock } from 'lucide-react'
import { getProductsFromSheets, getContentImagesBySection } from '@/lib/sheets'
import { TrackedLink } from '@/components/TrackedLink'

const heroImage = '/images/hero.webp'

export default async function HomePage() {
  const [products, fotosTradicion, fotosHistoria] = await Promise.all([
    getProductsFromSheets(),
    getContentImagesBySection('tradicion'),
    getContentImagesBySection('historia'),
  ])

  return (
    <div className="flex flex-col w-full">
      {/* 1. PORTADA (HERO SECTION) */}
      <section data-protect-img className="relative min-h-[90vh] flex items-center justify-center pt-20 isolate">
        <div 
          className="absolute inset-0 z-[-2] bg-cover bg-center bg-no-repeat saturate-75 pointer-events-none select-none" 
          style={{ backgroundImage: `url(${heroImage})`, backgroundPosition: '59% center' }} 
          aria-hidden="true" 
        />
        <div className="absolute inset-0 z-[-1] bg-linear-to-r from-[#140506]/95 via-[#26080a]/80 to-[#140506]/60 pointer-events-none" aria-hidden="true" />
        
        <div className="max-w-4xl w-full px-6 text-center lg:text-left flex flex-col items-center lg:items-start my-auto py-16">
          <p className="text-(--gold) text-xs tracking-[0.25em] uppercase mb-4 font-semibold">
            Producto artesanal de origen
          </p>
          
          <h1 className="font-serif text-5xl md:text-7xl leading-tight mb-6 text-(--cream)">
            La misma receta,<br className="hidden md:block" />
            <em className="text-(--gold) italic font-serif">las mismas manos.</em>
          </h1>
          
          <h2 className="text-(--text-soft) font-serif text-xl md:text-2xl font-normal max-w-2xl mb-10 leading-relaxed">
            El sabor de siempre. Cuidando la tradición desde el primer día.
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a 
              href="#catalogo" 
              className="bg-(--wine) text-(--cream) border border-(--gold) px-8 py-3.5 uppercase tracking-widest text-xs font-bold hover:bg-(--gold) hover:text-(--wine-dark) transition-colors text-center shadow-md"
            >
              Ver Catálogo
            </a>
            <a 
              href="#contacto" 
              className="border border-(--cream)/40 text-(--cream) px-8 py-3.5 uppercase tracking-widest text-xs font-bold hover:border-(--gold) hover:text-(--gold) transition-colors text-center"
            >
              Contacto
            </a>
          </div>
        </div>
      </section>

      {/* 2. BLOQUE INTRODUCTORIO (Fotos desde fotosContenido?seccion=tradicion) */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full border-b border-(--gold)/10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <span className="text-(--gold) text-xs tracking-[0.2em] uppercase block mb-3 font-semibold">
              Tradición Chacabuquense
            </span>
            <h2 className="font-serif text-3xl md:text-4xl mb-6 text-(--cream)">
              El auténtico sabor local
            </h2>
            <p className="text-(--text-soft) font-serif text-lg md:text-xl leading-relaxed italic border-l-2 border-(--gold)/50 pl-6 my-4">
              &ldquo;Desde 1984, venimos seleccionando los mejores ingredientes y supervisando cada receta. Porque el verdadero sabor de Chacabuco se mantiene vivo todos los días.&rdquo;
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-2 gap-4 pb-8">
            {fotosTradicion.slice(0, 4).map((foto, idx) => (
              <div
                key={foto.id || idx}
                data-protect-img
                className={`relative overflow-hidden border border-(--gold)/20 rounded-sm bg-(--wine)/30 aspect-square select-none ${
                  idx % 2 === 1 ? 'sm:translate-y-6' : ''
                }`}
              >
                <img
                  src={foto.url}
                  alt={foto.title || 'Tradición Milione'}
                  draggable={false}
                  className={`w-full h-full object-cover pointer-events-none select-none ${
                    foto.id === 'tra-4' ? 'object-[25%_25%]' : 'object-center'
                  }`}
                />
                {foto.title && (
                  <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/45 to-transparent pt-8 pb-2.5 px-3 text-xs text-(--cream) text-center font-serif pointer-events-none">
                    {foto.title}
                  </span>
                )}
              </div>
            ))}
          </div>       
        </div>
      </section>

      {/* 3. NOSOTROS / HISTORIA (Fotos desde fotosContenido?seccion=historia) */}
      <section id="nosotros" className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-4xl mb-6 text-(--gold)">Nuestra Historia</h2>
            <p className="text-(--text-soft) text-lg mb-4 leading-relaxed">
              Todo comenzó a pulmón en 1984 en la esquina de Alberdi y Santa Fe, cuando Marcelo Milione elaboró sus primeras tandas artesanales. Con los años, el boca a boca y el compromiso con el oficio nos trajeron a nuestra actual casa de Zapiola y Santa Fe, consolidando una tradición nacida del trabajo genuino en Chacabuco.
            </p>
            <p className="text-(--text-soft) text-lg mb-4 leading-relaxed">
              Hoy, junto a nuestro equipo de trabajo, supervisamos cada corte y cada receta hecha a mano. Nuestro secadero mantiene las condiciones exactas para acompañar los tiempos naturales de estacionamiento, garantizando ese sabor auténtico e inconfundible que nos caracteriza.
            </p>
            <p className="text-(--text-soft) text-lg leading-relaxed">
              Con cuatro décadas de trayectoria, seguimos eligiendo los mejores ingredientes todos los días para llevar desde nuestra fábrica a tu mesa el verdadero sabor de nuestra ciudad.
            </p>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 pb-8">
            {fotosHistoria.slice(0, 4).map((foto, idx) => {
              const historiaPositionClasses: Record<number, string> = {
                0: 'object-[75%_25%]', // Marcelo en secadero
                1: 'object-[35%_20%]', // Atención en el local
                2: 'object-[30%_25%]', // Sierra de corte: cara y costeletas
                3: 'object-[70%_25%]', // Etiquetado de piezas
              }

              return (
                <div
                  key={foto.id || idx}
                  data-protect-img
                  className={`relative overflow-hidden border border-(--gold)/20 rounded-sm bg-(--wine)/30 aspect-3/4 select-none ${
                    idx % 2 === 1 ? 'translate-y-6' : ''
                  }`}
                >
                  <img
                    src={foto.url}
                    alt={foto.title || 'Historia Milione'}
                    draggable={false}
                    className={`w-full h-full object-cover pointer-events-none select-none ${
                      historiaPositionClasses[idx] ?? 'object-center'
                    }`}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. CATÁLOGO (Alimentado dinámicamente desde listaProductos) */}
      <section id="catalogo" className="py-24 px-6 bg-(--wine)/10 border-y border-(--gold)/10 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl mb-4 text-(--gold)">Nuestros Productos</h2>
            <p className="text-(--text-soft) uppercase tracking-widest text-sm">Calidad de origen</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-(--wine-dark) border border-(--gold)/20 p-6 hover:border-(--gold)/60 transition-colors group flex flex-col justify-between">
                <div>
                  <div
                    data-protect-img
                    className="aspect-video bg-[#2a1315] mb-6 flex items-center justify-center text-(--text-soft) text-xs overflow-hidden rounded-xs border border-(--gold)/10 select-none"
                  >
                    {product.imagePlaceholder ? (
                      <img
                        src={product.imagePlaceholder}
                        alt={product.name}
                        draggable={false}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 pointer-events-none select-none"
                      />
                    ) : (
                      <span>[Imagen: {product.name}]</span>
                    )}
                  </div>
                  <span className="text-(--gold) text-xs uppercase tracking-wider mb-2 block font-semibold">{product.category}</span>
                  <h3 className="font-serif text-2xl mb-3 text-(--cream)">{product.name}</h3>
                  <p className="text-(--text-soft) text-sm leading-relaxed mb-4">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTACTO, UBICACIÓN Y HORARIOS */}
      <section id="contacto" className="pt-24 pb-12 px-6 max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 mb-20 items-start">
          <div>
            <h2 className="font-serif text-4xl mb-8 text-(--gold)">Encontranos</h2>
            <div className="flex flex-col gap-8">
              <TrackedLink 
                href="https://www.google.com/maps?cid=3070425639742530831" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-start gap-4 hover:text-(--gold) transition-colors group"
                trackAction="maps"
                trackLocation="contacto"
              >
                <MapPin className="text-(--gold) shrink-0 mt-1 h-6 w-6" />
                <div>
                  <strong className="block text-lg font-normal mb-1 text-(--cream) group-hover:text-(--gold) transition-colors">
                    Fábrica y Venta
                  </strong>
                  <span className="text-(--text-soft)">Santa Fe 99, Chacabuco<br/>Buenos Aires, Argentina</span>
                </div>
              </TrackedLink>

              <TrackedLink 
                href="tel:+542352471745" 
                className="flex items-start gap-4 hover:text-(--gold) transition-colors group"
                trackAction="telefono"
                trackLocation="contacto"
              >
                <Phone className="text-(--gold) shrink-0 mt-1 h-6 w-6" />
                <div>
                  <strong className="block text-lg font-normal mb-1 text-(--cream) group-hover:text-(--gold) transition-colors">
                    Teléfono
                  </strong>
                  <span className="text-(--text-soft)">+54 2352 47-1745</span>
                </div>
              </TrackedLink>

              <div className="flex items-start gap-4">
                <Clock className="text-(--gold) shrink-0 mt-1 h-6 w-6" />
                <div>
                  <strong className="block text-lg font-normal mb-1 text-(--cream)">
                    Horarios de Atención
                  </strong>
                  <p className="text-(--text-soft) text-sm leading-relaxed">
                    <span className="block"><strong className="text-(--cream)">Lunes a Sábado:</strong> 09:00 a 13:00 hs y 17:30 a 21:00 hs</span>
                    <span className="block"><strong className="text-(--cream)">Domingos:</strong> Cerrado</span>
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <strong className="block text-xs uppercase tracking-widest text-(--gold) mb-3 font-semibold">
                  Seguinos en redes
                </strong>
                <div className="flex flex-wrap items-center gap-4">
                  <TrackedLink
                    href="https://www.instagram.com/chacinadosmilione/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram de Chacinados Milione"
                    className="flex items-center gap-2 border border-(--gold)/30 px-4 py-2 rounded-sm text-(--cream) hover:border-(--gold) hover:text-(--gold) transition-colors text-xs uppercase tracking-wider"
                    trackAction="instagram"
                    trackLocation="contacto"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    <span>Instagram</span>
                  </TrackedLink>

                  <TrackedLink
                    href="https://www.facebook.com/p/Chacinados-Milione-100057484666338/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook de Chacinados Milione"
                    className="flex items-center gap-2 border border-(--gold)/30 px-4 py-2 rounded-sm text-(--cream) hover:border-(--gold) hover:text-(--gold) transition-colors text-xs uppercase tracking-wider"
                    trackAction="facebook"
                    trackLocation="contacto"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                    </svg>
                    <span>Facebook</span>
                  </TrackedLink>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-80 md:h-full min-h-80 rounded-sm overflow-hidden border border-(--gold)/20 shadow-lg">
            <iframe 
              title="Ubicación Chacinados Milione"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3278.2917721832446!2d-60.46860172346944!3d-34.64221749320297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95b925b807f8870b%3A0x2a9c57d9fe1ae50f!2sChacinados%20Milione!5e0!3m2!1ses!2sar!4f13.1" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(0.2) contrast(1.1)' }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <footer className="border-t border-(--gold)/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-(--text-soft)">
          <div data-protect-img className="flex flex-wrap items-center justify-center md:justify-start gap-3 select-none">
            <TrackedLink
              href="https://feditec.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Ir al sitio web de FEDITEC"
              className="inline-flex items-center hover:opacity-90 transition-opacity"
              trackAction="feditec"
              trackLocation="footer-logo"
            >
              <img
                src="/images/logo-feditec.png"
                alt="FEDITEC"
                draggable={false}
                className="h-6 w-auto object-contain pointer-events-none select-none"
              />
            </TrackedLink>
            <span className="text-(--gold)/40">|</span>
            <span>
              Diseño, infraestructura y soporte tecnológico gestionados por{' '}
              <TrackedLink
                href="https://feditec.com"
                target="_blank"
                rel="noreferrer"
                className="text-[#f58220] font-semibold tracking-wide hover:underline"
                trackAction="feditec"
                trackLocation="footer-texto"
              >
                FEDITEC
              </TrackedLink>
            </span>
          </div>

          <span className="uppercase tracking-widest">
            © {new Date().getFullYear()} Chacinados Milione · Todos los derechos reservados.
          </span>
        </footer>
      </section>
    </div>
  )
}