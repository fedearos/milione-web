import { MapPin, Phone, Clock } from 'lucide-react'
import { getProductsFromSheets, getContentImagesBySection } from '@/lib/sheets'

const heroImage = '/images/hero.webp'

export default async function HomePage() {
  // 1. Lectura en paralelo desde Google Sheets (con ISR de 1 hora)
  const [products, fotosTradicion, fotosHistoria] = await Promise.all([
    getProductsFromSheets(),
    getContentImagesBySection('tradicion'),
    getContentImagesBySection('historia'),
  ])

  return (
    <div className="flex flex-col w-full">
      {/* 1. PORTADA (HERO SECTION) */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 isolate">
        <div 
          className="absolute inset-0 z-[-2] bg-cover bg-center bg-no-repeat saturate-75" 
          style={{ backgroundImage: `url(${heroImage})`, backgroundPosition: '59% center' }} 
          aria-hidden="true" 
        />
        <div className="absolute inset-0 z-[-1] bg-linear-to-r from-[#140506]/95 via-[#26080a]/80 to-[#140506]/60" aria-hidden="true" />
        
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
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6">
            {fotosTradicion.slice(0, 3).map((foto, idx) => (
              <div 
                key={foto.id || idx} 
                className={`relative overflow-hidden border border-(--gold)/20 rounded-sm bg-(--wine)/30 aspect-3/4 ${
                  idx === 1 ? 'sm:translate-y-6' : idx === 2 ? 'sm:translate-y-3' : ''
                }`}
              >
                <img src={foto.url} alt={foto.title || 'Tradición Milione'} className="w-full h-full object-cover" />
                {foto.title && (
                  <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/45 to-transparent pt-8 pb-2.5 px-3 text-xs text-(--cream) text-center font-serif">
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
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 pb-6">
            {fotosHistoria.slice(0, 4).map((foto, idx) => {
              const positionClasses: Record<number, string> = {
                0: 'object-[75%_25%]', // Marcelo en secadero: muestra cara y piezas
                1: 'object-[35%_20%]', // Mostrador: encuadre limpio del rostro
                2: 'object-[60%_30%]', // Sierra de corte: sube para que entre la cara
                3: 'object-[70%_25%]', // Etiquetado: mantiene rostro y embutidos
              }

              return (
                <div
                  key={foto.id || idx}
                  className={`relative overflow-hidden border border-(--gold)/20 rounded-sm bg-(--wine)/30 ${
                    idx % 2 === 1 ? 'aspect-3/4 translate-y-6' : 'aspect-square'
                  }`}
                >
                  <img
                    src={foto.url}
                    alt={foto.title || 'Historia Milione'}
                    className={`w-full h-full object-cover ${positionClasses[idx] ?? 'object-center'}`}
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
                  <div className="aspect-video bg-[#2a1315] mb-6 flex items-center justify-center text-(--text-soft) text-xs overflow-hidden rounded-xs border border-(--gold)/10">
                    {product.imagePlaceholder ? (
                      <img src={product.imagePlaceholder} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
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
              <a 
                href="https://www.google.com/maps?cid=3070425639742530831" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-start gap-4 hover:text-(--gold) transition-colors group"
              >
                <MapPin className="text-(--gold) shrink-0 mt-1 h-6 w-6" />
                <div>
                  <strong className="block text-lg font-normal mb-1 text-(--cream) group-hover:text-(--gold) transition-colors">
                    Fábrica y Venta
                  </strong>
                  <span className="text-(--text-soft)">Santa Fe 99, Chacabuco<br/>Buenos Aires, Argentina</span>
                </div>
              </a>

              <a 
                href="tel:+542352471745" 
                className="flex items-start gap-4 hover:text-(--gold) transition-colors group"
              >
                <Phone className="text-(--gold) shrink-0 mt-1 h-6 w-6" />
                <div>
                  <strong className="block text-lg font-normal mb-1 text-(--cream) group-hover:text-(--gold) transition-colors">
                    Teléfono
                  </strong>
                  <span className="text-(--text-soft)">+54 2352 47-1745</span>
                </div>
              </a>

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

        <footer className="border-t border-(--gold)/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs uppercase tracking-widest text-(--text-soft)">
          <span>© {new Date().getFullYear()} Chacinados Milione</span>
          <span>Producto Artesanal · Chacabuco</span>
        </footer>
      </section>
    </div>
  )
}