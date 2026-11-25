import { ArrowUpRight } from "lucide-react";
import { BUSINESS, imageAssets } from "../data";

export function Brand({ light = false, onClick }) {
  return (
    <a className={`brand${light ? " brand--light" : ""}`} href="#home" onClick={onClick} aria-label={`${BUSINESS.name} — home`}>
      <img className="brand__mark" src={imageAssets.logo} alt="" width="706" height="585" />
      <span className="brand__type">
        <span className="brand__name">BAPUSO BHAUSO</span>
        <span className="brand__descriptor">POWAR JEWELLERS</span>
      </span>
    </a>
  );
}

export function SectionEyebrow({ children, light = false }) {
  return <div className={`eyebrow${light ? " eyebrow--light" : ""}`}><span />{children}</div>;
}

export function SectionHeading({ eyebrow, title, note, align = "left" }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow && <SectionEyebrow>{eyebrow}</SectionEyebrow>}
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}

export function WhatsAppLink({ children, message, className = "", icon = true, onClick }) {
  const href = `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(message)}`;
  return (
    <a className={`button ${className}`} href={href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
      {children}{icon && <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />}
    </a>
  );
}
