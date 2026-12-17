import { RotateCcw, ShieldCheck, Truck } from "lucide-react";

const benefits = [
  {
    icon: Truck,
    title: "Free shipping over $100",
    description: "Delivered in 2–5 business days.",
  },
  {
    icon: RotateCcw,
    title: "30-day returns",
    description: "Changed your mind? Send it back free.",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    description: "Encrypted payments, always.",
  },
];

export function BenefitsStrip() {
  return (
    <section aria-label="Store benefits" className="border-y bg-secondary/50">
      <ul className="container-page grid gap-6 py-8 sm:grid-cols-3">
        {benefits.map(({ icon: Icon, title, description }) => (
          <li key={title} className="flex items-start gap-3">
            <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
