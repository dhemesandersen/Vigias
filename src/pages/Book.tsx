import { useState, useRef } from "react";
import { Language } from "../lib/i18n";
import { SEO } from "../components/SEO";
import { Calendar, MessageSquare } from "lucide-react";

export function Book({ lang }: { lang: Language }) {
  const [iframeLoading, setIframeLoading] = useState(true);
  const widgetRef = useRef<HTMLDivElement>(null);

  const seo = {
    pt: {
      title: "Reservar · Verificar disponibilidade | Vigias Alentejo",
      description: "Consulte disponibilidade e reserve diretamente nas Vigias. Melhor preço garantido sem intermediários. Cinco casas privadas no Alentejo norte."
    },
    es: {
      title: "Reservar · Comprobar disponibilidad | Vigias Alentejo",
      description: "Consulte la disponibilidad y reserve directamente en Vigias. El mejor precio garantizado sin intermediarios. Cinco casas privadas en el norte de Alentejo."
    },
    en: {
      title: "Book · Check availability | Vigias Alentejo",
      description: "Check availability and book directly with Vigias. Best price guaranteed without intermediaries. Five private houses in northern Alentejo."
    }
  }[lang];

  const content = {
    pt: {
      h1: "Reserva direta. O melhor preço, sem intermediários.",
      intro: "Ao reservar aqui obtém o melhor preço disponível e contacta diretamente com quem trata das casas.",
      supportText: "Se tiver alguma pergunta antes de reservar, escreva-nos pelo WhatsApp ou por email. Respondemos em menos de 24 horas.",
      bookingText: "Também pode reservar pelo Booking.com",
      ctaVerify: "Verificar disponibilidade",
      ctaWhatsapp: "Escreva-nos pelo WhatsApp",
      loading: "A carregar o motor de reservas..."
    },
    es: {
      h1: "Reserva directa. El mejor precio, sin intermediarios.",
      intro: "Al reservar aquí obtiene el mejor precio disponible y contacta directamente con quien gestiona las casas.",
      supportText: "Si tiene alguna pregunta antes de reservar, escríbanos por WhatsApp o correo electrónico. Respondemos en menos de 24 horas.",
      bookingText: "También puede reservar a través de Booking.com",
      ctaVerify: "Verificar disponibilidad",
      ctaWhatsapp: "Escríbanos por WhatsApp",
      loading: "Cargando el motor de reservas..."
    },
    en: {
      h1: "Direct booking. The best price, without intermediaries.",
      intro: "By booking here you get the best price available and contact directly with those who manage the houses.",
      supportText: "If you have any questions before booking, write to us on WhatsApp or by email. We reply in less than 24 hours.",
      bookingText: "You can also book through Booking.com",
      ctaVerify: "Check availability",
      ctaWhatsapp: "Write to us on WhatsApp",
      loading: "Loading the booking engine..."
    }
  }[lang];

  const handleScrollToWidget = () => {
    widgetRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Base iframe URL for direct-book.com
  const iframeSrc = `https://direct-book.com/properties/vigiasdirect?locale=${lang}&currency=EUR&trackPage=yes&iframe=true&width=1050&height=850`;

  return (
    <>
      <SEO title={seo.title} description={seo.description} lang={lang} />
      
      <main className="bg-white min-h-screen pt-32 pb-24 px-6 md:px-12 flex flex-col items-center">
        {/* Header container */}
        <div className="max-w-4xl w-full text-center mb-12">
          {/* Single H1 */}
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2e2624] leading-[1.2] max-w-3xl mx-auto mb-6 font-normal">
            {content.h1}
          </h1>
          
          {/* Introductory text */}
          <p className="font-sans font-light text-[#2e2624]/75 leading-relaxed text-lg md:text-xl max-w-2xl mx-auto mb-8">
            {content.intro}
          </p>

          {/* Quick Action CTAs */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-6">
            <button
              onClick={handleScrollToWidget}
              className="w-full sm:w-auto bg-[#3f4a3c] hover:bg-[#2e352b] text-white font-sans text-xs uppercase tracking-wider font-semibold py-4 px-8 rounded-sm shadow-sm transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>{content.ctaVerify}</span>
            </button>

            <a
              href="https://wa.me/351936721199"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-white border border-[#2e2624]/20 hover:border-[#2e2624] hover:bg-stone-50 text-[#2e2624] font-sans text-xs uppercase tracking-wider font-semibold py-4 px-8 rounded-sm transition-all duration-300 flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>{content.ctaWhatsapp}</span>
            </a>
          </div>
        </div>

        {/* Centered Iframe Booking Widget Container */}
        <div 
          ref={widgetRef}
          className="max-w-5xl w-full bg-white rounded-sm border border-[#2e2624]/10 shadow-sm relative overflow-hidden min-h-[700px] mb-12 flex flex-col items-center justify-center"
        >
          {iframeLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-10 py-24">
              <div className="w-8 h-8 border-2 border-[#3f4a3c] border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-[#2e2624]/50 font-sans text-sm animate-pulse">
                {content.loading}
              </p>
            </div>
          )}

          <iframe
            src={iframeSrc}
            width="100%"
            height="850"
            style={{ border: 0, minHeight: "850px" }}
            onLoad={() => setIframeLoading(false)}
            loading="lazy"
            title="Direct Book Calendar"
            className="w-full"
          />
        </div>

        {/* Support and secondary option container */}
        <div className="max-w-3xl w-full text-center font-sans space-y-6">
          {/* Supporting text after widget */}
          <p className="text-[#2e2624]/80 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
            {content.supportText}
          </p>

          <div className="pt-4 border-t border-[#2e2624]/10 max-w-sm mx-auto">
            <a
              href="https://www.booking.com/hotel/pt/casa-da-vigia.pt-pt.html?aid=318615&label=Portuguese_Portugal_PT_PT_29562095185-fz7ZSwfgKAwgr6pNdcjmEwS813057965974%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi55497991662%3Atikwl-301940204048%3Alp9219998%3Ali%3Adec%3Adm%3Aag29562095185%3Acmp340207825&sid=17825383f18ceda73b6673d7d6182d50&dest_id=-2168862&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1783068522&srpvid=cfeb3df2da310213&type=total&ucfs=1&"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8a7657] hover:text-[#2e2624] text-sm underline transition-colors font-medium inline-block"
            >
              {content.bookingText}
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
