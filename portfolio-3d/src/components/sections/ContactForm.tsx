import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { GlassCard } from "@/components/ui/GlassCard";
import { contactSchema, type ContactFormData } from "@/lib/validation";
import { sendMessage } from "@/lib/sendMessage";

const CHANNELS = [
  {
    label: "Phone",
    value: "+91 90268 98987",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.5 3h3l1.5 4-2 1.5a11 11 0 005.5 5.5l1.5-2 4 1.5v3a2 2 0 01-2 2A15 15 0 015 5a2 2 0 012-2z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "2k23.cscys2310685@gmail.com",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 6l9 6 9-6M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "www.linkedin.com/in/aditya-yadav-2a081835b",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M7 10v7M7 7v.01M12 17v-4.5a2 2 0 013.5-1.3M12 17v-7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "https://github.com/addi008",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 015 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0012 2z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>
    ),
  },
];

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormData) => {
    if (data.company) return; // honeypot tripped — drop silently, no error shown to the bot

    try {
      await sendMessage(data);
      toast.success("Message sent — I'll get back to you soon.");
      reset();
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <span className="eyebrow">Get In Touch</span>
        <h2 className="section-title">Let's work together</h2>
        <p className="section-sub">
          Open to full-time roles, internships, and collaborations. I usually reply within a day.
        </p>

        <div className="contact-wrap">
          <div className="contact-channels">
            {CHANNELS.map((channel) => (
              <GlassCard className="contact-channel" key={channel.label}>
                <div className="contact-channel-icon">{channel.icon}</div>
                <div>
                  <strong>{channel.label}</strong>
                  <span>{channel.value}</span>
                </div>
              </GlassCard>
            ))}
          </div>

          <GlassCard>
            <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Contact form">
              {/* Honeypot — hidden from real users, tab-skipped, invisible to screen readers */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="honeypot-field"
                {...register("company")}
              />

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    {...register("name")}
                  />
                  {errors.name && (
                    <span id="name-error" className="form-error" role="alert">
                      {errors.name.message}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    {...register("email")}
                  />
                  {errors.email && (
                    <span id="email-error" className="form-error" role="alert">
                      {errors.email.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  placeholder="Tell me about the role or project..."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  {...register("message")}
                />
                {errors.message && (
                  <span id="message-error" className="form-error" role="alert">
                    {errors.message.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
                style={{ alignSelf: "flex-start" }}
              >
                {isSubmitting ? "Sending…" : "Send message"}
              </button>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
