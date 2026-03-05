import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, Linkedin, Youtube, Facebook, Mail } from "lucide-react";

export default function PortfolioIdeas() {
  const whatsapp = "https://wa.me/5492966591968";

  const videos = [
    "/mnt/data/🚀 Potencia tu negocio con marketing digital integral📱✨ ¿Sentís que tu marca no crece en redes .mp4",
    "/mnt/data/⚡ Si querés una clase intensa, divertida y con resultados reales… ¡BodyAttack es lo tuyo!🔥 Bene.mp4",
    "/mnt/data/🎉 En GOAT te aseguramos que celebrar tu cumpleaños en nuestra pile climatizada es diversión ase.mp4",
    "/mnt/data/⚡ En Zona Led contamos con stock variable en cables, electricidad e iluminación 🔌💡Todo lo que .mp4",
    "/mnt/data/👩🏼_🔬Laboratorio de Análisis Clínicos Integrales 1 de Mayo, un nuevo espacio de atención perso.mp4",
    "/mnt/data/🎯 Como coach, acompaño a empresas que quieren formar líderes de verdad.En este reel te cuento p.mp4",
    "/mnt/data/🔧 Camilla Plástica para Mecánico Hamilton AUT202👉 Reforzada, con capacidad de 150kg, 6 ruedas .mp4",
    "/mnt/data/💘PROMO COQUETTE💘Estás con poco tiempo Queres renovar tu mirada rápidamente ⏱️Con 1 solo turno .mp4",
    "/mnt/data/¡Vuelve nuestra Feria de Garaje Solidaria! 💜Estamos recibiendo donaciones de ropa, juguetes, ba.mp4",
    "/mnt/data/⚡💻 ¡4 novedades tech que ya están en Grafitos! 💻⚡Porque no todo es librería… también pensamos .mp4",
    "/mnt/data/Especial #capibara ¡los amamos! Tenemos todo todo referido al mundo capi 😍.mp4",
    "/mnt/data/Potenciá tu presencia en redes sociales ✨📲¿Querés darle calidad profesional a tu contenido y de.mp4",
    "/mnt/data/Un cepillo que hace todo 😮 es lo que todas necesitamos 💕.mp4",
    "/mnt/data/El público se renueva dice la Chiki 🤣 TPA en Río Gallegos 🌟¡Hola! Para quienes aún no me conoc.mp4"
  ];

  return (
    <div className="relative bg-white text-neutral-900 overflow-hidden" style={{ fontFamily: 'Poppins, system-ui, sans-serif' }}>

      {/* GOOGLE POPPINS */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      {/* FONDO TEXTURADO */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:22px_22px]" />

      {/* LÍNEAS DORADAS */}
      <motion.div className="pointer-events-none absolute top-0 left-1/2 w-[2px] h-full bg-gradient-to-b from-transparent via-[#d4af37]/70 to-transparent" animate={{ opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 6, repeat: Infinity }} />
      <motion.div className="pointer-events-none absolute top-1/3 left-10 w-40 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37]/70 to-transparent" animate={{ x: [0, 40, 0], opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 8, repeat: Infinity }} />

      {/* NAV */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="font-semibold tracking-wide">AYELEN LABRIN</span>
          <div className="hidden md:flex gap-8 text-sm">
            <a href="#home">Home</a>
            <a href="#about">Quién soy</a>
            <a href="#servicios">Servicios</a>
            <a href="#portfolio">Portfolio</a>
            <a href={whatsapp} target="_blank" rel="noreferrer">Contacto</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="min-h-screen grid md:grid-cols-2 pt-24">
        <div className="bg-black text-white flex flex-col justify-center px-10 py-20">
          <h1 className="text-4xl md:text-6xl font-semibold leading-tight">Creo contenido<br/>para tu marca</h1>
          <div className="h-[3px] w-24 bg-[#d4af37] my-8" />
          <p className="text-neutral-300 max-w-md">Diseñadora en comunicación visual · Creadora de contenido · Fundadora de IDEAS</p>
          <div className="mt-10 flex gap-4">
            <Button className="rounded-none bg-[#d4af37] text-black hover:bg-[#c9a634]" asChild>
              <a href="#portfolio">Ver trabajos</a>
            </Button>
            <Button variant="outline" className="rounded-none border-white text-white" asChild>
              <a href={whatsapp} target="_blank" rel="noreferrer">Contactar</a>
            </Button>
          </div>
        </div>

        <div className="bg-neutral-100 flex items-center justify-center p-10">
          <img src="/mnt/data/IMG_4269.jpeg" alt="Ayelen Labrin" className="max-h-[80vh] object-cover shadow-2xl" />
        </div>
      </section>

      {/* QUIÉN SOY */}
      <section id="about" className="py-24 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-semibold mb-6">Quién soy</h2>
          <div className="space-y-4 text-neutral-600 leading-relaxed">
            <p>Soy Diseñadora en Comunicación Visual (UNLP FBA) y creadora de contenido. Me considero una persona versátil, en constante movimiento: entre cámaras, ideas y proyectos que buscan conectar marcas con personas.</p>
            <p>Formé parte del Club de Emprendedores de Río Gallegos, acompañando e incubando proyectos locales. Fui prensa de la diputada Laura Hindie y trabajé junto al equipo del gobernador Claudio Vidal.</p>
            <p>Actualmente me dedico a la creación de contenido y al desarrollo de UGC como una agencia creativa. Además, conduzco la columna “Scroll Radial” en la radio provincial.</p>
            <p>Creo en las redes como una vidriera auténtica donde las marcas generan confianza y comunidad.</p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -top-6 -left-6 w-full h-full border-2 border-[#d4af37]" />
          <img src="/mnt/data/IMG_4269.jpeg" alt="Ayelen Labrin" className="relative object-cover shadow-xl" />
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-24 bg-neutral-50 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold mb-12">Servicios</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[{title:"Administración de redes",text:"Planes premium e intermedio para marcas y profesionales."},{title:"Edición de video",text:"Edición profesional sin importar dónde estés."},{title:"Filmación y fotografía",text:"Contenido pensado para vender productos o servicios."},{title:"Asesorías UGC",text:"Formación de creadores de contenido."},{title:"Asesorías en redes",text:"Para emprendedores que quieren profesionalizar su marca."},{title:"Talleres creativos",text:"Creatividad para equipos y grupos."}].map((s,i)=>(
              <Card key={i} className="rounded-none shadow border border-black/5 hover:border-[#d4af37] transition">
                <CardContent className="p-8 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                    <p className="text-neutral-600">{s.text}</p>
                  </div>
                  <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm text-[#d4af37] font-medium">Quiero info →</a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-12">Portfolio</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {videos.map((src,i)=>(
            <motion.div whileHover={{ scale: 1.03 }} key={i} className="overflow-hidden border border-black/10 hover:border-[#d4af37]">
              <video src={src} controls className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* RADIO */}
      <section className="py-24 bg-black text-white px-6 text-center">
        <h2 className="text-3xl font-semibold mb-6">Scroll Radial</h2>
        <p className="text-neutral-300 mb-10">Columna de redes, tendencias y comunicación</p>
        <div className="max-w-md mx-auto border-2 border-[#d4af37] p-2">
          <img src="/mnt/data/IMG_4692.jpeg" alt="Scroll Radial" />
        </div>
      </section>

      {/* REDES */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-10">Conectemos</h2>
        <div className="flex justify-center gap-8">
          <a href="https://www.instagram.com/ideasayelabrin" target="_blank" rel="noreferrer"><Instagram size={28} /></a>
          <a href="https://www.tiktok.com/@ideasayelabrin" target="_blank" rel="noreferrer"><Youtube size={28} /></a>
          <a href="https://www.facebook.com/ideasayelabrin" target="_blank" rel="noreferrer"><Facebook size={28} /></a>
          <a href="https://www.linkedin.com/in/ideasayelabrin" target="_blank" rel="noreferrer"><Linkedin size={28} /></a>
          <a href={whatsapp} target="_blank" rel="noreferrer"><Mail size={28} /></a>
        </div>
      </section>

      <footer className="py-10 text-center text-neutral-500 text-sm border-t">© 2026 Ayelen Labrin · Patagonia</footer>
    </div>
  );
}
