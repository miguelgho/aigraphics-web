import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import { apiVersion, dataset, isSanityConfigured, projectId } from "./env";

const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true })
  : null;

const builder = client ? createImageUrlBuilder(client) : null;

// Una foto nueva sale en la página en 24 horas como máximo. Con menos tiempo, los robots que
// visitan el sitio hacen que las páginas se armen de nuevo a cada rato y se gasta el uso de Vercel.
const REVALIDATE_SECONDS = 86400;

const TRABAJOS_QUERY = `*[_type == "trabajo" && count(fotos) > 0]
  | order(destacado desc, fecha desc, _createdAt desc) {
    _id, _updatedAt, titulo, tituloEn, categoria, producto, descripcion, descripcionEn,
    fotos[]{ asset, hotspot, crop, alt }
  }`;

// Devuelve los trabajos subidos en /studio, con las URLs de las fotos ya listas.
// En inglés usa el título y la descripción en inglés si existen; si no, los de español.
// Si Sanity no está configurado o no responde, devuelve [] y el sitio usa sus fotos fijas.
export async function getTrabajos(lang = "es") {
  if (!client) return [];
  try {
    const docs = await client.fetch(
      TRABAJOS_QUERY,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return docs.map((doc) => ({
      id: doc._id,
      updatedAt: doc._updatedAt ?? null,
      titulo: (lang === "en" && doc.tituloEn) || doc.titulo,
      categoria: doc.categoria,
      producto: doc.producto ?? null,
      descripcion:
        (lang === "en" && doc.descripcionEn) || doc.descripcion || null,
      fotos: doc.fotos
        .filter((foto) => foto?.asset)
        .map((foto) => ({
          src: builder.image(foto).width(1600).fit("max").auto("format").url(),
          thumb: builder
            .image(foto)
            .width(800)
            .height(500)
            .fit("crop")
            .auto("format")
            .url(),
          alt: foto.alt || (lang === "en" && doc.tituloEn) || doc.titulo,
        })),
    }));
  } catch (error) {
    console.error("No se pudieron cargar los trabajos de Sanity:", error);
    // Al publicar el sitio se sigue sin ellas. Después, el error deja puesta la página anterior,
    // para no quedarse 24 horas sin las fotos por una falla de un momento.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    return [];
  }
}
