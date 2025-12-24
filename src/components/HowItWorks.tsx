import { Calculator, CreditCard, Package, MapPin } from "lucide-react";

const steps = [
  {
    icon: Calculator,
    step: "01",
    title: "Faça a cotação",
    description: "Insira os dados do envio e compare preços de várias transportadoras instantaneamente."
  },
  {
    icon: CreditCard,
    step: "02",
    title: "Escolha e pague",
    description: "Selecione a melhor opção e pague de forma segura via PIX, cartão ou boleto."
  },
  {
    icon: Package,
    step: "03",
    title: "Gere a etiqueta",
    description: "Receba a etiqueta pronta para imprimir em segundos, sem complicação."
  },
  {
    icon: MapPin,
    step: "04",
    title: "Acompanhe o envio",
    description: "Rastreie sua encomenda em tempo real até a entrega no destino."
  }
];

export function HowItWorks() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Como funciona
          </h2>
          <p className="text-lg text-muted-foreground">
            Em apenas 4 passos simples você envia suas encomendas com economia
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-border -translate-x-1/2" />
              )}
              
              <div className="text-center">
                <div className="relative inline-flex">
                  <div className="w-24 h-24 rounded-full bg-success-light flex items-center justify-center mb-6">
                    <step.icon className="h-10 w-10 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-primary-foreground">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
