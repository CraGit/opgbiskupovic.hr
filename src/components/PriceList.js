"use client";

import * as prismic from "@prismicio/client";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import { usePathname } from "next/navigation";
import PricelistEffectiveDate from "@/components/PricelistEffectiveDate";
import { formatCroatianDate } from "@/lib/pricelistDate";

function formatBaseDate(dateValue) {
  if (!prismic.isFilled.date(dateValue)) return null;
  const date = prismic.asDate(dateValue);
  if (!date) return null;
  return formatCroatianDate({
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  });
}

function groupItems(items = []) {
  const sections = [];
  const indexByCategory = new Map();

  items.forEach((item) => {
    const category = item.category?.trim() || "";
    if (!indexByCategory.has(category)) {
      indexByCategory.set(category, sections.length);
      sections.push({ category, items: [] });
    }
    sections[indexByCategory.get(category)].items.push(item);
  });

  return sections;
}

export default function PriceList({
  heading,
  intro,
  validityPrefix,
  currencyNote,
  footnote,
  downloadFile,
  items = [],
}) {
  const pathname = usePathname();
  const isCroatian = pathname?.startsWith("/hr");
  const sections = groupItems(items);
  const resolvedPrefix =
    validityPrefix ||
    (isCroatian ? "Cjenik vrijedi od" : "Price list valid from");
  const basePriceLabel = isCroatian ? "Bazna cijena" : "Base price";

  return (
    <section className="relative overflow-hidden bg-[#5f574c]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #f5efe4 1.2px, transparent 1.3px), radial-gradient(circle at 80% 40%, #f5efe4 1px, transparent 1.1px)",
          backgroundSize: "48px 48px, 36px 36px",
        }}
      />

      <div className="relative w-full max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-3xl mb-12 lg:mb-16" data-aos="fade-up">
          {prismic.isFilled.keyText(heading) && (
            <h1 className="font-title text-4xl md:text-5xl lg:text-6xl text-[#f5efe4] mb-6">
              {heading}
            </h1>
          )}
          {prismic.isFilled.keyText(intro) && (
            <p className="font-title text-lg md:text-xl leading-relaxed text-[#f5efe4]/90 mb-4">
              {intro}
            </p>
          )}
          <PricelistEffectiveDate
            prefix={resolvedPrefix}
            currencyNote={currencyNote}
          />
          {prismic.isFilled.link(downloadFile) && (
            <div className="mt-6">
              <PrismicNextLink
                field={downloadFile}
                className="inline-flex items-center gap-2 rounded-sm bg-[#a87b52] px-5 py-3 text-sm font-semibold tracking-wide text-white transition-opacity hover:opacity-90"
              >
                {downloadFile.text ||
                  (isCroatian
                    ? "Preuzmi cjenik (XLSX)"
                    : "Download price list (XLSX)")}
              </PrismicNextLink>
            </div>
          )}
        </div>

        <div className="space-y-14 lg:space-y-16">
          {sections.map((section) => (
            <div key={section.category || "items"}>
              {section.category ? (
                <h2
                  className="font-title text-2xl md:text-3xl text-[#f5efe4] mb-6 lg:mb-8"
                  data-aos="fade-up"
                >
                  {section.category}
                </h2>
              ) : null}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {section.items.map((item, index) => {
                  const baseDate = formatBaseDate(item.base_price_date);
                  const hasImage = prismic.isFilled.image(item.image);

                  return (
                    <article
                      key={`${item.title}-${index}`}
                      className="flex flex-col overflow-hidden bg-[#f5efe4] shadow-[0_18px_40px_rgba(0,0,0,0.18)]"
                      data-aos="fade-up"
                      data-aos-delay={100 + index * 80}
                    >
                      <div className="flex flex-1 flex-col p-6 md:p-8">
                        {prismic.isFilled.keyText(item.label) && (
                          <p className="text-xs uppercase tracking-[0.2em] text-[#7C7669] mb-3">
                            {item.label}
                          </p>
                        )}
                        {prismic.isFilled.keyText(item.title) && (
                          <h3 className="font-title text-2xl md:text-3xl text-[#3f3a34] mb-3">
                            {item.title}
                          </h3>
                        )}
                        {prismic.isFilled.keyText(item.description) && (
                          <p className="text-sm md:text-base leading-relaxed text-[#5f574c] mb-5">
                            {item.description}
                          </p>
                        )}

                        {prismic.isFilled.keyText(item.detail) && (
                          <div className="mb-5 flex items-center gap-3 text-[#7C7669]">
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M8 3v2M16 3v2M12 8c-2.5 1.5-4 4-4 7a4 4 0 0 0 8 0c0-3-1.5-5.5-4-7Z"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span className="text-xs uppercase tracking-[0.18em]">
                              {item.detail}
                            </span>
                          </div>
                        )}

                        <div className="mt-auto space-y-2">
                          {prismic.isFilled.keyText(item.price) && (
                            <p className="font-title text-2xl text-[#3f3a34]">
                              {item.price}
                            </p>
                          )}
                          {prismic.isFilled.keyText(item.secondary_price) && (
                            <p className="font-title text-xl text-[#3f3a34]/80">
                              {item.secondary_price}
                            </p>
                          )}
                          {(prismic.isFilled.keyText(item.base_price) ||
                            baseDate) && (
                            <p className="text-xs text-[#7C7669]">
                              {`${basePriceLabel}${
                                prismic.isFilled.keyText(item.base_price)
                                  ? `: ${item.base_price}`
                                  : ""
                              }${baseDate ? ` · ${baseDate}` : ""}`}
                            </p>
                          )}
                        </div>

                        {prismic.isFilled.link(item.cta) && (
                          <PrismicNextLink
                            field={item.cta}
                            className="mt-6 inline-flex w-fit items-center justify-center bg-[#7C7669] px-5 py-3 text-sm font-semibold tracking-wide text-white transition-opacity hover:opacity-90"
                          >
                            {item.cta.text ||
                              (isCroatian
                                ? "Pročitaj više i rezerviraj"
                                : "Read more and book")}
                          </PrismicNextLink>
                        )}
                      </div>

                      {hasImage && (
                        <div className="relative aspect-[5/4] overflow-hidden">
                          <PrismicNextImage
                            field={item.image}
                            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                          />
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {prismic.isFilled.keyText(footnote) && (
          <p
            className="mt-12 lg:mt-16 text-sm md:text-base text-[#f5efe4]/85"
            data-aos="fade-up"
          >
            {footnote}
          </p>
        )}
      </div>
    </section>
  );
}
