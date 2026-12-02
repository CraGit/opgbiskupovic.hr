import PriceList from "@/components/PriceList";

/**
 * @typedef {import("@prismicio/client").Content.PriceListSliceSlice} PriceListSliceSlice
 * @typedef {import("@prismicio/react").SliceComponentProps<PriceListSliceSlice>} PriceListSliceProps
 * @param {PriceListSliceProps}
 */
const PriceListSlice = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      <PriceList
        heading={slice.primary.heading}
        intro={slice.primary.intro}
        validityPrefix={slice.primary.validity_prefix}
        currencyNote={slice.primary.currency_note}
        footnote={slice.primary.footnote}
        downloadFile={slice.primary.download_file}
        items={slice.primary.items}
      />
    </section>
  );
};

export default PriceListSlice;
