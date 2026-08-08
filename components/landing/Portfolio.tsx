import { Play } from "lucide-react";

const items = [
  {
    id: "1",
    nombre_tema: "Video de lanzamiento",
    nombre_artista: "Artista 1",
    youtube_link: "#",
    url_portada: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "2",
    nombre_tema: "Campaña visual",
    nombre_artista: "Artista 2",
    youtube_link: "#",
    url_portada: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "3",
    nombre_tema: "Producción urbana",
    nombre_artista: "Artista 3",
    youtube_link: "#",
    url_portada: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&crop&w=900&q=80",
  },
  {
    id: "4",
    nombre_tema: "Editorial audiovisual",
    nombre_artista: "Artista 4",
    youtube_link: "#",
    url_portada: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&crop&w=900&q=80",
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-iwon-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Más de <span className="text-gold">450 videoclips</span> producidos
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Conocé nuestro trabajo. Cada videoclip filmado con equipamiento de
            cine profesional.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.youtube_link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-video rounded-lg overflow-hidden border border-iwon-border hover:border-gold/30 transition-all duration-300 cursor-pointer block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.url_portada}
                alt={`${item.nombre_tema} - ${item.nombre_artista}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-1.5 p-3">
                <Play className="h-7 w-7 text-white mb-0.5" fill="white" />
                <p className="text-sm font-semibold text-white text-center leading-tight">
                  {item.nombre_tema}
                </p>
                <p className="text-xs text-gold text-center">
                  {item.nombre_artista}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Más de 500 videoclips filmados.
          </p>
        </div>
      </div>
    </section>
  );
}
