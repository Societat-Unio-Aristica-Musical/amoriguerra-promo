/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Calendar, Clock, MapPin } from "lucide-react";
import { motion } from "motion/react";

export default function App() {
  return (
    <div className="relative h-screen bg-[#080705] text-[#d4cfc4] overflow-hidden font-serif">
      {/* Video Background - Fixed */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,7,5,0.2)_0%,rgba(8,7,5,0.9)_100%)] z-10"></div>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src="https://pub-319a7b04eb684c5da6b61a4abadb7053.r2.dev/bg_clean.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Theatre Frame Layer - Fixed */}
      <div className="absolute inset-4 z-40 pointer-events-none border border-[#c19b67]/30 outline-[12px] outline-[#080705] -outline-offset-[13px] rounded-sm"></div>

      {/* Scrollable Content Container */}
      <div className="relative z-20 h-full w-full overflow-y-auto overflow-x-hidden scroll-smooth">
        
        {/* First Fold: Hero */}
        <div className="min-h-full flex flex-col items-center justify-between p-8 md:p-16 pb-24">
          
          {/* Header */}
          <motion.header 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-full flex flex-col items-center text-center mt-4"
          >
            <div className="text-[#c19b67] tracking-[0.4em] uppercase text-xs md:text-sm font-sans w-full">
              Unió Artística Musical<br className="md:hidden" /> Ontinyent
            </div>
            <div className="text-[#d4cfc4]/70 tracking-[0.3em] uppercase text-[9px] md:text-[11px] font-sans mt-4">
              Director <span className="mx-2 text-[#c19b67]/50">|</span> Jose Miguel Fayos-Jordán
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-[#c19b67] to-transparent w-[60%] mx-auto mt-6 opacity-50"></div>
          </motion.header>

          {/* Main Title Area */}
          <main className="flex-1 flex flex-col items-center justify-center text-center max-w-4xl w-full my-12">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-lg opacity-80 italic mb-4"
            >
              Una sarsuela de Rafael Martínez Valls
            </motion.h2>
            
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 1, ease: "easeOut" }}
              className="text-6xl md:text-8xl lg:text-9xl font-bold italic text-[#c19b67] mb-10 leading-[0.9] tracking-tight [font-family:'Times_New_Roman',Georgia,serif]"
            >
              Cançó d'amor<br/>i de guerra
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 mt-8 backdrop-blur-sm bg-black/40 p-8 border border-white/5 w-full max-w-2xl font-sans uppercase tracking-widest text-[#c19b67]"
            >
              <div className="flex flex-col items-center gap-2 text-center">
                <Calendar className="w-5 h-5 text-white/50 mb-1" />
                <div>
                  <p className="text-[10px] text-white/50 mb-1">Dissabte</p>
                  <p className="text-sm">23.05.2026</p>
                </div>
              </div>
              
              <div className="flex flex-col items-center gap-2 text-center">
                <Clock className="w-5 h-5 text-white/50 mb-1" />
                <div>
                  <p className="text-[10px] text-white/50 mb-1">Hora</p>
                  <p className="text-sm">19.00 h</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2 text-center">
                <MapPin className="w-5 h-5 text-white/50 mb-1" />
                <div>
                  <p className="text-[10px] text-white/50 mb-1">Teatre</p>
                  <p className="text-sm">Echegaray</p>
                </div>
              </div>
            </motion.div>
          </main>

          {/* Scroll Indicator */}
          <motion.button 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.2 }}
            onClick={() => document.getElementById('info-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex flex-col items-center justify-center gap-2 opacity-60 mt-auto cursor-pointer hover:opacity-100 transition-opacity"
          >
             <span className="text-[9px] uppercase tracking-[0.3em] font-sans">Descobreix més</span>
             <motion.div 
               animate={{ y: [0, 8, 0] }} 
               transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
               className="w-px h-12 bg-gradient-to-b from-transparent via-[#c19b67] to-transparent"
             />
          </motion.button>
        </div>

        {/* Second Fold: About & Tickets */}
        <div id="info-section" className="min-h-full flex flex-col items-center justify-center p-8 md:p-16 py-24 bg-black/80 backdrop-blur-xl border-t border-[#c19b67]/20 relative">
          
          <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
            
            {/* Synopsis Column */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="flex flex-col"
            >
              <h3 className="text-[#c19b67] tracking-[0.3em] uppercase text-xs font-sans mb-6">Sobre l'obra</h3>
              <p className="text-sm md:text-base leading-loose tracking-wide text-[#d4cfc4]/90 mb-6 font-serif">
                <em>Cançó d'Amor i de Guerra</em> és una sarsuela en dos actes amb llibret de Lluís Capdevila i Víctor Mora, estrenada el 16 d'abril de 1926 al Teatre Victòria de Barcelona. La seua música, obra del mestre Rafael Martínez Valls, natural d'Ontinyent, la va convertir en un dels grans èxits del teatre líric català, amb centenars de representacions en menys d'un any.
              </p>
              <p className="text-sm md:text-base leading-loose tracking-wide text-[#d4cfc4]/90 mb-6 font-serif">
                L'acció transcorre en un petit poble del Vallespir, a la Catalunya francesa, en plena Revolució Francesa. A través de l'amor d'Eloi i Francina, l'obra teixeix una historia d'amor, honor i lluita plena d'emoció i melodies inoblidables.
              </p>
              <p className="text-sm md:text-base leading-loose tracking-wide text-[#d4cfc4]/90 font-serif">
                En aquesta ocasió, la Banda Simfònica de la Unió Artística Musical d'Ontinyent interpretarà l'obra en versió de concert, sense representació teatral, però comptant amb el <strong>Cor Ars Nova de Xàbia</strong>, solistes de primer nivell per als papers protagonistes i el <strong>Grup de Danses d'Ontinyent</strong> per a la coreografia d'alguns números.
              </p>
            </motion.div>

            {/* Tickets Column */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="flex flex-col items-center text-center p-10 md:p-12 border border-[#c19b67]/20 bg-[#080705]/50 shadow-2xl relative"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#080705] px-4">
                 <span className="text-[10px] tracking-[0.4em] text-[#c19b67] uppercase font-sans">Entrades</span>
              </div>
              
              <p className="text-xs uppercase tracking-widest text-[#c19b67] font-sans mb-8 leading-relaxed">
                Aforament limitat, <br className="hidden md:block" />no esperes a última hora.
              </p>
              
              <ul className="text-sm md:text-base font-serif text-left space-y-4 mb-8 w-full text-[#d4cfc4]/90">
                <li className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="tracking-wide">Públic general</span>
                  <span className="text-[#c19b67] italic tracking-wider">donatiu de 12€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="tracking-wide">Socis de la unió</span>
                  <span className="text-[#c19b67] italic tracking-wider">donatiu de 10€</span>
                </li>
              </ul>

              <div className="text-left w-full text-[11px] md:text-xs tracking-wider font-sans text-[#d4cfc4]/70 space-y-4">
                <div>
                  <p className="text-[#c19b67] uppercase tracking-[0.2em] text-[10px] mb-2 font-bold">Reserva presencial:</p>
                  <p className="leading-relaxed">
                    A partir del 12 de Maig, Dimarts i Dijous de 18:30 a 20:00h a la seu de la Unió (C. Dos de Maig 72 - Ontinyent).
                  </p>
                </div>
                
                <div className="h-px bg-[#c19b67]/20 w-full my-5"></div>
                
                <ul className="space-y-3">
                  <li className="flex gap-3 items-start">
                    <span className="text-[#c19b67] font-bold mt-[-1px]">—</span> 
                    <span>No hi ha reserva online.</span>
                  </li>
                  <li className="flex gap-3 items-start">
                     <span className="text-[#c19b67] font-bold mt-[-1px]">—</span> 
                     <span>Entrades limitades en taquilla el dia del concert.</span>
                  </li>
                </ul>
              </div>
            </motion.div>

          </div>

          {/* Bottom Footer Text */}
          <div className="absolute bottom-8 text-center w-full">
            <p className="text-[9px] font-sans text-[#d4cfc4]/30 uppercase tracking-widest">
              © 2026 Unió Artística Musical d'Ontinyent
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
