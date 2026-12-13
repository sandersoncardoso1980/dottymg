import { createFileRoute } from "@tanstack/react-router";
import { EditorialHome } from "@/components/dotty/editorial-home";
import "../dotty-editorial.css";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dotty Sorveteria — O sabor da felicidade | Entre Rios de Minas" },
      {
        name: "description",
        content:
          "A felicidade tem sabor. Sorvetes, picolés, geladinhos e muito mais na Dotty Sorveteria & Lanchonete, em Entre Rios de Minas, MG.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "Dotty Sorveteria" },
      { property: "og:url", content: "https://dottymg.vercel.app/" },
      { property: "og:title", content: "Dotty Sorveteria — O sabor da felicidade | Entre Rios de Minas" },
      {
        property: "og:description",
        content: "A felicidade tem sabor. Seu momento mais cremoso começa aqui. E tem um nome: Dotty.",
      },
      { property: "og:image", content: "https://dottymg.vercel.app/preview.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Dotty Sorveteria — O sabor da felicidade" },
      { name: "twitter:description", content: "A felicidade tem sabor. Encontre a Dotty em Entre Rios de Minas, MG." },
      { name: "twitter:image", content: "https://dottymg.vercel.app/preview.jpg" },
      { name: "theme-color", content: "#221009" },
    ],
    links: [
      { rel: "canonical", href: "https://dottymg.vercel.app/" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <EditorialHome />;
}
