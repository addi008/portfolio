import type { ContactFormData } from "./validation";

/**
 * Swap this implementation for whichever backend you choose:
 *
 * 1) Your own serverless function (Vercel/Netlify):
 *    POST to `/api/contact`, forward to Resend/SendGrid server-side.
 *
 * 2) EmailJS (zero backend):
 *    import emailjs from "@emailjs/browser";
 *    await emailjs.send(SERVICE_ID, TEMPLATE_ID, data, PUBLIC_KEY);
 *
 * 3) Formspree (zero backend):
 *    await fetch("https://formspree.io/f/YOUR_FORM_ID", { method: "POST", ... });
 *
 * Until you wire one of these up, this stub simulates a network call so the
 * UI/validation/spam-guard flow can be built and tested end to end.
 */
export async function sendMessage(data: ContactFormData): Promise<void> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

  if (!endpoint) {
    // Dev fallback — no backend configured yet.
    console.warn("[sendMessage] VITE_CONTACT_ENDPOINT not set — simulating submission.", data);
    await new Promise((resolve) => setTimeout(resolve, 700));
    return;
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: data.name, email: data.email, message: data.message }),
  });

  if (!response.ok) {
    throw new Error(`Contact endpoint responded with ${response.status}`);
  }
}
