import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Maria Silva",
    role: "E-commerce de Moda",
    avatar: "MS",
    rating: 5,
    text: "Reduzi meus custos de frete em 65%! A plataforma é super fácil de usar e o suporte é excelente."
  },
  {
    name: "João Santos",
    role: "Loja de Eletrônicos",
    avatar: "JS",
    rating: 5,
    text: "Antes gastava horas comparando preços. Agora faço tudo em minutos. Recomendo demais!"
  },
  {
    name: "Ana Costa",
    role: "Artesanato Online",
    avatar: "AC",
    rating: 5,
    text: "O rastreamento em tempo real me dá tranquilidade. Meus clientes adoram saber onde está o pedido."
  },
  {
    name: "Pedro Lima",
    role: "Dropshipping",
    avatar: "PL",
    rating: 5,
    text: "Integração perfeita com minha loja. Automatizei todo o processo de envio. Fantástico!"
  }
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-muted-foreground">
            Milhares de empresas já economizam tempo e dinheiro com nossa plataforma
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                ))}
              </div>
              
              <p className="text-foreground mb-6">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-sm font-semibold text-primary-foreground">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-medium text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
