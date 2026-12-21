"use client";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  Building2,
  MapPin,
  AlertTriangle,
} from "lucide-react";
import { Reveal, Tilt } from "@/components/Reveal";
import { docs } from "@/lib/data";

const facts = (rows: [string, string][]) => (
  <dl className="mt-5 divide-y divide-slate-100 text-sm">
    {rows.map(([k, v]) => (
      <div key={k} className="flex justify-between gap-4 py-2.5">
        <dt className="text-slate-500">{k}</dt>
        <dd className="text-right font-medium">{v}</dd>
      </div>
    ))}
  </dl>
);

const legalContent: Record<string, { title: string; text: string }[]> = {
  privacy: [
    {
      title: "Privacy Policy",
      text: "Saillon Pharma respects your privacy and protects the personal details you share with us. We only collect basic information like name, contact number, email, and address submitted through inquiry forms. Your data is used solely to respond to inquiries, share catalogs, and provide customer support. We never sell, rent, or trade your personal information with third parties. Reasonable security measures are maintained to keep your data safe. Using this website means you consent to this privacy policy.",
    },
  ],
  terms: [
    {
      title: "Terms & Conditions",
      text: "All products displayed are manufactured and supplied by Saillon Pharma. Product compositions, pack sizes, and formulations are subject to change without prior notice. Orders are subject to availability and official confirmation from our team. Unauthorized use or reproduction of catalog images and brand names is strictly prohibited. Payment and delivery terms are governed by the agreed invoice. By using this website, you agree to these terms and applicable jurisdiction.",
    },
  ],
  disclaimer: [
    {
      title: "Disclaimer",
      text: "All product details shown on this website are for general information and trade reference only. This catalog does not constitute medical advice or a recommendation to use any product without consulting a healthcare professional. Images are indicative and actual packaging, pack size, or appearance may vary. All trademarks belong to their respective owners. Saillon Pharma is not liable for any loss or adverse effect from improper reliance on website content. Please refer to the physical product label or contact us for exact formulation details.",
    },
  ],
};

export default function Legal() {
  return (
    <main>
      <header className="relative overflow-hidden bg-gradient-to-br from-navy to-blue pb-20 pt-36 text-white">
        <div className="grid-bg absolute inset-0" />
        <motion.div
          className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/25 blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <motion.h1
            className="font-display text-4xl sm:text-6xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Legal &amp; Registrations
          </motion.h1>
          <motion.p
            className="mt-4 max-w-xl text-lg text-slate-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Business registrations for the Saillon Pharma entities, as provided
            to us.
          </motion.p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <h2 className="font-display text-3xl sm:text-4xl">
            Registered entities
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Reveal>
            <Tilt className="h-full rounded-3xl border border-slate-200 bg-white p-7">
              <Building2 className="h-8 w-8 text-teal" />
              <h3 className="mt-3 font-display text-2xl">Saillon Pharma</h3>
              <p className="flex items-center gap-1.5 text-sm text-slate-500">
                <MapPin className="h-4 w-4" />
                Ahmedabad, Gujarat, India
              </p>
              {facts([
                ["Business type", "Proprietorship · Micro manufacturing"],
                ["Established", "1 April 2007"],
                ["GSTIN", "24AMHPK7244F1Z5"],
                ["IEC", "0813007879"],
                ["Udyam", "UDYAM-GJ-01-0020615"],
                [
                  "Registered address",
                  "B/432-433 Advance Business Park, Shahibaug, Ahmedabad 380004",
                ],
              ])}
            </Tilt>
          </Reveal>
          <Reveal delay={0.1}>
            <Tilt className="h-full rounded-3xl border border-slate-200 bg-white p-7">
              <Building2 className="h-8 w-8 text-gold" />
              <h3 className="mt-3 font-display text-2xl">
                Saillon Pharma SARL
              </h3>
              <p className="flex items-center gap-1.5 text-sm text-slate-500">
                <MapPin className="h-4 w-4" />
                N’Djamena, Chad
              </p>
              {facts([
                ["Legal form", "SARL (OHADA)"],
                ["Share capital", "1,000,000 FCFA"],
                ["RCCM", "TD-NDJ-01-2023-B12-00357"],
                ["Registered", "6 December 2023"],
                ["ANIE attestation", "6 Dec 2023 – 5 Dec 2028"],
                [
                  "Registered activity",
                  "General import-export; medical equipment, consumables and reagents; services",
                ],
              ])}
            </Tilt>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl">
              Certificates &amp; documents
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {docs.map((d, i) => (
              <Reveal key={d.file} delay={i * 0.08}>
                <Tilt className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-mist">
                  <a
                    href={`/certificates/${d.file}.pdf`}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative block h-52 overflow-hidden bg-slate-100"
                  >
                    <img
                      src={`/certificates/${d.file}.png`}
                      alt={`${d.title} preview`}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${d.status === "Expired" ? "bg-gold text-navy" : "bg-teal text-white"}`}
                    >
                      {d.status}
                    </span>
                  </a>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg leading-snug">
                      {d.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-teal">
                      {d.ref}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{d.by}</p>
                    <p className="mt-3 flex-1 text-sm text-slate-600">
                      {d.note}
                    </p>
                    <a
                      href={`/certificates/${d.file}.pdf`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal"
                    >
                      <Download className="h-4 w-4" />
                      View PDF
                    </a>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-slate-200 bg-mist p-5 text-sm">
              <FileText className="h-6 w-6 flex-none text-gold" />
              <p>
                <b>
                  Chad registration pack (RCCM extract, statutes, ANIE
                  attestation).
                </b>{" "}
                Available on request, because the full scans contain personal
                identity details.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <div className="flex gap-4 rounded-3xl border-2 border-gold/60 bg-gold/10 p-7">
            <AlertTriangle className="h-7 w-7 flex-none text-gold" />
            <div>
              <h3 className="font-display text-xl">
                What these documents cover
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                These are business registrations and trade identifiers. They are
                not marketing authorisations for any medicine, and they are not
                wholesale or import licences issued by a pharmaceutical
                regulator. Each product must hold the registrations required in
                the country where it is sold, and availability can differ by
                market.
              </p>
            </div>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {(
            [
              ["privacy", "Privacy Policy"],
              ["terms", "Terms & Conditions"],
              ["disclaimer", "Disclaimer"],
            ] as const
          ).map(([id, t]) => (
            <Reveal key={id}>
              <div id={id} className="scroll-mt-28">
                <h3 className="font-display text-xl">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {legalContent[id][0].text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}