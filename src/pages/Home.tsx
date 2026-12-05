import { homeFaq } from "../lib/schema";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Language, getRoutes } from "../lib/i18n";
import { SEO } from "../components/SEO";
import { homeData } from "../data/home";
import { DirectBookWidget } from "../components/DirectBookWidget";
import { FaqSection } from "../components/FaqSection";
import { Mountain, Leaf, Castle, Star, ShieldCheck, Play, X, ChevronRight } from "lucide-react";
import { YoutubeBackground } from "../components/YoutubeBackground";

const ctaTranslations = {
  pt: {
    title: "Reserva direta. Sem intermediários.",
    description: "Ao reservar aqui obtém o melhor preço disponível e fala diretamente com o alojamento. …a 2h de Lisboa, 4h de Madrid e perto de outras cidades…",
    button: "Verificar disponibilidade",
    badgeLine1: "Reserva direta",
    badgeLine2: "sem intermediários"
  },
  es: {
    title: "Reserve su estancia",
    description: "Consulte disponibilidad en tiempo real y reserve directamente con nosotros, sin intermediarios.",
    button: "Verificar disponibilidad",
    badgeLine1: "Reserva directa",
    badgeLine2: "sin intermediarios"
  },
  en: {
    title: "Reserve your stay",
    description: "Check real-time availability and book directly with us, with no intermediaries.",
    button: "Check availability",
    badgeLine1: "Direct booking",
    badgeLine2: "no intermediaries"
  }
};

const commitmentContent = {
  pt: {
    badge: "SUSTENTABILIDADE",
    title: "Um lugar que cuida o que tem",
    statement: "As Vigias fazem parte do Parque Natural Serra de S. Mamede, um dos espaços naturais mais importantes da Península Ibérica. O compromisso das Vigias com a sustentabilidade traduz-se em decisões concretas: materiais locais na construção e manutenção das casas, gestão responsável da água, apoio a produtores da zona e respeito ativo pela fauna e flora do parque. O montado onde se integram as casas é a paisagem mais icónica do Alentejo. Sobreiros, carvalhos e uma biodiversidade que inclui espécies protegidas como a águia imperial ibérica e o lince ibérico.",
    linkText: "Conhecer a nossa filosofia",
    decisions: [
      {
        num: "01",
        title: "Materiais locais",
        desc: "Construção e manutenção com pedra do próprio monte, madeira de castanho, barro e a cal tradicional do Alentejo."
      },
      {
        num: "02",
        title: "Fauna e flora protegida na propriedade.",
        desc: "Respeito ativo e proteção da vida animal protegida, incluindo a águia imperial ibérica e o lince ibérico."
      },
      {
        num: "03",
        title: "Sem luz artificial no exterior",
        desc: "Ausência de iluminação artificial exterior para preservar a escuridão do céu noturno e o descanso da fauna."
      }
    ]
  },
  es: {
    badge: "SOSTENIBILIDAD",
    title: "El compromiso de Vigias con la sostenibilidad se traduce en decisiones concretas:",
    statement: "El montado en el que se integran las casas es el paisaje más icónico del Alentejo. No lo mostramos como fondo de foto: es el argumento central de por qué este lugar existe.",
    linkText: "Saber más sobre nuestra historia",
    decisions: [
      {
        num: "01",
        title: "Materiales Locales",
        desc: "Construcción y mantenimiento con piedra del propio monte, madera de castaño, barro y cal tradicional del Alentejo."
      },
      {
        num: "02",
        title: "Gestión de Agua",
        desc: "Sistema de gestión responsable del agua con Certificación Aqua+ para garantizar el desperdicio cero."
      },
      {
        num: "03",
        title: "Socios Regionales",
        desc: "Los materiales de consumo y mantenimiento provienen de productores locales del norte del Alentejo."
      },
      {
        num: "04",
        title: "Preservación de Fauna",
        desc: "Respeto activo y protección de la vida animal protegida, incluyendo el águila imperial y el lince ibérico."
      }
    ]
  },
  en: {
    badge: "SUSTAINABILITY",
    title: "Vigias' commitment to sustainability translates into concrete decisions:",
    statement: "The cork oak forest (montado) where the houses are integrated is the most iconic landscape of Alentejo. We do not show it as a photo background: it is the central argument of why this place exists.",
    linkText: "Learn more about our story",
    decisions: [
      {
        num: "01",
        title: "Local Materials",
        desc: "Construction and maintenance using stone from the hill itself, chestnut wood, clay, and traditional Alentejo lime."
      },
      {
        num: "02",
        title: "Water Management",
        desc: "Responsible water management system with Aqua+ Certification to guarantee zero waste."
      },
      {
        num: "03",
        title: "Regional Partners",
        desc: "All consumable and maintenance materials are sourced from local producers in northern Alentejo."
      },
      {
        num: "04",
        title: "Wildlife Preservation",
        desc: "Active respect and protection of endangered wildlife, including the imperial eagle and the Iberian lynx."
      }
    ]
  }
};

export function Home({ lang }: { lang: Language }) {
  const data = homeData[lang];
  const r = getRoutes(lang);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };
    if (isModalOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  return (
    <>
      <SEO title={data.seo.title} description={data.seo.description} lang={lang} schema={[homeFaq(lang)]} />
      
      {/* Bloco 1 - Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-ink">
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
          {/* YouTube Video Background */}
          <YoutubeBackground 
            videoId="IJYMuDc7Gto"
            style={{
              width: "115vw",
              height: "64.69vw",
              minHeight: "115vh",
              minWidth: "204.44vh",
              transform: "translate(-50%, -50%)",
              top: "50%",
              left: "50%",
            }}
            className="opacity-60"
          />
          <div className="absolute inset-0 bg-brand-ink/10 mix-blend-multiply"></div>
        </div>
        
        {/* Transparent click/touch blocking overlay to prevent YouTube pause button/controls from showing up */}
        <div className="absolute inset-0 bg-transparent z-[5] pointer-events-auto" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center flex flex-col items-center animate-fade-in">
           <p className="text-[11px] uppercase letter-spacing-wide text-brand-bg/80 mb-6 font-medium tracking-widest">
             {data.hero.subtitle}
           </p>
           <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-[1.15] letter-spacing-tight text-white mb-10 max-w-2xl">
             {data.hero.h1}
           </h1>
           <div className="flex flex-col sm:flex-row gap-6 items-center">
              <Link to={r.houses} className="text-white text-[11px] uppercase tracking-widest hover:text-white/70 transition-opacity flex items-center gap-2 border-b border-white/30 pb-1">
                {data.hero.cta1}
              </Link>
              <Link to={r.book} className="bg-brand-bg text-brand-ink py-4 px-10 text-xs uppercase letter-spacing-wide font-medium hover:bg-white transition-colors">
                {data.hero.cta2}
              </Link>
           </div>
           
           <button 
             onClick={() => setIsModalOpen(true)}
             className="mt-8 flex items-center gap-2.5 text-white/80 hover:text-white border border-white/20 hover:border-white/50 bg-white/5 hover:bg-white/10 px-6 py-3 text-xs md:text-[11px] uppercase tracking-[0.2em] font-sans font-medium transition-all duration-300 rounded-none cursor-pointer"
           >
             <Play className="w-3.5 h-3.5 fill-current stroke-[1.5]" />
             {lang === 'en' ? 'Watch full video' : 'Ver vídeo completo'}
           </button>
           

        </div>
      </section>

      {/* video YouTube Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-brand-ink/95 backdrop-blur-md z-[60] flex items-center justify-center p-4 sm:p-6 md:p-10 transition-opacity duration-300">
          {/* Click background to close */}
          <div 
            className="absolute inset-0 cursor-default" 
            onClick={() => setIsModalOpen(false)}
          />
          
          {/* Modal box */}
          <div className="relative w-full max-w-4xl bg-black rounded shadow-2xl overflow-hidden z-10 border border-white/10 aspect-video">
            {/* Close button */}
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-white/70 hover:text-white hover:scale-105 transition-all bg-black/50 hover:bg-black/80 p-2.5 rounded-full backdrop-blur-sm z-20 border border-white/10 cursor-pointer"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>
            
            <iframe 
              src={
                lang === 'pt' 
                ? "https://www.youtube.com/embed/yWMFi3b5oOg?autoplay=1&rel=0&modestbranding=1&playsinline=1" 
                : lang === 'es'
                ? "https://www.youtube.com/embed/gp3L3MIr1Nk?autoplay=1&rel=0&modestbranding=1&playsinline=1"
                : "https://www.youtube.com/embed/-uBa-MJf4RY?autoplay=1&rel=0&modestbranding=1&playsinline=1"
              }
              className="w-full h-full border-0 absolute inset-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="Vigias Houses Film"
            />
          </div>
        </div>
      )}

      {/* Bloco 2 - Casas */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-brand-bg">
        <div className="max-w-7xl mx-auto mb-12 text-center">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-brand-ink leading-tight mb-4">
            {lang === 'pt' ? 'As cinco casas das Vigias' : lang === 'es' ? 'Las cinco casas de las Vigias' : 'The five houses of Vigias'}
          </h2>
          <p className="text-brand-ink/70 max-w-2xl mx-auto text-sm md:text-base font-light font-sans leading-relaxed">
            {lang === 'pt' 
              ? 'Cada casa é independente. Capacidades distintas, o mesmo entorno. As cinco partilham o acesso aos trilhos e aos pontos de vigia da propriedade.'
              : lang === 'es'
              ? 'Cada casa es independiente. Capacidades distintas, el mismo entorno. Las cinco comparten el acceso a los senderos y a las vigías del monte.'
              : 'Each house is independent. Different capacities, the same surroundings. All five share access to the trails and the estate\'s lookouts.'
            }
          </p>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 h-[auto] lg:h-[65vh] min-h-[500px]">
          {data.casas.items.map((casa, index) => (
             <Link 
               key={casa.id} 
               to={casa.link} 
               className="group relative flex-1 lg:hover:flex-[1.5] xl:hover:flex-[1.8] transition-[flex] duration-700 ease-in-out cursor-pointer overflow-hidden min-h-[220px] lg:min-h-0"
             >
                <img 
                  src={casa.image} 
                  alt={casa.name} 
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out lg:group-hover:opacity-0 brightness-[0.98] contrast-[1.02] saturate-[0.93] sepia-[0.05] ${casa.id === "casa-ocre" ? "lg:object-right object-bottom" : (casa.id === "casa-sol" || casa.id === "casa-gaio") ? "lg:object-center object-bottom" : ""}`} 
                />
                {casa.hoverImage && (
                  <img 
                    src={casa.hoverImage} 
                    alt={casa.name} 
                    className={`absolute inset-0 w-full h-full object-cover opacity-0 lg:group-hover:opacity-100 transition-opacity duration-700 ease-in-out brightness-[0.98] contrast-[1.02] saturate-[0.93] sepia-[0.05] ${casa.id === "casa-ocre" ? "lg:object-right object-bottom" : (casa.id === "casa-sol" || casa.id === "casa-gaio") ? "lg:object-center object-bottom" : ""} animate-[mobile-crossfade_6s_ease-in-out_infinite] lg:animate-none`}
                    style={{ animationDelay: `${index * 1.5}s` }}
                  />
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 via-brand-ink/30 to-transparent opacity-60 lg:group-hover:opacity-80 transition-opacity duration-700" />
                
                <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col justify-end">
                   <h3 className="font-serif text-2xl text-white mt-1 mb-1">{casa.name}</h3>
                   <div className="overflow-hidden transition-all duration-700 ease-in-out max-h-24 opacity-100 lg:max-h-0 lg:group-hover:max-h-20 lg:opacity-0 lg:group-hover:opacity-100">
                     <p className="text-white/85 font-sans text-xs md:text-[13px] mb-2 mt-1 leading-relaxed">{casa.capacity}</p>
                   </div>
                </div>
             </Link>
          ))}
        </div>
      </section>

      {/* Bloco 3 - A Envolvente e Parque Natural */}
      <section 
         className="relative py-20 md:py-24 flex items-center justify-center bg-brand-ink bg-scroll md:bg-fixed bg-center bg-cover overflow-hidden" 
         style={{ backgroundImage: "url('https://www.vigias.pt/fotos/CAMINHOS_VIGIAS/Vigias-LCQ_363.jpg')" }}
      >
         <div className="absolute inset-0 bg-brand-ink/60 mix-blend-multiply"></div>
         <div className="absolute inset-0 bg-black/45"></div>
         <div className="relative z-10 max-w-6xl mx-auto text-center flex flex-col items-center justify-center px-6 md:px-12">
             <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-4 letter-spacing-tight">
               A Envolvente
             </h2>
             <p className="font-serif text-xl md:text-2xl text-white/80 mb-6 max-w-2xl">
               O Parque Natural Serra de S. Mamede não é um cenário de fundo. É a realidade.
             </p>
             <p className="text-white/70 text-sm md:text-base max-w-3xl mb-12 font-sans font-light tracking-wide">
               Sobreiros centenários, águias imperiais ibéricas e aldeias medievais a nove minutos. E o silêncio como constante.
             </p>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-10 w-full text-white">
                <div className="flex flex-col items-center">
                   <div className="w-12 h-12 mb-6 opacity-80 flex items-center justify-center">
                     <Mountain className="w-8 h-8 stroke-[1.5]" />
                   </div>
                   <h3 className="font-serif text-3xl mb-2">56.000 ha</h3>
                   <p className="text-[11px] uppercase letter-spacing-wide tracking-widest opacity-70">De parque natural</p>
                </div>
                <div className="flex flex-col items-center border-t md:border-t-0 md:border-l border-white/20 pt-12 md:pt-0">
                   <div className="w-12 h-12 mb-6 opacity-80 flex items-center justify-center">
                     <Castle className="w-8 h-8 stroke-[1.5]" />
                   </div>
                   <h3 className="font-serif text-3xl mb-2">A 15 min</h3>
                   <p className="text-[11px] uppercase letter-spacing-wide tracking-widest opacity-70">De Marvão</p>
                </div>
                <div className="flex flex-col items-center border-t md:border-t-0 md:border-l border-white/20 pt-12 md:pt-0">
                   <div className="w-12 h-12 mb-6 opacity-80 flex items-center justify-center">
                     <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                   </div>
                   <h3 className="font-serif text-3xl mb-2">Céu Estrelado</h3>
                   <p className="text-[11px] uppercase letter-spacing-wide tracking-widest opacity-70">Sem poluição luminosa</p>
                </div>
             </div>

             <div className="mt-12 max-w-4xl pt-8 border-t border-white/20">
               <p className="text-white/60 text-xs md:text-sm leading-relaxed text-justify md:text-center md:text-justify-none">
                 As Vigias, escondidas na paisagem oculta e montanhosa do Parque Natural da Serra de S. Mamede, integradas no seu fascinante ecossistema de sobreiros e carvalhos. Um parque de 56.061 ha onde coabitam águia imperial ibérica, águia de Bonelli, texugo, raposa, javali e lince ibérico. Além da fauna, o montado alberga lavanda, tomilho, rosmaninho e alecrim, que estabelecem uma simbiose com os sobreiros.
               </p>
             </div>
         </div>
      </section>

      {/* Custom Commitment Block - Modern Layout */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-[#F5F4F0] border-t border-b border-brand-ink/5 relative overflow-hidden">
         <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
               {/* Left Column (Sticky) */}
               <div className="lg:col-span-5 flex flex-col justify-between h-full lg:sticky lg:top-28">
                  <div>
                     <span className="text-xs uppercase tracking-[0.25em] font-medium text-brand-olive mb-4 block">
                        {commitmentContent[lang].badge}
                     </span>
                     <h2 className="font-serif text-3xl md:text-4xl text-[#2e2624] font-normal leading-[1.25] mb-6">
                        {commitmentContent[lang].title}
                     </h2>
                     {lang === 'pt' ? (
                       <div className="space-y-4 font-sans font-light text-brand-ink/75 leading-relaxed text-sm md:text-base mb-8 text-left">
                         <p>As Vigias fazem parte do Parque Natural Serra de S. Mamede, um dos espaços naturais mais importantes da Península Ibérica.</p>
                         <p>O compromisso das Vigias com a sustentabilidade traduz-se em decisões concretas: materiais locais na construção e manutenção das casas, gestão responsável da água, apoio a produtores da zona e respeito ativo pela fauna e flora do parque.</p>
                         <p>O montado onde se integram as casas é a paisagem mais icónica do Alentejo. Sobreiros, carvalhos e uma biodiversidade que inclui espécies protegidas como a águia imperial ibérica e o lince ibérico.</p>
                       </div>
                     ) : (
                       <p className="font-sans font-light text-brand-ink/75 leading-relaxed text-base md:text-lg mb-8 italic">
                          "{commitmentContent[lang].statement}"
                       </p>
                     )}
                  </div>
                  
                  <div className="pt-6 border-t border-brand-ink/10">
                     <Link 
                       to={r.about} 
                       className="group/btn inline-flex items-center gap-2 font-serif text-[15px] text-brand-ink hover:text-brand-olive transition-colors cursor-pointer"
                     >
                        <span className="border-b border-brand-ink/30 pb-0.5 group-hover/btn:border-brand-olive transition-colors">
                           {commitmentContent[lang].linkText}
                        </span>
                        <ChevronRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                     </Link>
                  </div>
               </div>

               {/* Right Column (Decisions Grid) */}
               <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {commitmentContent[lang].decisions.map((item: { num: string; title: string; desc: string }, idx: number) => (
                     <div key={idx} className="bg-white border border-brand-ink/5 p-8 flex flex-col justify-between hover:border-brand-olive/20 hover:shadow-xs transition-all duration-300 group rounded-xs">
                        <div>
                           <span className="font-mono text-xs text-brand-olive tracking-widest font-semibold block mb-4">
                              {item.num} /
                           </span>
                           <h3 className="font-serif text-xl text-brand-ink font-normal mb-3 group-hover:text-brand-olive transition-colors">
                              {item.title}
                           </h3>
                           <p className="font-sans font-light text-brand-ink/70 leading-relaxed text-sm">
                              {item.desc}
                           </p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* Bloco 4 - Reviews reais */}
      <section className="py-16 px-6 md:px-12 bg-white">
         <div className="max-w-5xl mx-auto flex flex-col items-center">
            <h2 className="font-serif text-3xl md:text-5xl text-brand-ink mb-10 text-center letter-spacing-tight">{data.reviews.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full">
               {data.reviews.items.map((review, i) => (
                  <div key={i} className="flex flex-col border-t border-brand-ink/10 pt-8">
                     <p className="text-brand-ink/80 text-sm leading-relaxed mb-8 flex-1">"{review.text}"</p>
                     <div className="flex gap-1 mb-2.5">
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                           <Star key={starIdx} className="w-3.5 h-3.5 fill-amber-500 text-amber-500 stroke-[1.5]" />
                        ))}
                     </div>
                     <span className="text-[11px] tracking-widest uppercase font-medium text-brand-ink/60">{review.name} · {review.from}</span>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Bloco 6 - Reservas (direct-book) */}
      <section className="py-12 md:py-16 px-6 md:px-12 bg-white">
         <div className="max-w-7xl mx-auto bg-brand-bg rounded-sm overflow-hidden flex flex-col md:flex-row shadow-sm border border-brand-ink/5">
            {/* Painel Esquerdo - Texto e Botão */}
            <div className="w-full md:w-[50%] lg:w-[45%] p-8 sm:p-12 md:p-14 lg:p-16 flex flex-col justify-center bg-brand-bg text-brand-ink">
               <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight text-brand-ink mb-6">
                  {ctaTranslations[lang].title}
               </h2>
               <p className="text-sm text-brand-ink/70 leading-relaxed mb-10 max-w-md">
                  {ctaTranslations[lang].description}
               </p>
               <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  <Link 
                     to={r.book}
                     className="inline-block bg-[#1A1A1A] hover:bg-neutral-800 text-white font-sans font-medium text-xs tracking-[0.16em] uppercase transition-colors px-8 py-4.5 whitespace-nowrap text-center shadow-md shadow-brand-ink/5 rounded-none"
                  >
                     {ctaTranslations[lang].button}
                  </Link>
                  <div className="flex items-center gap-3">
                     <div className="flex items-center justify-center w-10 h-10 rounded-full border border-brand-olive/20 bg-brand-olive/5">
                        <ShieldCheck className="w-5 h-5 text-brand-olive stroke-[1.2]" />
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[9px] sm:text-[10px] font-sans font-semibold tracking-[0.15em] text-[#5A5A40] uppercase leading-tight">
                           {ctaTranslations[lang].badgeLine1}
                        </span>
                        <span className="text-[9px] sm:text-[10px] font-sans font-semibold tracking-[0.15em] text-brand-ink/50 uppercase leading-snug">
                           {ctaTranslations[lang].badgeLine2}
                        </span>
                     </div>
                  </div>
               </div>
               
               {lang === 'pt' && (
                  <div className="pt-6 mt-8 border-t border-brand-ink/10 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-3 text-xs text-brand-ink/70">
                     <a 
                       href="https://wa.me/351936721199" 
                       target="_blank" 
                       rel="noopener noreferrer" 
                       className="hover:text-brand-olive transition-colors flex items-center gap-1.5 font-medium uppercase tracking-wider text-[10px]"
                     >
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-emerald-600" xmlns="http://www.w3.org/2000/svg">
                           <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.761.459 3.475 1.332 4.992L2 22l5.163-1.355a9.95 9.95 0 0 0 4.843 1.253h.005c5.507 0 9.988-4.482 9.988-9.992C22 6.482 17.518 2 12.012 2zm4.7 13.924c-.206.581-1.028 1.127-1.42 1.182-.392.054-.871.077-1.426-.103-.343-.111-.787-.27-1.684-.666-3.83-1.685-6.23-5.59-6.421-5.845-.192-.255-1.545-2.053-1.545-3.918 0-1.865.98-2.78 1.331-3.14.351-.361.762-.451 1.015-.451.253 0 .506.004.726.015.228.01.53-.04.825.67.311.751 1.063 2.593 1.156 2.783.093.19.155.412.031.66-.124.248-.186.413-.371.63-.186.216-.392.483-.562.65-.19.186-.392.39-.17.773.223.38.99 1.63 2.126 2.642 1.463 1.303 2.693 1.706 3.076 1.896.383.19.61.16.837-.103.227-.263.98-1.139 1.242-1.526.262-.386.525-.32.885-.186.36.134 2.29.1.08 2.414 1.139 2.532.113.118.227.186.413.391.227.206.18.598-.026 1.179z" />
                        </svg>
                        <span>Tem dúvidas? Escreva-nos pelo WhatsApp</span>
                     </a>
                  </div>
               )}
            </div>

            {/* Painel Direito - Imagem Panorâmica */}
            <div className="w-full md:w-[50%] lg:w-[55%] h-[280px] sm:h-[350px] md:h-auto min-h-[350px] relative overflow-hidden">
               <img 
                  src="https://www.vigias.pt/fotos/CASA_SOL/Vigias-LCQ_623.jpg" 
                  alt="Vigias Landscapes" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out hover:scale-105"
                  referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-[#1A1A1A]/5 mix-blend-multiply"></div>
            </div>
         </div>
      </section>

      {/* Bloco FAQ */}
      <FaqSection title={data.faq?.title || "FAQ"} items={data.faq?.items || []} />

      {/* Bloco 7 - Texto SEO */}
      <section className="py-12 px-12 bg-brand-bg">
          <div className="max-w-7xl mx-auto text-center">
              <p className="text-sm text-brand-ink/50 max-w-4xl mx-auto font-light leading-relaxed font-sans">
                 {data.seoText}
              </p>
          </div>
      </section>
    </>
  );
}
