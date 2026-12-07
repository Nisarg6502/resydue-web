import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { colLabel, editionCategories, editionCount, editions, ordering, type Category, type Edition, type Table } from "@/content/catalogue";
import { site, telHref } from "@/content/site";
import { CatalogueTabs } from "./CatalogueTabs";

const ON_REQUEST = /^on request$/i;

function Cell({ v }: { v?: string }) {
  if (!v || v === "—") return <span className="text-ink/35">—</span>;
  if (ON_REQUEST.test(v) || v === "With your quotation") return <span className="text-ink/50">{v}</span>;
  return <>{v}</>;
}

/** A spec table that becomes stacked rows on phones (no sideways scrolling). */
function SpecTable({ t }: { t: Table }) {
  return (
    <div className="mt-6 first:mt-0">
      {t.title ? <h4 className="text-[1.02rem] font-semibold tracking-[-0.01em]">{t.title}</h4> : null}
      {t.note ? <p className="mt-1 text-[0.9rem] text-ink/60">{t.note}</p> : null}
      <table className="mt-3 w-full text-left text-[0.92rem] max-md:block">
        <thead className="max-md:hidden">
          <tr className="border-b border-ink/15 text-[0.72rem] uppercase tracking-[0.08em] text-ink/55">
            <th scope="col" className="py-2 pr-4 font-semibold">Code</th>
            <th scope="col" className="py-2 pr-4 font-semibold">Product</th>
            {t.cols.map((c) => (
              <th key={c} scope="col" className={`py-2 font-semibold ${c === "pack" ? "text-right" : "pr-4"}`}>
                {colLabel[c]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:block">
          {t.rows.map((r) => (
            <tr key={r.code} className="border-b border-dashed border-ink/12 last:border-0 max-md:grid max-md:grid-cols-2 max-md:gap-x-4 max-md:gap-y-1.5 max-md:py-3.5">
              <td className="py-2.5 pr-4 align-top font-semibold tnum whitespace-nowrap text-terra max-md:col-span-2 max-md:py-0">{r.code}</td>
              <th scope="row" className="py-2.5 pr-4 align-top font-semibold max-md:col-span-2 max-md:py-0">
                {r.name}
              </th>
              {t.cols.map((c) => (
                <td
                  key={c}
                  data-label={colLabel[c]}
                  className={`py-2.5 align-top tnum max-md:py-0 max-md:before:block max-md:before:text-[0.7rem] max-md:before:uppercase max-md:before:tracking-[0.08em] max-md:before:text-ink/50 max-md:before:content-[attr(data-label)] ${
                    c === "pack" ? "text-right whitespace-nowrap max-md:text-left" : "pr-4 xl:whitespace-nowrap"
                  }`}
                >
                  <Cell v={r[c]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CategoryCard({ c, prefix }: { c: Category; prefix: string }) {
  const count = c.tables.reduce((n, t) => n + t.rows.length, 0);
  return (
    <details id={`${prefix}-${c.id}`} className="group scroll-mt-28 rounded-[var(--radius-cell)] bg-linen ring-1 ring-inset ring-ink/10 transition-shadow duration-300 open:shadow-[0_18px_40px_-28px_rgb(1_1_1/0.45)]">
      <summary className="flex cursor-pointer list-none items-center gap-4 p-3 pr-4 sm:gap-5 sm:p-4 sm:pr-5 [&::-webkit-details-marker]:hidden">
        <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-sand sm:size-20">
          {c.image ? (
            <Image src={c.image} alt="" fill sizes="80px" className="object-cover" />
          ) : (
            <span aria-hidden className="grid h-full place-items-center text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-ink/45">
              Photo soon
            </span>
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[1.1rem] font-semibold leading-tight tracking-[-0.015em] sm:text-[1.25rem]">{c.title}</span>
          <span className="mt-1 line-clamp-2 text-[0.9rem] leading-snug text-ink/60">{c.line}</span>
        </span>
        <span className="hidden shrink-0 text-[0.85rem] font-semibold tnum text-ink/55 sm:block">
          {count} {count === 1 ? "item" : "items"}
        </span>
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-full ring-1 ring-inset ring-ink/15 transition-[transform,background-color,color] duration-300 group-open:rotate-180 group-open:bg-ink group-open:text-linen group-open:ring-ink"
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 6 8 10.5 12.5 6" />
          </svg>
        </span>
      </summary>

      <div className="border-t border-ink/10 px-4 pb-6 pt-5 sm:px-6">
        {c.badges || c.facts ? (
          <div className="mb-6 flex flex-col gap-4">
            {c.badges ? (
              <ul className="flex flex-wrap gap-2">
                {c.badges.map((b) => (
                  <li key={b} className="rounded-full px-3 py-1 text-[0.75rem] font-semibold uppercase tracking-[0.06em] ring-1 ring-inset ring-ink/25">
                    {b}
                  </li>
                ))}
              </ul>
            ) : null}
            {c.facts ? (
              <dl className="grid gap-x-6 gap-y-2 text-[0.92rem] sm:grid-cols-3">
                {c.facts.map((f) => (
                  <div key={f.k}>
                    <dt className="text-[0.72rem] uppercase tracking-[0.08em] text-ink/50">{f.k}</dt>
                    <dd className="font-semibold">{f.v}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        ) : null}
        {c.tables.map((t, i) => (
          <SpecTable key={t.title ?? i} t={t} />
        ))}
        {c.footnote ? <p className="mt-4 text-[0.85rem] text-ink/60">{c.footnote}</p> : null}
      </div>
    </details>
  );
}

function Phones() {
  return (
    <>
      {site.contact.phones.map((n) => (
        <a key={n} href={telHref(n)} className="block text-[1.15rem] font-semibold tnum text-gold transition-colors hover:text-linen">
          {n}
        </a>
      ))}
    </>
  );
}

function Branding({ b }: { b: Edition["branding"] }) {
  return (
    <div className="mt-14 border-t border-ink/15 pt-10">
      <h4 className="title">{b.title}</h4>
      <p className="mt-3 max-w-2xl text-ink/70">{b.body}</p>
      {b.groups.map((g) => (
        <div key={g.label} className="mt-6">
          <p className="eyebrow text-terra">{g.label}</p>
          <ul className={`mt-3 grid gap-3 sm:grid-cols-2 ${g.cards.length > 2 ? "lg:grid-cols-4" : ""}`}>
            {g.cards.map((card) => (
              <li key={card.k} className="rounded-[var(--radius-cell)] bg-linen p-5 ring-1 ring-inset ring-ink/10">
                <span className="block text-[1.05rem] font-semibold">{card.k}</span>
                <span className="mt-1.5 block text-[0.92rem] text-ink/70">{card.v}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {b.note ? (
        <p className="mt-4 text-[0.95rem] text-ink/75">
          <span className="font-semibold text-ink">{b.note.k}:</span> {b.note.v}
        </p>
      ) : null}
    </div>
  );
}

function Ordering({ e }: { e: Edition }) {
  const x = ordering.export;
  const isExport = e.ordering === "export";
  return (
    <div className="mt-14 border-t border-ink/15 pt-10">
      <h4 className="title">{isExport ? x.title : "How to order"}</h4>
      {isExport ? (
        <>
          <p className="mt-3 max-w-3xl text-ink/70">
            Resydue is a brand of {site.company.legalName}, an Indian import–export company registered with the Directorate General of
            Foreign Trade (IEC {site.company.iec}).
          </p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {x.steps.map((s, i) => (
              <li key={s.k} className="flex flex-col rounded-[var(--radius-cell)] bg-linen p-6 ring-1 ring-inset ring-ink/10">
                <span className="grid size-9 place-items-center rounded-full bg-ink text-sm font-semibold tnum text-linen">{i + 1}</span>
                <span className="mt-5 text-[1.1rem] font-semibold tracking-[-0.015em]">{s.k}</span>
                <span className="mt-2 text-[0.95rem] text-ink/70">{s.v}</span>
              </li>
            ))}
          </ol>
        </>
      ) : null}

      <div className="mt-3 grid gap-3 lg:grid-cols-12">
        <div className="rounded-[var(--radius-cell)] bg-linen p-6 ring-1 ring-inset ring-ink/10 lg:col-span-7">
          {isExport ? (
            <>
              <p className="eyebrow text-ink/55">{x.example.label}</p>
              <p className="mt-3 text-[1.02rem] font-semibold leading-relaxed tnum">{x.example.text}</p>
              <p className="mt-2 text-[0.85rem] text-ink/55">{x.example.note}</p>
              <p className="mt-5 border-t border-dashed border-ink/15 pt-4 text-[0.95rem] text-ink/70">{x.compliance}</p>
            </>
          ) : (
            <p className="text-[1.1rem] leading-relaxed">{ordering.india}</p>
          )}
        </div>
        <div className="flex flex-col rounded-[var(--radius-cell)] bg-ink p-6 text-linen lg:col-span-5">
          <p className="title">{e.menuHelp ? ordering.menu.title : "Sizes, samples & pricing"}</p>
          {e.menuHelp ? <p className="mt-3 text-linen/75">{ordering.menu.body}</p> : null}
          <div className="mt-auto pt-6">
            <Phones />
          </div>
        </div>
      </div>
    </div>
  );
}

function EditionPanel({ e }: { e: Edition }) {
  return (
    <>
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow tnum text-ink/55">
              {e.market} catalogue · {editionCount(e)} items
            </p>
            <h3 className="title mt-3">{e.title}</h3>
            <p className="mt-3 max-w-sm text-ink/70">{e.line}</p>
            {e.materials ? (
              <dl className="mt-6 max-w-sm space-y-4 border-t border-ink/15 pt-5">
                {e.materials.map((m) => (
                  <div key={m.k}>
                    <dt className="font-semibold">{m.k}</dt>
                    <dd className="mt-1 text-[0.92rem] text-ink/70">{m.v}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </div>
        <div className="space-y-3 lg:col-span-8">
          {editionCategories(e).map((c) => (
            <CategoryCard key={c.id} c={c} prefix={e.id} />
          ))}
          {e.nominalNote ? <p className="pt-3 text-[0.85rem] text-ink/60">{ordering.readNote}</p> : null}
        </div>
      </div>
      <Branding b={e.branding} />
      <Ordering e={e} />
    </>
  );
}

export function FullCatalogue() {
  return (
    <section id="catalogue" aria-labelledby="catalogue-title" className="scroll-mt-20 bg-sand/45 py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal as="p" className="eyebrow text-terra">
              Our catalogues
            </Reveal>
            <Reveal as="h2" id="catalogue-title" delay={60} className="display-lg mt-5 max-w-[14ch]">
              Pick your catalogue.
            </Reveal>
          </div>
          <Reveal as="p" delay={120} className="lede text-ink/70 lg:col-span-5">
            Two for India, by material, and one for export with the full range. Open a category for sizes and pack quantities, then quote the
            code when you order.
          </Reveal>
        </div>

        <CatalogueTabs
          tabs={editions.map((e) => ({ id: e.id, market: e.market, name: e.name, count: editionCount(e), panel: <EditionPanel e={e} /> }))}
        />
      </div>
    </section>
  );
}
