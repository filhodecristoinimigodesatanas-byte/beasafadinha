import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { site } from "@/lib/site";

export const Route = createFileRoute("/contato")({
  validateSearch: (search: Record<string, unknown>): { colecao?: string } => {
    const value = search["colecao"];
    return typeof value === "string" && value.length > 0 ? { colecao: value } : {};
  },
  head: () => ({
    meta: [
      { title: "Contato — Bea Pereira 🔞" },
      {
        name: "description",
        content:
          "Fale diretamente com Bea Pereira sobre ensaios, parcerias editoriais e acesso às coleções. Somente maiores de 18 anos.",
      },
      { property: "og:title", content: "Contato — Bea Pereira 🔞" },
      {
        property: "og:description",
        content: "Envie sua mensagem sobre ensaios, parcerias e coleções. Resposta pessoal.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contato,
});

function Contato() {
  const { colecao } = Route.useSearch();
  const [selected, setSelected] = useState(colecao ?? "");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nome = String(data.get("nome") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const mensagem = String(data.get("mensagem") ?? "").trim();
    const colecaoEscolhida = String(data.get("colecao") ?? "").trim();

    const assunto = colecaoEscolhida ? `Contato pelo site — ${colecaoEscolhida}` : "Contato pelo site";
    const corpo = [
      `Nome: ${nome}`,
      `E-mail: ${email}`,
      `Coleção: ${colecaoEscolhida || "não informada"}`,
      "",
      mensagem,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
    toast.success("Abrindo seu aplicativo de e-mail.", {
      description: `Se ele não abrir sozinho, escreva para ${site.email}.`,
    });
  }

  return (
    <>
      <section className="stage-glow border-b border-border/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading
            eyebrow="Contato"
            title="Me conte o que você procura"
            description="Respondo pessoalmente. Quanto mais específico for o pedido, mais rápida é a resposta."
          />
        </div>
      </section>

      <section>
        <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <form onSubmit={handleSubmit} className="border border-border/70 bg-card/60 p-7 sm:p-10">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="nome" className="eyebrow block text-muted-foreground">
                    Nome
                  </label>
                  <input
                    id="nome"
                    name="nome"
                    type="text"
                    required
                    autoComplete="name"
                    className="mt-3 w-full border border-input bg-background px-4 py-3.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                    placeholder="Como você quer ser chamada"
                  />
                </div>

                <div className="sm:col-span-1">
                  <label htmlFor="email" className="eyebrow block text-muted-foreground">
                    E-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-3 w-full border border-input bg-background px-4 py-3.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                    placeholder="voce@exemplo.com"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="colecao" className="eyebrow block text-muted-foreground">
                    Coleção de interesse
                  </label>
                  <select
                    id="colecao"
                    name="colecao"
                    value={selected}
                    onChange={(event) => setSelected(event.target.value)}
                    className="mt-3 w-full appearance-none border border-input bg-background px-4 py-3.5 text-sm text-foreground transition-colors focus:border-primary focus:outline-none"
                  >
                    <option value="">Ainda não sei / assunto geral</option>
                    {site.collections.map((collection) => (
                      <option key={collection.slug} value={collection.title}>
                        {collection.title}
                      </option>
                    ))}
                    <option value="Ensaio sob encomenda">Ensaio sob encomenda</option>
                    <option value="Parceria editorial">Parceria editorial</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="mensagem" className="eyebrow block text-muted-foreground">
                    Mensagem
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    required
                    rows={6}
                    className="mt-3 w-full resize-y border border-input bg-background px-4 py-3.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                    placeholder="Descreva o que você procura, prazos e formato."
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-8 w-full bg-primary px-8 py-4 text-xs font-medium tracking-[0.18em] text-primary-foreground uppercase transition-all duration-300 hover:shadow-[0_0_38px_-8px_oklch(0.565_0.235_22/90%)] sm:w-auto"
              >
                Enviar mensagem
              </button>

              <p className="mt-5 text-xs leading-relaxed text-muted-foreground/80">
                Ao enviar, seu aplicativo de e-mail abre com a mensagem pronta. Nada é armazenado
                neste site.
              </p>
            </form>
          </Reveal>

          <Reveal delay={140}>
            <div className="flex h-full flex-col justify-between gap-10 border border-border/70 bg-wine-deep/40 p-7 sm:p-10">
              <div>
                <p className="eyebrow text-primary">Prefere outro canal?</p>
                <ul className="mt-6 space-y-5">
                  {site.channels.map((channel) => (
                    <li key={channel.label}>
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="group block"
                      >
                        <p className="text-display text-2xl transition-colors group-hover:text-primary">
                          {channel.label}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">{channel.note}</p>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div aria-hidden="true" className="hairline h-px w-full" />
                <p className="mt-6 text-xs leading-relaxed text-muted-foreground/80">
                  Escreva para{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="text-primary underline-offset-4 hover:underline"
                  >
                    {site.email}
                  </a>{" "}
                  a qualquer momento. Respondo de segunda a sábado.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
