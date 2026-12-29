import { Link } from "react-router-dom";
import ButtonLabel from "@/components/base/ButtonLabel";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-body text-sm text-accent-700">404</p>
      <h1 className="mt-4 font-heading text-[2.2rem] text-foreground-950 md:text-[3rem]">
        We can&apos;t find that page
      </h1>
      <p className="mt-4 max-w-md font-body text-base font-light text-foreground-700">
        The link may be old, or the home may no longer be listed.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
        <Link to="/" className="btn btn-fill bg-primary-500 px-8 py-4 btn-label text-background-50">
          <ButtonLabel>Go to Home Page</ButtonLabel>
        </Link>
        <Link to="/properties/sale" className="link-underline font-body text-sm">
          See homes for sale
        </Link>
      </div>
    </section>
  );
}
