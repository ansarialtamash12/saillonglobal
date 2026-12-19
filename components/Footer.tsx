import Link from "next/link";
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
            <img src="/new logo saillon final .jpeg" alt="Saillon Pharma" className="h-11 w-auto" />
          </span>
          <p>
            Saillon Global Health Partners: a pharmaceutical product marketplace
            and distribution network. [Editable company description]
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
        <div>
          <h4 className="mb-3 font-semibold text-white">Contact</h4>
          <Link className={col} href="/#partner">
            Vendor registration
          </Link>
          <span className={col}>[Email placeholder]</span>
          <span className={col}>[Phone placeholder]</span>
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
