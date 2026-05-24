"use client";

import { useState } from "react";

export default function WaitlistCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <section className="relative py-32 px-6 lg:px-16 bg-surface-container-low flex justify-center items-center grid-line-bottom overflow-hidden">
      {/* CTA card */}
      <div className="bg-primary text-on-primary p-10 lg:p-16 max-w-2xl w-full relative z-10 rounded-lg shadow-xl">
        <h3 className="font-display-lg text-display-lg-mobile lg:text-display-lg mb-4 text-balance leading-tight">
          Secure your spot in the network.
        </h3>
        <p className="font-body-md text-body-md mb-10 text-on-primary/90 leading-relaxed max-w-md">
          Join the waitlist to receive priority access and early invitations to local gatherings.
        </p>

        {submitted ? (
          <p className="py-4 font-label-caps text-label-caps tracking-widest text-on-primary/90">
            ✓ YOU&apos;RE ON THE LIST — WE&apos;LL BE IN TOUCH.
          </p>
        ) : (
          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            {/* Floating-label email field */}
            <div className="relative w-full group">
              <input
                id="waitlist-email"
                type="email"
                required
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full px-0 py-3 text-on-primary bg-transparent border-0 border-b border-on-primary/40 appearance-none focus:outline-none focus:ring-0 focus:border-on-primary peer placeholder-transparent font-body-md text-body-md transition-colors duration-300"
              />
              <label
                htmlFor="waitlist-email"
                className="absolute font-label-caps text-label-caps text-on-primary/70 duration-300 transform -translate-y-6 scale-[0.85] top-3 -z-10 origin-[0] peer-focus:text-on-primary peer-focus:left-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-[0.85] peer-focus:-translate-y-6 tracking-widest"
              >
                EMAIL ADDRESS
              </label>
            </div>

            <button
              type="submit"
              className="mt-4 bg-background text-on-background font-label-caps text-label-caps py-4 px-8 hover:bg-surface-container-highest transition-colors duration-300 rounded tracking-widest shadow-md"
            >
              JOIN THE WAITLIST
            </button>
          </form>
        )}
      </div>

      {/* Editorial pull-quote (desktop only) */}
      <div
        className="absolute bottom-12 right-12 hidden lg:block max-w-[320px] pointer-events-none z-0"
        aria-hidden="true"
      >
        <p className="font-display-lg text-display-lg-mobile italic text-outline opacity-40 leading-tight tracking-tight">
          &ldquo;The architecture of belonging.&rdquo;
        </p>
      </div>
    </section>
  );
}
