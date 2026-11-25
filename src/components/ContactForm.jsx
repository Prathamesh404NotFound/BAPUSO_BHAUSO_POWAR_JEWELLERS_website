import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS, collections } from "../data";

export default function ContactForm() {
  const [whatsappHref, setWhatsappHref] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const mobileField = form.elements.mobile;
    const enteredPhone = mobileField.value.trim().replace(/[\s()-]/g, "");
    const localPhone = enteredPhone.startsWith("+91")
      ? enteredPhone.slice(3)
      : enteredPhone.startsWith("91") && enteredPhone.length === 12
        ? enteredPhone.slice(2)
        : enteredPhone;

    mobileField.setCustomValidity(/^[6-9]\d{9}$/.test(localPhone) ? "" : "Enter a valid 10-digit Indian mobile number.");
    if (!form.reportValidity()) {
      setWhatsappHref("");
      setStatus("Please check the highlighted required fields.");
      return;
    }

    const values = new FormData(form);
    const details = [
      `Customer Name: ${values.get("name").trim()}`,
      `Mobile Number: ${values.get("mobile").trim()}`,
    ];
    const email = values.get("email")?.trim();
    if (email) details.push(`Email: ${email}`);
    details.push(
      `Jewellery Category: ${values.get("category")}`,
      `Message: ${values.get("message").trim()}`,
    );

    const message = [
      `Hello ${BUSINESS.name},`,
      "",
      "I would like to enquire about your jewellery collection.",
      "",
      ...details,
      "",
      "Please share more details.",
    ].join("\n");
    const href = `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(message)}`;
    setWhatsappHref(href);

    const popup = window.open(href, "_blank");
    if (popup) {
      popup.opener = null;
      setStatus("WhatsApp opened. Please review your enquiry and tap Send there; it has not been sent yet.");
    } else {
      setStatus("WhatsApp did not open in a new window. Use the link below to open your prepared enquiry.");
    }
  }

  function clearHandoff(event) {
    if (event.target?.name === "mobile") event.target.setCustomValidity("");
    if (whatsappHref) setWhatsappHref("");
    setStatus("");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} onChange={clearHandoff}>
      <div className="form-row">
        <label>Customer name<input name="name" autoComplete="name" placeholder="How should we address you?" required /></label>
        <label>Mobile number<input name="mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit Indian mobile number" aria-describedby="mobile-hint" required /></label>
      </div>
      <span id="mobile-hint" className="sr-only">Enter a 10-digit Indian mobile number; +91 prefix is also accepted.</span>
      <div className="form-row">
        <label>Email address <span className="form-optional">(optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label>
        <label>Jewellery category<select name="category" defaultValue="" required>
          <option value="" disabled>Select a collection</option>
          {collections.map((collection) => <option key={collection.id} value={collection.name}>{collection.name}</option>)}
          <option value="General enquiry">General enquiry</option>
        </select></label>
      </div>
      <label>Your message<textarea name="message" rows="4" placeholder="Tell us what you have in mind…" required /></label>
      <div className="form-bottom">
        <button className="button button--dark" type="submit">Prepare WhatsApp enquiry <ArrowUpRight size={16} aria-hidden="true" /></button>
        {status && <span className="form-feedback" role="status">{status}</span>}
      </div>
      {whatsappHref && <a className="form-whatsapp-fallback" href={whatsappHref} target="_blank" rel="noopener noreferrer">Open your enquiry in WhatsApp <ArrowUpRight size={14} aria-hidden="true" /></a>}
      <p className="form-note">Your details stay in this browser until you choose to open WhatsApp. Review and send the message there; submitting this form does not send it or notify the shop.</p>
    </form>
  );
}
