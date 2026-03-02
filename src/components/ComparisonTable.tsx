import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

type View = "comparison" | "SFP" | "SFP+" | "QSFP" | "QSFP-DD";

const ComparisonTable: React.FC = () => {
  const { t } = useLanguage();
  const [view, setView] = useState<View>("comparison");

  const handleHeaderClick = (format: Exclude<View, "comparison">) => {
    setView((current) => (current === format ? "comparison" : format));
  };

  const comparisonData = [
    {
      feature: t('comparison.availableSpeeds'),
      SFP: "100M / 1G",
      "SFP+": "10G",
      "SFP28": "10G / 25G",
      QSFP: "40G / 100G",
      "QSFP-DD": "200G / 400G / 800G",
      OSFP: "400G / 800G / 1.6Tb",
    },
    {
      feature: t('comparison.channelsPerModule'),
      SFP: `1 ${t('comparison.link')}`,
      "SFP+": `1 ${t('comparison.link')}`,
      "SFP28": `1 ${t('comparison.link')}`,
      QSFP: "4 × 10/25G",
      "QSFP-DD": "8 × 25/50/100G",
      OSFP: "8 × 50/100/200G",
    },
    {
      feature: t('comparison.typicalDistances'),
      SFP: "550 m to 80 km",
      "SFP+": "300 m to 80 km",
      "SFP28": "100 m to 40 km",
      QSFP: "100 m to 40 km",
      "QSFP-DD": "100 m to 10 km",
      OSFP: "100 m to 2 km (DR4/FR4)",
    },
    {
      feature: t('comparison.connectorLabel'),
      SFP: "LC duplex",
      "SFP+": "LC duplex",
      "SFP28": "LC duplex",
      QSFP: "MPO/MTP",
      "QSFP-DD": "MPO-16 / CS / LC",
      OSFP: "MPO-16 / CS",
    },
    {
      feature: "Protocol / Usage",
      SFP: "Ethernet / SONET / SDH",
      "SFP+": "10GbE / OTN / FC",
      "SFP28": "25GbE / 32G FC",
      QSFP: "40/100GbE / InfiniBand",
      "QSFP-DD": "400/800GbE",
      OSFP: "800G/1.6Tb / HPC / AI",
    },
    {
      feature: t('comparison.typicalApplications'),
      SFP: `${t('comparison.access')}, CPE`,
      "SFP+": "Aggregation, Metro",
      "SFP28": t('comparison.serversToR'),
      QSFP: "Spine/Leaf",
      "QSFP-DD": "Core DC, Cloud",
      OSFP: "AI Clusters, Supercomputing",
    },
  ];

  const columns = [
    t('comparison.columns.type'),
    t('comparison.columns.speed'),
    t('comparison.columns.distance'),
    t('comparison.columns.wavelength'),
    t('comparison.columns.fiber'),
    t('comparison.columns.typicalUsage'),
  ];

  const detailedByFormat: any = {
    SFP: {
      title: t('comparison.sfp.title'),
      subtitle: t('comparison.sfp.subtitle'),
      ctaLabel: t('comparison.sfp.cta'),
      ctaHref: "/collections/sfp-1g",
      columns,
      rows: [
        {
          type: "SFP 1000BASE-SX",
          debit: "1G",
          distance: "220–550 m",
          lambda: "850 nm",
          fibre: t('comparison.fiber.multimode'),
          usage: t('comparison.usage.datacenterIntraRack'),
        },
        {
          type: "SFP 1000BASE-LX",
          debit: "1G",
          distance: "10 km",
          lambda: "1310 nm",
          fibre: t('comparison.fiber.singleMode'),
          usage: t('comparison.usage.enterpriseAccess'),
        },
        {
          type: "SFP 1000BASE-ZX",
          debit: "1G",
          distance: "40–80 km",
          lambda: "1550 nm",
          fibre: t('comparison.fiber.singleMode'),
          usage: t('comparison.usage.longDistanceLoops'),
        },
        {
          type: "SFP BiDi BX-U / BX-D",
          debit: "1G",
          distance: "10–40 km",
          lambda: "Tx/Rx 1310/1550 nm",
          fibre: t('comparison.fiber.singleMode1fiber'),
          usage: t('comparison.usage.fiberEconomyAccess'),
        },
        {
          type: "SFP CWDM",
          debit: "1G",
          distance: "40–80 km",
          lambda: "1270–1610 nm",
          fibre: t('comparison.fiber.singleMode'),
          usage: "CWDM Multiplexing, regional backbone",
        },
        {
          type: "SFP DWDM",
          debit: "1G",
          distance: "40–80+ km",
          lambda: "C-band 100 GHz",
          fibre: t('comparison.fiber.singleMode'),
          usage: "DWDM Backbone, operator transport",
        },
        {
          type: "SFP cuivre RJ45",
          debit: "10/100/1000M",
          distance: "100 m",
          lambda: t('comparison.fiber.copper'),
          fibre: "Cat5e/6/7",
          usage: t('comparison.usage.copperConnection'),
        },
      ],
    },
    "SFP+": {
      title: t('comparison.sfpPlus.title'),
      subtitle: t('comparison.sfpPlus.subtitle'),
      ctaLabel: t('comparison.sfpPlus.cta'),
      ctaHref: "/collections/sfp-plus-10g",
      columns,
      rows: [
        {
          type: "SFP+ 10GBASE-SR",
          debit: "10G",
          distance: "300 m",
          lambda: "850 nm",
          fibre: t('comparison.fiber.multimode'),
          usage: "Datacenter, TOR/Leaf",
        },
        {
          type: "SFP+ 10GBASE-LR",
          debit: "10G",
          distance: "10 km",
          lambda: "1310 nm",
          fibre: t('comparison.fiber.singleMode'),
          usage: "10G Uplinks, short-distance Metro",
        },
        {
          type: "SFP+ 10GBASE-ER",
          debit: "10G",
          distance: "40 km",
          lambda: "1550 nm",
          fibre: t('comparison.fiber.singleMode'),
          usage: t('comparison.usage.metroRings'),
        },
        {
          type: "SFP+ 10GBASE-ZR",
          debit: "10G",
          distance: "80 km",
          lambda: "1550 nm",
          fibre: t('comparison.fiber.singleMode'),
          usage: t('comparison.usage.longDistanceNoAmplification'),
        },
        {
          type: "SFP+ BiDi",
          debit: "10G",
          distance: "10–40 km",
          lambda: "Tx/Rx 1270/1330 nm",
          fibre: t('comparison.fiber.singleMode1fiber'),
          usage: t('comparison.usage.fiberEconomyBackhaul'),
        },
        {
          type: "SFP+ CWDM/DWDM",
          debit: "10G",
          distance: "40–80+ km",
          lambda: "CWDM 1270–1610 / DWDM C-band",
          fibre: t('comparison.fiber.singleMode'),
          usage: "10G transport on CWDM/DWDM MUX",
        },
        {
          type: "SFP+ DAC / AOC",
          debit: "10G",
          distance: "0,5–10 m",
          lambda: t('comparison.fiber.copperActiveFiber'),
          fibre: "Twinax / Fiber",
          usage: t('comparison.usage.shortSwitchServer'),
        },
      ],
    },
    QSFP: {
      title: t('comparison.qsfp.title'),
      subtitle: t('comparison.qsfp.subtitle'),
      ctaLabel: t('comparison.qsfp.cta'),
      ctaHref: "/collections/qsfp",
      columns,
      rows: [
        {
          type: "QSFP+ 40GBASE-SR4",
          debit: "40G",
          distance: "100–150 m",
          lambda: "850 nm",
          fibre: "MPO multimode (4×10G)",
          usage: "Spine/Leaf DC 40G",
        },
        {
          type: "QSFP+ 40GBASE-LR4",
          debit: "40G",
          distance: "10 km",
          lambda: "4× 1310 nm",
          fibre: t('comparison.fiber.singleMode'),
          usage: "Aggregation, DC–DC links",
        },
        {
          type: "QSFP28 100GBASE-SR4",
          debit: "100G",
          distance: "70–100 m",
          lambda: "850 nm",
          fibre: "MPO multimode (4×25G)",
          usage: "100G DC Backbone short distance",
        },
        {
          type: "QSFP28 100GBASE-LR4",
          debit: "100G",
          distance: "10 km",
          lambda: "4× 1310 nm",
          fibre: t('comparison.fiber.singleMode'),
          usage: t('comparison.usage.enterpriseOperatorCore'),
        },
        {
          type: "QSFP28 CWDM4 / PSM4",
          debit: "100G",
          distance: "2–10 km",
          lambda: "4× 1310 nm / CWDM",
          fibre: t('comparison.fiber.singleMode'),
          usage: "Optimized 100G DC interconnect",
        },
        {
          type: "QSFP+ / QSFP28 DAC / AOC",
          debit: "40/100G",
          distance: "0,5–5 m",
          lambda: t('comparison.fiber.copperActiveFiber'),
          fibre: "Twinax / Fiber",
          usage: "Internal rack/leaf–spine connections",
        },
      ],
    },
    "QSFP-DD": {
      title: t('comparison.qsfpDd.title'),
      subtitle: t('comparison.qsfpDd.subtitle'),
      ctaLabel: t('comparison.qsfpDd.cta'),
      ctaHref: "/collections/qsfp-dd",
      columns,
      rows: [
        {
          type: "QSFP-DD 400GBASE-SR8",
          debit: "400G",
          distance: "70–100 m",
          lambda: "850 nm",
          fibre: "MPO multimode (8×50G)",
          usage: t('comparison.usage.dcCoreShort'),
        },
        {
          type: "QSFP-DD 400GBASE-DR4",
          debit: "400G",
          distance: "500 m",
          lambda: "1310 nm",
          fibre: t('comparison.fiber.singleMode4x100g'),
          usage: "400G ToR–spine link",
        },
        {
          type: "QSFP-DD 400GBASE-FR4",
          debit: "400G",
          distance: "2 km",
          lambda: "4× 1310 nm",
          fibre: t('comparison.fiber.singleMode'),
          usage: "Short-distance DC interconnect",
        },
        {
          type: "QSFP-DD 400GBASE-LR4",
          debit: "400G",
          distance: "10 km",
          lambda: "4× 1310 nm",
          fibre: t('comparison.fiber.singleMode'),
          usage: "IP/MPLS 400G Backbone",
        },
        {
          type: "QSFP-DD breakouts",
          debit: "4×100G or 8×50G",
          distance: t('comparison.usage.dependingOnVariant'),
          lambda: t('comparison.usage.dependingOnModel'),
          fibre: t('comparison.fiber.singleModeOrMultimode'),
          usage: t('comparison.usage.migration400g'),
        },
      ],
    },
  };

  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('comparison.title')} <span className="text-gradient">{t('comparison.titleHighlight')}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('comparison.subtitle')}
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="vaonix-card rounded-2xl overflow-hidden scroll-reveal">
            <div className="overflow-x-auto">
              <AnimatePresence mode="wait">
                {view === "comparison" ? (
                  <motion.div
                    key="comparison"
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                  >
                    <table className="w-full text-sm md:text-base">
                      <thead>
                        <tr className="bg-gradient-to-r from-primary/5 to-primary/10">
                          <th className="text-left p-6 font-semibold text-base md:text-lg">
                            {t('comparison.feature')}
                          </th>

                          <th
                            className="text-center p-6 font-semibold text-base md:text-lg cursor-pointer hover:bg-primary/10 transition-colors"
                            onClick={() => handleHeaderClick("SFP")}
                          >
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-primary">SFP</span>
                              <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
                                {`${t('comparison.access')} / 1G`}
                              </span>
                            </div>
                          </th>

                          <th
                            className="text-center p-6 font-semibold text-base md:text-lg cursor-pointer hover:bg-primary/10 transition-colors"
                            onClick={() => handleHeaderClick("SFP+")}
                          >
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-primary">SFP+</span>
                              <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
                                10G Aggregation
                              </span>
                            </div>
                          </th>

                          <th
                            className="text-center p-6 font-semibold text-base md:text-lg cursor-pointer hover:bg-primary/10 transition-colors"
                            onClick={() => handleHeaderClick("QSFP")}
                          >
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-primary">QSFP</span>
                              <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
                                40/100G DC
                              </span>
                            </div>
                          </th>

                          <th
                            className="text-center p-6 font-semibold text-base md:text-lg cursor-pointer hover:bg-primary/10 transition-colors"
                            onClick={() => handleHeaderClick("QSFP-DD")}
                          >
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-primary">QSFP-DD</span>
                              <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
                                200/400G Core
                              </span>
                            </div>
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {comparisonData.map((row, index) => (
                          <tr
                            key={index}
                            className={`border-t border-border transition-colors ${index % 2 === 0
                              ? "bg-background/40"
                              : "bg-background/20"
                              } hover:bg-primary/5`}
                          >
                            <td className="p-6 font-medium align-top w-[30%]">
                              {row.feature}
                            </td>
                            <td className="p-6 text-center text-muted-foreground align-top">
                              {row.SFP}
                            </td>
                            <td className="p-6 text-center text-muted-foreground align-top">
                              {row["SFP+"]}
                            </td>
                            <td className="p-6 text-center text-muted-foreground align-top">
                              {row.QSFP}
                            </td>
                            <td className="p-6 text-center text-muted-foreground align-top">
                              {row["QSFP-DD"]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </motion.div>
                ) : (
                  <motion.div
                    key={view}
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -25, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                  >
                    {(() => {
                      const details = detailedByFormat[view];
                      return (
                        <div className="p-6 md:p-8 space-y-6">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div>
                              <p className="text-xs uppercase tracking-wide text-primary mb-1">
                                {t('comparison.selectedFormat')} {view}
                              </p>
                              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                                {details.title}
                              </h3>
                              <p className="text-sm md:text-base text-muted-foreground">
                                {details.subtitle}
                              </p>
                            </div>

                            <div className="flex flex-col gap-2 items-end">
                              <a
                                href={details.ctaHref}
                                className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30"
                              >
                                {details.ctaLabel}
                              </a>
                              <button
                                type="button"
                                onClick={() => setView("comparison")}
                                className="text-xs text-muted-foreground hover:text-primary underline-offset-2 hover:underline"
                              >
                                {t('comparison.backToComparison')}
                              </button>
                            </div>
                          </div>

                          <div className="overflow-x-auto">
                            <table className="w-full text-sm md:text-base border border-border rounded-lg overflow-hidden">
                              <thead>
                                <tr className="bg-gradient-to-r from-primary/5 to-primary/10">
                                  {details.columns.map((col: string) => (
                                    <th
                                      key={col}
                                      className="text-left p-3 md:p-4 font-semibold"
                                    >
                                      {col}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {details.rows.map((row: any, idx: number) => (
                                  <tr
                                    key={idx}
                                    className={`border-t border-border ${idx % 2 === 0
                                      ? "bg-background/40"
                                      : "bg-background/20"
                                      } hover:bg-primary/5 transition-colors`}
                                  >
                                    <td className="p-3 md:p-4 font-medium">
                                      {row.type}
                                    </td>
                                    <td className="p-3 md:p-4">{row.debit}</td>
                                    <td className="p-3 md:p-4">
                                      {row.distance}
                                    </td>
                                    <td className="p-3 md:p-4">
                                      {row.lambda}
                                    </td>
                                    <td className="p-3 md:p-4">{row.fibre}</td>
                                    <td className="p-3 md:p-4">{row.usage}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      );
                    })()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="px-6 py-4 border-t border-border bg-background/60 text-xs md:text-sm text-muted-foreground">
              <p>
                {t('comparison.disclaimer')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;
