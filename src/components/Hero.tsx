import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Package, Truck, Shield, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section className="relative overflow-hidden gradient-hero">
      <div className="container py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success-light border border-primary/20">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse-soft" />
              <span className="text-sm font-medium text-primary">
                +50% de economia em seus fretes
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight">
              O jeito mais <span className="text-gradient">inteligente</span> de enviar suas encomendas
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg">
              Compare preços das melhores transportadoras, gere etiquetas e rastreie seus envios em um só lugar. Economize tempo e dinheiro.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="gap-2">
                <Link to="/cadastro">
                  Começar agora
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/cotacao">Fazer cotação grátis</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-border">
              <div>
                <p className="text-3xl font-bold text-foreground">10M+</p>
                <p className="text-sm text-muted-foreground">Envios realizados</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">50k+</p>
                <p className="text-sm text-muted-foreground">Empresas ativas</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">80%</p>
                <p className="text-sm text-muted-foreground">Economia média</p>
              </div>
            </div>
          </div>

          {/* Right Content - Quick Quote Card */}
          <div className="relative animate-slide-in-right" style={{ animationDelay: "0.2s" }}>
            <div className="bg-card rounded-2xl shadow-2xl border border-border p-8">
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Faça uma cotação rápida
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    CEP de origem
                  </label>
                  <Input placeholder="00000-000" className="h-12" />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    CEP de destino
                  </label>
                  <Input placeholder="00000-000" className="h-12" />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Peso (kg)
                    </label>
                    <Input placeholder="0.5" type="number" className="h-12" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Altura (cm)
                    </label>
                    <Input placeholder="10" type="number" className="h-12" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Largura (cm)
                    </label>
                    <Input placeholder="15" type="number" className="h-12" />
                  </div>
                </div>

                <Button className="w-full h-12 text-base" asChild>
                  <Link to="/cotacao">
                    Calcular frete
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" />
                    <span>Seguro incluso</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>Entrega rápida</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground p-4 rounded-xl shadow-lg hidden lg:block">
              <Truck className="h-6 w-6" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-card border border-border p-4 rounded-xl shadow-lg hidden lg:block">
              <Package className="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
