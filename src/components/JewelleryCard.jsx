import { ArrowUpRight, ScanSearch } from "lucide-react";
import { BUSINESS } from "../data";

export default function JewelleryCard({ item, index, onImageClick }) {
  const firstImage = item.images[0];
  const message = `Hello ${BUSINESS.name}, I would like to enquire about the ${item.name} collection.`;
  const enquiryHref = `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(message)}`;

  if (!firstImage) {
    return (
      <a className="other-category-links__link jewel-card__text-enquiry" href={enquiryHref} target="_blank" rel="noopener noreferrer">
        <span>{item.name}</span><ArrowUpRight size={13} aria-hidden="true" />
      </a>
    );
  }

  return (
    <article id={`collection-${item.id}`} className={`jewel-card jewel-card--${item.shape}`} style={{ "--card-index": index }}>
      <button className="jewel-card__image" type="button" aria-label={`Open ${item.name} image gallery`} onClick={() => onImageClick(item, 0)}>
        <img src={firstImage.src} alt={firstImage.alt} width={firstImage.width} height={firstImage.height} loading="lazy" />
        <span className="jewel-card__view">View gallery <ScanSearch size={15} aria-hidden="true" /></span>
      </button>
      <div className="jewel-card__details">
        <div>
          <span className="jewel-card__category">{item.category}</span>
          <h3>{item.name}</h3>
          <p>{item.note}</p>
        </div>
        <span className="jewel-card__count">
          {`${String(item.images.length).padStart(2, "0")} ${item.images.length === 1 ? "IMAGE" : "IMAGES"}`}
        </span>
      </div>
      <div className="jewel-card__actions">
        <button className="jewel-card__explore" type="button" onClick={() => onImageClick(item, 0)}>
          Explore Collection <ArrowUpRight size={14} aria-hidden="true" />
        </button>
        <a className="jewel-card__enquire" href={enquiryHref} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${item.name} on WhatsApp`}>
          Enquire on WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
