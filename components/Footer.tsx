import Link from "next/link";
import { MapPin, Mail } from "lucide-react";

export default function Footer() {
  const col = "mb-2 block hover:text-white";
  return (
    <footer
      id="contact"
      className="bg-[#071a31] px-6 pb-8 pt-16 text-sm text-slate-300"
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <span className="mb-4 inline-block rounded-xl bg-white px-3 py-1.5">
            <img
              src="/new-logo.jpeg"
              alt="Saillon Pharma"
              className="h-11 w-auto"
            />
          </span>
          <p>
            Saillon Global Health Partners: a pharmaceutical product marketplace
            and distribution network.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">Quick links</h4>
          <Link className={col} href="/#products">
            Products
          </Link>
          <Link className={col} href="/#vendors">
            Vendors
          </Link>
          <Link className={col} href="/#how">
            How It Works
          </Link>
          <Link className={col} href="/legal">
            Legal &amp; Registrations
          </Link>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">Product categories</h4>
          <span className={col}>Tablets &amp; Capsules</span>
          <span className={col}>Syrups &amp; Suspensions</span>
          <span className={col}>Injections</span>
          <span className={col}>Healthcare Products</span>
        </div>

        {/* Contact */}
        <div className="md:col-span-1">
          <h4 className="mb-3 font-semibold text-white">Contact</h4>

          <div className="space-y-3 text-xs leading-relaxed">
            {/* Address */}
            <div className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <p>
                B-432 &amp; 433, Advance Business Park, Opp. Swaminarayan
                Temple, Nr. Police Commissioner Office, Shahibaug,
                Ahmedabad-380 004, Gujarat, INDIA.
              </p>
            </div>

            {/* Email */}
            <div className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <p>
                <a
                  href="mailto:saillonglobal@gmail.com"
                  className="hover:text-white"
                >
                  saillonglobal@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Head Office / Branch Office — timeline style */}
          <div className="mt-6 space-y-4 border-l border-white/15 pl-4 text-xs">
            <div className="relative">
              <span className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-teal ring-4 ring-[#071a31]" />
              <p className="text-[10px] font-semibold uppercase tracking-widest text-teal">
                Head Office
              </p>
              <p className="mt-0.5 font-medium text-white">INDIA</p>
            </div>

            <div className="relative">
              <span className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-[#F47745]  ring-4 ring-[#071a31]" />
              <p className="text-[10px] font-semibold uppercase tracking-widest text-#F47745">
                Branch Office
              </p>
              <p className="mt-0.5 font-medium text-white">
                Dubai · Nairobi · Canada
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs">
        <Link href="/legal#privacy">Privacy Policy</Link>
        <Link href="/legal#terms">Terms &amp; Conditions</Link>
        <Link href="/legal#disclaimer">Disclaimer</Link>
        <span className="opacity-70">
          Sample content for demonstration. © Saillon Global Health Partners
        </span>
      </div>
    </footer>
  );
}