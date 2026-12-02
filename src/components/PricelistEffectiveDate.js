"use client";

import { useSyncExternalStore } from "react";
import { getPricelistEffectiveDateLabel } from "@/lib/pricelistDate";

function subscribe() {
  return () => {};
}

function getSnapshot() {
  return getPricelistEffectiveDateLabel();
}

function getServerSnapshot() {
  return getPricelistEffectiveDateLabel();
}

export default function PricelistEffectiveDate({ prefix, currencyNote }) {
  const dateLabel = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return (
    <p className="text-sm md:text-base leading-relaxed text-[#f5efe4]/80">
      {prefix} {dateLabel}
      {currencyNote ? ` ${currencyNote}` : null}
    </p>
  );
}
