import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  "Sem mensalidade",
  "Sem taxas escondidas",
  "Cancele quando quiser",
  "Suporte gratuito"
];

export function CTA() {
  return (
    <section className="py-20 md:py-32 gradient-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 rounded-full border-2 border-primary-foreground" />
        <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full border-2 border-primary-foreground" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border-2 border-primary-foreground" />
      </div>

      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Comece a economizar hoje mesmo
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Crie sua conta gratuita em menos de 2 minutos e faça sua primeira cotação agora
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur px-4 py-2 rounded-full"
              >
                <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
                <span className="text-sm font-medium text-primary-foreground">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <Link to="/cadastro">
                Criar conta grátis
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link to="/contato">Falar com vendas</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
