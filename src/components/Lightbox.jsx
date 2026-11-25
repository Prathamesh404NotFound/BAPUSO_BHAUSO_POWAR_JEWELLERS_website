import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Gem, X } from "lucide-react";
import { BUSINESS } from "../data";

export default function Lightbox({ item, onClose }) {
  const [imageIndex, setImageIndex] = useState(0);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!item) return undefined;
    setImageIndex(item.imageIndex ?? 0);
    const closeOnKeys = (event) => {
      if (event.key === "Escape") onClose();
      if (item.collection.images.length > 1 && event.key === "ArrowLeft") {
        setImageIndex((current) => (current - 1 + item.collection.images.length) % item.collection.images.length);
      }
      if (item.collection.images.length > 1 && event.key === "ArrowRight") {
        setImageIndex((current) => (current + 1) % item.collection.images.length);
      }
    };
    document.addEventListener("keydown", closeOnKeys);
    document.body.classList.add("is-locked");
    closeButtonRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", closeOnKeys);
      document.body.classList.remove("is-locked");
    };
  }, [item, onClose]);

  if (!item) return null;
  const collection = item.collection;
  const currentImage = collection.images[imageIndex];
  const message = `Hello ${BUSINESS.name}, I would like to enquire about the ${collection.name} collection.`;
  const whatsappHref = `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(message)}`;
  const hasMultipleImages = collection.images.length > 1;

  function goBy(step) {
    setImageIndex((current) => (current + step + collection.images.length) % collection.images.length);
  }

  return (
    <div className="lightbox" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="lightbox__panel" role="dialog" aria-modal="true" aria-labelledby="lightbox-heading">
        <button ref={closeButtonRef} className="lightbox__close" type="button" onClick={onClose} aria-label="Close collection viewer"><X size={22} /></button>
        <div className="lightbox__media">
          {currentImage ? (
            <img src={currentImage.src} alt={currentImage.alt} width={currentImage.width} height={currentImage.height} />
          ) : (
            <div className="lightbox__enquiry" role="status">
              <Gem size={35} strokeWidth={1} aria-hidden="true" />
              <span>Ask about this category</span>
              <p>Contact the shop to enquire about the {collection.name} collection.</p>
            </div>
          )}
          {hasMultipleImages && <>
            <button className="lightbox__arrow lightbox__arrow--previous" type="button" aria-label="Previous image" onClick={() => goBy(-1)}><ArrowLeft size={19} /></button>
            <button className="lightbox__arrow lightbox__arrow--next" type="button" aria-label="Next image" onClick={() => goBy(1)}><ArrowRight size={19} /></button>
          </>}
        </div>
        <div className="lightbox__caption">
          <div className="lightbox__title">
            <span>{currentImage ? `${collection.category} · ${String(imageIndex + 1).padStart(2, "0")} / ${String(collection.images.length).padStart(2, "0")}` : "CATEGORY ENQUIRY"}</span>
            <h2 id="lightbox-heading">{collection.name}</h2>
          </div>
          {hasMultipleImages && <div className="lightbox__thumbnails" aria-label="Gallery images">
            {collection.images.map((image, index) => <button key={image.src} type="button" className={`lightbox__thumbnail${index === imageIndex ? " is-current" : ""}`} onClick={() => setImageIndex(index)} aria-label={`View image ${index + 1}`} aria-pressed={index === imageIndex}><img src={image.src} alt="" width={image.width} height={image.height} /></button>)}
          </div>}
          <a className="button button--lightbox" href={whatsappHref} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp <ArrowUpRight size={16} /></a>
        </div>
      </section>
    </div>
  );
}
