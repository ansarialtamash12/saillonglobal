"use client";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  ShoppingCart,
  Handshake,
  Truck,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  Boxes,
  FileText,
  Warehouse,
  Globe,
  Network,
  BadgeCheck,
} from "lucide-react";
import { Reveal, Tilt, Count } from "./Reveal";
import { products, markets, vendors } from "@/lib/data";

const wrap = "mx-auto max-w-6xl px-6";
const h2 = "font-display text-3xl leading-tight sm:text-5xl max-w-3xl";
const float = (d = 0) => ({
  animate: { y: [0, -10, 0] },
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut" as const,
    delay: d,
  },
});

function Hero() {
  const words =
    "Connecting Pharmaceutical Products with Global Distribution Opportunities".split(
      " ",
    );
  return (
    <header
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-navy via-navy to-blue pb-24 pt-36 text-white"
    >
      <div className="grid-bg absolute inset-0" />
      <motion.div
        className="absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-teal/30 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-gold/20 blur-3xl"
        animate={{ x: [0, 50, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <div
        className={`${wrap} relative grid items-center gap-10 lg:grid-cols-2`}
      >
        <div>
          <h1 className="font-display text-4xl leading-[1.08] sm:text-6xl">
            {words.map((w, i) => (
              <motion.span
                key={i}
                className="mr-3 inline-block"
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.15 + i * 0.07, duration: 0.7 }}
              >
                {w}
              </motion.span>
            ))}
          </h1>
          <motion.p
            className="mb-8 mt-6 max-w-lg text-lg text-slate-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            A smarter marketplace connecting pharmaceutical product sourcing,
            verified vendors and transparent distribution operations across
            international markets.
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            <Link
              href="#products"
              className="group inline-flex items-center gap-2 rounded-full bg-[#F47745] px-7 py-3.5 font-semibold shadow-lg shadow-orange/30 transition hover:-translate-y-0.5"
            >
              Explore Products{" "}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="#partner"
              className="rounded-full border border-white/40 px-7 py-3.5 font-semibold transition hover:bg-white/10"
            >
              Become a Vendor
            </Link>
          </motion.div>
          <p className="mt-6 text-xs text-slate-400">
            Products, vendors and figures on this page are sample content.
          </p>
        </div>
        <motion.svg
          viewBox="0 0 520 440"
          className="w-full"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          role="img"
          aria-label="Network linking manufacturer, logistics and an African warehouse"
        >
          <defs>
            <radialGradient id="gl">
              <stop offset="0" stopColor="#4fd1c5" stopOpacity=".35" />
              <stop offset="1" stopColor="#4fd1c5" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="260" cy="220" r="200" fill="url(#gl)" />
          {[
            "M90 90 C200 60 240 160 260 220",
            "M260 220 C330 300 400 330 440 350",
            "M260 220 C340 150 400 120 450 110",
            "M90 330 C170 330 220 280 260 220",
          ].map((d, i) => (
            <path
              key={i}
              id={`p${i}`}
              d={d}
              className="dash"
              stroke="#4fd1c5"
              strokeWidth="1.5"
              fill="none"
            />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} r="5" fill="#F47745">
              <animateMotion dur={`${3.5 + i * 0.5}s`} repeatCount="indefinite">
                <mpath href={`#p${i}`} />
              </animateMotion>
            </circle>
          ))}
          <circle
            cx="260"
            cy="220"
            r="46"
            fill="#0B2545"
            stroke="#4fd1c5"
            strokeWidth="2"
          />
          <motion.circle
            cx="260"
            cy="220"
            r="46"
            fill="none"
            stroke="#F47745"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={{ scale: [1, 2.4], opacity: [0.8, 0] }}
            transition={{ duration: 2.6, repeat: Infinity }}
          />
          <text x="260" y="214" textAnchor="middle" fill="#fff" fontSize="26">
            🌍
          </text>
          <text
            x="260"
            y="238"
            textAnchor="middle"
            fill="#9fe3dc"
            fontSize="11"
            fontFamily="Inter"
          >
            Saillon Hub
          </text>
          {[
            {
              x: 30,
              y: 50,
              w: 130,
              e: "🏭",
              a: "Manufacturer",
              b: "Sample source",
              f: "#fff",
            },
         {
  x: 30,
  y: 300,
  w: 165,
  e: "💊",
  a: "Product packs",
  b: "Batch + expiry",
  f: "#fff",
},
            {
              x: 380,
              y: 70,
              w: 120,
              e: "🚢",
              a: "Logistics",
              b: "In transit",
              f: "#fff",
            },
           { x: 340, y: 330, w: 175, e: "🏬", a: "African warehouse", b: "Vendor stock", f: "#F47745" },
          ].map((c, i) => (
            <motion.g key={i} {...float(i * 0.8)}>
              <rect
                x={c.x}
                y={c.y}
                width={c.w}
                height="62"
                rx="14"
                fill={c.f}
              />
              <text x={c.x + 14} y={c.y + 36} fontSize="20">
                {c.e}
              </text>
              <text
                x={c.x + 44}
                y={c.y + 28}
                fontSize="12"
                fontWeight="600"
                fill="#0B2545"
                fontFamily="Inter"
              >
                {c.a}
              </text>
              <text
                x={c.x + 44}
                y={c.y + 46}
                fontSize="10"
                fill="#334e68"
                fontFamily="Inter"
              >
                {c.b}
              </text>
            </motion.g>
          ))}
        </motion.svg>
      </div>
    </header>
  );
}

function Trust() {
  const items = [
    "GSTIN registered · India",
    "IEC holder · India",
    "Udyam registered · India",
    "RCCM registered · N’Djamena, Chad",
    "Pilot market · South Africa",
  ];
  return (
    <div className="overflow-hidden border-b border-slate-200 bg-white py-4">
      <div className="marquee flex w-max gap-12 whitespace-nowrap text-sm font-medium text-slate-600">
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-2">
            <BadgeCheck className="h-4 w-4 text-teal" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function How() {
  const steps = [
    {
      I: Package,
      t: "Select Product",
      d: "Browse approved pharmaceutical products.",
    },
    {
      I: ShoppingCart,
      t: "Purchase Product",
      d: "Select quantity and complete the purchase process.",
    },
    {
      I: Handshake,
      t: "Assign Vendor",
      d: "Choose a qualified distribution partner.",
    },
    {
      I: Truck,
      t: "Vendor Distribution",
      d: "Vendor manages stock and local product sales.",
    },
    {
      I: BarChart3,
      t: "Weekly Reporting",
      d: "Review actual sales, realised profit and eligible revenue share.",
    },
  ];
  return (
    <section id="how" className="py-24">
      <div className={wrap}>
        <Reveal>
          <h2 className={h2}>
            A Smarter Way to Connect Products &amp; Distribution
          </h2>
        </Reveal>
        <div className="relative mt-16 grid gap-10 md:grid-cols-5">
          <motion.div
            className="absolute left-[10%] right-[10%] top-11 hidden h-0.5 origin-left bg-gradient-to-r from-teal to-gold md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
          {steps.map(({ I, t, d }, i) => (
            <motion.div
              key={t}
              className="relative text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 * i, duration: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 4 }}
                className={`mx-auto mb-4 grid h-[88px] w-[88px] place-items-center rounded-full border-2 bg-white shadow-xl shadow-navy/10 ${i === 4 ? "border-gold" : "border-teal"}`}
              >
                <I className="h-9 w-9 text-navy" />
              </motion.div>
              <h3 className="font-display text-lg">{t}</h3>
              <p className="mt-1 text-sm text-slate-500">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  const cats = ["All", ...Array.from(new Set(products.map((p) => p.cat)))];
  const [c, setC] = useState("All");
  const list = products.filter((p) => c === "All" || p.cat === c);
  return (
    <section id="products" className="bg-white py-24">
      <div className={wrap}>
        <Reveal>
          <h2 className={h2}>Explore Our Product Marketplace</h2>
        </Reveal>
        <p className="mt-3 text-sm text-slate-500">
          Sample catalogue only. Availability depends on verified registration
          and permissions in each country. Prescription and controlled medicines
          are not universally available.
        </p>
        <div className="my-7 flex flex-wrap gap-2">
          {cats.map((k) => (
            <button
              key={k}
              onClick={() => setC(k)}
              className={`relative rounded-full border px-4 py-2 text-sm transition ${c === k ? "border-navy text-white" : "border-slate-200 hover:border-teal"}`}
            >
              {c === k && (
                <motion.span
                  layoutId="tab"
                  className="absolute inset-0 rounded-full bg-navy"
                />
              )}
              <span className="relative">{k}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div
                layout
                key={p.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <Tilt className="h-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-2xl hover:shadow-navy/20">
                  <div className="mb-4 grid h-40 place-items-center rounded-2xl bg-gradient-to-br from-teal/10 to-blue/10">
                    <motion.div
                      whileHover={{ rotate: -4, y: -6 }}
                      className="relative h-28 w-24 overflow-hidden rounded-md bg-white shadow-xl"
                      style={{ transform: "rotateY(-14deg)" }}
                    >
                      <div className="h-9" style={{ background: p.c }} />
                      <div className="absolute inset-x-2 bottom-3 space-y-1.5">
                        <i className="block h-1 rounded bg-slate-200" />
                        <i className="block h-1 rounded bg-slate-200" />
                        <i className="block h-1 rounded bg-slate-200" />
                      </div>
                    </motion.div>
                  </div>
                  <span className="rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold text-teal">
                    {p.cat}
                  </span>
                  <h3 className="mt-3 font-display text-xl">{p.name}</h3>
                  <p className="mb-4 mt-1 text-sm text-slate-500">
                    {p.form}
                    <br />
                    Sample availability: {p.mk}
                  </p>
                  <Link
                    href="#products"
                    className="inline-flex rounded-full border border-navy px-4 py-2 text-sm font-medium transition hover:bg-navy hover:text-white"
                  >
                    View Details
                  </Link>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        <Link
          href="#products"
          className="mt-8 inline-flex items-center gap-2 font-semibold text-teal"
        >
          Explore All Products <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

const draw = {
  initial: { pathLength: 0, fillOpacity: 0 },
  whileInView: { pathLength: 1, fillOpacity: 1 },
  viewport: { once: true },
  transition: { duration: 2 },
};

function Network_() {
  const [s, setS] = useState(0);
  const m = markets[s];
  return (
    <section id="vendors" className="py-24">
      <div className={wrap}>
        <Reveal>
          <h2 className={h2}>Our Distribution Network</h2>
          <p className="mt-3 max-w-xl text-slate-500">
            Connect with pharmaceutical distribution partners across growing
            healthcare markets.
          </p>
        </Reveal>
        <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
          <svg
            viewBox="0 0 400 440"
            className="mx-auto max-h-[520px] w-full"
            role="img"
            aria-label="Map of Africa with example markets"
          >
            <motion.path
              d="M110 40L190 30L260 45L290 50L330 70L350 60L360 110L390 170L340 210L330 260L310 320L290 380L240 420L190 410L170 360L150 300L140 250L110 220L110 200L60 190L20 170L10 130L40 90L80 60Z"
              fill="#dff3f1"
              stroke="#F47745"
              strokeWidth="2"
              {...(draw as object)}
            />
            <motion.path
              d="M250 375L230 340L250 290L285 235L300 215L330 215M250 290L310 250L330 215"
              className="dash"
              stroke="#F47745"
              fill="none"
              opacity=".7"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.7 }}
              transition={{ delay: 1.5 }}
            />
            {markets.map((k, i) => (
              <g key={k.n} className="cursor-pointer" onClick={() => setS(i)}>
                <motion.circle
                  cx={k.x}
                  cy={k.y}
                  r="8"
                  fill={i === s ? "#F47745" : "#079B8E"}
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "center",
                  }}
                  animate={{ scale: [1, 2.8], opacity: [0.6, 0] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
                <circle
                  cx={k.x}
                  cy={k.y}
                  r="7"
                  fill={i === s ? "#F47745" : "#079B8E"}
                  stroke="#fff"
                  strokeWidth="2"
                />
              </g>
            ))}
          </svg>
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={s}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <p className="font-display text-3xl">{m.n}</p>
                <p className="mt-2 text-slate-500">
                  {m.d} Example market; no vendors confirmed.
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-5 flex flex-wrap gap-2">
              {markets.map((k, i) => (
                <button
                  key={k.n}
                  onClick={() => setS(i)}
                  className={`rounded-full border px-3.5 py-1.5 text-sm transition ${i === s ? "border-#F47745 bg-[#F47745] text-white" : "border-slate-200 bg-white"}`}
                >
                  {k.n}
                </button>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Markets shown are examples, not confirmed coverage.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {vendors.map((v, i) => (
            <Reveal key={v.n} delay={i * 0.1}>
              <Tilt className="h-full rounded-3xl border border-slate-200 bg-white p-6">
                <div
                  className={`${v.c} mb-4 grid h-12 w-12 place-items-center rounded-xl font-display font-bold text-white`}
                >
                  {v.i}
                </div>
                <h3 className="font-display text-xl">{v.n}</h3>
                <p className="text-sm text-slate-500">
                  {v.l} · {v.t}
                </p>
                <p className="my-3 flex items-center gap-2 text-xs text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  Sample · verification pending
                </p>
                <Link
                  href="#vendors"
                  className="inline-flex rounded-full border border-navy px-4 py-2 text-sm font-medium transition hover:bg-navy hover:text-white"
                >
                  View Vendor
                </Link>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <Link
          href="#vendors"
          className="mt-8 inline-flex items-center gap-2 font-semibold text-teal"
        >
          Explore All Vendors <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function Dashboard() {
  const kp: [string, number | string, string][] = [
    ["Total Product Purchase", 48000, "$"],
    ["Assigned Inventory", 3200, ""],
    ["Units Sold", 1850, ""],
    ["Remaining Stock", 1350, ""],
    ["Sales Revenue", 21400, "$"],
    ["Realised Net Profit", 4300, "$"],
    ["Customer Revenue Share", 2150, "$"],
    ["Settlement Status", "Week 4 · Processed", ""],
  ];
  const bars = [
    [40, 9],
    [55, 13],
    [48, 10],
    [72, 18],
    [64, 15],
    [85, 21],
    [78, 19],
  ];
  return (
    <section className="bg-white py-24">
      <div className={wrap}>
        <Reveal>
          <h2 className={h2}>Complete Transparency. Weekly Reporting.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 rounded-[2rem] bg-gradient-to-br from-navy to-blue p-6 text-white shadow-2xl shadow-navy/30 sm:p-8">
            <div className="mb-5 flex flex-wrap justify-between gap-2 text-sm text-slate-300">
              <span>Weekly report preview</span>
              <span>Illustrative figures only. Not a guaranteed return.</span>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {kp.map(([l, v, p]) => (
                <div key={l} className="glass rounded-2xl p-4">
                  <small className="text-slate-300">{l}</small>
                  <div className="font-display text-2xl">
                    {typeof v === "number" ? <Count to={v} prefix={p} /> : v}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
              <div className="glass rounded-2xl p-5">
                <small className="text-slate-300">
                  Weekly sales vs realised profit (sample)
                </small>
                <div className="flex h-52 items-end gap-3 pt-4">
                  {bars.map(([a, b], i) => (
                    <div key={i} className="flex h-full flex-1 items-end gap-1">
                      <motion.i
                        className="block flex-1 rounded-t-md bg-teal"
                        initial={{ height: 0 }}
                        whileInView={{ height: `${a}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                      />
                      <motion.i
                        className="block flex-1 rounded-t-md bg-gold"
                        initial={{ height: 0 }}
                        whileInView={{ height: `${b}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 + 0.15 }}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex gap-4 text-xs text-slate-300">
                  <span className="text-teal">■ Sales</span>
                  <span className="text-gold">■ Realised profit</span>
                </div>
              </div>
              <div className="glass rounded-2xl p-5">
                <small className="text-slate-300">Settlement timeline</small>
                <ul className="mt-4 space-y-4 border-l-2 border-white/20 pl-5 text-sm">
                  {[
                    "Week 01 – Sales Report Generated",
                    "Week 02 – Vendor Sales Updated",
                    "Week 03 – Profit Reconciled",
                    "Week 04 – Settlement Processed",
                  ].map((t, i) => (
                    <motion.li
                      key={t}
                      className="relative"
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.25 }}
                    >
                      <span
                        className={`absolute -left-[28px] top-1 h-3 w-3 rounded-full border-2 border-navy ${i === 3 ? "bg-gold" : "bg-teal"}`}
                      />
                      {t}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="mt-4 text-xs text-slate-500">
          Revenue share depends on verified sales, actual collections and
          documented costs.
        </p>
        <Link
          href="#"
          className="mt-5 inline-flex rounded-full bg-[#F47745] px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5"
        >
          Explore the Reporting Experience
        </Link>
      </div>
    </section>
  );
}

function Partner() {
  const b = [
    { I: Boxes, t: "Access to Product Opportunities" },
    { I: Globe, t: "International Business Connections" },
    { I: BarChart3, t: "Transparent Inventory & Sales Management" },
  ];
  return (
    <section id="partner" className="py-24">
      <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
        <Reveal>
          <div className="rounded-3xl bg-gradient-to-br from-teal/15 to-blue/15 p-8">
            <motion.div {...float()}>
              <Warehouse
                className="mx-auto h-40 w-40 text-blue"
                strokeWidth={1}
              />
            </motion.div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <h2 className={h2}>
              Grow Your Pharmaceutical Distribution Network
            </h2>
          </Reveal>
          <ul className="my-8 space-y-4">
            {b.map(({ I, t }, i) => (
              <motion.li
                key={t}
                className="flex items-center gap-4 font-medium"
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white">
                  <I className="h-5 w-5 text-teal" />
                </span>
                {t}
              </motion.li>
            ))}
          </ul>
          <Link
            href="#"
            className="inline-flex rounded-full bg-[#F47745] px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5"
          >
            Apply for Vendor Listing
          </Link>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const w = [
    {
      I: Package,
      t: "Product-Focused Marketplace",
      d: "Browse a catalogue built around approved products.",
    },
    {
      I: ShieldCheck,
      t: "Verified Vendor Network",
      d: "Vendors are listed only after admin approval.",
    },
    {
      I: Network,
      t: "Inventory Traceability",
      d: "Every batch and expiry date is tracked.",
    },
    {
      I: FileText,
      t: "Transparent Sales Reporting",
      d: "Weekly reports tie to verified sales.",
    },
  ];
  return (
    <section id="about" className="bg-white py-24">
      <div className={wrap}>
        <Reveal>
          <h2 className={h2}>Why Saillon Global?</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {w.map(({ I, t, d }, i) => (
            <Reveal key={t} delay={i * 0.1}>
              <Tilt className="h-full rounded-3xl border border-slate-200 bg-mist p-6">
                <I className="mb-4 h-8 w-8 text-teal" />
                <h3 className="font-display text-lg">{t}</h3>
                <p className="mt-1 text-sm text-slate-500">{d}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Final() {
  return (
    <section className="relative overflow-hidden bg-navy px-6 py-28 text-center text-white">
      <motion.div
        className="absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/25 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <Reveal className="relative">
        <h2 className="mx-auto mb-8 max-w-3xl font-display text-3xl sm:text-5xl">
          Let’s Build a Connected Pharmaceutical Distribution Network.
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="#products"
            className="rounded-full bg-[#F47745] px-7 py-3.5 font-semibold text-navy transition hover:-translate-y-0.5"
          >
            Explore Products
          </Link>
          <Link
            href="#partner"
            className="rounded-full border border-white/40 px-7 py-3.5 font-semibold transition hover:bg-white/10"
          >
            Register as Vendor
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Trust />
      <How />
      <Products />
      <Network_ />
      <Dashboard />
      <Partner />
      <Why />
      <Final />
    </main>
  );
}
