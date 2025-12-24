import { 
  Package, 
  TrendingDown, 
  Zap, 
  ShieldCheck, 
  BarChart3, 
  Headphones,
  Truck,
  MapPin
} from "lucide-react";

const features = [
  {
    icon: TrendingDown,
    title: "Economia real",
    description: "Compare preços de múltiplas transportadoras e economize até 80% em cada envio."
  },
  {
    icon: Zap,
    title: "Rápido e simples",
    description: "Gere etiquetas em segundos, sem burocracia. Interface intuitiva e fácil de usar."
  },
  {
    icon: ShieldCheck,
    title: "Envio seguro",
    description: "Todos os envios possuem seguro automático. Sua encomenda está protegida."
  },
  {
    icon: MapPin,
    title: "Rastreamento em tempo real",
    description: "Acompanhe suas encomendas em tempo real com atualizações automáticas."
  },
  {
    icon: BarChart3,
    title: "Relatórios completos",
    description: "Dashboards detalhados para você analisar seus envios e otimizar custos."
  },
  {
    icon: Headphones,
    title: "Suporte dedicado",
    description: "Time de especialistas disponível para ajudar você a qualquer momento."
  },
  {
    icon: Truck,
    title: "Múltiplas transportadoras",
    description: "Correios, Jadlog, Loggi, Azul Cargo e muitas outras em um só lugar."
  },
  {
    icon: Package,
    title: "Gestão de envios",
    description: "Organize todos os seus envios em um painel centralizado e eficiente."
  }
];

export function Features() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Tudo que você precisa para enviar suas encomendas
          </h2>
          <p className="text-lg text-muted-foreground">
            Uma plataforma completa com todas as ferramentas necessárias para gerenciar seus envios de forma inteligente
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-xl border border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-success-light flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
