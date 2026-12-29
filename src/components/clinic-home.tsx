"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FormEvent, useEffect, useRef, useState } from "react";
import { clinic } from "../../config/clinic";

type IconName =
  | "sparkle"
  | "tooth"
  | "smile"
  | "implant"
  | "sun"
  | "family"
  | "shield"
  | "equipment"
  | "conversation"
  | "phone"
  | "whatsapp"
  | "arrow"
  | "clock"
  | "pin"
  | "close";

const iconPaths: Record<IconName, string[]> = {
  sparkle: ["M12 3v3m0 12v3m9-9h-3M6 12H3m15.36-6.36-2.12 2.12M7.76 16.24l-2.12 2.12m12.72 0-2.12-2.12M7.76 7.76 5.64 5.64", "M12 8l1.2 2.8L16 12l-2.8 1.2L12 16l-1.2-2.8L8 12l2.8-1.2L12 8Z"],
  tooth: ["M7.2 4.2c-2.5 0-4 1.8-4 4.6 0 3.5 2.3 5.8 3.1 9.1.4 1.6 1 2.1 1.8 2.1 1.3 0 1.4-5.1 3.9-5.1s2.6 5.1 3.9 5.1c.8 0 1.4-.5 1.8-2.1.8-3.3 3.1-5.6 3.1-9.1 0-2.8-1.5-4.6-4-4.6-1.8 0-3 1-4.8 1s-3-1-4.8-1Z"],
  smile: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M8 14s1.5 2 4 2 4-2 4-2", "M9 9h.01M15 9h.01"],
  implant: ["M7.2 4.2c-2.5 0-4 1.8-4 4.6 0 3.5 2.3 5.8 3.1 9.1.4 1.6 1 2.1 1.8 2.1 1.3 0 1.4-5.1 3.9-5.1s2.6 5.1 3.9 5.1c.8 0 1.4-.5 1.8-2.1.8-3.3 3.1-5.6 3.1-9.1 0-2.8-1.5-4.6-4-4.6-1.8 0-3 1-4.8 1s-3-1-4.8-1Z", "M12 5v6", "M9 11h6"],
  sun: ["M12 3v2m0 14v2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42M3 12h2m14 0h2M5.64 18.36l1.42-1.42m9.88-9.88 1.42-1.42", "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"],
  family: ["M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2", "M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z", "M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"],
  shield: ["M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z", "m9 12 2 2 4-4"],
  equipment: ["M4 4h16v12H4z", "M8 20h8M12 16v4", "M8 10h2l1 3 2-6 1 3h2"],
  conversation: ["M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5Z"],
  phone: ["M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72l.45 2.86a2 2 0 0 1-.57 1.68L7.1 10.15a16 16 0 0 0 6 6l1.89-1.89a2 2 0 0 1 1.68-.57l2.86.45a2 2 0 0 1 1.72 2Z"],
  whatsapp: ["M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-5.4A8.4 8.4 0 1 1 21 11.5Z", "M9 9c.2 1.5 1.5 2.8 3 3l1-1 2 1-.5 1.5c-.2.5-.8.7-1.3.6-2.8-.7-5-2.9-5.7-5.7-.1-.5.1-1.1.6-1.3L9.6 7l1 2-1.6 0Z"],
  arrow: ["M5 12h14", "m12 5 7 7-7 7"],
  clock: ["M12 8v4l3 2", "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"],
  pin: ["M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z", "M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"],
  close: ["M18 6 6 18M6 6l12 12"],
};

function Icon({
  name,
  className = "",
  draw = false,
}: {
  name: IconName;
  className?: string;
  draw?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const paths = iconPaths[name];
  const iconRef = useRef<SVGSVGElement>(null);
  const isInView = useInView(iconRef, { once: true, amount: 0.6 });
  const drawingClass =
    draw && isInView && !reducedMotion ? " is-drawing" : "";
  return (
    <svg
      ref={draw ? iconRef : undefined}
      aria-hidden="true"
      className={`${className}${drawingClass}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths.map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className="section-heading"
      initial={reducedMotion ? false : { y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </motion.div>
  );
}

const reasons = [
  {
    title: "Hygiene at every step",
    detail: "We follow careful cleaning and sterilization routines between visits.",
    icon: "shield" as const,
  },
  {
    title: "Modern equipment",
    detail: "Thoughtful tools help support a comfortable, well-informed visit.",
    icon: "equipment" as const,
  },
  {
    title: "Clear conversations",
    detail: "We discuss options and costs with you before treatment begins.",
    icon: "conversation" as const,
  },
];

const firstVisitSteps = [
  ["Say hello", "Tell us what brings you in."],
  ["Meet your dentist", "Share your concerns and ask questions."],
  ["Get checked", "Your dentist will explain the examination."],
  ["Plan together", "Discuss options, timing, and costs."],
];

const faqs = [
  {
    question: "How do I book my first appointment?",
    answer:
      "Call the clinic or send us a WhatsApp message using any booking button on this page. We’ll help you find a suitable time.",
  },
  {
    question: "What should I bring to my first visit?",
    answer:
      "Please bring a photo ID and any relevant dental records or medication details you already have, if available. You do not need to share medical history in this form.",
  },
  {
    question: "Can I ask about costs before treatment?",
    answer:
      "Yes. We’ll discuss the proposed options and their costs with you before you decide how to proceed.",
  },
  {
    question: "Do you see children?",
    answer:
      "Yes, the clinic welcomes families. Please mention the age of the child when you get in touch so we can help schedule the visit.",
  },
];

export default function ClinicHome() {
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const stepsRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stepsRef,
    offset: ["start center", "end center"],
  });
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const gallery = clinic.photos.gallery;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") {
        setLightboxIndex((current) =>
          current === null ? null : (current + 1) % gallery.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setLightboxIndex((current) =>
          current === null
            ? null
            : (current - 1 + gallery.length) % gallery.length,
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [gallery.length, lightboxIndex]);

  const whatsappUrl = `https://wa.me/${clinic.whatsapp}`;
  const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(clinic.address)}`;

  function handleAppointment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      `Hello ${clinic.name}, I’d like to book an appointment.`,
      `Name: ${formData.get("name")}`,
      `Phone: ${formData.get("phone")}`,
      `Concern: ${formData.get("concern")}`,
      `Preferred time: ${formData.get("preferredTime")}`,
    ].join("\n");
    window.open(
      `${whatsappUrl}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={`${clinic.name} home`}>
            <span className="brand-mark">
              <Icon name="tooth" />
            </span>
            <span className="brand-name">{clinic.name}</span>
          </a>
          <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            <a href="#treatments" onClick={() => setMenuOpen(false)}>Treatments</a>
            <a href="#doctor" onClick={() => setMenuOpen(false)}>Our dentist</a>
            <a href="#first-visit" onClick={() => setMenuOpen(false)}>Your first visit</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Find us</a>
            <a className="button button-small shine-button nav-book" href="#appointment" onClick={() => setMenuOpen(false)}>
              Book appointment <Icon name="arrow" />
            </a>
          </nav>
          <a className="button button-small shine-button header-book" href="#appointment">
            Book appointment <Icon name="arrow" />
          </a>
          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <motion.p
              className="eyebrow"
              initial={reducedMotion ? false : { y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              A brighter kind of dental visit
            </motion.p>
            <motion.h1
              initial={reducedMotion ? false : { y: 24 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.08 }}
            >
              Care that puts <span>you at ease.</span>
            </motion.h1>
            <p className="hero-description">
              Thoughtful dental care, clear conversations, and a team ready to
              welcome you in Gurugram.
            </p>
            <div className="hero-actions">
              <a className="button shine-button" href="#appointment">
                Book an appointment <Icon name="arrow" />
              </a>
              <a className="text-link" href={`tel:${clinic.phoneLink}`}>
                <Icon name="phone" /> Call {clinic.phone}
              </a>
            </div>
            <div className="hero-note">
              <span className="note-dot" />
              Friendly care for individuals and families
            </div>
          </div>
          <motion.div
            className="hero-photo-wrap"
            initial={false}
            animate={{ clipPath: "inset(0 0 0 0 round 32px)" }}
            transition={{ duration: 0.65 }}
          >
            <Image
              className="hero-photo"
              src={clinic.photos.hero.src}
              alt={clinic.photos.hero.alt}
              fill
              priority
              sizes="(max-width: 800px) 100vw, 52vw"
              unoptimized
            />
            <div className="photo-badge">
              <span className="badge-icon"><Icon name="sparkle" /></span>
              <span>Gentle care,<br />every visit</span>
            </div>
            <div className="photo-caption">
              <span>BrightSmile Dental Clinic</span>
              <span>Gurugram, Haryana</span>
            </div>
          </motion.div>
        </section>

        <section className="treatment-strip" aria-label="Our treatments">
          <div className="strip-track">
            {[0, 1].map((copy) => (
              <p key={copy} aria-hidden={copy === 1}>
                <span>Cleaning</span><i>✳</i>
                <span>Root canal</span><i>✳</i>
                <span>Braces</span><i>✳</i>
                <span>Implants</span><i>✳</i>
                <span>Whitening</span><i>✳</i>
              </p>
            ))}
          </div>
        </section>

        <section className="section treatments-section" id="treatments">
          <SectionHeading
            eyebrow="Care for every smile"
            title="A little care goes a long way."
            description="From a routine clean to a conversation about treatment, we’ll help you understand your options."
          />
          <div className="treatment-grid">
            {clinic.treatments.map((treatment, index) => (
              <motion.article
                className="treatment-card"
                key={treatment.title}
                initial={reducedMotion ? false : { y: 22 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: reducedMotion ? 0 : index * 0.07 }}
              >
                <span className="treatment-icon">
                  <Icon name={treatment.icon} />
                </span>
                <h3>{treatment.title}</h3>
                <p>{treatment.description}</p>
                <a href="#appointment" aria-label={`Ask about ${treatment.title}`}>
                  Ask us about this <Icon name="arrow" />
                </a>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="doctor-section" id="doctor">
          <div className="doctor-image-frame">
            <motion.div
              className="doctor-image-reveal"
              initial={false}
              whileInView={{ clipPath: "inset(0 0 0% 0)" }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              <Image
                src={clinic.doctor.photo}
                alt={clinic.doctor.photoAlt}
                fill
                sizes="(max-width: 800px) 90vw, 42vw"
                className="doctor-image"
                unoptimized
              />
            </motion.div>
            <div className="doctor-photo-stamp">Here to help<br />you smile</div>
          </div>
          <div className="doctor-copy">
            <p className="eyebrow">Meet your dentist</p>
            <h2>A calm, considered approach to your care.</h2>
            <p className="doctor-name">{clinic.doctor.name}</p>
            <p className="doctor-qualifications">{clinic.doctor.qualifications}</p>
            <p className="doctor-bio">
              Your comfort starts with being heard. Dr. Mehta takes time to
              understand what matters to you, explain what she finds, and talk
              through your options together.
            </p>
            <a className="text-link" href="#appointment">
              Get to know us at your first visit <Icon name="arrow" />
            </a>
          </div>
        </section>

        <section className="section why-section">
          <SectionHeading
            eyebrow="The BrightSmile difference"
            title="Good care feels clear."
            description="We want you to feel informed and comfortable at every step."
          />
          <div className="reason-grid">
            {reasons.map((reason, index) => (
              <motion.article
                className="reason-card"
                key={reason.title}
                initial={reducedMotion ? false : { y: 18 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: reducedMotion ? 0 : index * 0.08 }}
              >
                <Icon name={reason.icon} className="reason-icon" draw />
                <h3>{reason.title}</h3>
                <p>{reason.detail}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="first-visit-section" id="first-visit">
          <SectionHeading
            eyebrow="Your first visit"
            title="Four simple steps. No surprises."
            description="We’ll take things at your pace and keep you in the conversation."
          />
          <div className="steps-wrap" ref={stepsRef}>
            <div className="steps-line" />
            <motion.div
              className="steps-progress steps-progress-mobile"
              style={{ height: reducedMotion ? "100%" : progressHeight }}
            />
            <motion.div
              className="steps-progress steps-progress-desktop"
              style={{ width: reducedMotion ? "84%" : progressWidth }}
            />
            <div className="steps-grid">
              {firstVisitSteps.map(([title, detail], index) => (
                <motion.article
                  className="step"
                  key={title}
                  initial={reducedMotion ? false : { y: 14 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: reducedMotion ? 0 : index * 0.07 }}
                >
                  <span className="step-number">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </motion.article>
              ))}
            </div>
          </div>
          <p className="steps-note"><Icon name="conversation" /> Questions are always welcome.</p>
        </section>

        <section className="section gallery-section" id="gallery">
          <SectionHeading
            eyebrow="A look around"
            title="A space made for your comfort."
            description="Take a peek inside a bright, welcoming clinic environment."
          />
          <div className="gallery-grid">
            {gallery.map((photo, index) => (
              <motion.button
                className={`gallery-item gallery-item-${index + 1}`}
                key={photo.src}
                onClick={() => setLightboxIndex(index)}
                aria-label={`View photo: ${photo.alt}`}
                initial={reducedMotion ? false : { y: 16 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: reducedMotion ? 0 : index * 0.06 }}
              >
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 100vw, 33vw" unoptimized />
                <span className="gallery-zoom">View photo <Icon name="arrow" /></span>
              </motion.button>
            ))}
          </div>
        </section>

        <section className="faq-section section">
          <div className="faq-intro">
            <p className="eyebrow">A few helpful answers</p>
            <h2>Good to know before you go.</h2>
            <p>Have another question? Send us a message and we’ll be happy to help.</p>
            <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">
              Ask us on WhatsApp <Icon name="arrow" />
            </a>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div className="faq-item" key={faq.question}>
                  <button
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                  >
                    {faq.question}
                    <span className={isOpen ? "faq-plus is-open" : "faq-plus"} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="faq-answer-wrap"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.35, ease: "easeOut" }}
                      >
                        <p className="faq-answer">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        <section className="appointment-section" id="appointment">
          <div className="appointment-copy">
            <p className="eyebrow">Your next step</p>
            <h2>Let’s find a time that works for you.</h2>
            <p>Share a few details and we’ll open WhatsApp with your message ready to send.</p>
            <div className="appointment-callout">
              <Icon name="whatsapp" />
              <span>No backend, no hassle.<br />Your message goes straight to WhatsApp.</span>
            </div>
          </div>
          <form className="appointment-form" onSubmit={handleAppointment}>
            <div className="form-row">
              <label>
                Your name
                <input name="name" autoComplete="name" placeholder="e.g. Riya Sharma" required />
              </label>
              <label>
                Phone number
                <input name="phone" type="tel" autoComplete="tel" placeholder="+91" required />
              </label>
            </div>
            <label>
              What would you like to discuss?
              <select name="concern" defaultValue="" required>
                <option value="" disabled>Select a topic</option>
                {clinic.treatments.map((treatment) => (
                  <option key={treatment.title}>{treatment.title}</option>
                ))}
                <option>Something else</option>
              </select>
            </label>
            <label>
              Preferred time
              <select name="preferredTime" defaultValue="" required>
                <option value="" disabled>Choose a time of day</option>
                {clinic.preferredTimes.map((time) => <option key={time}>{time}</option>)}
              </select>
            </label>
            <button className="button shine-button form-submit" type="submit">
              Continue on WhatsApp <Icon name="arrow" />
            </button>
            <p className="form-privacy">Please don’t share medical history or sensitive information here.</p>
          </form>
        </section>

        <section className="contact-section section" id="contact">
          <div className="contact-details">
            <p className="eyebrow">Come say hello</p>
            <h2>Easy to find.<br />Easy to reach.</h2>
            <div className="contact-info">
              <div className="contact-info-item">
                <span className="contact-icon"><Icon name="pin" /></span>
                <p><strong>Visit us</strong><br />{clinic.address}</p>
              </div>
              <div className="contact-info-item">
                <span className="contact-icon"><Icon name="clock" /></span>
                <p><strong>Clinic hours</strong><br />{clinic.timings.map((time) => `${time.days}: ${time.hours}`).join(" · ")}</p>
              </div>
              <div className="contact-info-item">
                <span className="contact-icon"><Icon name="phone" /></span>
                <p><strong>Call us</strong><br /><a href={`tel:${clinic.phoneLink}`}>{clinic.phone}</a></p>
              </div>
            </div>
            <a className="button button-outline" href={mapUrl} target="_blank" rel="noreferrer">
              Get directions <Icon name="arrow" />
            </a>
          </div>
          <div className="map-frame">
            <iframe
              title={`Map showing ${clinic.name} in Gurugram`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(clinic.address)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map-label"><span className="map-pin-dot" /> BrightSmile Dental Clinic</div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark"><Icon name="tooth" /></span>
            <span className="brand-name">{clinic.name}</span>
          </a>
          <p>Thoughtful dental care in Gurugram.<br />Here to help you feel at ease.</p>
          <a href={`tel:${clinic.phoneLink}`} className="footer-phone"><Icon name="phone" /> {clinic.phone}</a>
        </div>
        <div className="footer-bottom">
          <span>{clinic.name}. Sample website.</span>
          <a href="#top">Back to top ↑</a>
          <span className="sample-notice">{clinic.sampleNotice}</span>
        </div>
      </footer>

      <div className="floating-actions" aria-label="Quick contact">
        <a className="floating-button floating-call" href={`tel:${clinic.phoneLink}`} aria-label={`Call ${clinic.phone}`}>
          <Icon name="phone" />
        </a>
        <a className="floating-button floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp">
          <Icon name="whatsapp" />
        </a>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Clinic photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
            onClick={() => setLightboxIndex(null)}
          >
            <button className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label="Close photo viewer">
              <Icon name="close" />
            </button>
            <button
              className="lightbox-arrow lightbox-prev"
              aria-label="Previous photo"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + gallery.length) % gallery.length);
              }}
            >
              <Icon name="arrow" />
            </button>
            <div className="lightbox-image" onClick={(event) => event.stopPropagation()}>
              <Image
                src={gallery[lightboxIndex].src}
                alt={gallery[lightboxIndex].alt}
                fill
                sizes="90vw"
                unoptimized
              />
            </div>
            <button
              className="lightbox-arrow lightbox-next"
              aria-label="Next photo"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % gallery.length);
              }}
            >
              <Icon name="arrow" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
