import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

// Stand-in for NewsletterSignup until a newsletter provider is chosen: signups
// go through a Google Form. To switch, connect NewsletterSignup to the provider
// and render it with `client:load` in src/pages/index.astro instead.
const SIGNUP_FORM_URL = "https://forms.gle/gBZ8DWoRraGqLSCJA";

export function NewsletterSignupLink() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 flex justify-center bg-black">
      <div>
        <h2 className="text-2xl text-white">Subscribe to our email list</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Stay up to date on upcoming films and events!
        </p>
        <div className="flex justify-center">
          <a
            href={SIGNUP_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "lg" })}
          >
            Sign up
            <ArrowRight data-icon="inline-end" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
