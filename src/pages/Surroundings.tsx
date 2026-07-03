import { Language, getRoutes } from "../lib/i18n";
import { SEO } from "../components/SEO";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Compass, MapPin, Navigation } from "lucide-react";
import { Link } from "react-router-dom";
import { VigiasBookingSection } from "../components/VigiasBookingSection";
import { YoutubeBackground } from "../components/YoutubeBackground";

export function Surroundings({ lang }: { lang: Language }) {
  const r = getRoutes(lang);
  
  const patrimonioImages = [
    "https://www.vigias.pt/fotos/ENTORNO/DSC06966%20copia.jpg",
    "https://www.vigias.pt/fotos/ENTORNO/DSC06970%20copia.jpg",
    "https://www.vigias.pt/fotos/ENTORNO/DSC05625%20copia.jpg",
    "https://www.vigias.pt/fotos/ENTORNO/DSC05624%20copia.jpg"
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % patrimonioImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % patrimonioImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + patrimonioImages.length) % patrimonioImages.length);
  };

  const content = {
    pt: {
      seoTitle: "Entorno natural · Parque Natural Serra de S. Mamede | Vigias Alentejo",
      seoDesc: "O Parque Natural Serra de S. Mamede: fauna, flora, percursos pedestres e património medieval. O que ver perto das Vigias e como chegar de Madrid ou Lisboa.",
      h1: "O entorno: Serra de S. Mamede e o norte do Alentejo",
      intro: "As Vigias não estão perto do parque natural. Estão dentro dele. Essa diferença muda tudo.",
      sections: {
        parque: {
          title: "O parque natural",
          text: "O Parque Natural da Serra de S. Mamede é um maciço montanhoso de 56.061 hectares, declarado Zona de Especial Proteção para as Aves. A vegetação dominante são sobreiros, azinheiras, castanheiros e manchas de esteva e carqueja. Na sua fauna destacam-se a águia imperial ibérica, a águia de Bonelli, o alimoche, o texugo, a raposa, o javali e o lince ibérico."
        },
        patrimonio: {
          title: "Património medieval a 20 minutos",
          text: "Marvão é uma aldeia medieval a 900 metros de altitude, a 20 minutos das Vigias. Das suas muralhas vê-se a serra espanhola. Castelo de Vide fica a 25 minutos: um dos melhores centros históricos medievais de Portugal. As ruínas romanas de Ammaia ficam a 12 minutos."
        },
        comoChegar: {
          title: "Como chegar",
          routes: [
            "De Madrid: 4 horas de carro pela A-5 até Badajoz e depois pela IP2 em direção a Portalegre.",
            "De Lisboa: 2 horas e meia pela A6.",
            "De Sevilha: 4 horas e meia pela A-66 e depois a IP2.",
            "Do Porto: 4 horas pela A1 e a A23.",
            "Não há transporte público direto até à herdade. Recomenda-se o carro."
          ]
        }
      },
      commitment: {
        badge: "SUSTENTABILIDADE",
        title: "O compromisso de Vigias com a sustentabilidade traduz-se em decisões concretas:",
        statement: "O montado em que se integram as casas é a paisagem mais icónica do Alentejo. Não o mostramos como fundo de foto: é o argumento central do porquê de este lugar existir.",
        linkText: "Saber mais sobre a nossa história",
        decisions: [
          {
            num: "01",
            title: "Materiais Locais",
            desc: "Construção e manutenção com pedra do próprio monte, madeira de castanho, barro e a cal tradicional do Alentejo."
          },
          {
            num: "02",
            title: "Gestão de Água",
            desc: "Sistema de gestão responsável da água com Certificação Aqua+ para garantir desperdício zero."
          },
          {
            num: "03",
            title: "Parceiros Regionais",
            desc: "Os materiais de consumo e de manutenção provêm de produtores locais do norte do Alentejo."
          },
          {
            num: "04",
            title: "Preservação da Fauna",
            desc: "Respeito ativo e proteção da vida animal protegida, incluindo a águia imperial e o lince ibérico."
          }
        ]
      },
      keywords: "Palavras-chave SEO utilizadas: Parque Natural Serra S. Mamede, Marvão turismo, Castelo de Vide visitar, como chegar Alentejo de Madrid, caminhadas Alentejo"
    },
    es: {
      seoTitle: "Entorno natural · Parque Natural Sierra de S. Mamede | Vigias Alentejo",
      seoDesc: "El Parque Natural Sierra de S. Mamede: fauna, flora y patrimonio. Qué ver cerca de Vigias.",
      h1: "A envolvente: Serra de S. Mamede e o norte do Alentejo", // Keeping original PT title for ES too as in Print 2
      intro: "Vigias no está cerca del parque natural. Está dentro de él. Esa diferencia lo cambia todo.",
      sections: {
        parque: {
          title: "O parque natural", // Match print 2
          text: "El Parque Natural de la Sierra de S. Mamede es un macizo montañoso de 56.061 hectáreas, declarado Zona de Especial Protección para las Aves. La vegetación dominante son alcornoques, robles, encinas, castaños y manchas de jara y carqueja. En su fauna destacan el águila imperial ibérica, el águila de Bonelli, el búho real, el tejón, el zorro, el jabalí y el lince ibérico."
        },
        patrimonio: {
          title: "Património medieval a-15 minutos", // Match print 2
          text: "Marvão es una aldea medieval a 900 metros de altitud, a 15 minutos de Vigias. Desde sus murallas se ve la sierra española. Castelo de Vide queda a 9 minutos: uno de los mejores centros históricos medievales de Portugal. Las ruinas romanas de Ammaia están a 6 minutos."
        },
        comoChegar: {
          title: "Como chegar", // Match print 2
          routes: [
            "De Madrid: 4 horas de carro pela A-5 até Badajoz e depois pela IP2 em direção a Portalegre.",
            "De Lisboa: 2 horas pela A6 ou A1 e A23.",
            "De Sevilha: 3 horas e meia pela A-66 e depois a IP2.",
            "Do Porto: 3 horas pela A1 e a A23.",
            "Do Algarve: 3 horas pela A2 e a IP2."
          ]
        }
      },
      commitment: {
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
      keywords: "Palavras-chave SEO utilizadas: Parque Natural Serra S. Mamede, Marvão turismo, Castelo de Vide visitar, como chegar Alentejo de Madrid, caminhadas Alentejo"
    },
    en: {
      seoTitle: "Natural surroundings · Serra de S. Mamede Natural Park | Vigias Alentejo",
      seoDesc: "The Serra de S. Mamede Natural Park: fauna, flora, and heritage. What to see near Vigias.",
      h1: "The surroundings: Serra de S. Mamede and northern Alentejo",
      intro: "Vigias is not near the natural park. It is inside it. That difference changes everything.",
      sections: {
        parque: {
          title: "The natural park",
          text: "The Serra de S. Mamede Natural Park is a mountainous massif of 56,061 hectares, declared a Special Protection Area for Birds. The dominant vegetation consists of cork oaks, oaks, holm oaks, chestnut trees, and patches of rockrose and carqueja. Its fauna includes the Iberian imperial eagle, Bonelli's eagle, Eurasian eagle-owl, badger, fox, wild boar, and Iberian lynx."
        },
        patrimonio: {
          title: "Medieval heritage 15 minutes away",
          text: "Marvão is a medieval village at 900 meters of altitude, 15 minutes from Vigias. From its walls, you can see the Spanish mountain range. Castelo de Vide is 9 minutes away: one of the best medieval historic centers in Portugal. The Roman ruins of Ammaia are 6 minutes away."
        },
        comoChegar: {
          title: "How to get there",
          routes: [
            "From Madrid: 4 hours by car on the A-5 to Badajoz and then on the IP2 towards Portalegre.",
            "From Lisbon: 2 hours on the A6 or A1 and A23.",
            "From Seville: 3 and a half hours on the A-66 and then the IP2.",
            "From Porto: 3 hours on the A1 and A23.",
            "From Algarve: 3 hours on the A2 and the IP2."
          ]
        }
      },
      commitment: {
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
      },
      keywords: "SEO Keywords used: Parque Natural Serra S. Mamede, Marvão turismo, Castelo de Vide visitar, como chegar Alentejo de Madrid, caminhadas Alentejo"
    }
  }[lang];

  return (
    <>
      <SEO title={content.seoTitle} description={content.seoDesc} lang={lang} />
      
      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 bg-[#E8E6E1] border-b border-brand-ink/5">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#2e2624] tracking-tight leading-[1.15] mb-6 font-normal">
             {content.h1}
          </h1>
          <p className="font-sans font-light text-brand-ink/70 text-lg md:text-xl max-w-2xl mx-auto italic mt-4">
             "{content.intro}"
          </p>
        </div>
      </section>

      {/* Block 1 - O Parque Natural & Património Medieval */}
      <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
         <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-24">
               
               {/* Left Column - O Parque Natural */}
               <div className="w-full flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                     <Compass className="w-5 h-5 text-brand-olive stroke-[1.25]" />
                     <span className="text-xs uppercase tracking-[0.2em] font-medium text-brand-olive">BIODIVERSIDADE</span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2e2624] mb-8 font-normal leading-tight">
                    {content.sections.parque.title}
                  </h2>
                  <p className="font-sans font-light text-brand-ink/75 leading-relaxed text-lg text-justify md:text-left mb-10">
                    {content.sections.parque.text}
                  </p>
                  
                  <div className="w-full">
                     <div className="aspect-[16/10] overflow-hidden rounded-xs shadow-xs">
                        <img 
                          src="https://www.vigias.pt/fotos/CAMINHOS_VIGIAS/Vigias-LCQ_363.jpg" 
                          alt="Serra de S. Mamede" 
                          className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.02] saturate-[0.93] sepia-[0.05]"
                        />
                     </div>
                  </div>
               </div>

               {/* Right Column - Património Medieval */}
               <div className="w-full flex flex-col lg:pt-16">
                  <div className="flex items-center gap-3 mb-4">
                     <MapPin className="w-5 h-5 text-brand-olive stroke-[1.25]" />
                     <span className="text-xs uppercase tracking-[0.2em] font-medium text-brand-olive">PATRIMÓNIO</span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2e2624] mb-8 font-normal leading-tight">
                    {content.sections.patrimonio.title}
                  </h2>
                  <p className="font-sans font-light text-brand-ink/75 leading-relaxed text-lg text-justify md:text-left mb-10">
                    {content.sections.patrimonio.text}
                  </p>
                  
                  <div className="w-full aspect-[16/10] bg-gray-200 overflow-hidden relative group/slider rounded-xs shadow-xs">
                     {patrimonioImages.map((imgSrc, idx) => (
                        <img 
                           key={idx}
                           src={imgSrc} 
                           alt={`Património ${idx + 1}`} 
                           className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out filter brightness-[0.98] contrast-[1.02] saturate-[0.93] sepia-[0.05] ${
                              idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                           }`}
                        />
                     ))}

                     {/* Navigation Arrows */}
                     <button 
                        onClick={prevSlide}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/50 text-white backdrop-blur-xs opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 cursor-pointer"
                        aria-label="Previous image"
                     >
                        <ChevronLeft className="w-5 h-5" />
                     </button>
                     <button 
                        onClick={nextSlide}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/50 text-white backdrop-blur-xs opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 cursor-pointer"
                        aria-label="Next image"
                     >
                        <ChevronRight className="w-5 h-5" />
                     </button>
                  </div>
               </div>
            </div>

            {/* Horizontal Video Banner */}
            <div className="w-full aspect-video md:aspect-[21/9] max-h-[550px] bg-gray-100 overflow-hidden relative border border-brand-ink/5 shadow-sm rounded-xs">
               <YoutubeBackground 
                 videoId="IJYMuDc7Gto"
                 startSeconds={8}
                 endSeconds={15}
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

      {/* Custom Commitment Block - Modern Layout */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-[#F5F4F0] border-t border-b border-brand-ink/5 relative overflow-hidden">
         <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
               {/* Left Column (Sticky) */}
               <div className="lg:col-span-5 flex flex-col justify-between h-full lg:sticky lg:top-28">
                  <div>
                     <span className="text-xs uppercase tracking-[0.25em] font-medium text-brand-olive mb-4 block">
                        {content.commitment.badge}
                     </span>
                     <h2 className="font-serif text-3xl md:text-4xl text-[#2e2624] font-normal leading-[1.25] mb-6">
                        {content.commitment.title}
                     </h2>
                     <p className="font-sans font-light text-brand-ink/75 leading-relaxed text-base md:text-lg mb-8 italic">
                        "{content.commitment.statement}"
                     </p>
                  </div>
                  
                  <div className="pt-6 border-t border-brand-ink/10">
                     <Link 
                       to={`${r.about}#sustainability`} 
                       className="group/btn inline-flex items-center gap-2 font-serif text-[15px] text-brand-ink hover:text-brand-olive transition-colors cursor-pointer"
                     >
                        <span className="border-b border-brand-ink/30 pb-0.5 group-hover/btn:border-brand-olive transition-colors">
                           {content.commitment.linkText}
                        </span>
                        <ChevronRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                     </Link>
                  </div>
               </div>

               {/* Right Column (Decisions Grid) */}
               <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {content.commitment.decisions.map((item: { num: string; title: string; desc: string }, idx: number) => (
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

      {/* Block 3 - Como Chegar */}
      <section className="py-20 md:py-32 px-6 md:px-12 bg-white border-b border-brand-ink/5">
         <div className="max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center mb-16">
               <Navigation className="w-8 h-8 text-brand-olive stroke-[1.25] mb-4" />
               <h2 className="font-serif text-4xl md:text-5xl text-[#2e2624] font-normal">
                  {content.sections.comoChegar.title}
               </h2>
               <div className="w-12 h-[1px] bg-brand-olive/30 mt-6" />
            </div>

            <div className="space-y-6 max-w-2xl mx-auto">
               {content.sections.comoChegar.routes.map((route, idx) => {
                  // highlight the prefix (e.g. "De Madrid:")
                  const parts = route.split(":");
                  if (parts.length > 1) {
                     return (
                        <div key={idx} className="flex gap-4 items-start py-4 border-b border-brand-ink/5 last:border-0">
                           <span className="font-serif text-sm text-brand-olive font-medium bg-brand-bg px-2.5 py-1 rounded-xs">
                              {parts[0]}
                           </span>
                           <p className="font-sans font-light text-brand-ink/80 text-base flex-1 pt-0.5">
                              {parts.slice(1).join(":")}
                           </p>
                        </div>
                     );
                  }
                  return (
                     <p key={idx} className="font-sans font-light text-brand-ink/80 text-base py-4 border-b border-brand-ink/5 last:border-0">
                        {route}
                     </p>
                  );
               })}
            </div>


         </div>
      </section>

      {/* Static CTA Section */}
      <section className="py-24 px-6 bg-brand-bg text-center border-t border-brand-ink/5">
        <div className="max-w-2xl mx-auto space-y-6">
          <h3 className="font-serif text-3xl md:text-4xl text-brand-ink font-light tracking-wide leading-tight">
            {lang === 'pt' ? 'Conheça as nossas casas' : lang === 'es' ? 'Conozca nuestras casas' : 'Discover our houses'}
          </h3>
          <div className="pt-4">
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
      <section className="w-full h-[60vh] md:h-[80vh] relative overflow-hidden">
         <img 
           src="https://www.vigias.pt/fotos/CAMINHOS_VIGIAS/Vigias-LCQ_247.jpg" 
           alt="Parque Natural Serra de São Mamede" 
           className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.02] saturate-[0.93] sepia-[0.05]"
         />
         <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-white font-serif text-3xl md:text-5xl lg:text-6xl tracking-wide opacity-90 text-center px-4 leading-tight font-normal">
               {lang === 'pt' ? 'Onde o tempo pára.' : lang === 'es' ? 'Donde el tiempo se detiene.' : 'Where time stands still.'}
            </h2>
         </div>
      </section>
    </>
  );
}
