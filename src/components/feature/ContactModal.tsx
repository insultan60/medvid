import { useEffect } from "react";
import ContactForm from "@/components/feature/ContactForm";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({ open, onClose }: ContactModalProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Us"
    >
      <button
        type="button"
        aria-label="Close contact form"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-pointer bg-primary-950/60"
      />
      <div className="glass-strong relative z-10 max-h-[90vh] w-full max-w-lg animate-fade-up overflow-y-auto p-6 no-scrollbar md:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center border border-foreground-950/25 text-foreground-900 transition-colors hover:bg-primary-500 hover:text-background-50"
        >
          <i className="ri-close-line text-lg" />
        </button>

        <span className="inline-flex items-center gap-3 font-label text-[9px] text-foreground-500">
          <span className="h-px w-6 bg-primary-950/30" aria-hidden="true" />
          Get In Touch
        </span>
        <h2 className="mt-5 font-heading text-[1.85rem] leading-[1.1] tracking-[-0.025em] text-foreground-950 md:text-[2.2rem]">
          Contact Us
        </h2>
        <p className="mt-3 max-w-md font-body text-xs font-light leading-relaxed text-foreground-700">
          Tell us a little about what you are looking for and Karen or a member of the team will be
          in touch shortly.
        </p>

        <div className="mt-6">
          <ContactForm id="contact" />
        </div>
      </div>
    </div>
  );
}