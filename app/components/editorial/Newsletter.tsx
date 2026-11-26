import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="grid gap-10 md:grid-cols-12 md:items-end">
      <div className="md:col-span-5">
        <h2 className="text-section max-w-[16ch]">Stay in the room.</h2>
      </div>
      <div className="md:col-span-6 md:col-start-7">
        <p className="mb-8 max-w-[46ch] text-muted">
          Occasional notes on listening, new arrivals and the ideas behind the
          catalogue. No noise.
        </p>
        {submitted ? (
          <p aria-live="polite" className="border-b border-accent pb-3 text-sm text-accent">
            Thank you. This demonstration does not send email.
          </p>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
            className="flex items-center gap-4 border-b border-line pb-3 focus-within:border-accent"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Your email address"
              className="h-12 flex-1 bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-accent hover:text-white"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
