import Container from "./Container";
import Icon from "./icons";
import { TRUST_ITEMS } from "@/lib/constants";

export default function TrustBar() {
  return (
    <div className="border-b border-line bg-paper">
      <Container>
        <ul className="grid grid-cols-1 gap-y-6 py-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3.5 font-body text-sm font-semibold text-ink"
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent"
                aria-hidden="true"
              >
                <Icon name="check" className="h-4 w-4" strokeWidth={2} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
