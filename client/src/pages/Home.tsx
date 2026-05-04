import { useEffect, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Mail, MessageCircle, X } from "lucide-react";
import imagemFrontal from "../images/imagem-frontal.jpg";
import frontalDireito from "../images/frontal-direito.jpg";
import frontalTraseiro from "../images/frontal-traseiro.jpg";
import imagemTraseira from "../images/imagem-traseira.jpg";
import internoDianteiro from "../images/interno-dianteiro.jpg";
import internoTraseiro from "../images/interno-traseiro.jpg";
import internoVisaoMotorista from "../images/interno-visão-motorista.jpg";
import traseiroDireito from "../images/traseiro-direito.jpg";
import traseiroEsquerdo from "../images/traseiro-esquerdo.jpg";

/**
 * Design: Minimalismo Corporativo Premium
 * Paleta: Branco, Cinza Grafite, Azul Nissan (#0066CC)
 * Tipografia: Playfair Display (títulos) + Inter (corpo)
 * Foco: Carro como protagonista, espaço negativo generoso, confiança através da simplicidade
 */

export default function Home() {
  const [formData, setFormData] = useState({
    nome: "",
    telefone: "",
    mensagem: "",
  });
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [heroBackgroundIndex, setHeroBackgroundIndex] = useState(0);

  const galleryImages = [
    {
      src: imagemFrontal,
      alt: "Nissan March 1.6 2014 - vista frontal"
    },
    {
      src: frontalDireito,
      alt: "Nissan March 1.6 2014 - frontal direito"
    },
    {
      src: frontalTraseiro,
      alt: "Nissan March 1.6 2014 - frontal traseiro"
    },
    {
      src: imagemTraseira,
      alt: "Nissan March 1.6 2014 - traseira"
    },
    {
      src: traseiroDireito,
      alt: "Nissan March 1.6 2014 - traseiro direito"
    },
    {
      src: traseiroEsquerdo,
      alt: "Nissan March 1.6 2014 - traseiro esquerdo"
    },
    {
      src: internoDianteiro,
      alt: "Nissan March 1.6 2014 - interior dianteiro"
    },
    {
      src: internoTraseiro,
      alt: "Nissan March 1.6 2014 - interior traseiro"
    },
    {
      src: internoVisaoMotorista,
      alt: "Nissan March 1.6 2014 - visão do motorista"
    },
  ] as const;

  const openImage = (index: number) => setSelectedImageIndex(index);
  const closeImage = () => setSelectedImageIndex(null);
  const goToPreviousImage = () => {
    setSelectedImageIndex((current) =>
      current === null ? current : (current - 1 + galleryImages.length) % galleryImages.length
    );
  };
  const goToNextImage = () => {
    setSelectedImageIndex((current) =>
      current === null ? current : (current + 1) % galleryImages.length
    );
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroBackgroundIndex((current) => (current + 1) % galleryImages.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [galleryImages.length]);

  useEffect(() => {
    if (selectedImageIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeImage();
      }
      if (event.key === "ArrowLeft") {
        goToPreviousImage();
      }
      if (event.key === "ArrowRight") {
        goToNextImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImageIndex]);

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Olá! Gostaria de saber mais sobre o Nissan March 1.6 2014 anunciado."
    );
    window.open(`https://wa.me/5551982027052?text=${message}`, "_blank");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui você pode adicionar a lógica de envio do formulário
    console.log("Formulário enviado:", formData);
    alert("Obrigado! Entraremos em contato em breve.");
    setFormData({ nome: "", telefone: "", mensagem: "" });
  };

  return (
    <div className="min-h-screen bg-white text-foreground">
      {/* ===== HEADER ===== */}
      <header className="sticky top-0 z-50 border-b border-border bg-white/85 backdrop-blur-md">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-15 h-15 bg-primary rounded-lg flex items-center justify-center overflow-hidden">
              <img 
                src="/logo.png" 
                alt="Nissan March Logo" 
                className="w-17 h-15"
              />
            </div>
            <span className="font-[Playfair_Display] font-bold text-xl">
              Nissan March
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#destaques" className="text-foreground hover:text-primary transition-colors">
              Destaques
            </a>
            <a href="#especificacoes" className="text-foreground hover:text-primary transition-colors">
              Especificações
            </a>
            <a href="#contato" className="text-foreground hover:text-primary transition-colors">
              Contato
            </a>
          </nav>
        </div>
      </header>

      {/* ===== HERO SECTION ===== */}
      <section className="relative isolate overflow-hidden border-b border-border bg-[#05070A]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-y-0 right-0 w-full overflow-hidden md:w-[56%]">
            {galleryImages.map((image, index) => (
              <div
                key={image.label}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  index === heroBackgroundIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover object-center"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-l from-black/75 via-black/55 to-black" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_55%)]" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/35 md:to-transparent" />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(0,102,204,0.20),transparent_36%,transparent_66%,rgba(0,0,0,0.22))]" />
        </div>

        <div className="relative z-30 section-padding pt-10 md:pt-16">
          <div className="container">
            <div className="grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr]">
              <div className="animate-slide-in-left relative z-40 rounded-2xl border border-white/20 bg-black/45 p-6 text-white shadow-2xl backdrop-blur-sm md:p-8">
                <div className="mb-6 h-1 w-16 rounded-full bg-white/80" />
                <h1 className="mb-4 !text-white drop-shadow-[0_10px_28px_rgba(0,0,0,0.9)]">
                  Nissan March 1.6 2014
                </h1>
                <p className="mb-2 text-lg font-semibold !text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
                  Econômico, Confiável e Pronto para Rodar
                </p>
                <p className="mb-8 max-w-xl text-base leading-relaxed !text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
                  Excelente custo-benefício para quem busca um veículo prático, econômico e confiável. Motor potente e econômico, ideal para cidade e estradas. Manutenção barata e desempenho comprovado.
                </p>
                <div className="mb-6 inline-flex rounded-full border border-white/60 bg-white px-8 py-4 text-xl font-bold text-[#0B1220] shadow-2xl">
                  Por apenas R$ 41.900,00
                </div>

                <div className="mb-8 grid max-w-xl grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/30 bg-black/55 p-4 shadow-lg backdrop-blur-md">
                    <div className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 flex-shrink-0 text-white" />
                      <div>
                        <p className="font-semibold !text-white">Motor 1.6 Flex</p>
                        <p className="text-sm !text-white">111 cv potentes</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/30 bg-black/55 p-4 shadow-lg backdrop-blur-md">
                    <div className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 flex-shrink-0 !text-white" />
                      <div>
                        <p className="font-semibold !text-white">Econômico</p>
                        <p className="text-sm !text-white">Baixo consumo</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/30 bg-black/55 p-4 shadow-lg backdrop-blur-md">
                    <div className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 flex-shrink-0 text-white" />
                      <div>
                        <p className="font-semibold !text-white">Segurança</p>
                        <p className="text-sm !text-white">Airbags + ABS</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/40 bg-black/70 p-4 shadow-xl backdrop-blur-md">
                    <div className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 flex-shrink-0 text-white" />
                      <div>
                        <p className="font-bold !text-white">Manutenção</p>
                        <p className="text-sm font-semibold !text-white">Custo baixo</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <button
                    onClick={handleWhatsApp}
                    className="btn-primary flex items-center justify-center gap-2 shadow-xl shadow-black/30"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Chamar no WhatsApp
                  </button>

                </div>

                <p className="mt-6 inline-flex rounded-full border border-white/45 bg-black/70 px-4 py-2 text-sm font-bold !text-white shadow-lg">
                  ⚡ Não perca essa oportunidade!
                </p>
              </div>

              <div className="animate-slide-in-right md:justify-self-end">
                {/* <div className="group relative w-full max-w-[440px] overflow-hidden rounded-[1.75rem] border border-white/15 bg-black/30 shadow-[0_22px_70px_rgba(0,0,0,0.62)] backdrop-blur-md">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/38 via-transparent to-white/10" />
                  <img
                    src={imagemFrontal}
                    alt="Nissan March 1.6 2014 - Vista frontal"
                    className="h-[21rem] w-full scale-[1.04] object-cover object-center transition-transform duration-700 group-hover:scale-[1.07] md:h-[24rem]"
                    onClick={() => openImage(0)}
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/20" />
                  <div className="absolute bottom-4 left-4 rounded-full bg-black/55 px-4 py-2 text-xs font-semibold tracking-wide text-white/90 backdrop-blur-md">
                    Clique para ampliar
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GALERIA DE FOTOS ===== */}
      <section className="section-padding bg-white border-t border-border" id="galeria">
        <div className="container">
          <div className="text-center mb-12">
            <div className="accent-line mx-auto mb-6"></div>
            <h2>Galeria de Fotos</h2>
            <p className="text-foreground/70 mt-4 max-w-2xl mx-auto">
              Veja o veículo sob diferentes ângulos. Todas as fotos mostram o excelente estado de conservação do veículo.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <button
                key={image.label}
                type="button"
                onClick={() => openImage(index)}
                className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 text-left bg-black"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 object-cover image-hover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
                <div className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {index + 1}/{galleryImages.length}
                </div>
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur-sm">
                  {image.label}
                </div>
              </button>
            ))}
          </div>

          {/* Nota sobre as fotos */}
          <div className="mt-8 p-6 bg-secondary/50 rounded-lg border border-border">
            <p className="text-sm text-foreground/70">
              <span className="font-semibold text-foreground">📸 Nota:</span> Todas as fotos foram tiradas recentemente. O veículo está em excelente estado de conservação, com pintura original e interior impecável.
            </p>
          </div>
        </div>
      </section>

      {/* ===== DESTAQUES DO VEÍCULO ===== */}
      <section className="section-padding bg-secondary/30" id="destaques">
        <div className="container">
          <div className="text-center mb-12">
            <div className="accent-line mx-auto mb-6"></div>
            <h2>Por Que Escolher Este March?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="card-accent">
              <h4 className="mb-3">💰 Excelente Custo-Benefício</h4>
              <p className="text-foreground/80">
                Preço justo para um veículo em perfeito estado. Melhor opção para quem busca economia sem abrir mão da qualidade.
              </p>
            </div>

            {/* Card 2 */}
            <div className="card-accent">
              <h4 className="mb-3">⚡ Motor Potente e Econômico</h4>
              <p className="text-foreground/80">
                Motor 1.6 Flex com 111 cv. Desempenho comprovado, baixo consumo de combustível e manutenção acessível.
              </p>
            </div>

            {/* Card 3 */}
            <div className="card-accent">
              <h4 className="mb-3">🛡️ Segurança Garantida</h4>
              <p className="text-foreground/80">
                Airbags frontais, freios ABS, travamento central. Tecnologia de segurança que protege você e sua família.
              </p>
            </div>

            {/* Card 4 */}
            <div className="card-accent">
              <h4 className="mb-3">🏙️ Ideal para Cidade</h4>
              <p className="text-foreground/80">
                Tamanho compacto, fácil de estacionar e manobrar. Perfeito para o trânsito urbano e viagens curtas.
              </p>
            </div>

            {/* Card 5 */}
            <div className="card-accent">
              <h4 className="mb-3">🔧 Manutenção Barata</h4>
              <p className="text-foreground/80">
                Peças acessíveis e mão de obra econômica. Custo total de propriedade muito menor que a concorrência.
              </p>
            </div>

            {/* Card 6 */}
            <div className="card-accent">
              <h4 className="mb-3">✨ Estado Impecável</h4>
              <p className="text-foreground/80">
                Pintura original, interior limpo, mecânica perfeita. Pronto para rodar sem preocupações.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FICHA TÉCNICA ===== */}
      <section className="section-padding bg-white border-t border-border" id="especificacoes">
        <div className="container">
          <div className="text-center mb-12">
            <div className="accent-line mx-auto mb-6"></div>
            <h2>Ficha Técnica Completa</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Motor */}
            <div>
              <h3 className="text-2xl font-[Playfair_Display] font-bold mb-6 pb-3 border-b-2 border-primary">
                Motor
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Tipo</span>
                  <span className="font-semibold">1.6 Flex</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Potência</span>
                  <span className="font-semibold">111 cv</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Torque</span>
                  <span className="font-semibold">15,1 kgfm @ 4000 rpm</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Cilindros</span>
                  <span className="font-semibold">4 em linha</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Injeção</span>
                  <span className="font-semibold">Multiponto</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Código</span>
                  <span className="font-semibold">HR16DE</span>
                </div>
              </div>
            </div>

            {/* Desempenho */}
            <div>
              <h3 className="text-2xl font-[Playfair_Display] font-bold mb-6 pb-3 border-b-2 border-primary">
                Desempenho
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Peso/Potência</span>
                  <span className="font-semibold">8,68 kg/cv</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-foreground/70">Rotação Máxima</span>
                  <span className="font-semibold">6750 rpm</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Câmbio</span>
                  <span className="font-semibold">Manual 5 marchas</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Tração</span>
                  <span className="font-semibold">Dianteira</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Consumo Urbano</span>
                  <span className="font-semibold">~14 km/l</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Consumo Estrada</span>
                  <span className="font-semibold">~18 km/l</span>
                </div>
              </div>
            </div>
          </div>

          {/* Segurança */}
          <div className="mt-12 pt-12 border-t border-border">
            <h3 className="text-2xl font-[Playfair_Display] font-bold mb-6 pb-3 border-b-2 border-primary">
              Itens de Segurança
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Airbags frontais</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Freios ABS</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Travamento central das portas</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Desembaçador traseiro</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Limpador e lavador traseiro</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Faróis de neblina</span>
              </div>
            </div>
          </div>

          {/* Conforto */}
          <div className="mt-12 pt-12 border-t border-border">
            <h3 className="text-2xl font-[Playfair_Display] font-bold mb-6 pb-3 border-b-2 border-primary">
              Conforto e Conveniência
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Ar-condicionado</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Ar quente</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Direção elétrica</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Vidros elétricos dianteiros</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Vidros elétricos traseiros</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Ajuste de volante em altura</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Banco do motorista com ajuste</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Banco traseiro rebatível</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Ajuste elétrico dos retrovisores</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Luz interna no porta-malas</span>
              </div>
            </div>
          </div>

          {/* Tecnologia */}
          <div className="mt-12 pt-12 border-t border-border">
            <h3 className="text-2xl font-[Playfair_Display] font-bold mb-6 pb-3 border-b-2 border-primary">
              Tecnologia e Infotenimento
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Computador de bordo</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Conta-giros</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DIFERENCIAIS ===== */}
      <section className="section-padding bg-secondary/30">
        <div className="container max-w-3xl">
          <div className="text-center mb-12">
            <div className="accent-line mx-auto mb-6"></div>
            <h2>Por Que Este March é Especial?</h2>
          </div>

          <div className="space-y-6">
            <div className="card-accent">
              <h4 className="mb-3">💎 Excelente Custo-Benefício</h4>
              <p className="text-foreground/80">
                Este Nissan March oferece o melhor custo-benefício do mercado. Você está adquirindo um veículo confiável, econômico e prático, sem pagar caro por isso. Perfeito para quem busca economia sem abrir mão da qualidade.
              </p>
            </div>

            <div className="card-accent">
              <h4 className="mb-3">🚗 Econômico para o Dia a Dia</h4>
              <p className="text-foreground/80">
                Consumo reduzido de combustível, manutenção barata e peças acessíveis. Ideal para quem passa muito tempo na cidade e quer economizar com gasolina e manutenção.
              </p>
            </div>

            <div className="card-accent">
              <h4 className="mb-3">✅ Manutenção Barata</h4>
              <p className="text-foreground/80">
                Peças de reposição com preço acessível e disponibilidade garantida. Qualquer mecânico consegue fazer o serviço. Custo total de propriedade muito menor que a concorrência.
              </p>
            </div>

            <div className="card-accent">
              <h4 className="mb-3">👨‍👩‍👧‍👦 Ótimo para Primeiro Carro</h4>
              <p className="text-foreground/80">
                Se você está procurando seu primeiro carro, este March é a escolha perfeita. Confiável, fácil de dirigir, seguro e econômico. Você vai adorar!
              </p>
            </div>

            <div className="card-accent">
              <h4 className="mb-3">🛡️ Confiável e Seguro</h4>
              <p className="text-foreground/80">
                Nissan é sinônimo de confiabilidade. Este March passou por revisão completa e está pronto para muitos quilômetros de uso. Você pode confiar neste veículo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FORMULÁRIO DE CONTATO ===== */}
      <section className="section-padding bg-white border-t border-border" id="contato">
        <div className="container max-w-2xl">
          <div className="text-center mb-12">
            <div className="accent-line mx-auto mb-6"></div>
            <h2>Entre em Contato</h2>
            <p className="text-foreground/70 mt-4">
              Não perca essa oportunidade! Envie uma mensagem ou ligue agora mesmo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* WhatsApp */}
            <button
              onClick={handleWhatsApp}
              className="p-6 border-2 border-primary rounded-lg hover:bg-primary/5 transition-colors text-center"
            >
              <MessageCircle className="w-10 h-10 text-primary mx-auto mb-3" />
              <h4 className="font-semibold mb-2">WhatsApp</h4>
              <p className="text-sm text-foreground/70">
                Resposta rápida e prática
              </p>
            </button>

          </div>

          {/* Formulário */}
          <form onSubmit={handleFormSubmit} className="space-y-6 bg-secondary/30 p-8 rounded-lg">

            <p className="text-xs text-foreground/60 text-center">
              Não perca essa oportunidade!
            </p>
          </form>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-foreground text-white py-12 border-t border-border">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-[Playfair_Display] font-bold text-lg mb-4">
                Nissan March 1.6 2014
              </h4>
              <p className="text-white/70">
                Veículo premium em excelente estado, pronto para rodar.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <a href="#destaques" className="hover:text-white transition-colors">
                    Destaques
                  </a>
                </li>
                <li>
                  <a href="#especificacoes" className="hover:text-white transition-colors">
                    Especificações
                  </a>
                </li>
                <li>
                  <a href="#contato" className="hover:text-white transition-colors">
                    Contato
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contato Rápido</h4>
              <button
                onClick={handleWhatsApp}
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </button>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-white/60 text-sm">
            <p>
              © 2026 Nissan March Premium. Todos os direitos reservados.
            </p>
            <p className="mt-2">
              Veículo em excelente estado. Pronto para rodar. Não perca essa oportunidade!
            </p>
          </div>
        </div>
      </footer>

      {selectedImageIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeImage}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeImage}
              className="absolute -top-12 right-0 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/20 transition-colors"
            >
              <X className="h-4 w-4" />
              Fechar
            </button>

            <button
              type="button"
              onClick={goToPreviousImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={goToNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
              aria-label="Próxima foto"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <div className="overflow-hidden rounded-2xl bg-black shadow-2xl">
              <img
                src={galleryImages[selectedImageIndex].src}
                alt={galleryImages[selectedImageIndex].alt}
                className="max-h-[80vh] w-full object-contain bg-black"
              />
              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-3 text-white/90">
                <div>
                  <p className="text-sm font-semibold text-white">
                    {galleryImages[selectedImageIndex].label}
                  </p>
                  <p className="text-xs text-white/60">
                    {selectedImageIndex + 1} de {galleryImages.length}
                  </p>
                </div>
                <div className="text-xs text-white/60">
                  Use ← → ou clique nas setas
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
