import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { ADDRESS, EMAIL, PHONE, SERVICES, WHATSAPP_URL } from "../data/content";
import { Eyebrow, Reveal } from "./ui";

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "Digital Advertising",
  "Business Consultation",
  "International Market",
  "Virtual Card",
  "Upskill / Learning Path",
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const contactDetail = String(form.get("contactDetail") || "").trim();
    const service = String(form.get("service") || "General inquiry");
    const message = String(form.get("message") || "").trim();

    const text = [
      `Hello BDGS, my name is ${name}.`,
      `I'm interested in: ${service}`,
      `My email / phone: ${contactDetail}`,
      "",
      message,
    ].join("\n");

    window.open(
      `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-28 bg-bone pb-24 pt-4 text-ink lg:pb-32"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-[#0f2033] text-white shadow-[0_30px_80px_rgba(15,32,51,0.18)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(239,75,63,0.22),transparent_34%),radial-gradient(circle_at_100%_100%,rgba(44,74,158,0.28),transparent_42%)]" />
            <div className="grain absolute inset-0" />

            <div className="relative grid lg:grid-cols-[0.92fr_1.08fr]">
              {/* left: pitch + details */}
              <div className="flex flex-col px-6 py-9 sm:p-10 lg:p-12 xl:p-14">
                <Eyebrow index="13" label="Contact us" />
                <h2 className="mt-5 font-sans text-[clamp(2.5rem,4.4vw,4.1rem)] font-bold leading-[1.02] tracking-[-0.055em]">
                  Have a project?
                  <br />
                  Let&rsquo;s make it
                  <br />
                  <span className="accent-italic text-lime">happen.</span>
                </h2>
                <p className="mt-6 max-w-md text-base leading-8 text-white/58">
                  Tell us where you want to go. We&rsquo;ll listen, ask the right
                  questions and help you find a practical way forward.
                </p>

                <div className="mt-10 space-y-5">
                  <a
                    href={`tel:${PHONE.replace(/[^+\d]/g, "")}`}
                    className="group flex items-center gap-4"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/8 text-lime ring-1 ring-white/10 transition-colors group-hover:bg-lime group-hover:text-white">
                      <Phone size={18} />
                    </span>
                    <span>
                      <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-white/40">
                        Phone Number
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-white/88">
                        {PHONE}
                      </span>
                    </span>
                  </a>

                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/8 text-lime ring-1 ring-white/10">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/40">
                        Visit or write to us
                      </p>
                      <address className="mt-1 text-sm not-italic leading-6 text-white/72">
                        {ADDRESS}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/8 text-lime ring-1 ring-white/10">
                      <Clock3 size={18} />
                    </span>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/40">
                        Support
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white/85">
                        Available 24/7 for our clients
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap gap-3">
                  <a
                    href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                      "Hello BDGS, I'd like to discuss a project.",
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 rounded-full bg-[#16a36a] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#128a59]"
                  >
                    <MessageCircle size={18} />
                    Chat on WhatsApp
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </a>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/18 px-6 py-3.5 text-sm font-semibold text-white/80 transition-all hover:border-white/45 hover:text-white"
                  >
                    Email Us
                  </a>
                </div>
              </div>

              {/* right: form */}
              <div className="p-3 sm:p-5 lg:p-6">
                <form
                  onSubmit={handleSubmit}
                  onChange={() => setSent(false)}
                  className="h-full rounded-[22px] bg-white px-5 py-7 text-ink sm:p-8 lg:p-9"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-sans text-[22px] font-bold leading-tight tracking-[-0.035em]">
                        Tell us about your goals
                      </h3>
                      <p className="mt-2 text-[13px] text-ink/45">
                        A few details are all we need to get started.
                      </p>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fdeae7] text-lime">
                      <Send size={18} />
                    </span>
                  </div>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[11px] font-bold text-ink/60">
                        Your name <span className="text-lime">*</span>
                      </span>
                      <input
                        required
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Enter your name"
                        className="field mt-2"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[11px] font-bold text-ink/60">
                        Email or phone <span className="text-lime">*</span>
                      </span>
                      <input
                        required
                        name="contactDetail"
                        type="text"
                        placeholder="How can we reach you?"
                        className="field mt-2"
                      />
                    </label>
                  </div>

                  <label className="mt-5 block">
                    <span className="text-[11px] font-bold text-ink/60">
                      What can we help with?
                    </span>
                    <select
                      name="service"
                      defaultValue={SERVICE_OPTIONS[0]}
                      className="field mt-2 cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2218%22%20height%3D%2218%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-11"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                  </label>

                  <label className="mt-5 block">
                    <span className="text-[11px] font-bold text-ink/60">
                      Your message <span className="text-lime">*</span>
                    </span>
                    <textarea
                      required
                      rows={4}
                      name="message"
                      placeholder="A little about your project, goals or question…"
                      className="field mt-2 resize-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="group mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-lime px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(239,75,63,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#dc4034]"
                  >
                    Send Message
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>

                  <p
                    className="mt-4 text-center text-[10px] leading-5 text-ink/40"
                    aria-live="polite"
                  >
                    {sent
                      ? "Your message is ready in WhatsApp. Press send there to reach our team."
                      : "This opens WhatsApp with your message. No form data is stored on this website."}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
