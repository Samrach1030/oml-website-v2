import { useState, useEffect, useRef } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --blue: #007af5;
    --blue-dark: #005fcc;
    --blue-light: #e8f1ff;
    --blue-mid: #c8deff;
    --white: #ffffff;
    --off-white: #f7f9fc;
    --ink: #0b1929;
    --ink-mid: #344a61;
    --ink-light: #6b8299;
    --border: #e0e9f4;
    --shadow-sm: 0 2px 10px rgba(0,30,80,0.06);
    --shadow-md: 0 8px 32px rgba(0,30,80,0.10);
    --shadow-lg: 0 20px 60px rgba(0,30,80,0.14);
    --radius: 16px;
    --radius-sm: 10px;
    --font-body: 'Plus Jakarta Sans', sans-serif;
    --font-display: 'Playfair Display', serif;
  }

  html { scroll-behavior: smooth; }
  body { font-family: var(--font-body); color: var(--ink); background: var(--white); }

  /* ─── NAV ─────────────────────────────────────── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 200;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 56px; height: 72px;
    transition: background 0.35s, box-shadow 0.35s;
  }
  .nav.scrolled { background: var(--white); box-shadow: 0 2px 20px rgba(0,0,0,0.07); }
  .nav-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; }
  .nav-logo-mark { width: 38px; height: 38px; border-radius: 10px; background: var(--blue); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 18px; color: #fff; }
  .nav-logo-text { font-weight: 700; font-size: 17px; color: var(--white); transition: color 0.35s; }
  .nav.scrolled .nav-logo-text { color: var(--ink); }
  .nav-links { display: flex; gap: 32px; list-style: none; }
  .nav-link { font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.88); text-decoration: none; transition: color 0.2s, opacity 0.2s; }
  .nav-link:hover { color: #fff; }
  .nav-link.active { color: #fff; font-weight: 700; }
  .nav.scrolled .nav-link { color: var(--ink-mid); }
  .nav.scrolled .nav-link:hover { color: var(--blue); }
  .nav.scrolled .nav-link.active { color: var(--blue); }
  .lang-toggle { display: flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); cursor: pointer; font-size: 12px; font-weight: 600; color: var(--white); font-family: var(--font-body); transition: all 0.2s; }
  .nav.scrolled .lang-toggle { border-color: var(--border); background: var(--off-white); color: var(--ink); }

  /* ─── HERO ─────────────────────────────────────── */
  .hero {
    min-height: 420px; position: relative; overflow: hidden;
    display: flex; align-items: flex-end; padding-bottom: 60px;
    background: linear-gradient(135deg, #060f1c 0%, #0a1e40 50%, #0048a8 100%);
  }
  .hero-noise {
    position: absolute; inset: 0; opacity: 0.03;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }
  .hero-lines {
    position: absolute; inset: 0; overflow: hidden;
  }
  .h-line {
    position: absolute; background: rgba(255,255,255,0.04);
    animation: drift 12s ease-in-out infinite alternate;
  }
  @keyframes drift { from { transform: translateX(-20px); } to { transform: translateX(20px); } }
  .hero-content { position: relative; z-index: 2; padding: 0 56px; width: 100%; margin-top: 72px; }
  .breadcrumb { display: flex; align-items: center; gap: 8px; margin-bottom: 24px; }
  .breadcrumb a { font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; transition: color 0.2s; }
  .breadcrumb a:hover { color: #fff; }
  .breadcrumb span { font-size: 13px; color: rgba(255,255,255,0.3); }
  .hero-eyebrow { font-size: 12px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--blue); margin-bottom: 14px; }
  .hero-title {
    font-family: var(--font-display); font-size: 58px; font-weight: 800; color: #fff;
    letter-spacing: -1px; line-height: 1.05; margin-bottom: 18px;
  }
  .hero-title em { font-style: italic; color: rgba(255,255,255,0.45); }
  .hero-subtitle { font-size: 17px; color: rgba(255,255,255,0.6); max-width: 560px; line-height: 1.65; }
  .hero-stats { display: flex; gap: 40px; margin-top: 36px; }
  .hero-stat-num { font-size: 28px; font-weight: 800; color: #fff; letter-spacing: -0.5px; }
  .hero-stat-label { font-size: 12px; color: rgba(255,255,255,0.45); font-weight: 500; margin-top: 2px; }

  /* ─── FEATURED ──────────────────────────────────── */
  .featured-section { padding: 72px 56px 0; max-width: 1280px; margin: 0 auto; }
  .section-label { font-size: 11px; font-weight: 700; color: var(--blue); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 10px; }
  .section-title { font-family: var(--font-display); font-size: 38px; font-weight: 800; color: var(--ink); letter-spacing: -0.8px; line-height: 1.15; margin-bottom: 8px; }
  .section-title em { font-style: italic; color: var(--blue); }
  .section-desc { font-size: 15px; color: var(--ink-light); line-height: 1.65; max-width: 520px; margin-bottom: 40px; }

  .featured-card {
    display: grid; grid-template-columns: 1fr 420px; border-radius: 20px; overflow: hidden;
    border: 1.5px solid var(--border); box-shadow: var(--shadow-lg);
    background: var(--white); cursor: pointer; transition: transform 0.3s, box-shadow 0.3s;
    opacity: 0; transform: translateY(24px); transition: opacity 0.6s, transform 0.6s, box-shadow 0.3s;
  }
  .featured-card.visible { opacity: 1; transform: translateY(0); }
  .featured-card:hover { box-shadow: 0 32px 80px rgba(0,30,80,0.18); transform: translateY(-4px); }
  .featured-visual {
    position: relative; overflow: hidden; min-height: 420px;
    background: linear-gradient(145deg, #0a1e40, #003d99);
    display: flex; align-items: center; justify-content: center;
  }
  .featured-geo { position: absolute; inset: 0; }
  .geo-shape {
    position: absolute; border-radius: 50%;
    background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06);
  }
  .featured-tag {
    position: absolute; top: 24px; left: 24px;
    background: var(--blue); color: #fff; font-size: 11px; font-weight: 700;
    letter-spacing: 1px; text-transform: uppercase; padding: 6px 14px; border-radius: 20px;
  }
  .featured-icon { font-size: 72px; opacity: 0.15; position: relative; z-index: 1; }
  .featured-body { padding: 48px 44px; display: flex; flex-direction: column; justify-content: center; }
  .news-meta { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; }
  .news-cat { font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: var(--blue); background: var(--blue-light); padding: 4px 10px; border-radius: 20px; }
  .news-date { font-size: 12px; color: var(--ink-light); font-weight: 500; }
  .featured-headline { font-family: var(--font-display); font-size: 30px; font-weight: 800; color: var(--ink); line-height: 1.25; letter-spacing: -0.4px; margin-bottom: 16px; }
  .featured-excerpt { font-size: 15px; color: var(--ink-mid); line-height: 1.7; margin-bottom: 28px; }
  .read-more { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; color: var(--blue); text-decoration: none; transition: gap 0.2s; }
  .read-more:hover { gap: 12px; }
  .author-row { display: flex; align-items: center; gap: 10px; margin-top: 28px; padding-top: 24px; border-top: 1px solid var(--border); }
  .author-avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--blue-light); display: flex; align-items: center; justify-content: center; font-size: 16px; }
  .author-name { font-size: 13px; font-weight: 600; color: var(--ink); }
  .author-role { font-size: 11px; color: var(--ink-light); margin-top: 1px; }

  /* ─── FILTERS ─────────────────────────────────── */
  .filters-bar { padding: 56px 56px 0; max-width: 1280px; margin: 0 auto; }
  .filters-top { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; margin-bottom: 20px; }
  .search-wrap { position: relative; flex: 1; max-width: 340px; }
  .search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 15px; pointer-events: none; }
  .search-input {
    width: 100%; padding: 12px 16px 12px 40px;
    border: 1.5px solid var(--border); border-radius: var(--radius-sm);
    font-family: var(--font-body); font-size: 14px; color: var(--ink);
    background: var(--white); outline: none; transition: border-color 0.2s, box-shadow 0.2s;
  }
  .search-input:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(0,122,245,0.1); }
  .filters-right { display: flex; gap: 10px; }
  .filter-select {
    padding: 11px 36px 11px 14px; border: 1.5px solid var(--border); border-radius: var(--radius-sm);
    font-family: var(--font-body); font-size: 13px; color: var(--ink); background: var(--white);
    cursor: pointer; outline: none; appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='7'%3E%3Cpath d='M1 1l4.5 4.5L10 1' stroke='%236b8299' stroke-width='1.5' stroke-linecap='round' fill='none'/%3E%3C/svg%3E");
    background-repeat: no-repeat; background-position: right 12px center;
    transition: border-color 0.2s;
  }
  .filter-select:focus { border-color: var(--blue); }

  .cat-tabs { display: flex; gap: 8px; flex-wrap: wrap; padding-bottom: 4px; }
  .cat-tab {
    padding: 8px 18px; border-radius: 30px; font-size: 13px; font-weight: 600;
    border: 1.5px solid var(--border); background: var(--white); color: var(--ink-mid);
    cursor: pointer; transition: all 0.2s; white-space: nowrap;
  }
  .cat-tab:hover { border-color: var(--blue); color: var(--blue); }
  .cat-tab.active { background: var(--blue); border-color: var(--blue); color: #fff; }

  /* ─── NEWS GRID ─────────────────────────────────── */
  .news-grid-section { padding: 48px 56px 80px; max-width: 1280px; margin: 0 auto; }
  .news-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .news-card {
    border-radius: var(--radius); border: 1.5px solid var(--border);
    background: var(--white); overflow: hidden; cursor: pointer;
    transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
    opacity: 0; transform: translateY(20px);
    display: flex; flex-direction: column;
  }
  .news-card.visible { opacity: 1; transform: translateY(0); }
  .news-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-md); border-color: var(--blue); }
  .card-visual {
    height: 190px; position: relative; overflow: hidden;
    display: flex; align-items: center; justify-content: center;
  }
  .card-visual-inner { position: absolute; inset: 0; }
  .card-tag { position: absolute; top: 14px; left: 14px; background: rgba(0,0,0,0.55); backdrop-filter: blur(6px); color: #fff; font-size: 10px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 4px 10px; border-radius: 20px; z-index: 2; }
  .card-visual-icon { font-size: 48px; opacity: 0.18; position: relative; z-index: 1; }
  .card-body { padding: 22px 22px 20px; display: flex; flex-direction: column; flex: 1; }
  .card-meta { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
  .card-cat { font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: var(--blue); }
  .card-dot { width: 3px; height: 3px; border-radius: 50%; background: var(--border); }
  .card-date { font-size: 11px; color: var(--ink-light); }
  .card-headline { font-family: var(--font-display); font-size: 18px; font-weight: 700; color: var(--ink); line-height: 1.35; margin-bottom: 10px; letter-spacing: -0.2px; }
  .card-excerpt { font-size: 13px; color: var(--ink-light); line-height: 1.65; flex: 1; margin-bottom: 18px; }
  .card-footer { display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid var(--border); }
  .card-read { font-size: 12px; font-weight: 700; color: var(--blue); text-decoration: none; display: flex; align-items: center; gap: 5px; transition: gap 0.2s; }
  .card-read:hover { gap: 8px; }
  .card-mins { font-size: 11px; color: var(--ink-light); display: flex; align-items: center; gap: 4px; }

  /* no results */
  .no-results { grid-column: 1/-1; text-align: center; padding: 60px 20px; }
  .no-results-icon { font-size: 48px; margin-bottom: 16px; }
  .no-results h3 { font-size: 20px; font-weight: 700; color: var(--ink); margin-bottom: 8px; }
  .no-results p { font-size: 14px; color: var(--ink-light); }

  /* ─── MEDIA GALLERY ─────────────────────────────── */
  .gallery-section { background: var(--ink); padding: 80px 56px; }
  .gallery-inner { max-width: 1280px; margin: 0 auto; }
  .gallery-header { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 36px; }
  .gallery-section .section-label { color: rgba(0,122,245,0.8); }
  .gallery-section .section-title { color: #fff; }
  .gallery-section .section-title em { color: rgba(255,255,255,0.35); }
  .gallery-view-all { font-size: 13px; font-weight: 700; color: rgba(255,255,255,0.5); text-decoration: none; display: flex; align-items: center; gap: 6px; transition: color 0.2s; }
  .gallery-view-all:hover { color: #fff; }
  .gallery-grid { display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: 200px 200px; gap: 12px; }
  .gallery-item {
    border-radius: 12px; overflow: hidden; position: relative; cursor: pointer;
    transition: transform 0.25s, box-shadow 0.25s;
    opacity: 0; transform: scale(0.96);
  }
  .gallery-item.visible { opacity: 1; transform: scale(1); }
  .gallery-item:hover { transform: scale(1.03); box-shadow: 0 16px 40px rgba(0,0,0,0.5); z-index: 2; }
  .gallery-item:first-child { grid-column: span 2; grid-row: span 2; }
  .gallery-item:nth-child(2) { grid-column: span 1; }
  .gallery-bg { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
  .gallery-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%); opacity: 0; transition: opacity 0.25s; }
  .gallery-item:hover .gallery-overlay { opacity: 1; }
  .gallery-label { position: absolute; bottom: 0; left: 0; right: 0; padding: 16px; color: #fff; font-size: 13px; font-weight: 600; transform: translateY(6px); opacity: 0; transition: all 0.25s; }
  .gallery-item:hover .gallery-label { transform: translateY(0); opacity: 1; }
  .gallery-icon { font-size: 36px; opacity: 0.2; }
  .gallery-item:first-child .gallery-icon { font-size: 64px; }

  /* ─── CTA ──────────────────────────────────────── */
  .cta-section { padding: 80px 56px; text-align: center; background: var(--off-white); }
  .cta-inner { max-width: 640px; margin: 0 auto; }
  .cta-title { font-family: var(--font-display); font-size: 42px; font-weight: 800; color: var(--ink); letter-spacing: -0.8px; line-height: 1.15; margin-bottom: 16px; }
  .cta-title em { font-style: italic; color: var(--blue); }
  .cta-desc { font-size: 16px; color: var(--ink-light); line-height: 1.65; margin-bottom: 32px; }
  .cta-buttons { display: flex; align-items: center; justify-content: center; gap: 14px; }
  .btn-primary { padding: 15px 32px; background: var(--blue); color: #fff; border: none; border-radius: var(--radius-sm); font-family: var(--font-body); font-size: 14px; font-weight: 700; cursor: pointer; transition: all 0.25s; text-decoration: none; display: inline-flex; align-items: center; gap: 7px; }
  .btn-primary:hover { background: var(--blue-dark); box-shadow: var(--shadow-md); transform: translateY(-2px); }
  .btn-outline { padding: 14px 32px; background: transparent; color: var(--blue); border: 1.5px solid var(--blue); border-radius: var(--radius-sm); font-family: var(--font-body); font-size: 14px; font-weight: 700; cursor: pointer; transition: all 0.25s; text-decoration: none; }
  .btn-outline:hover { background: var(--blue-light); transform: translateY(-2px); }

  /* ─── FOOTER ────────────────────────────────────── */
  .footer { background: #07111f; padding: 56px 56px 32px; }
  .footer-inner { max-width: 1280px; margin: 0 auto; }
  .footer-top { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 48px; margin-bottom: 40px; }
  .footer-logo { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
  .footer-logo-mark { width: 36px; height: 36px; border-radius: 9px; background: var(--blue); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 17px; color: #fff; }
  .footer-logo-text { font-weight: 700; font-size: 16px; color: #fff; }
  .footer-tagline { font-size: 13px; color: rgba(255,255,255,0.35); margin-bottom: 20px; line-height: 1.65; max-width: 280px; }
  .footer-social { display: flex; gap: 10px; }
  .footer-social-link { width: 34px; height: 34px; border-radius: 8px; background: rgba(255,255,255,0.07); display: flex; align-items: center; justify-content: center; font-size: 14px; text-decoration: none; transition: background 0.2s; }
  .footer-social-link:hover { background: var(--blue); }
  .footer-col-title { font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 1.2px; margin-bottom: 16px; }
  .footer-links { list-style: none; display: flex; flex-direction: column; gap: 10px; }
  .footer-links li a { font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; transition: color 0.2s; }
  .footer-links li a:hover { color: #fff; }
  .footer-bottom { border-top: 1px solid rgba(255,255,255,0.07); padding-top: 24px; display: flex; justify-content: space-between; align-items: center; }
  .footer-copy { font-size: 12px; color: rgba(255,255,255,0.25); }
  .footer-bottom-links { display: flex; gap: 20px; }
  .footer-bottom-links a { font-size: 12px; color: rgba(255,255,255,0.25); text-decoration: none; transition: color 0.2s; }
  .footer-bottom-links a:hover { color: rgba(255,255,255,0.6); }

  /* ─── RESPONSIVE ─────────────────────────────────── */
  @media (max-width: 1024px) {
    .featured-card { grid-template-columns: 1fr; }
    .featured-visual { min-height: 260px; }
    .news-grid { grid-template-columns: repeat(2, 1fr); }
    .gallery-grid { grid-template-columns: repeat(2, 1fr); grid-template-rows: auto; }
    .gallery-item:first-child { grid-column: span 2; }
    .footer-top { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 768px) {
    .nav { padding: 0 20px; }
    .nav-links { display: none; }
    .hero { min-height: 360px; padding-bottom: 48px; }
    .hero-content, .featured-section, .filters-bar, .news-grid-section, .cta-section { padding-left: 20px; padding-right: 20px; }
    .hero-title { font-size: 38px; }
    .hero-stats { gap: 24px; }
    .news-grid { grid-template-columns: 1fr; }
    .gallery-section { padding: 60px 20px; }
    .gallery-grid { grid-template-columns: 1fr 1fr; }
    .gallery-item:first-child { grid-column: span 2; }
    .cta-buttons { flex-direction: column; align-items: stretch; }
    .filters-top { flex-direction: column; align-items: stretch; }
    .search-wrap { max-width: 100%; }
    .footer { padding: 40px 20px 24px; }
    .footer-top { grid-template-columns: 1fr; gap: 32px; }
    .footer-bottom { flex-direction: column; gap: 12px; }
    .section-title { font-size: 30px; }
  }
`;

/* ── DATA ──────────────────────────────────────────────── */
const CATEGORIES = ["All", "Corporate News", "Events", "Partnerships", "Projects", "Careers", "Sustainability", "Media Coverage"];

const NEWS = [
  {
    id: 1, category: "Corporate News", date: "June 5, 2026", headline: "One More Ltd Announces Strategic Expansion Across Southeast Asia",
    excerpt: "OML confirms plans to extend its distribution network into Vietnam and Thailand, targeting key FMCG segments with Vital Premium Water and Mee Chiet product lines.",
    mins: 4, icon: "🌏",
    gradient: "linear-gradient(135deg, #0a1e40 0%, #003d99 100%)",
    featured: true,
    author: "OML Communications", authorRole: "Corporate Affairs"
  },
  {
    id: 2, category: "Partnerships", date: "May 28, 2026", headline: "OML and Leading Cambodian Retailer Sign Multi-Year Distribution Agreement",
    excerpt: "One Fraternity Ltd secures a landmark partnership expanding retail reach to over 400 outlets nationwide.",
    mins: 3, icon: "🤝",
    gradient: "linear-gradient(135deg, #1a3a6b 0%, #2a5aab 100%)",
  },
  {
    id: 3, category: "Events", date: "May 20, 2026", headline: "One More Restaurant Opens New Flagship Location in BKK1",
    excerpt: "The new flagship brings an elevated dining concept to Phnom Penh's most vibrant commercial district, with a menu celebrating Cambodian culinary heritage.",
    mins: 5, icon: "🍽️",
    gradient: "linear-gradient(135deg, #2d4a1e 0%, #4a7a32 100%)",
  },
  {
    id: 4, category: "Sustainability", date: "May 15, 2026", headline: "Vital Premium Water Launches Eco-Packaging Initiative",
    excerpt: "A new production line reduces single-use plastic by 40%, reinforcing OML's commitment to sustainable manufacturing practices across Cambodia.",
    mins: 3, icon: "🌱",
    gradient: "linear-gradient(135deg, #0f3d2e 0%, #1a7a5e 100%)",
  },
  {
    id: 5, category: "Careers", date: "May 8, 2026", headline: "OML Opens 2026 Graduate Recruitment Program — 50 Positions Available",
    excerpt: "Applications are now open for OML's flagship graduate program across Technology, Operations, Marketing, and Logistics divisions.",
    mins: 2, icon: "🎓",
    gradient: "linear-gradient(135deg, #2a1a4a 0%, #5a3a9a 100%)",
  },
  {
    id: 6, category: "Projects", date: "April 30, 2026", headline: "Mee Chiet Production Facility Completes Phase 2 Expansion",
    excerpt: "The expanded facility increases output capacity by 60%, enabling Mee Chiet to meet growing domestic demand and prepare for regional export.",
    mins: 4, icon: "🏭",
    gradient: "linear-gradient(135deg, #3a1a0a 0%, #a04a10 100%)",
  },
  {
    id: 7, category: "Media Coverage", date: "April 22, 2026", headline: "OML Featured in Khmer Times' Top 10 Cambodian Conglomerates Report",
    excerpt: "One More Ltd is recognized among Cambodia's fastest-growing business ecosystems, cited for its diversified portfolio and nationwide impact.",
    mins: 3, icon: "📰",
    gradient: "linear-gradient(135deg, #1a0a2e 0%, #4a1a7a 100%)",
  },
  {
    id: 8, category: "Corporate News", date: "April 14, 2026", headline: "NVC Corporation Appoints New Regional Operations Director",
    excerpt: "NVC Corporation strengthens its leadership team with a senior appointment to oversee Vital Premium Water's expanded production strategy.",
    mins: 2, icon: "👔",
    gradient: "linear-gradient(135deg, #0d1f3c 0%, #1a3a6b 100%)",
  },
  {
    id: 9, category: "Events", date: "April 5, 2026", headline: "One More Kitchen Wins Gold at Cambodia Food & Beverage Expo 2026",
    excerpt: "The company's signature oyster sauce and ketchup lines received top honors at the annual industry showcase held in Phnom Penh Convention Center.",
    mins: 3, icon: "🏆",
    gradient: "linear-gradient(135deg, #2d2200 0%, #7a5a00 100%)",
  },
];

const GALLERY_ITEMS = [
  { icon: "🏢", label: "OML Annual Leadership Summit 2026", gradient: "linear-gradient(145deg, #07111f, #002d6b)" },
  { icon: "🍽️", label: "One More Restaurant — Grand Opening", gradient: "linear-gradient(145deg, #1a2d0a, #3a6b1a)" },
  { icon: "🏭", label: "Mee Chiet Factory — Phase 2", gradient: "linear-gradient(145deg, #2a1000, #7a3000)" },
  { icon: "🤝", label: "Partnership Signing Ceremony", gradient: "linear-gradient(145deg, #0a0a2a, #1a3a9a)" },
  { icon: "🌱", label: "Eco-Packaging Launch Event", gradient: "linear-gradient(145deg, #002a1a, #005a3a)" },
];

/* ── HOOKS ──────────────────────────────────────────────── */
function useReveal(ref, delay = 0) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setTimeout(() => setVisible(true), delay); obs.disconnect(); } }, { threshold: 0.08 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
}

function Reveal({ children, className = "", delay = 0, tag: Tag = "div", style: s = {} }) {
  const ref = useRef(null);
  const visible = useReveal(ref, delay);
  return <Tag ref={ref} className={`${className} ${visible ? "visible" : ""}`} style={s}>{children}</Tag>;
}

/* ── COMPONENTS ─────────────────────────────────────────── */
function NewsCard({ article, delay }) {
  const ref = useRef(null);
  const visible = useReveal(ref, delay);
  return (
    <div ref={ref} className={`news-card ${visible ? "visible" : ""}`} style={{ transitionDelay: `${delay}ms` }}>
      <div className="card-visual">
        <div className="card-visual-inner" style={{ background: article.gradient }} />
        <span className="card-tag">{article.category}</span>
        <span className="card-visual-icon">{article.icon}</span>
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span className="card-cat">{article.category}</span>
          <span className="card-dot" />
          <span className="card-date">{article.date}</span>
        </div>
        <h3 className="card-headline">{article.headline}</h3>
        <p className="card-excerpt">{article.excerpt}</p>
        <div className="card-footer">
          <a href="#" className="card-read">Read article →</a>
          <span className="card-mins">📖 {article.mins} min read</span>
        </div>
      </div>
    </div>
  );
}

/* ── PAGE ───────────────────────────────────────────────── */
export default function NewsPage() {
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("all");
  const [sort, setSort] = useState("latest");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered = NEWS
    .filter(a => {
      const catMatch = activeCategory === "All" || a.category === activeCategory;
      const searchMatch = !search || a.headline.toLowerCase().includes(search.toLowerCase()) || a.excerpt.toLowerCase().includes(search.toLowerCase());
      const yearMatch = year === "all" || a.date.includes(year);
      return catMatch && searchMatch && yearMatch;
    })
    .sort((a, b) => sort === "latest" ? b.id - a.id : a.id - b.id);

  const featured = NEWS[0];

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
            <li key={l}><a href="#" className={`nav-link ${l === "News" ? "active" : ""}`}>{l}</a></li>
          ))}
        </ul>
        <div>
          <button className="lang-toggle">🇬🇧 EN</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-noise" />
        <div className="hero-lines">
          {[
            { w: 2, h: "100%", top: "15%", left: "12%", rot: "15deg" },
            { w: 1, h: "80%", top: "30%", left: "35%", rot: "-8deg" },
            { w: 2, h: "60%", top: "10%", right: "20%", rot: "22deg" },
          ].map((l, i) => (
            <div key={i} className="h-line" style={{ width: l.w, height: l.h, top: l.top, left: l.left, right: l.right, transform: `rotate(${l.rot})`, animationDelay: `${i * 1.5}s` }} />
          ))}
        </div>
        <div className="hero-content">
          <div className="breadcrumb">
            <a href="#">Home</a><span>/</span><span>News & Media</span>
          </div>
          <div className="hero-eyebrow">OML Newsroom</div>
          <h1 className="hero-title">News <em>&</em><br />Media</h1>
          <p className="hero-subtitle">Stay informed with the latest corporate announcements, events, partnerships, and stories from across the OML ecosystem.</p>
          <div className="hero-stats">
            <div><div className="hero-stat-num">48+</div><div className="hero-stat-label">Articles published</div></div>
            <div><div className="hero-stat-num">7</div><div className="hero-stat-label">Content categories</div></div>
            <div><div className="hero-stat-num">2024</div><div className="hero-stat-label">Newsroom since</div></div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="featured-section">
        <div className="section-label">Editor's Pick</div>
        <h2 className="section-title">Featured <em>Story</em></h2>
        <p className="section-desc">Our most significant recent announcement from the OML group.</p>

        <Reveal className="featured-card">
          <div className="featured-visual">
            <div className="featured-geo">
              {[[300,300,-80,-80],[180,180,40,null,200],[80,80,null,null,80,140]].map(([w,h,top,left,right,bottom],i)=>(
                <div key={i} className="geo-shape" style={{ width:w, height:h, top, left, right, bottom }} />
              ))}
            </div>
            <span className="featured-tag">{featured.category}</span>
            <span className="featured-icon">{featured.icon}</span>
          </div>
          <div className="featured-body">
            <div className="news-meta">
              <span className="news-cat">{featured.category}</span>
              <span className="news-date">{featured.date}</span>
            </div>
            <h2 className="featured-headline">{featured.headline}</h2>
            <p className="featured-excerpt">{featured.excerpt}</p>
            <a href="#" className="read-more">Read full story →</a>
            <div className="author-row">
              <div className="author-avatar">✍️</div>
              <div>
                <div className="author-name">{featured.author}</div>
                <div className="author-role">{featured.authorRole}</div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FILTERS */}
      <div className="filters-bar">
        <div className="filters-top">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input className="search-input" placeholder="Search articles…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="filters-right">
            <select className="filter-select" value={year} onChange={e => setYear(e.target.value)}>
              <option value="all">All Years</option>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
            <select className="filter-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="latest">Latest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>
        <div className="cat-tabs">
          {CATEGORIES.map(c => (
            <button key={c} className={`cat-tab ${activeCategory === c ? "active" : ""}`} onClick={() => setActiveCategory(c)}>{c}</button>
          ))}
        </div>
      </div>

      {/* GRID */}
      <div className="news-grid-section">
        <div className="news-grid">
          {filtered.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">📭</div>
              <h3>No articles found</h3>
              <p>Try adjusting your search or filter criteria.</p>
            </div>
          ) : (
            filtered.map((a, i) => <NewsCard key={a.id} article={a} delay={i * 60} />)
          )}
        </div>
      </div>

      {/* MEDIA GALLERY */}
      <section className="gallery-section">
        <div className="gallery-inner">
          <div className="gallery-header">
            <div>
              <div className="section-label">Visual Stories</div>
              <h2 className="section-title">Media <em>Gallery</em></h2>
            </div>
            <a href="#" className="gallery-view-all">View full gallery →</a>
          </div>
          <div className="gallery-grid">
            {GALLERY_ITEMS.map((g, i) => (
              <Reveal key={i} className="gallery-item" delay={i * 80}>
                <div className="gallery-bg" style={{ background: g.gradient }}>
                  <span className="gallery-icon">{g.icon}</span>
                </div>
                <div className="gallery-overlay" />
                <div className="gallery-label">{g.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <div className="section-label">Stay Connected</div>
          <h2 className="cta-title">Never miss an <em>OML</em> update</h2>
          <p className="cta-desc">Follow us on social media or reach out directly to our media team for press inquiries, event coverage, and partnership announcements.</p>
          <div className="cta-buttons">
            <a href="#" className="btn-primary">📬 Contact Media Team</a>
            <a href="#" className="btn-outline">Follow on LinkedIn</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <div className="footer-logo">
                <div className="footer-logo-mark">O</div>
                <span className="footer-logo-text">One More Ltd</span>
              </div>
              <p className="footer-tagline">Improving Life Quality — Cambodia's trusted partner across food & beverage, manufacturing, distribution, and hospitality.</p>
              <div className="footer-social">
                {["📘","💼","✈️","📸","▶️"].map((ic,idx)=><a key={idx} className="footer-social-link" href="#">{ic}</a>)}
              </div>
            </div>
            <div>
              <div className="footer-col-title">Quick Links</div>
              <ul className="footer-links">
                {["Home","About Us","Our Companies","Gallery","News & Media","Careers","Contact"].map(l=>(
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="footer-col-title">Contact</div>
              <ul className="footer-links">
                <li><a href="#">📍 Phnom Penh, Cambodia</a></li>
                <li><a href="#">📞 +855 XX XXX XXXX</a></li>
                <li><a href="#">✉️ info@oml.com.kh</a></li>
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
