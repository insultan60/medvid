import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import ButtonLabel from "@/components/base/ButtonLabel";

const FORM_ADDR = "https://readdy.ai/api/form/dahcu0bp14a1h3mr6j1g";

const inputClass =
  "box-border w-full border border-foreground-950/20 bg-transparent px-4 py-3 font-body text-sm text-foreground-950 outline-none transition-colors placeholder:text-foreground-500 focus:border-foreground-950 focus:ring-0";
const labelClass = "font-label text-[10px] text-secondary-700";

interface ContactFormProps {
  /** Keeps field ids unique when the page and the pop-up both show a form. */
  id: string;
  /** Starts the message so the team knows what the enquiry is about. */
  topic?: string;
  /** Adds a required property address, sent as part of the message. */
  askAddress?: boolean;
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
}

export default function ContactForm({
  id,
  topic = "",
  askAddress = false,
  messageLabel = "Message",
  messagePlaceholder = "How can we help?",
  submitLabel = "Submit",
}: ContactFormProps) {
  const { status, message, submit } = useFormSubmit(FORM_ADDR);

  // The form service only knows name, phone, email and message, so the topic
  // and address travel inside the hidden "message" field.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    const read = (field: string) =>
      (form.querySelector<HTMLInputElement>(`#${id}-${field}`)?.value ?? "").trim();
    const combined = [
      topic,
      askAddress ? `Property address: ${read("address")}` : "",
      read("message"),
    ]
      .filter(Boolean)
      .join("\n");
    const hidden = form.elements.namedItem("message") as HTMLInputElement;
    hidden.value = combined;
    return submit(event);
  };

  return (
    <form data-readdy-form id={`${id}-form`} onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-name`} className={labelClass}>
          Full Name
        </label>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Your full name"
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-phone`} className={labelClass}>
            Phone
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(000) 000-0000"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-email`} className={labelClass}>
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@email.com"
            className={inputClass}
          />
        </div>
      </div>

      {askAddress ? (
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-address`} className={labelClass}>
            Property Address
          </label>
          <input
            id={`${id}-address`}
            type="text"
            required
            maxLength={120}
            autoComplete="street-address"
            placeholder="Street, city, ZIP"
            className={inputClass}
          />
        </div>
      ) : null}

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-message`} className={labelClass}>
          {messageLabel}
        </label>
        <textarea
          id={`${id}-message`}
          rows={4}
          maxLength={300}
          placeholder={messagePlaceholder}
          className={`${inputClass} resize-none`}
        />
        <input type="hidden" name="message" />
      </div>

      <input
        className="form-field-alt"
        type="text"
        name="website_alt"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        readOnly
      />

      <label className="flex items-start gap-3 font-body text-xs leading-relaxed text-foreground-700">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-primary-500"
        />
        <span>
          I agree to be contacted by Karen Medved via call, email, and text for real estate
          services. To opt out, reply &apos;stop&apos; at any time or reply &apos;help&apos; for
          assistance. Message and data rates may apply. Message frequency may vary. See our{" "}
          <Link to="/terms-and-conditions" className="underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {status !== "idle" && message ? (
        <p
          role="status"
          className={`border px-4 py-3 font-body text-xs ${
            status === "error"
              ? "border-accent-600/40 bg-accent-100 text-accent-900"
              : "border-foreground-950/15 bg-background-100 text-foreground-900"
          }`}
        >
          {message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-fill mt-1 inline-flex cursor-pointer items-center justify-center whitespace-nowrap bg-primary-500 px-7 py-4 btn-label text-background-50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <ButtonLabel>{status === "submitting" ? "Sending..." : submitLabel}</ButtonLabel>
      </button>
    </form>
  );
}
