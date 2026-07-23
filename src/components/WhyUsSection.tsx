import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Icon from "./icons";
import { WHY_SIERRAX } from "@/lib/constants";
import type { IconName } from "./icons";

export default function WhyUsSection() {
  return (
    <section className="bg-charcoal-radial py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Por qué SIERRAX"
            title="Un aliado industrial confiable"
            align="center"
            tone="dark"
          />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {WHY_SIERRAX.map((item, i) => (
            <Reveal key={item.title} delayMs={i * 90}>
              <div className="flex h-full flex-col gap-5 rounded-xl2 border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent-light">
                  <Icon name={item.icon as IconName} className="h-6 w-6" />
                </span>
                <h3 className="font-heading text-lg font-bold uppercase tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-white/65">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
