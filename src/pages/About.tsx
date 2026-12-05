import { Language, getRoutes } from "../lib/i18n";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Leaf, Shield, Flame, Droplet, Users } from "lucide-react";
import { VigiasBookingSection } from "../components/VigiasBookingSection";
import { YoutubeBackground } from "../components/YoutubeBackground";

export function About({ lang }: { lang: Language }) {
  const r = getRoutes(lang);
  const paisagensImages = [
    "https://www.vigias.pt/fotos/CAMINHOS_VIGIAS/Vigias-LCQ_179.jpg",
    "https://www.vigias.pt/fotos/CAMINHOS_VIGIAS/Vigias-LCQ_199.jpg",
    "https://www.vigias.pt/fotos/CAMINHOS_VIGIAS/Vigias-LCQ_242.jpg",
    "https://www.vigias.pt/fotos/CAMINHOS_VIGIAS/Vigias-LCQ_257.jpg",
    "https://www.vigias.pt/fotos/CAMINHOS_VIGIAS/Vigias-LCQ_193.jpg"
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const sustainabilityRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % paisagensImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Listen for hash in URL to scroll to sustainability
  useEffect(() => {
    if (window.location.hash === "#sustainability" && sustainabilityRef.current) {
      setTimeout(() => {
        sustainabilityRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 500);
    }
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % paisagensImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + paisagensImages.length) % paisagensImages.length);
  };

  const content = {
    pt: {
      seoTitle: "Quem somos · História e sustentabilidade | Vigias Alentejo",
      seoDesc: "A história das Vigias, uma propriedade no Parque Natural Serra de S. Mamede. Cinco casas privadas construídas com materiais locais e respeito pelo ecossistema.",
      h1: "Vigias: a história de um lugar que decidiu ficar em silêncio",
      intro: "As Vigias não estão perto do parque natural. Estão dentro dele. Essa diferença muda tudo.",
      sections: {
        historia: {
          title: "A história",
          text: "A propriedade das Vigias leva o nome dos postos de observação de pedra que juncam o monte. Desde a Idade Média, as vigias eram os pontos de onde os habitantes da zona observavam o território. As cinco casas recolhem esse princípio: são lugares de onde olhar a paisagem, não refúgios onde esconder-se dela."
        },
        porQue: {
          title: "Por que se chama Vigias",
          text: "No Parque Natural Serra de S. Mamede, as vigias de pedra são estruturas históricas que marcam os pontos mais altos do terreno. A propriedade tem várias. São o ponto de partida dos percursos e o lugar de onde a paisagem faz mais sentido."
        },
        filosofia: {
          title: "Filosofia",
          text: "O que não temos faz parte da proposta. As Vigias não têm receção, não têm horário. Têm cinco casas privadas, um parque natural ao redor e o tempo que cada hóspede quiser levar. O luxo aqui é a ausência de obrigações."
        },
        sustentabilidade: {
          title: "Sustentabilidade",
          items: [
            { label: "Materiais", desc: "as casas foram construídas e são mantidas com materiais locais. A pedra do próprio monte, a madeira de sobreiro, a cal do Alentejo." },
            { label: "Água", desc: "sistema de gestão responsável da água da chuva." },
            { label: "Fauna", desc: "não se realizam atividades que perturbem a fauna do parque." },
            { label: "Produtores locais", desc: "os materiais de manutenção e os produtos de boas-vindas vêm de produtores do norte do Alentejo." }
          ]
        }
      },
      keywords: "Palavras-chave SEO utilizadas: história Vigias Alentejo, sustentabilidade alojamento Portugal, eco-luxury Alentejo, propriedade parque natural"
    },
    es: {
      seoTitle: "Quiénes somos · Nuestra Historia | Vigias Alentejo",
      seoDesc: "La historia de Vigias, una propiedad en el Parque Natural Sierra de S. Mamede. Lujo silencioso y absoluto respeto por el ecosistema.",
      h1: "Vigias: la historia de un lugar que decidió quedarse en silencio",
      intro: "Vigias no está cerca del parque natural. Está dentro de él. Esa diferencia lo cambia todo.",
      sections: {
        historia: {
          title: "La historia",
          text: "La propiedad de Vigias toma el nombre de los puestos de observación de piedra que cubren el monte. Desde la Edad Media, las vigias eran los puntos desde donde los habitantes de la zona observaban el territorio. Las cinco casas recogen este principio: son lugares desde donde contemplar el paisaje, no refugios donde esconderse de él."
        },
        porQue: {
          title: "Por qué se llama Vigias",
          text: "En el Parque Natural Sierra de S. Mamede, las vigias de piedra son estructuras históricas que marcam os pontos mais altos do terreno. La propiedad cuenta con varias: son puntos indicados en las rutas, lugares donde el paisaje cobra mayor sentido."
        },
        filosofia: {
          title: "Filosofía",
          text: "Lo que no tenemos forma parte de la propuesta. Vigias no tiene recepción ni horarios. Tiene cinco casas privadas, un parque natural alrededor y el tiempo que cada huésped quiera tomarse. El lujo aquí es la ausencia de obligaciones."
        },
        sustentabilidade: {
          title: "Sostenibilidad",
          items: [
            { label: "Materiales", desc: "Las casas fueron construidas y se mantienen con materiales locales. La piedra del propio monte, la madera de castaño, el barro y la cal del Alentejo. Certificación LiderA." },
            { label: "Agua", desc: "Sistema de gestión responsable del agua con Certificación Aqua+." },
            { label: "Fauna", desc: "No se realizan actividades que perturben la fauna del parque." },
            { label: "Productores locales", desc: "Los materiales de mantenimiento y los productos consumibles son de producción propia o proceden de productores del norte del Alentejo." }
          ]
        }
      },
      keywords: "Palabras clave SEO utilizadas: historia Vigias Alentejo, sustentabilidad alojamiento Portugal, eco-luxury Alentejo, propiedad parque natural"
    },
    en: {
      seoTitle: "Who we are · Our Story | Vigias Alentejo",
      seoDesc: "The history of Vigias, a property in the Serra de S. Mamede Natural Park. Silent luxury and absolute respect for the ecosystem.",
      h1: "Vigias: the story of a place that decided to stay silent",
      intro: "Vigias is not close to the natural park. It is inside it. That difference changes everything.",
      sections: {
        historia: {
          title: "The story",
          text: "The Vigias property takes its name from the stone observation posts that cover the hill. Since the Middle Ages, the vigias were the points from which the inhabitants of the area observed the territory. The five houses adopt this principle: they are places from which to look at the landscape, not refuges to hide from it."
        },
        porQue: {
          title: "Why it is called Vigias",
          text: "In the Serra de S. Mamede Natural Park, the stone vigias are historical structures that mark the highest points of the terrain. The property has several: they are points marked on the trails, places where the landscape makes the most sense."
        },
        filosofia: {
          title: "Philosophy",
          text: "What we don't have is part of the proposal. Vigias has no reception, no schedules. It has five private houses, a surrounding natural park, and whatever time each guest wishes to take. Luxury here is the absence of obligations."
        },
        sustentabilidade: {
          title: "Sustainability",
          items: [
            { label: "Materials", desc: "The houses were built and are maintained using local materials. Stone from the hill itself, chestnut wood, clay, and Alentejo lime. LiderA Certification." },
            { label: "Water", desc: "Responsible water management system with Aqua+ Certification." },
            { label: "Fauna", desc: "No activities are carried out that disturb the park's wildlife." },
            { label: "Local producers", desc: "Maintenance materials and consumable products are either self-produced or sourced from producers in northern Alentejo." }
          ]
        }
      },
      keywords: "SEO keywords used: historia Vigias Alentejo, sustentabilidade alojamento Portugal, eco-luxury Alentejo, propriedade parque natural"
    }
  }[lang];

  return (
    <>
      <SEO title={content.seoTitle} description={content.seoDesc} lang={lang} pageType="AboutPage" />
      
      {/* Hero Section */}
      <section 
        className="relative pt-36 pb-24 px-6 flex items-center justify-center bg-brand-ink bg-center bg-cover overflow-hidden" 
        style={{ backgroundImage: "url('https://vigias.pt/fotos/CAMINHOS_VIGIAS/VigiasLCQ_206.jpg')" }}
      >
        <div className="absolute inset-0 bg-brand-ink/50 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white leading-[1.2] max-w-3xl mb-4 font-normal tracking-tight">
             {content.h1}
          </h1>
        </div>
      </section>

      {/* Block 1 - A História & Por Que se Chama Vigias */}
      <section className="py-12 md:py-16 px-6 md:px-12 bg-white border-b border-brand-ink/5">
         <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
               
               {/* Left Column - A História */}
               <div className="w-full flex flex-col">
                  <span className="text-xs uppercase tracking-[0.2em] font-medium text-brand-olive mb-4">01 / ORIGENS</span>
                  <h2 className="font-serif text-4xl md:text-5xl text-[#2e2624] mb-8 font-normal leading-tight">
                    {content.sections.historia.title}
                  </h2>
                  <p className="font-sans font-light text-brand-ink/75 leading-relaxed text-lg text-justify md:text-left mb-12">
                    {content.sections.historia.text}
                  </p>
                  
                  <div className="w-full max-w-lg">
                     <div className="aspect-[4/3] overflow-hidden rounded-xs shadow-sm">
                        <img 
                          src="https://www.vigias.pt/fotos/CAMINHOS_VIGIAS/Vigias-LCQ_061.jpg" 
                          alt="Vigias Nature" 
                          className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.02] saturate-[0.93] sepia-[0.05]"
                        />
                     </div>
                  </div>
               </div>

               {/* Right Column - Por que se chama Vigias */}
               <div className="w-full flex flex-col lg:pt-16">
                  <span className="text-xs uppercase tracking-[0.2em] font-medium text-brand-olive mb-4">02 / HERANÇA</span>
                  <h2 className="font-serif text-4xl md:text-5xl text-[#2e2624] mb-8 font-normal leading-tight">
                    {content.sections.porQue.title}
                  </h2>
                  <p className="font-sans font-light text-brand-ink/75 leading-relaxed text-lg text-justify md:text-left mb-12">
                    {content.sections.porQue.text}
                  </p>
                  
                  <div className="w-full max-w-lg">
                     <div className="aspect-[4/3] overflow-hidden rounded-xs shadow-sm">
                        <img 
                          src="https://www.vigias.pt/fotos/CAMINHOS_VIGIAS/Vigias-LCQ_242.jpg" 
                          alt="Stone structure" 
                          className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.02] saturate-[0.93] sepia-[0.05]"
                        />
                     </div>
                  </div>
               </div>
            </div>

            {/* Horizontal Video Banner */}
            <div className="w-full mt-16 aspect-video md:aspect-[21/9] max-h-[550px] bg-gray-100 overflow-hidden relative border border-brand-ink/5 shadow-sm">
               <YoutubeBackground 
                 videoId="IJYMuDc7Gto"
                 startSeconds={63}
                 endSeconds={68}
                 style={{
                   width: "115vw",
                   height: "64.69vw",
                   minHeight: "115%",
                   minWidth: "204.44%",
                   transform: "translate(-50%, -50%)",
                   top: "50%",
                   left: "50%",
                 }}
                 className="opacity-100"
               />
               <div className="absolute inset-0 bg-transparent z-10 pointer-events-auto" />
            </div>

         </div>
      </section>

      {/* Block 2 - Filosofia (Large serif callout) */}
      <section className="py-12 md:py-16 px-6 md:px-12 bg-[#F5F4F0] border-b border-brand-ink/5 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-96 h-96 bg-brand-olive/5 rounded-full blur-3xl pointer-events-none -translate-y-12 translate-x-12" />
         <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="text-xs uppercase tracking-[0.3em] font-medium text-brand-olive mb-6 block">03 / FILOSOFIA</span>
            <p className="font-serif text-lg sm:text-xl md:text-2xl lg:text-[28px] text-[#2e2624] mb-10 font-normal leading-relaxed italic max-w-3xl mx-auto">
              "{content.sections.filosofia.text}"
            </p>
            <div className="w-12 h-[1px] bg-brand-olive/30 mx-auto" />
         </div>
      </section>

      {/* Block 3 - Sustentabilidade (Bespoke layout) */}
      <section ref={sustainabilityRef} id="sustainability" className="py-16 md:py-20 px-6 md:px-12 bg-white scroll-mt-20">
         <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
               <span className="text-xs uppercase tracking-[0.2em] font-medium text-brand-olive mb-4 block">04 / SUSTENTABILIDADE</span>
               <h2 className="font-serif text-4xl md:text-5xl text-[#2e2624] font-normal">
                 {content.sections.sustentabilidade.title}
               </h2>
               <div className="w-16 h-[2px] bg-brand-olive/20 mx-auto mt-6" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
               {content.sections.sustentabilidade.items.map((item, idx) => {
                  const icons = [
                    <Leaf className="w-6 h-6 text-brand-olive/80 stroke-[1.25]" />,
                    <Droplet className="w-6 h-6 text-brand-olive/80 stroke-[1.25]" />,
                    <Shield className="w-6 h-6 text-brand-olive/80 stroke-[1.25]" />,
                    <Users className="w-6 h-6 text-brand-olive/80 stroke-[1.25]" />
                  ];
                  return (
                    <div key={idx} className="bg-[#FBFBF9] border border-brand-ink/5 p-8 flex flex-col items-start transition-all duration-300 hover:border-brand-olive/20 hover:shadow-xs group">
                       <div className="p-3 bg-brand-bg rounded-xs mb-6 group-hover:bg-brand-olive/10 transition-colors">
                          {icons[idx]}
                       </div>
                       <h3 className="font-serif text-xl text-[#2e2624] font-medium mb-3">
                          {item.label}
                       </h3>
                       <p className="font-sans font-light text-brand-ink/70 leading-relaxed text-sm">
                          {item.desc}
                       </p>
                    </div>
                  );
               })}
            </div>


         </div>
      </section>

      {/* Static CTA Section */}
      <section className="py-12 md:py-16 px-6 bg-brand-bg text-center border-t border-brand-ink/5">
        <div className="max-w-2xl mx-auto space-y-4">
          <h3 className="font-serif text-3xl md:text-4xl text-brand-ink font-light tracking-wide leading-tight">
            {lang === 'pt' ? 'Conheça as nossas casas' : lang === 'es' ? 'Conozca nuestras casas' : 'Discover our houses'}
          </h3>
          <div className="pt-2">
            <Link 
              to={r.houses} 
              className="inline-block bg-brand-ink text-brand-bg py-4 px-10 text-xs uppercase tracking-widest font-medium hover:bg-brand-ink/90 hover:shadow-lg transition-all duration-300 rounded-xs"
            >
              {lang === 'pt' ? 'Explorar' : lang === 'es' ? 'Explorar' : 'Explore'}
            </Link>
          </div>
        </div>
      </section>

      {/* Full Width Image Block */}
      <section className="w-full h-[60vh] md:h-[80vh] relative overflow-hidden group/slider">
         {paisagensImages.map((imgSrc, idx) => (
            <img 
               key={idx}
               src={imgSrc} 
               alt={`Paisagens Eternas ${idx + 1}`} 
               className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out filter brightness-[0.85] contrast-[1.02] saturate-[0.93] sepia-[0.05] ${
                  idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
               }`}
            />
         ))}

         {/* Navigation Arrows */}
         <button 
            onClick={prevSlide}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/50 text-white backdrop-blur-xs opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 cursor-pointer"
            aria-label="Previous image"
         >
            <ChevronLeft className="w-6 h-6" />
         </button>
         <button 
            onClick={nextSlide}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/50 text-white backdrop-blur-xs opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 cursor-pointer"
            aria-label="Next image"
         >
            <ChevronRight className="w-6 h-6" />
         </button>

         {/* Text Overlay */}
         <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <h2 className="text-white font-serif text-4xl md:text-6xl tracking-wide opacity-90 select-none">
               {lang === 'pt' && "Paisagens Eternas"}
               {lang === 'es' && "Paisajes Eternos"}
               {lang === 'en' && "Eternal Landscapes"}
            </h2>
         </div>

         {/* Dot Indicators */}
         <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {paisagensImages.map((_, idx) => (
               <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                     idx === currentSlide ? "bg-white w-5" : "bg-white/40 hover:bg-white/60"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
               />
            ))}
         </div>
      </section>
    </>
  );
}
