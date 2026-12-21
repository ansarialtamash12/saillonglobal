export const nav: [string, string][] = [["Home","/"],["Products","/#products"],["Vendors","/#vendors"],["How It Works","/#how"],["About Us","/#about"],["Legal","/legal"],["Contact","/#contact"]];
export const products = [
  { cat: "Tablets & Capsules", name: "Amoxicillin 500 mg Capsules", form: "Capsule · Pack of 100", mk: "Kenya, Uganda", c: "#079B8E", img: "/Amoxicillin.png" },
  { cat: "Tablets & Capsules", name: "Paracetamol 500 mg Tablets", form: "Tablet · Pack of 200", mk: "Zambia, Rwanda", c: "#123D68", img: "/paracetamol.png" },
  { cat: "Syrups & Suspensions", name: "Oral Rehydration Suspension", form: "Suspension · 100 ml", mk: "Tanzania, Kenya", c: "#D9A52B", img: "/oral.png" },
  { cat: "Injections", name: "Sterile Water for Injection", form: "Ampoule · Box of 50", mk: "South Africa, Botswana", c: "#0B2545", img: "/sterile.png" },
  { cat: "Healthcare Products", name: "Nitrile Examination Gloves", form: "Box of 100", mk: "Kenya, Zambia", c: "#E85D2A", img: "/nitrile.png" },
  { cat: "Other Approved Products", name: "Digital Thermometer", form: "Single unit · Boxed", mk: "Uganda, Rwanda", c: "#123D68", img: "/Thermometer.png" },
];
export const markets = [
  { n: "South Africa", x: 250, y: 375, d: "Established healthcare market with strong import and wholesale channels." },
  { n: "Botswana", x: 230, y: 340, d: "Growing market with central southern-Africa logistics links." },
  { n: "Zambia", x: 250, y: 290, d: "Regional hub connecting southern and central Africa." },
  { n: "Tanzania", x: 310, y: 250, d: "Coastal gateway with expanding distribution demand." },
  { n: "Kenya", x: 330, y: 215, d: "East African trade hub with an active pharma sector." },
  { n: "Uganda", x: 300, y: 215, d: "Landlocked market served through regional corridors." },
  { n: "Rwanda", x: 285, y: 235, d: "Compact, fast-growing healthcare market." },
];
export const vendors = [
  { i: "KP", n: "Kilima Pharma Distributors", l: "Nairobi, Kenya", t: "Wholesale distributor", c: "bg-navy" },
  { i: "CM", n: "Cape Meridian Health", l: "Cape Town, South Africa", t: "Importer", c: "bg-teal" },
  { i: "LZ", n: "Lusaka Zenith Supplies", l: "Lusaka, Zambia", t: "Regional distributor", c: "bg-blue" },
];
export const docs = [
  { title: "GST Registration", ref: "GSTIN 24AMHPK7244F1Z5", by: "Government of India · Gujarat", note: "Provisional registration certificate (Form GST REG-25). Trade name: Saillon Pharma.", file: "gst-registration", status: "On file" },
  { title: "Importer-Exporter Code (IEC)", ref: "IEC 0813007879", by: "Ministry of Commerce and Industry · DGFT", note: "Issued 28 June 2013; certificate printed 1 June 2019.", file: "iec-certificate", status: "On file" },
  { title: "Udyam Registration", ref: "UDYAM-GJ-01-0020615", by: "Ministry of MSME · Government of India", note: "Micro enterprise, manufacturing. Registered 16 October 2020.", file: "udyam-registration", status: "On file" },
  { title: "NSIC-CRISIL Rating", ref: "Valid 8 Jul 2017 – 7 Jul 2018", by: "CRISIL SME Ratings", note: "Historical record. This rating has expired and is shown for reference only.", file: "crisil-rating", status: "Expired" },
];
