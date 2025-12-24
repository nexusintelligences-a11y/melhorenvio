const carriers = [
  { name: "Correios", logo: "📦" },
  { name: "Jadlog", logo: "🚚" },
  { name: "Loggi", logo: "📬" },
  { name: "Azul Cargo", logo: "✈️" },
  { name: "Latam Cargo", logo: "🛫" },
  { name: "Total Express", logo: "📮" },
];

export function Carriers() {
  return (
    <section className="py-16 border-y border-border bg-muted/30">
      <div className="container">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8">
          TRANSPORTADORAS PARCEIRAS
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {carriers.map((carrier) => (
            <div
              key={carrier.name}
              className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="text-3xl">{carrier.logo}</span>
              <span className="text-lg font-medium">{carrier.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
