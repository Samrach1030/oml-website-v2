import { useState, useEffect, useRef } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --blue: #007af5;
    --blue-dark: #005fcc;
    --blue-light: #e8f1ff;
    --white: #ffffff;
    --off-white: #f8faff;
    --text-dark: #0d1b2a;
    --text-mid: #3d5166;
    --text-light: #7a92a8;
    --border: #e2eaf3;
    --shadow-sm: 0 2px 8px rgba(0,122,245,0.08);
    --shadow-md: 0 8px 32px rgba(0,122,245,0.12);
    --shadow-lg: 0 24px 64px rgba(0,122,245,0.16);
    --radius: 16px;
    --radius-sm: 10px;
    --font: 'Plus Jakarta Sans', sans-serif;
  }

  body { font-family: var(--font); color: var(--text-dark); background: var(--white); }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 56px; height: 72px;
    transition: background 0.3s, box-shadow 0.3s;
  }
  .nav.scrolled { background: var(--white); box-shadow: 0 2px 20px rgba(0,0,0,0.08); }
  .nav.scrolled .nav-link { color: var(--text-dark); }
  .nav-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; }
  .nav-logo-mark {
    width: 38px; height: 38px; border-radius: 10px; background: var(--blue);
    display: flex; align-items: center; justify-content: center;
    font-weight: 800; font-size: 18px; color: #fff; letter-spacing: -1px;
  }
  .nav-logo-text { font-weight: 700; font-size: 17px; color: var(--white); letter-spacing: -0.3px; }
  .nav.scrolled .nav-logo-text { color: var(--text-dark); }
  .nav-links { display: flex; gap: 32px; list-style: none; }
  .nav-link { font-size: 14px; font-weight: 500; color: var(--white); text-decoration: none; opacity: 0.9; transition: opacity 0.2s; }
  .nav-link:hover, .nav-link.active { opacity: 1; }
  .nav.scrolled .nav-link.active { color: var(--blue); }
  .nav-right { display: flex; align-items: center; gap: 16px; }
  .lang-toggle { display: flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); cursor: pointer; font-size: 12px; font-weight: 600; color: var(--white); transition: all 0.2s; }
  .nav.scrolled .lang-toggle { border-color: var(--border); background: var(--off-white); color: var(--text-dark); }
  .lang-toggle:hover { background: rgba(255,255,255,0.2); }

  /* HERO BANNER */
  .contact-hero {
    height: 380px; position: relative; overflow: hidden;
    display: flex; align-items: center;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background: linear-gradient(135deg, #0a1628 0%, #002d6b 40%, #007af5 100%);
  }
  .hero-geo {
    position: absolute; inset: 0; overflow: hidden;
  }
  .geo-circle {
    position: absolute; border-radius: 50%; border: 1px solid rgba(255,255,255,0.06);
  }
  .hero-content { position: relative; z-index: 2; padding: 0 56px; margin-top: 72px; }
  .breadcrumb { display: flex; align-items: center; gap: 8px; margin-bottom: 20px; }
  .breadcrumb span { font-size: 13px; color: rgba(255,255,255,0.5); }
  .breadcrumb a { font-size: 13px; color: rgba(255,255,255,0.7); text-decoration: none; }
  .breadcrumb a:hover { color: #fff; }
  .hero-title { font-size: 52px; font-weight: 800; color: #fff; letter-spacing: -1.5px; line-height: 1.1; margin-bottom: 16px; }
  .hero-title span { color: rgba(255,255,255,0.4); }
  .hero-subtitle { font-size: 17px; color: rgba(255,255,255,0.7); max-width: 520px; line-height: 1.6; }

  /* QUICK CONTACT STRIP */
  .quick-strip {
    background: var(--blue); display: grid; grid-template-columns: repeat(4, 1fr);
    border-bottom: 1px solid rgba(255,255,255,0.1);
  }
  .quick-item {
    display: flex; align-items: center; gap: 14px; padding: 24px 32px;
    border-right: 1px solid rgba(255,255,255,0.1); cursor: pointer;
    transition: background 0.2s; text-decoration: none;
  }
  .quick-item:last-child { border-right: none; }
  .quick-item:hover { background: rgba(255,255,255,0.08); }
  .quick-icon {
    width: 42px; height: 42px; border-radius: 10px; background: rgba(255,255,255,0.15);
    display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 18px;
  }
  .quick-label { font-size: 11px; font-weight: 600; color: rgba(255,255,255,0.6); text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 3px; }
  .quick-value { font-size: 14px; font-weight: 600; color: #fff; }

  /* MAIN LAYOUT */
  .contact-main { display: grid; grid-template-columns: 1fr 440px; gap: 48px; padding: 80px 56px; max-width: 1280px; margin: 0 auto; }

  /* FORM SIDE */
  .form-section { }
  .section-label { font-size: 12px; font-weight: 700; color: var(--blue); text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 12px; }
  .section-title { font-size: 36px; font-weight: 800; color: var(--text-dark); letter-spacing: -1px; line-height: 1.15; margin-bottom: 12px; }
  .section-desc { font-size: 16px; color: var(--text-mid); line-height: 1.65; margin-bottom: 40px; }

  .contact-form { display: flex; flex-direction: column; gap: 20px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .field { display: flex; flex-direction: column; gap: 7px; }
  .field label { font-size: 13px; font-weight: 600; color: var(--text-mid); }
  .field label span { color: var(--blue); }
  .field input, .field textarea, .field select {
    padding: 14px 16px; border: 1.5px solid var(--border); border-radius: var(--radius-sm);
    font-family: var(--font); font-size: 14px; color: var(--text-dark);
    background: var(--white); transition: border-color 0.2s, box-shadow 0.2s; outline: none;
    width: 100%;
  }
  .field input:focus, .field textarea:focus, .field select:focus {
    border-color: var(--blue); box-shadow: 0 0 0 3px rgba(0,122,245,0.12);
  }
  .field textarea { resize: vertical; min-height: 130px; }
  .field select { appearance: none; cursor: pointer; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%237a92a8' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; }

  .upload-field {
    border: 1.5px dashed var(--border); border-radius: var(--radius-sm);
    padding: 20px; display: flex; align-items: center; gap: 14px;
    cursor: pointer; transition: border-color 0.2s, background 0.2s;
  }
  .upload-field:hover { border-color: var(--blue); background: var(--blue-light); }
  .upload-icon { font-size: 24px; }
  .upload-text { font-size: 13px; color: var(--text-mid); line-height: 1.5; }
  .upload-text strong { color: var(--text-dark); font-weight: 600; }
  .file-name { font-size: 12px; color: var(--blue); margin-top: 6px; font-weight: 500; }

  .form-submit {
    display: flex; align-items: center; gap: 16px; padding-top: 8px;
  }
  .btn-primary {
    padding: 16px 36px; background: var(--blue); color: #fff;
    border: none; border-radius: var(--radius-sm); font-family: var(--font);
    font-size: 15px; font-weight: 700; cursor: pointer;
    transition: all 0.25s; letter-spacing: -0.2px; display: flex; align-items: center; gap: 8px;
  }
  .btn-primary:hover { background: var(--blue-dark); box-shadow: var(--shadow-md); transform: translateY(-1px); }
  .btn-primary:active { transform: translateY(0); }
  .btn-primary.loading { opacity: 0.7; cursor: not-allowed; transform: none; }
  .submit-note { font-size: 12px; color: var(--text-light); line-height: 1.5; }

  .success-msg {
    display: flex; align-items: flex-start; gap: 14px; padding: 20px;
    background: #e8faf0; border: 1.5px solid #4caf82; border-radius: var(--radius-sm);
    animation: fadeUp 0.4s ease;
  }
  .success-icon { font-size: 22px; flex-shrink: 0; margin-top: 1px; }
  .success-text strong { display: block; font-size: 15px; font-weight: 700; color: #1a6b40; margin-bottom: 4px; }
  .success-text span { font-size: 13px; color: #2d8a57; }

  /* INFO SIDE */
  .info-section { display: flex; flex-direction: column; gap: 24px; }

  .info-card {
    background: var(--white); border: 1.5px solid var(--border); border-radius: var(--radius);
    padding: 28px; box-shadow: var(--shadow-sm);
    opacity: 0; transform: translateY(20px); transition: opacity 0.5s, transform 0.5s;
  }
  .info-card.visible { opacity: 1; transform: translateY(0); }
  .info-card-title { font-size: 14px; font-weight: 700; color: var(--text-dark); margin-bottom: 18px; display: flex; align-items: center; gap: 8px; }
  .info-card-title span { font-size: 18px; }

  .contact-detail { display: flex; gap: 12px; margin-bottom: 14px; align-items: flex-start; }
  .contact-detail:last-child { margin-bottom: 0; }
  .cd-icon { font-size: 16px; flex-shrink: 0; width: 32px; height: 32px; border-radius: 8px; background: var(--blue-light); display: flex; align-items: center; justify-content: center; margin-top: 1px; }
  .cd-label { font-size: 11px; font-weight: 600; color: var(--text-light); text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 3px; }
  .cd-value { font-size: 14px; font-weight: 500; color: var(--text-dark); line-height: 1.4; }
  .cd-value a { color: var(--blue); text-decoration: none; }
  .cd-value a:hover { text-decoration: underline; }

  .hours-row { display: flex; justify-content: space-between; align-items: center; padding: 9px 0; border-bottom: 1px solid var(--border); }
  .hours-row:last-child { border-bottom: none; }
  .hours-day { font-size: 13px; color: var(--text-mid); font-weight: 500; }
  .hours-time { font-size: 13px; font-weight: 600; color: var(--text-dark); }
  .hours-badge { font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 20px; }
  .badge-open { background: #e8faf0; color: #1a6b40; }
  .badge-closed { background: #fff0f0; color: #b02020; }

  /* DEPARTMENT DIRECTORY */
  .dept-section { padding: 0 56px 80px; max-width: 1280px; margin: 0 auto; }
  .dept-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 40px; }
  .dept-card {
    border: 1.5px solid var(--border); border-radius: var(--radius); padding: 24px;
    background: var(--white); transition: all 0.25s; cursor: pointer;
    opacity: 0; transform: translateY(16px);
  }
  .dept-card.visible { opacity: 1; transform: translateY(0); }
  .dept-card:hover { border-color: var(--blue); box-shadow: var(--shadow-md); transform: translateY(-3px); }
  .dept-icon { font-size: 28px; margin-bottom: 14px; }
  .dept-name { font-size: 15px; font-weight: 700; color: var(--text-dark); margin-bottom: 6px; }
  .dept-desc { font-size: 13px; color: var(--text-mid); line-height: 1.55; margin-bottom: 14px; }
  .dept-email { font-size: 12px; color: var(--blue); font-weight: 600; text-decoration: none; }
  .dept-email:hover { text-decoration: underline; }

  /* OFFICE LOCATIONS */
  .locations-section { background: var(--off-white); padding: 80px 56px; }
  .locations-inner { max-width: 1280px; margin: 0 auto; }
  .locations-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 40px; }
  .loc-card {
    background: var(--white); border-radius: var(--radius); border: 1.5px solid var(--border);
    padding: 24px; transition: all 0.25s;
    opacity: 0; transform: translateY(16px);
  }
  .loc-card.visible { opacity: 1; transform: translateY(0); }
  .loc-card:hover { box-shadow: var(--shadow-md); transform: translateY(-3px); border-color: var(--blue); }
  .loc-type { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: var(--blue); background: var(--blue-light); padding: 4px 10px; border-radius: 20px; display: inline-block; margin-bottom: 14px; }
  .loc-name { font-size: 16px; font-weight: 700; color: var(--text-dark); margin-bottom: 8px; }
  .loc-addr { font-size: 13px; color: var(--text-mid); line-height: 1.6; margin-bottom: 14px; }
  .loc-dir { font-size: 12px; font-weight: 600; color: var(--blue); text-decoration: none; display: flex; align-items: center; gap: 5px; }
  .loc-dir:hover { text-decoration: underline; }

  /* MAP */
  .map-section { padding: 0 56px 80px; max-width: 1280px; margin: 0 auto; }
  .map-wrapper { border-radius: var(--radius); overflow: hidden; border: 1.5px solid var(--border); box-shadow: var(--shadow-md); margin-top: 40px; position: relative; }
  .map-iframe { width: 100%; height: 420px; border: none; display: block; }
  .map-overlay-btn {
    position: absolute; bottom: 20px; right: 20px;
    background: var(--blue); color: #fff; border: none; border-radius: var(--radius-sm);
    padding: 12px 20px; font-family: var(--font); font-size: 13px; font-weight: 700;
    cursor: pointer; display: flex; align-items: center; gap: 7px; box-shadow: var(--shadow-md);
    transition: all 0.2s;
  }
  .map-overlay-btn:hover { background: var(--blue-dark); transform: translateY(-1px); }

  /* SOCIAL */
  .social-section { background: var(--text-dark); padding: 64px 56px; text-align: center; }
  .social-title { font-size: 28px; font-weight: 800; color: #fff; margin-bottom: 8px; letter-spacing: -0.5px; }
  .social-sub { font-size: 15px; color: rgba(255,255,255,0.5); margin-bottom: 36px; }
  .social-links { display: flex; justify-content: center; gap: 14px; }
  .social-link {
    width: 52px; height: 52px; border-radius: 14px; display: flex; align-items: center; justify-content: center;
    font-size: 20px; text-decoration: none; transition: all 0.2s;
    border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.06);
  }
  .social-link:hover { background: var(--blue); border-color: var(--blue); transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,122,245,0.35); }

  /* FOOTER */
  .footer { background: #07111f; padding: 56px 56px 32px; }
  .footer-inner { max-width: 1280px; margin: 0 auto; }
  .footer-top { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 48px; margin-bottom: 40px; }
  .footer-brand {}
  .footer-logo { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
  .footer-logo-mark { width: 36px; height: 36px; border-radius: 9px; background: var(--blue); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 17px; color: #fff; }
  .footer-logo-text { font-weight: 700; font-size: 16px; color: #fff; }
  .footer-tagline { font-size: 13px; color: rgba(255,255,255,0.4); margin-bottom: 20px; line-height: 1.6; max-width: 280px; }
  .footer-social { display: flex; gap: 10px; }
  .footer-social-link { width: 34px; height: 34px; border-radius: 8px; background: rgba(255,255,255,0.07); display: flex; align-items: center; justify-content: center; font-size: 14px; text-decoration: none; transition: all 0.2s; }
  .footer-social-link:hover { background: var(--blue); }
  .footer-col-title { font-size: 12px; font-weight: 700; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 16px; }
  .footer-links { list-style: none; display: flex; flex-direction: column; gap: 10px; }
  .footer-links li a { font-size: 13px; color: rgba(255,255,255,0.55); text-decoration: none; transition: color 0.2s; }
  .footer-links li a:hover { color: #fff; }
  .footer-bottom { border-top: 1px solid rgba(255,255,255,0.07); padding-top: 24px; display: flex; justify-content: space-between; align-items: center; }
  .footer-copy { font-size: 12px; color: rgba(255,255,255,0.3); }
  .footer-bottom-links { display: flex; gap: 20px; }
  .footer-bottom-links a { font-size: 12px; color: rgba(255,255,255,0.3); text-decoration: none; transition: color 0.2s; }
  .footer-bottom-links a:hover { color: rgba(255,255,255,0.7); }

  /* ANIMATIONS */
  @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  .fade-up { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .fade-up.visible { opacity: 1; transform: translateY(0); }

  /* RESPONSIVE */
  @media (max-width: 1024px) {
    .contact-main { grid-template-columns: 1fr; padding: 60px 32px; }
    .dept-grid { grid-template-columns: repeat(2, 1fr); }
    .locations-grid { grid-template-columns: repeat(2, 1fr); }
    .quick-strip { grid-template-columns: repeat(2, 1fr); }
    .footer-top { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 768px) {
    .nav { padding: 0 20px; }
    .nav-links { display: none; }
    .contact-hero { height: 320px; }
    .hero-title { font-size: 36px; }
    .contact-main, .dept-section, .map-section { padding: 48px 20px; }
    .locations-section { padding: 48px 20px; }
    .dept-grid, .locations-grid { grid-template-columns: 1fr; }
    .quick-strip { grid-template-columns: 1fr 1fr; }
    .quick-item { padding: 18px 16px; }
    .form-row { grid-template-columns: 1fr; }
    .social-section { padding: 48px 20px; }
    .footer { padding: 40px 20px 24px; }
    .footer-top { grid-template-columns: 1fr; gap: 32px; }
    .footer-bottom { flex-direction: column; gap: 12px; text-align: center; }
    .section-title { font-size: 28px; }
  }
`;

const departments = [
  { icon: "💬", name: "General Inquiry", desc: "General questions about OML, our business ecosystem, or partnership opportunities.", email: "info@oml.com.kh" },
  { icon: "👥", name: "Human Resources", desc: "Career openings, applications, internships, and employee-related inquiries.", email: "hr@oml.com.kh" },
  { icon: "🤝", name: "Sales & Partnerships", desc: "B2B collaboration, distribution partnerships, and new business proposals.", email: "sales@oml.com.kh" },
  { icon: "🚚", name: "Logistics", desc: "Supply chain, delivery coordination, and warehouse-related questions.", email: "logistics@oml.com.kh" },
  { icon: "📰", name: "Media & Press", desc: "Press inquiries, media coverage requests, and official statements.", email: "media@oml.com.kh" },
  { icon: "🔧", name: "Technical Support", desc: "Website issues, system support, and IT-related assistance.", email: "tech@oml.com.kh" },
];

const offices = [
  { type: "Headquarters", name: "OML Head Office", addr: "Phnom Penh, Cambodia" },
  { type: "Branch Office", name: "One More Restaurant", addr: "Phnom Penh, Cambodia" },
  { type: "Factory", name: "Vital Premium Water Plant", addr: "Kandal Province, Cambodia" },
  { type: "Factory", name: "One More Kitchen Facility", addr: "Phnom Penh, Cambodia" },
  { type: "Logistics Center", name: "One Fraternity Hub", addr: "Phnom Penh, Cambodia" },
  { type: "Factory", name: "Mee Chiet Production", addr: "Phnom Penh, Cambodia" },
];

function useScrollReveal(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
}

function AnimCard({ children, className, delay = 0 }) {
  const ref = useRef(null);
  const visible = useScrollReveal(ref);
  return (
    <div ref={ref} className={`${className} ${visible ? "visible" : ""}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function ContactPage() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ fullName: "", email: "", phone: "", subject: "", department: "", message: "" });
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleChange = (e) => setFormData(p => ({ ...p, [e.target.name]: e.target.value }));
  const handleFile = (e) => { if (e.target.files[0]) setFileName(e.target.files[0].name); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    setSuccess(true);
  };

  const today = new Date();
  const hour = today.getHours();
  const isOpenNow = hour >= 8 && hour < 18 && today.getDay() > 0 && today.getDay() < 6;

  return (
    <>
      <style>{style}</style>

      {/* NAV */}
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <a href="#" className="nav-logo">
          <div className="nav-logo-mark">O</div>
          <span className="nav-logo-text">One More Ltd</span>
        </a>
        <ul className="nav-links">
          {["Home", "About Us", "Our Companies", "Gallery", "Careers", "News", "Contact"].map(l => (
            <li key={l}><a href="#" className={`nav-link ${l === "Contact" ? "active" : ""}`}>{l}</a></li>
          ))}
        </ul>
        <div className="nav-right">
          <button className="lang-toggle">🇬🇧 EN</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="contact-hero">
        <div className="hero-bg" />
        <div className="hero-geo">
          <div className="geo-circle" style={{ width: 600, height: 600, top: -200, right: -150 }} />
          <div className="geo-circle" style={{ width: 350, height: 350, bottom: -120, right: 200 }} />
          <div className="geo-circle" style={{ width: 180, height: 180, top: 60, right: 360 }} />
        </div>
        <div className="hero-content">
          <div className="breadcrumb">
            <a href="#">Home</a>
            <span>/</span>
            <span>Contact</span>
          </div>
          <h1 className="hero-title">Get in <span>Touch</span></h1>
          <p className="hero-subtitle">We're ready to explore how OML can support your business goals. Reach out to the right team and let's start a conversation.</p>
        </div>
      </section>

      {/* QUICK STRIP */}
      <div className="quick-strip">
        <a className="quick-item" href="tel:+85512345678">
          <div className="quick-icon">📞</div>
          <div>
            <div className="quick-label">Phone</div>
            <div className="quick-value">+855 XX XXX XXXX</div>
          </div>
        </a>
        <a className="quick-item" href="mailto:info@oml.com.kh">
          <div className="quick-icon">✉️</div>
          <div>
            <div className="quick-label">Email</div>
            <div className="quick-value">info@oml.com.kh</div>
          </div>
        </a>
        <div className="quick-item">
          <div className="quick-icon">📍</div>
          <div>
            <div className="quick-label">HQ Location</div>
            <div className="quick-value">Phnom Penh, Cambodia</div>
          </div>
        </div>
        <div className="quick-item">
          <div className="quick-icon">🕐</div>
          <div>
            <div className="quick-label">Working Hours</div>
            <div className="quick-value">Mon–Sat · 8AM–6PM</div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="contact-main">
        {/* FORM */}
        <div className="form-section">
          <div className="section-label">Send a Message</div>
          <h2 className="section-title">How can we help you?</h2>
          <p className="section-desc">Fill in the form below and our team will get back to you within one business day. For urgent matters, please call us directly.</p>

          {success ? (
            <div className="success-msg">
              <span className="success-icon">✅</span>
              <div className="success-text">
                <strong>Message sent successfully!</strong>
                <span>Thank you for reaching out. Our team will review your inquiry and respond within one business day.</span>
              </div>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <label>Full Name <span>*</span></label>
                  <input name="fullName" type="text" placeholder="e.g. Sok Dara" value={formData.fullName} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label>Email Address <span>*</span></label>
                  <input name="email" type="email" placeholder="you@company.com" value={formData.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-row">
                <div className="field">
                  <label>Phone Number</label>
                  <input name="phone" type="tel" placeholder="+855 XX XXX XXXX" value={formData.phone} onChange={handleChange} />
                </div>
                <div className="field">
                  <label>Department <span>*</span></label>
                  <select name="department" value={formData.department} onChange={handleChange} required>
                    <option value="">Select department…</option>
                    {departments.map(d => <option key={d.name} value={d.name}>{d.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="field">
                <label>Subject <span>*</span></label>
                <input name="subject" type="text" placeholder="Brief subject of your inquiry" value={formData.subject} onChange={handleChange} required />
              </div>
              <div className="field">
                <label>Message <span>*</span></label>
                <textarea name="message" placeholder="Describe your inquiry in detail…" value={formData.message} onChange={handleChange} required />
              </div>
              <div className="field">
                <label>Attachment <span style={{ color: "var(--text-light)", fontWeight: 400 }}>(optional)</span></label>
                <label className="upload-field" htmlFor="file-upload">
                  <span className="upload-icon">📎</span>
                  <div className="upload-text">
                    <strong>Click to attach a file</strong><br />
                    PDF, DOCX, JPG, PNG — max 10MB
                    {fileName && <div className="file-name">📄 {fileName}</div>}
                  </div>
                </label>
                <input id="file-upload" type="file" style={{ display: "none" }} onChange={handleFile} accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" />
              </div>
              <div className="form-submit">
                <button type="submit" className={`btn-primary ${loading ? "loading" : ""}`} disabled={loading}>
                  {loading ? "⏳ Sending…" : "Send Message →"}
                </button>
                <p className="submit-note">By submitting, you agree to our<br />Privacy Policy and Terms of Use.</p>
              </div>
            </form>
          )}
        </div>

        {/* INFO CARDS */}
        <div className="info-section">
          <AnimCard className="info-card" delay={0}>
            <div className="info-card-title"><span>🏢</span> Company Information</div>
            <div className="contact-detail">
              <div className="cd-icon">📍</div>
              <div>
                <div className="cd-label">Headquarters</div>
                <div className="cd-value">Phnom Penh, Kingdom of Cambodia</div>
              </div>
            </div>
            <div className="contact-detail">
              <div className="cd-icon">📞</div>
              <div>
                <div className="cd-label">Phone</div>
                <div className="cd-value"><a href="tel:+85512345678">+855 XX XXX XXXX</a></div>
              </div>
            </div>
            <div className="contact-detail">
              <div className="cd-icon">✉️</div>
              <div>
                <div className="cd-label">Email</div>
                <div className="cd-value"><a href="mailto:info@oml.com.kh">info@oml.com.kh</a></div>
              </div>
            </div>
          </AnimCard>

          <AnimCard className="info-card" delay={80}>
            <div className="info-card-title"><span>🕐</span> Working Hours</div>
            <div className="hours-row">
              <span className="hours-day">Monday – Friday</span>
              <span className="hours-time">8:00 AM – 6:00 PM</span>
            </div>
            <div className="hours-row">
              <span className="hours-day">Saturday</span>
              <span className="hours-time">8:00 AM – 12:00 PM</span>
            </div>
            <div className="hours-row">
              <span className="hours-day">Sunday</span>
              <span className="hours-time">Closed</span>
            </div>
            <div className="hours-row" style={{ paddingTop: 14, border: "none" }}>
              <span className="hours-day" style={{ fontSize: 13, color: "var(--text-light)" }}>Current Status</span>
              <span className={`hours-badge ${isOpenNow ? "badge-open" : "badge-closed"}`}>{isOpenNow ? "Open Now" : "Closed"}</span>
            </div>
          </AnimCard>

          <AnimCard className="info-card" delay={160}>
            <div className="info-card-title"><span>📱</span> Connect With Us</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { icon: "📘", label: "Facebook", val: "One More Ltd Cambodia" },
                { icon: "💼", label: "LinkedIn", val: "One More Ltd" },
                { icon: "✈️", label: "Telegram", val: "@OMLCambodia" },
                { icon: "📸", label: "Instagram", val: "@onemoreltd" },
              ].map(s => (
                <div key={s.label} className="contact-detail">
                  <div className="cd-icon">{s.icon}</div>
                  <div>
                    <div className="cd-label">{s.label}</div>
                    <div className="cd-value">{s.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </AnimCard>
        </div>
      </div>

      {/* DEPARTMENT DIRECTORY */}
      <section className="dept-section">
        <div className="fade-up section-label" ref={useRef(null)} style={{ opacity: 1, transform: "none" }}>Department Directory</div>
        <h2 className="section-title fade-up" style={{ opacity: 1, transform: "none" }}>Reach the right team</h2>
        <p className="section-desc fade-up" style={{ opacity: 1, transform: "none", maxWidth: 560 }}>Not sure who to contact? Use this directory to route your message to the most relevant department at OML.</p>
        <div className="dept-grid">
          {departments.map((d, i) => (
            <AnimCard key={d.name} className="dept-card" delay={i * 60}>
              <div className="dept-icon">{d.icon}</div>
              <div className="dept-name">{d.name}</div>
              <div className="dept-desc">{d.desc}</div>
              <a className="dept-email" href={`mailto:${d.email}`}>{d.email}</a>
            </AnimCard>
          ))}
        </div>
      </section>

      {/* OFFICE LOCATIONS */}
      <section className="locations-section">
        <div className="locations-inner">
          <div className="section-label">Our Presence</div>
          <h2 className="section-title">Office Locations</h2>
          <p className="section-desc" style={{ maxWidth: 520 }}>OML operates across multiple sites in Cambodia — from our Phnom Penh headquarters to production facilities and regional offices.</p>
          <div className="locations-grid">
            {offices.map((o, i) => (
              <AnimCard key={o.name} className="loc-card" delay={i * 60}>
                <div className="loc-type">{o.type}</div>
                <div className="loc-name">{o.name}</div>
                <div className="loc-addr">📍 {o.addr}</div>
                <a className="loc-dir" href="https://maps.google.com" target="_blank" rel="noopener noreferrer">Get Directions →</a>
              </AnimCard>
            ))}
          </div>
        </div>
      </section>

      {/* MAP */}
      <div className="map-section">
        <div className="section-label">Find Us</div>
        <h2 className="section-title">Interactive Map</h2>
        <div className="map-wrapper">
          <iframe
            className="map-iframe"
            title="OML HQ Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125019.30428116946!2d104.82138455!3d11.5563738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109513dc76a6be3%3A0x9c010ee85ab525bb!2sPhnom%20Penh!5e0!3m2!1sen!2skh!4v1700000000000"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <button className="map-overlay-btn" onClick={() => window.open("https://maps.google.com/?q=Phnom+Penh+Cambodia", "_blank")}>
            📍 Open in Google Maps
          </button>
        </div>
      </div>

      {/* SOCIAL */}
      <section className="social-section">
        <h2 className="social-title">Follow Our Journey</h2>
        <p className="social-sub">Stay updated with OML's latest news, projects, and milestones.</p>
        <div className="social-links">
          {[
            { icon: "📘", label: "Facebook" },
            { icon: "💼", label: "LinkedIn" },
            { icon: "✈️", label: "Telegram" },
            { icon: "📸", label: "Instagram" },
            { icon: "▶️", label: "YouTube" },
          ].map(s => (
            <a key={s.label} className="social-link" href="#" title={s.label}>{s.icon}</a>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="footer-logo-mark">O</div>
                <span className="footer-logo-text">One More Ltd</span>
              </div>
              <p className="footer-tagline">Improving Life Quality — Cambodia's trusted partner across food & beverage, manufacturing, distribution, and hospitality.</p>
              <div className="footer-social">
                {["📘","💼","✈️","📸","▶️"].map((i,idx) => <a key={idx} className="footer-social-link" href="#">{i}</a>)}
              </div>
            </div>
            <div>
              <div className="footer-col-title">Quick Links</div>
              <ul className="footer-links">
                {["Home","About Us","Our Companies","Gallery","News & Media","Careers","Contact"].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="footer-col-title">Contact</div>
              <ul className="footer-links">
                <li><a href="#">📍 Phnom Penh, Cambodia</a></li>
                <li><a href="tel:+85512345678">📞 +855 XX XXX XXXX</a></li>
                <li><a href="mailto:info@oml.com.kh">✉️ info@oml.com.kh</a></li>
                <li><a href="#">🕐 Mon–Sat · 8AM–6PM</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span className="footer-copy">© {new Date().getFullYear()} One More Ltd. All rights reserved.</span>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
              <a href="#">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
