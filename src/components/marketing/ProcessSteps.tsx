import { Container } from "../layout/Container";

const STEPS = [
  {
    num: "01",
    title: "60-Second Estimate",
    duration: "Day 1",
    description:
      "Select project type, size, and finish band above to get an immediate 2027 Masvingo USD cost range before speaking to anyone.",
  },
  {
    num: "02",
    title: "Site Survey & BOQ Review",
    duration: "Days 2–6",
    description:
      "Our quantity surveyor inspects your stand or tender drawings and returns an itemized Bill of Quantities with zero hidden provisional sums.",
  },
  {
    num: "03",
    title: "Fixed Programme & Contract",
    duration: "Days 7–10",
    description:
      "We sign a CIFOZ or fixed-milestone contract tying all 5 payment tranches to verifiable Masvingo City Council or engineer stage sign-offs.",
  },
  {
    num: "04",
    title: "Supervised Build & Handover",
    duration: "On Site",
    description:
      "Weekly Friday WhatsApp photo/video reports, independent concrete cube & compaction tests, and 12-month defects liability protection.",
  },
];

export function ProcessSteps() {
  return (
    <section
      aria-labelledby="process-heading"
      className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-12 lg:py-20"
    >
      <Container>
        <div className="max-w-2xl space-y-2">
          <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
            How We Control Cost & Schedule
          </p>
          <h2 id="process-heading" className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]">
            Four clear stages from estimate to occupation certificate
          </h2>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li
              key={step.num}
              className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-paper)] p-5"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono-num text-[var(--fs-h2)] font-bold text-[var(--color-brand)]">
                    {step.num}
                  </span>
                  <span className="font-mono-num text-[var(--fs-micro)] text-[var(--color-muted)]">
                    {step.duration}
                  </span>
                </div>
                <h3 className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                  {step.title}
                </h3>
                <p className="text-[var(--fs-small)] text-[var(--color-muted)] leading-[var(--lh-body)]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
