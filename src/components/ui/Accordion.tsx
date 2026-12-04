import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "../../types/marketing";

interface FaqAccordionProps {
  items: FaqItem[];
  className?: string;
}

export function FaqAccordion({ items, className = "" }: FaqAccordionProps) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={items[0]?.id}
      className={`overflow-hidden divide-y divide-[var(--color-border)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)] ${className}`}
    >
      {items.map((item, idx) => (
        <AccordionPrimitive.Item
          key={item.id}
          value={item.id}
          className="bg-transparent transition-colors data-[state=open]:bg-[var(--color-paper)]/55"
        >
          <AccordionPrimitive.Header className="m-0">
            <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-[var(--fs-body)] font-semibold text-[var(--color-ink)] cursor-pointer min-h-[54px] transition-colors hover:text-[var(--color-brand)]">
              <span className="flex items-baseline gap-3">
                <span className="font-mono-num text-[var(--fs-micro)] text-[var(--color-muted)] shrink-0">
                  {String(idx + 1).padStart(2, "0")}.
                </span>
                <span>{item.question}</span>
              </span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-[var(--color-muted)] transition-transform duration-[var(--dur-base)] ease-[var(--ease)] group-data-[state=open]:rotate-180 group-data-[state=open]:text-[var(--color-brand)]"
                aria-hidden="true"
              />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="px-5 pl-12 pb-5 text-[var(--fs-body)] text-[var(--color-muted)] leading-[var(--lh-body)] max-w-[68ch]">
            <p className="m-0">{item.answer}</p>
            <p className="mt-2.5 text-[var(--fs-micro)] font-mono-num text-[var(--color-muted)]">
              Verified {item.asOfDate} · Multivate Estimating Desk, Masvingo
            </p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
