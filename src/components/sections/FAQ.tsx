import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/layout/Eyebrow";
import { FAQ_ITEMS, FAQ_JSON_LD } from "@/lib/faq";

export function FAQ() {
  return (
    <section id="preguntas" className="bg-paper text-ink pb-24 md:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <Container>
        <div className="mx-auto max-w-3xl">
          <Eyebrow className="block mb-6">10  /  PREGUNTAS FRECUENTES</Eyebrow>
          <h2 className="font-display font-semibold text-4xl md:text-5xl tracking-[-0.02em] leading-[1.05] mb-10 md:mb-14">
            Preguntas frecuentes.
          </h2>

          <div className="border-t border-ink/15">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="group border-b border-ink/15 py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg md:text-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span
                    aria-hidden
                    className="font-mono text-xl transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
