import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Camera, Gem, Menu, MessageCircle, PhoneCall, Video, X } from "lucide-react";
import { Brand, SectionEyebrow, SectionHeading, WhatsAppLink } from "./components/Brand";
import ContactForm from "./components/ContactForm";
import Lightbox from "./components/Lightbox";
import { BUSINESS, collections, imageAssets, videos } from "./data";

const navItems = [
  ["About us", "about"],
  ["Collections", "collections"],
  ["Gallery", "gallery"],
  ["Jewellery videos", "videos"],
  ["Contact us", "contact"],
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const closeOnEscape = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="topline">
        <span>YOUR TRUST IS OUR IDENTITY</span>
        <a href={BUSINESS.tel} aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}><PhoneCall size={12} aria-hidden="true" />{BUSINESS.phoneDisplay}</a>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-nav">
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          <nav className="nav nav--left" aria-label="Main navigation">
            {navItems.slice(0, 3).map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
          </nav>
          <Brand onClick={closeMenu} />
          <nav className="nav nav--right" aria-label="More navigation">
            {navItems.slice(3).map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
          </nav>
          <a className="header-enquire" href={BUSINESS.tel} aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}>
            <PhoneCall size={15} aria-hidden="true" /><span className="header-enquire__desktop">{BUSINESS.phoneDisplay}</span><span className="header-enquire__mobile">Call</span>
          </a>
          <nav id="mobile-nav" className={`mobile-nav${menuOpen ? " mobile-nav--open" : ""}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
            <div className="mobile-nav__brand"><Brand onClick={closeMenu} /></div>
            {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
          </nav>
        </div>
      </header>
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <img className="hero__image" src={imageAssets.hero.src} alt={imageAssets.hero.alt} width={imageAssets.hero.width} height={imageAssets.hero.height} fetchPriority="high" />
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__content">
        <img className="hero__brand-logo" src={imageAssets.logo} alt={`${BUSINESS.name} original logo`} width="706" height="585" />
        <SectionEyebrow light>THE ART OF JEWELLERY</SectionEyebrow>
        <h1 id="hero-title">Timeless Elegance.<br /><em>Pure Luxury.</em></h1>
        <p>Discover exquisite jewellery crafted to celebrate your most precious moments.</p>
        <div className="hero__actions">
          <a className="button button--gold" href="#collections">Discover our collections <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a className="hero__text-link" href="#about">Our story <ArrowDown size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="hero__signature"><span>THE ART<br />OF JEWELLERY</span><i aria-hidden="true" /></div>
      <div className="hero__vertical">BAPUSO BHAUSO POWAR <span>—</span> JEWELLERS</div>
      <a className="hero__scroll" href="#about" aria-label="Scroll to About Us"><span>SCROLL TO DISCOVER</span><ArrowDown size={15} aria-hidden="true" /></a>
    </section>
  );
}

function About() {
  return (
    <section className="about section-shell" id="about" aria-labelledby="about-title">
      <div className="about__image-wrap">
        <img src={imageAssets.about.src} alt={imageAssets.about.alt} width={imageAssets.about.width} height={imageAssets.about.height} loading="lazy" />
        <span className="about__image-caption">AN ORIGINAL SHOP PHOTOGRAPH</span>
      </div>
      <div className="about__copy">
        <SectionEyebrow>ABOUT OUR SHOWROOM</SectionEyebrow>
        <div className="about__brand-lockup">
          <img src={imageAssets.logo} alt={`Original logo of ${BUSINESS.name}`} width="706" height="585" loading="lazy" />
          <span>{BUSINESS.name}</span>
        </div>
        <h2 id="about-title">Our story,<br /><em>shared in every detail.</em></h2>
        <p className="about__lead">A place to explore jewellery in person and ask us about the pieces in the shop.</p>
        <p>The photographs on this site were shared by the shop. Contact us to enquire about any other jewellery category.</p>
        <a className="underlined-link" href="#collections">Explore the collections <ArrowUpRight size={16} aria-hidden="true" /></a>
        <div className="about__note"><span className="about__note-line" /><span>आपला विश्वास हिच आमची ओळख</span></div>
      </div>
    </section>
  );
}

function CollectionSpotlightCard({ item, index, onImageClick }) {
  const firstImage = item.images[0];
  const message = `Hello ${BUSINESS.name}, I would like to enquire about the ${item.name} collection.`;
  const enquiryHref = `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(message)}`;

  return (
    <article className={`collection-spotlight collection-spotlight--${index + 1}`}>
      <button className="collection-spotlight__image" type="button" aria-label={`Zoom ${item.name} photograph`} onClick={() => onImageClick(item, 0)}>
        <img src={firstImage.src} alt={firstImage.alt} width={firstImage.width} height={firstImage.height} loading="lazy" />
      </button>
      <div className="collection-spotlight__copy">
        <span className="collection-spotlight__eyebrow">SHOP PHOTOGRAPHY · 0{index + 1}</span>
        <h3>{item.name}</h3>
        <p>{item.note}</p>
        <div className="collection-spotlight__actions">
          <button type="button" onClick={() => onImageClick(item, 0)}>Explore Collection <ArrowUpRight size={14} aria-hidden="true" /></button>
          <a href={enquiryHref} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </article>
  );
}

function Collections({ onImageClick }) {
  const featured = ["gold-necklaces", "gold-chains", "traditional-jewellery"]
    .map((id) => collections.find((item) => item.id === id))
    .filter((item) => item && item.images.length > 0);
  const otherCategories = collections.filter((item) => item.images.length === 0);

  return (
    <section className="collections section-shell" id="collections" aria-labelledby="collections-title">
      <div className="collections__intro">
        <div><SectionEyebrow>THE JEWELLERY EDIT</SectionEyebrow><h2 id="collections-title">From our shop,<br /><em>shared with you.</em></h2></div>
        <p>These featured photographs were supplied by the jeweller. Use the category links below to ask about other collections.</p>
      </div>
      <div className="featured-collections" aria-label="Collections with uploaded shop photographs">
        {featured.map((item, index) => <CollectionSpotlightCard key={item.id} item={item} index={index} onImageClick={onImageClick} />)}
      </div>
      {otherCategories.length > 0 && <div className="other-category-links" aria-label="Enquire about other jewellery categories">
        <span className="other-category-links__label">Other categories</span>
        <div className="other-category-links__list">
          {otherCategories.map((item) => {
            const message = `Hello ${BUSINESS.name}, I would like to enquire about the ${item.name} collection.`;
            return <a className="other-category-links__link" key={item.id} href={`${BUSINESS.whatsappUrl}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"><span>{item.name}</span><ArrowUpRight size={13} aria-hidden="true" /></a>;
          })}
        </div>
      </div>}
      <div className="collections__footnote"><span>{String(collections.length).padStart(2, "0")} COLLECTIONS</span><span>ORIGINAL SHOP PHOTOGRAPHS · NO GENERATED PRODUCT IMAGES</span><Camera size={15} aria-hidden="true" /></div>
    </section>
  );
}

function Gallery({ onImageClick }) {
  const galleryItems = collections.flatMap((collection) => collection.images.map((image, imageIndex) => ({ collection, image, imageIndex })));
  return (
    <section className="gallery section-shell" id="gallery" aria-labelledby="gallery-title">
      <div className="gallery__heading">
        <SectionHeading eyebrow="ORIGINAL SHOP PHOTOGRAPHS" title={<>A closer look<br /><em>at the pieces shared.</em></>} note="Every photograph below was provided by the shop. Select an image to zoom in; no product image has been generated or taken from stock." />
        <a className="underlined-link gallery__all" href="#collections">Explore the collections <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <h2 className="sr-only" id="gallery-title">Shop jewellery photograph gallery</h2>
      {galleryItems.length > 0 ? (
        <div className="gallery-grid">
          {galleryItems.map(({ collection, image, imageIndex }, index) => (
            <button key={`${collection.id}-${image.src}`} type="button" className={`gallery-tile gallery-tile--${(index % 4) + 1}`} onClick={() => onImageClick(collection, imageIndex)} aria-label={`Zoom original ${collection.name} photograph ${imageIndex + 1}`}>
              <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
              <span className="gallery-tile__index">{String(index + 1).padStart(2, "0")} / {String(galleryItems.length).padStart(2, "0")}</span>
              <span className="gallery-tile__label">{collection.name}<ArrowUpRight size={16} aria-hidden="true" /></span>
            </button>
          ))}
        </div>
      ) : (
        <div className="media-empty"><Camera size={26} aria-hidden="true" /><h3>No shop photographs are available.</h3><p>Contact the shop to enquire about jewellery categories.</p></div>
      )}
      <div className="gallery__mobile-link"><a className="underlined-link" href="#collections">Browse all collections <ArrowUpRight size={16} aria-hidden="true" /></a></div>
    </section>
  );
}

function JewelleryVideos() {
  return (
    <section className="videos section-shell" id="videos" aria-labelledby="videos-title">
      <SectionHeading eyebrow="JEWELLERY VIDEOS" title={<>See every detail,<br /><em>in motion.</em></>} note={videos.length === 0 ? "This section is reserved for original shop videos only." : videos.length === 1 ? "One original shop video is available to watch below." : `${videos.length} original shop videos are available to watch below.`} />
      {videos.length > 0 ? (
        <div className={`videos__grid${videos.length === 1 ? " videos__grid--single" : ""}`}>
          {videos.map((video) => <article key={video.id} className="videos__card"><video controls playsInline preload="metadata" width={video.width} height={video.height} aria-label={video.title}><source src={video.src} type={video.type || "video/mp4"} />Your browser does not support the original video.</video><h3>{video.title}</h3></article>)}
        </div>
      ) : (
        <div className="media-empty media-empty--video" role="status"><Video size={28} strokeWidth={1.2} aria-hidden="true" /><h3>No original shop video is available.</h3><p>This section displays only video supplied by the shop.</p></div>
      )}
    </section>
  );
}

function BrandPromise() {
  return (
    <section className="marathi-promise" aria-label={`${BUSINESS.name} promise`}>
      <div className="marathi-promise__inner">
        <SectionEyebrow light>OUR PROMISE</SectionEyebrow>
        <p className="marathi-promise__script" lang="mr">आपला विश्वास हिच आमची ओळख</p>
        <p className="marathi-promise__translation">Your trust is our identity.</p>
        <span>THE {BUSINESS.name} PROMISE</span>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact section-shell" id="contact" aria-labelledby="contact-title">
      <div className="contact__intro">
        <SectionEyebrow>CONTACT US · LET’S MAKE IT PERSONAL</SectionEyebrow>
        <h2 id="contact-title">Something caught<br />your <em>eye?</em></h2>
        <p>Tell us what you’re looking for. We can help you explore the photographs and answer your enquiry directly.</p>
        <a className="contact__phone" href={BUSINESS.tel}><PhoneCall size={17} aria-hidden="true" /><span>Call us <strong>{BUSINESS.phoneDisplay}</strong></span></a>
        <WhatsAppLink className="button--outline" message={`Hello ${BUSINESS.name}, I would like to speak with your team about your jewellery collections.`}>Start a WhatsApp conversation</WhatsAppLink>
        <div className="contact__divider"><span /> OR LEAVE US A NOTE <span /></div>
      </div>
      <div className="contact__form-wrap"><ContactForm /></div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top"><Brand light /><p>Timeless pieces.<br /><em>Stories that stay.</em></p><a className="footer__top-link" href="#home">Back to the beginning <ArrowUpRight size={15} aria-hidden="true" /></a></div>
      <div className="footer__middle">
        <div><span className="footer__label">FIND YOUR WAY</span><div className="footer__links"><a href="#about">About us</a><a href="#collections">Collections</a><a href="#gallery">Gallery</a><a href="#videos">Jewellery videos</a><a href="#contact">Contact us</a></div></div>
        <div><span className="footer__label">CALL OR MESSAGE</span><div className="footer__links"><a href={BUSINESS.tel}><PhoneCall size={14} aria-hidden="true" />{BUSINESS.phoneDisplay}</a><a href={`${BUSINESS.whatsappUrl}?text=${encodeURIComponent(`Hello ${BUSINESS.name}, I would love to get in touch.`)}`} target="_blank" rel="noopener noreferrer">WhatsApp enquiry <ArrowUpRight size={12} aria-hidden="true" /></a><p>Review your message in WhatsApp and choose when to send it.</p></div></div>
        <div><span className="footer__label">OUR PROMISE</span><div className="footer__links"><p className="footer__tagline" lang="mr">आपला विश्वास हिच आमची ओळख</p><p>Your trust is our identity.</p></div></div>
      </div>
      <div className="footer__bottom"><span>© {new Date().getFullYear()} {BUSINESS.name}</span><span>YOUR TRUST · OUR PROMISE</span><a href="#home">BACK TO TOP ↑</a></div>
    </footer>
  );
}

function FloatingContactActions() {
  const defaultMessage = `Hello ${BUSINESS.name}, I would love to make an enquiry.`;
  return (
    <div className="floating-contact" aria-label="Contact the jeweller">
      <a className="floating-contact__whatsapp" href={`${BUSINESS.whatsappUrl}?text=${encodeURIComponent(defaultMessage)}`} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${BUSINESS.name} on WhatsApp`}><MessageCircle size={19} aria-hidden="true" /><span className="floating-contact__label">WhatsApp</span></a>
      <a className="floating-contact__call" href={BUSINESS.tel} aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}><PhoneCall size={19} aria-hidden="true" /><span className="floating-contact__label">Call us</span></a>
    </div>
  );
}

export default function App() {
  const [gallerySelection, setGallerySelection] = useState(null);
  const openGallery = useCallback((collection, imageIndex = 0) => setGallerySelection({ collection, imageIndex }), []);
  const closeGallery = useCallback(() => setGallerySelection(null), []);

  useEffect(() => {
    const selectors = ".about__image-wrap, .about__copy, .collection-spotlight, .jewel-card, .gallery-tile, .videos .section-heading, .media-empty, .marathi-promise__inner, .contact__intro, .contact__form-wrap";
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(selectors).forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13 });
    const revealTargets = document.querySelectorAll(selectors);
    revealTargets.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Collections onImageClick={openGallery} />
        <Gallery onImageClick={openGallery} />
        <JewelleryVideos />
        <BrandPromise />
        <Contact />
      </main>
      <Footer />
      <FloatingContactActions />
      <Lightbox item={gallerySelection} onClose={closeGallery} />
    </>
  );
}
