"use client";

import Script from "next/script";
import { useEffect } from "react";

const GA_ID = "G-72KGPBRDY2";
// Píxel de conversiones de OpenAI Ads (anuncios de ChatGPT). Modo debug solo con ?ga_debug=1, igual que GA4.
const OAIQ_PIXEL_ID = "F4w7JRAcXs5feBxRikgUGp";

// Conversión para OpenAI Ads cuando alguien nos contacta. Sin datos personales del cliente.
// Si el script no cargó (bloqueadores, red), no hace nada.
function trackAdsLead() {
  if (typeof window !== "undefined" && window.oaiq) {
    window.oaiq("measure", "lead_created", { type: "customer_action" });
  }
}
// Microsoft Clarity: mapas de calor y grabaciones de visitas (clarity.microsoft.com).
const CLARITY_ID = "";

// Dónde estaba el botón o enlace que se tocó (se manda a GA4 como "cta_location").
function ctaLocation(el) {
  if (el.closest('[role="dialog"]')) return "quote_modal";
  const marked = el.closest("[data-cta-area]");
  if (marked) return marked.dataset.ctaArea;
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  return "page_content";
}

// Parámetros que llevan todos los eventos de contacto: página de origen, idioma y lugar del botón.
export function contactParams(el) {
  // Dentro de la ventana de "Cotiza gratis": también desde qué parte de la página se abrió.
  const dialog = el?.closest('[role="dialog"]');
  const openedFrom = dialog?.closest("[data-cta-area]")?.dataset.ctaArea;
  return {
    source_page: window.location.pathname,
    page_language: document.documentElement.lang || undefined,
    cta_location: el ? ctaLocation(el) : undefined,
    ...(dialog ? { modal_opened_from: openedFrom ?? "page_content" } : {}),
  };
}

export default function Analytics() {
  // Track clicks on WhatsApp, phone, text (SMS), email and social links, and contact form submits, as GA4 events.
  // The quote button sends its own "quote_open" event when its contact options open.
  // Se escucha en fase de captura: así cuenta el clic aunque algún componente detenga su propagación
  // (por ejemplo, la ventana de "Cotiza gratis").
  useEffect(() => {
    // GA4 y OpenAI Ads son independientes: si uno no cargó, el otro igual mide.
    const gtag = (...args) => {
      if (typeof window.gtag === "function") window.gtag(...args);
    };
    const handler = (e) => {
      const link = e.target.closest && e.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      // "beacon": el evento sale aunque el celular cambie enseguida a la app de llamadas o mensajes.
      const params = {
        link_url: href,
        transport_type: "beacon",
        ...contactParams(link),
      };
      if (href.includes("wa.me")) {
        gtag("event", "whatsapp_click", params);
        trackAdsLead();
      } else if (href.startsWith("tel:")) {
        gtag("event", "phone_click", params);
        trackAdsLead();
      } else if (href.startsWith("sms:")) {
        gtag("event", "sms_click", params);
      } else if (href.startsWith("mailto:")) {
        gtag("event", "email_click", params);
      } else if (/instagram\.com|tiktok\.com/.test(href)) {
        gtag("event", "social_click", {
          ...params,
          network: href.includes("tiktok") ? "tiktok" : "instagram",
        });
      }
    };
    // Formulario de contacto enviado (cuenta como cliente potencial)
    const onSubmit = (e) => {
      const form = e.target;
      // El navegador solo dispara "submit" cuando el formulario pasó su validación
      // (campos obligatorios llenos y correo válido).
      if (!form.action?.includes("formspree")) return;
      gtag("event", "generate_lead", {
        ...contactParams(form),
        form_language: form.elements.language?.value,
        service: form.elements.service?.value,
      });
      trackAdsLead();
    };
    document.addEventListener("click", handler, true);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      document.removeEventListener("click", handler, true);
      document.removeEventListener("submit", onSubmit, true);
    };
  }, []);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}', /[?&]ga_debug=1/.test(location.search) ? { debug_mode: true } : {});`}
      </Script>
      <Script id="oaiq-init" strategy="afterInteractive">
        {`!function(w,d,s,u){
if(w.oaiq)return;
var q=function(){q.q.push(arguments)};
q.q=[];w.oaiq=q;
var j=d.createElement(s);j.async=1;j.src=u;
var f=d.getElementsByTagName(s)[0];
f.parentNode.insertBefore(j,f);
}(window,document,"script",
"https://bzrcdn.openai.com/sdk/oaiq.min.js");
oaiq("init",{pixelId:"${OAIQ_PIXEL_ID}",debug:/[?&]ga_debug=1/.test(location.search)});`}
      </Script>
      {CLARITY_ID && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${CLARITY_ID}");`}
        </Script>
      )}
    </>
  );
}
