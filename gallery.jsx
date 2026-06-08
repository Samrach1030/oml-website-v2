import { useState, useEffect, useRef, useCallback } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --blue: #007af5;
    --blue-dark: #005fcc;
    --blue-light: #e8f1ff;
    --white: #ffffff;
    --off-white: #f6f9fd;
    --ink: #0b1929;
    --ink-mid: #374f66;
    --ink-light: #6e8aa3;
    --border: #dde8f4;
    --shadow-sm: 0 2px 10px rgba(0,25,80,0.07);
    --shadow-md: 0 10px 36px rgba(0,25,80,0.13);
    --shadow-lg: 0 24px 72px rgba(0,25,80,0.18);
    --radius: 14px;
    --font: 'Plus Jakarta Sans', sans-serif;
    --font-display: 'Cormorant Garamond', serif;
  }

  html { scroll-behavior: smooth; }
  body { font-family: var(--font); color: var(--ink); background: var(--white); overflow-x: hidden; }

  /* ── NAV ─────────────────────────────────── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 300;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 56px; height: 72px;
    transition: background 0.35s, box-shadow 0.35s;
  }
  .nav.scrolled { background: var(--white); box-shadow: 0 2px 20px rgba(0,0,0,0.07); }
  .nav-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; }
  .nav-logo-mark { width: 38px; height: 38px; border-radius: 10px; background: var(--blue); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 18px; color: #fff; }
  .nav-logo-text { font-weight: 700; font-size: 17px; color: #fff; transition: color 0.35s; }
  .nav.scrolled .nav-logo-text { color: var(--ink); }
  .nav-links { display: flex; gap: 32px; list-style: none; }
  .nav-link { font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.85); text-decoration: none; transition: color 0.2s; }
  .nav-link:hover { color: #fff; }
  .nav-link.active { color: #fff; font-weight: 700; }
  .nav.scrolled .nav-link { color: var(--ink-mid); }
  .nav.scrolled .nav-link:hover { color: var(--blue); }
  .nav.scrolled .nav-link.active { color: var(--blue); }
  .lang-toggle { display: flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.28); background: rgba(255,255,255,0.1); cursor: pointer; font-size: 12px; font-weight: 600; color: #fff; font-family: var(--font); transition: all 0.2s; }
  .nav.scrolled .lang-toggle { border-color: var(--border); background: var(--off-white); color: var(--ink); }

  /* ── HERO ─────────────────────────────────── */
  .hero {
    height: 480px; position: relative; overflow: hidden;
    display: flex; align-items: flex-end;
    background: linear-gradient(150deg, #060d1a 0%, #0b1f45 45%, #0050b3 100%);
  }
  .hero-canvas { position: absolute; inset: 0; }
  .hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  .hero-orb {
    position: absolute; border-radius: 50%;
    background: radial-gradient(circle, rgba(0,122,245,0.18) 0%, transparent 70%);
    animation: pulse 6s ease-in-out infinite alternate;
  }
  @keyframes pulse { from { transform: scale(1); opacity: 0.6; } to { transform: scale(1.15); opacity: 1; } }
  .hero-content { position: relative; z-index: 2; padding: 0 56px 64px; width: 100%; }
  .breadcrumb { display: flex; align-items: center; gap: 8px; margin-bottom: 20px; }
  .breadcrumb a { font-size: 13px; color: rgba(255,255,255,0.45); text-decoration: none; transition: color 0.2s; }
  .breadcrumb a:hover { color: #fff; }
  .breadcrumb span { font-size: 13px; color: rgba(255,255,255,0.25); }
  .hero-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 2.5px; text-transform: uppercase; color: var(--blue); margin-bottom: 12px; }
  .hero-title {
    font-family: var(--font-display); font-size: 72px; font-weight: 700;
    color: #fff; line-height: 1; letter-spacing: -1px; margin-bottom: 16px;
  }
  .hero-title em { font-style: italic; color: rgba(255,255,255,0.3); }
  .hero-sub { font-size: 16px; color: rgba(255,255,255,0.55); max-width: 500px; line-height: 1.65; }
  .hero-count-strip { position: absolute; bottom: 0; right: 56px; display: flex; gap: 0; }
  .hero-count-item { padding: 14px 28px; background: rgba(255,255,255,0.06); backdrop-filter: blur(10px); border-top: 1px solid rgba(255,255,255,0.1); border-left: 1px solid rgba(255,255,255,0.08); text-align: center; }
  .hero-count-item:first-child { border-radius: 12px 0 0 0; }
  .hero-count-item:last-child { border-radius: 0 12px 0 0; }
  .hci-num { font-size: 24px; font-weight: 800; color: #fff; letter-spacing: -0.5px; }
  .hci-label { font-size: 10px; color: rgba(255,255,255,0.4); font-weight: 500; margin-top: 2px; letter-spacing: 0.5px; }

  /* ── FILTER BAR ──────────────────────────────── */
  .filter-bar { background: var(--white); border-bottom: 1px solid var(--border); position: sticky; top: 72px; z-index: 100; }
  .filter-bar-inner { max-width: 1320px; margin: 0 auto; padding: 0 56px; display: flex; align-items: center; justify-content: space-between; gap: 20px; height: 64px; }
  .filter-tabs { display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; }
  .filter-tabs::-webkit-scrollbar { display: none; }
  .filter-tab {
    padding: 7px 18px; border-radius: 30px; font-size: 13px; font-weight: 600;
    border: 1.5px solid transparent; background: transparent; color: var(--ink-light);
    cursor: pointer; white-space: nowrap; transition: all 0.2s; font-family: var(--font);
  }
  .filter-tab:hover { color: var(--ink); background: var(--off-white); }
  .filter-tab.active { background: var(--blue); border-color: var(--blue); color: #fff; }
  .filter-right { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
  .view-toggle { display: flex; border: 1.5px solid var(--border); border-radius: 8px; overflow: hidden; }
  .view-btn { width: 36px; height: 34px; display: flex; align-items: center; justify-content: center; font-size: 14px; cursor: pointer; border: none; background: transparent; transition: background 0.2s; font-family: var(--font); }
  .view-btn.active { background: var(--blue); color: #fff; }
  .view-btn:not(.active):hover { background: var(--off-white); }
  .count-badge { font-size: 12px; color: var(--ink-light); white-space: nowrap; }

  /* ── MAIN GRID ──────────────────────────────── */
  .gallery-main { max-width: 1320px; margin: 0 auto; padding: 48px 56px 80px; }

  /* Masonry grid */
  .masonry { columns: 3; column-gap: 16px; }
  .masonry-item {
    break-inside: avoid; margin-bottom: 16px;
    border-radius: var(--radius); overflow: hidden; position: relative; cursor: pointer;
    display: block; border: 1.5px solid var(--border);
    opacity: 0; transform: translateY(20px);
    transition: opacity 0.5s ease, transform 0.5s ease, box-shadow 0.25s, border-color 0.25s;
  }
  .masonry-item.visible { opacity: 1; transform: translateY(0); }
  .masonry-item:hover { box-shadow: var(--shadow-lg); border-color: var(--blue); }
  .masonry-item:hover .item-overlay { opacity: 1; }
  .masonry-item:hover .item-info { transform: translateY(0); opacity: 1; }
  .masonry-item:hover .item-zoom { opacity: 1; transform: scale(1); }
  .item-visual {
    width: 100%; display: block; position: relative;
    display: flex; align-items: center; justify-content: center;
  }
  .item-icon { font-size: 52px; opacity: 0.2; position: relative; z-index: 1; }
  .item-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(7,17,31,0.85) 0%, rgba(7,17,31,0.2) 50%, transparent 100%);
    opacity: 0; transition: opacity 0.3s;
  }
  .item-info {
    position: absolute; bottom: 0; left: 0; right: 0; padding: 20px 18px 18px;
    transform: translateY(8px); opacity: 0; transition: all 0.3s; z-index: 2;
  }
  .item-cat { font-size: 10px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: rgba(255,255,255,0.6); margin-bottom: 5px; }
  .item-title { font-size: 14px; font-weight: 700; color: #fff; line-height: 1.4; }
  .item-zoom {
    position: absolute; top: 14px; right: 14px; width: 34px; height: 34px;
    border-radius: 8px; background: rgba(255,255,255,0.15); backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center; font-size: 14px;
    opacity: 0; transform: scale(0.85); transition: all 0.25s; z-index: 3;
  }

  /* List view */
  .list-view { display: flex; flex-direction: column; gap: 12px; }
  .list-item {
    display: flex; align-items: center; gap: 20px;
    border: 1.5px solid var(--border); border-radius: var(--radius); padding: 16px 20px;
    cursor: pointer; transition: all 0.2s; background: var(--white);
    opacity: 0; transform: translateY(12px);
  }
  .list-item.visible { opacity: 1; transform: translateY(0); }
  .list-item:hover { border-color: var(--blue); box-shadow: var(--shadow-sm); transform: translateX(4px); }
  .list-thumb {
    width: 72px; height: 72px; border-radius: 10px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center; font-size: 28px;
  }
  .list-body { flex: 1; }
  .list-cat { font-size: 10px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: var(--blue); margin-bottom: 5px; }
  .list-title { font-size: 15px; font-weight: 700; color: var(--ink); margin-bottom: 4px; }
  .list-desc { font-size: 13px; color: var(--ink-light); line-height: 1.5; }
  .list-meta { font-size: 12px; color: var(--ink-light); display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
  .list-arrow { font-size: 16px; color: var(--blue); flex-shrink: 0; transition: transform 0.2s; }
  .list-item:hover .list-arrow { transform: translateX(4px); }

  /* ── LIGHTBOX ─────────────────────────────── */
  .lightbox-overlay {
    position: fixed; inset: 0; z-index: 500;
    background: rgba(6,12,24,0.96); backdrop-filter: blur(12px);
    display: flex; align-items: center; justify-content: center;
    animation: fadeIn 0.2s ease;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .lightbox-box {
    max-width: 860px; width: calc(100% - 40px);
    background: var(--ink); border-radius: 20px; overflow: hidden;
    box-shadow: 0 40px 100px rgba(0,0,0,0.7);
    animation: slideUp 0.25s ease;
    position: relative;
  }
  @keyframes slideUp { from { opacity: 0; transform: translateY(30px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
  .lightbox-visual {
    height: 420px; position: relative; display: flex; align-items: center; justify-content: center;
  }
  .lightbox-icon { font-size: 100px; opacity: 0.18; }
  .lightbox-cat-badge {
    position: absolute; top: 20px; left: 20px;
    background: var(--blue); color: #fff; font-size: 11px; font-weight: 700;
    letter-spacing: 1px; text-transform: uppercase; padding: 5px 14px; border-radius: 20px;
  }
  .lightbox-nav {
    position: absolute; top: 50%; transform: translateY(-50%);
    width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,0.1);
    backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.15);
    display: flex; align-items: center; justify-content: center; font-size: 18px;
    cursor: pointer; color: #fff; transition: all 0.2s; border: none;
  }
  .lightbox-nav:hover { background: var(--blue); }
  .lightbox-nav.prev { left: 16px; }
  .lightbox-nav.next { right: 16px; }
  .lightbox-close {
    position: absolute; top: 16px; right: 16px;
    width: 38px; height: 38px; border-radius: 50%; background: rgba(255,255,255,0.1);
    border: none; color: #fff; font-size: 18px; cursor: pointer; display: flex;
    align-items: center; justify-content: center; transition: background 0.2s;
  }
  .lightbox-close:hover { background: rgba(255,255,255,0.2); }
  .lightbox-body { padding: 28px 32px 32px; }
  .lightbox-meta { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
  .lightbox-cat { font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: var(--blue); }
  .lightbox-date { font-size: 12px; color: rgba(255,255,255,0.35); }
  .lightbox-title { font-family: var(--font-display); font-size: 26px; font-weight: 700; color: #fff; line-height: 1.3; margin-bottom: 10px; }
  .lightbox-desc { font-size: 14px; color: rgba(255,255,255,0.55); line-height: 1.7; }
  .lightbox-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 20px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.08); }
  .lightbox-counter { font-size: 13px; color: rgba(255,255,255,0.3); }
  .lightbox-dots { display: flex; gap: 6px; }
  .lb-dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,0.2); cursor: pointer; transition: all 0.2s; border: none; }
  .lb-dot.active { background: var(--blue); width: 20px; border-radius: 3px; }

  /* ── CTA ──────────────────────────────────── */
  .cta-section { background: linear-gradient(135deg, #07111f 0%, #0a2050 100%); padding: 80px 56px; text-align: center; }
  .cta-inner { max-width: 560px; margin: 0 auto; }
  .cta-label { font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--blue); margin-bottom: 14px; }
  .cta-title { font-family: var(--font-display); font-size: 48px; font-weight: 700; color: #fff; line-height: 1.1; letter-spacing: -0.5px; margin-bottom: 16px; }
  .cta-title em { font-style: italic; color: rgba(255,255,255,0.35); }
  .cta-desc { font-size: 15px; color: rgba(255,255,255,0.5); line-height: 1.65; margin-bottom: 32px; }
  .cta-btns { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
  .btn-primary { padding: 14px 30px; background: var(--blue); color: #fff; border: none; border-radius: 10px; font-family: var(--font); font-size: 14px; font-weight: 700; cursor: pointer; transition: all 0.25s; text-decoration: none; display: inline-flex; align-items: center; gap: 7px; }
  .btn-primary:hover { background: var(--blue-dark); box-shadow: 0 8px 30px rgba(0,122,245,0.35); transform: translateY(-2px); }
  .btn-ghost { padding: 13px 30px; background: rgba(255,255,255,0.07); color: rgba(255,255,255,0.7); border: 1.5px solid rgba(255,255,255,0.15); border-radius: 10px; font-family: var(--font); font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.25s; text-decoration: none; }
  .btn-ghost:hover { background: rgba(255,255,255,0.12); color: #fff; transform: translateY(-2px); }

  /* ── FOOTER ──────────────────────────────── */
  .footer { background: #06101e; padding: 56px 56px 32px; }
  .footer-inner { max-width: 1320px; margin: 0 auto; }
  .footer-top { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 48px; margin-bottom: 40px; }
  .footer-logo { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
  .footer-logo-mark { width: 36px; height: 36px; border-radius: 9px; background: var(--blue); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 17px; color: #fff; }
  .footer-logo-text { font-weight: 700; font-size: 16px; color: #fff; }
  .footer-tagline { font-size: 13px; color: rgba(255,255,255,0.3); margin-bottom: 20px; line-height: 1.65; max-width: 280px; }
  .footer-social { display: flex; gap: 10px; }
  .footer-soc-link { width: 34px; height: 34px; border-radius: 8px; background: rgba(255,255,255,0.07); display: flex; align-items: center; justify-content: center; font-size: 14px; text-decoration: none; transition: background 0.2s; }
  .footer-soc-link:hover { background: var(--blue); }
  .footer-col-title { font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.35); text-transform: uppercase; letter-spacing: 1.2px; margin-bottom: 16px; }
  .footer-links { list-style: none; display: flex; flex-direction: column; gap: 10px; }
  .footer-links a { font-size: 13px; color: rgba(255,255,255,0.45); text-decoration: none; transition: color 0.2s; }
  .footer-links a:hover { color: #fff; }
  .footer-bottom { border-top: 1px solid rgba(255,255,255,0.06); padding-top: 24px; display: flex; justify-content: space-between; align-items: center; }
  .footer-copy { font-size: 12px; color: rgba(255,255,255,0.22); }
  .footer-bottom-links { display: flex; gap: 20px; }
  .footer-bottom-links a { font-size: 12px; color: rgba(255,255,255,0.22); text-decoration: none; transition: color 0.2s; }
  .footer-bottom-links a:hover { color: rgba(255,255,255,0.6); }

  /* ── RESPONSIVE ──────────────────────────── */
  @media (max-width: 1024px) {
    .masonry { columns: 2; }
    .footer-top { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 768px) {
    .nav { padding: 0 20px; }
    .nav-links { display: none; }
    .hero { height: 400px; }
    .hero-title { font-size: 52px; }
    .hero-content { padding: 0 20px 56px; }
    .hero-count-strip { right: 20px; }
    .hero-count-item { padding: 10px 16px; }
    .filter-bar-inner { padding: 0 20px; }
    .gallery-main { padding: 32px 20px 60px; }
    .masonry { columns: 1; }
    .cta-section { padding: 60px 20px; }
    .cta-title { font-size: 36px; }
    .footer { padding: 40px 20px 24px; }
    .footer-top { grid-template-columns: 1fr; gap: 28px; }
    .footer-bottom { flex-direction: column; gap: 12px; }
    .lightbox-visual { height: 280px; }
    .lightbox-body { padding: 20px 20px 24px; }
    .lightbox-title { font-size: 20px; }
  }
`;

/* ── DATA ─────────────────────────────────────── */
const CATEGORIES = ["All", "Corporate Events", "Operations", "Partnerships", "Community", "Product Launches", "Team & Culture"];

const ITEMS = [
  // Corporate Events
  { id: 1, cat: "Corporate Events", title: "OML Annual Leadership Summit 2026", desc: "Senior leaders from all six subsidiaries gathered for a full-day strategy session and recognition ceremony at a Phnom Penh convention hall.", date: "June 2026", icon: "🏛️", gradient: "linear-gradient(145deg,#07111f,#002060)", tall: true },
  { id: 2, cat: "Corporate Events", title: "Year-End Awards Gala 2025", desc: "Celebrating outstanding employees across all divisions with awards, dinner, and live entertainment.", date: "Dec 2025", icon: "🏆", gradient: "linear-gradient(145deg,#1a0d00,#7a3a00)", tall: false },
  { id: 3, cat: "Corporate Events", title: "OML Foundation Day Ceremony", desc: "Marking another year of growth with a formal ceremony attended by partners and government representatives.", date: "Mar 2026", icon: "🎉", gradient: "linear-gradient(145deg,#0a0020,#2a0060)", tall: false },
  // Operations
  { id: 4, cat: "Operations", title: "Mee Chiet Factory Phase 2 Opening", desc: "Ribbon-cutting ceremony for the expanded production facility, boosting output capacity by 60%.", date: "Apr 2026", icon: "🏭", gradient: "linear-gradient(145deg,#1a0800,#8a2800)", tall: true },
  { id: 5, cat: "Operations", title: "Vital Premium Water Eco-Line Launch", desc: "New eco-packaging production line goes live, reducing plastic use by 40% across all product SKUs.", date: "May 2026", icon: "💧", gradient: "linear-gradient(145deg,#001830,#003d7a)", tall: false },
  { id: 6, cat: "Operations", title: "One More Kitchen Facility Tour", desc: "Media and B2B partners invited to tour the production facility for sauces and food seasonings.", date: "Feb 2026", icon: "🍳", gradient: "linear-gradient(145deg,#1a1400,#5a4800)", tall: false },
  // Partnerships
  { id: 7, cat: "Partnerships", title: "Retail Distribution Agreement Signing", desc: "One Fraternity Ltd signs a landmark deal with a major national retailer, expanding to 400+ outlets.", date: "May 2026", icon: "🤝", gradient: "linear-gradient(145deg,#001a10,#004a30)", tall: false },
  { id: 8, cat: "Partnerships", title: "International Trade Expo — Bangkok", desc: "OML delegation represented at the Southeast Asia Food & Beverage Expo, meeting 30+ prospective partners.", date: "Mar 2026", icon: "🌏", gradient: "linear-gradient(145deg,#0a0030,#200080)", tall: true },
  { id: 9, cat: "Partnerships", title: "Government Collaboration on Food Safety", desc: "NVC Corporation joins Cambodia's food safety working group alongside Ministry of Commerce officials.", date: "Jan 2026", icon: "🏛️", gradient: "linear-gradient(145deg,#0a1a00,#2a5000)", tall: false },
  // Community
  { id: 10, cat: "Community", title: "OML Scholarship Handover Ceremony 2026", desc: "20 university scholarships awarded to students from underserved provinces across Cambodia.", date: "Apr 2026", icon: "🎓", gradient: "linear-gradient(145deg,#001828,#003060)", tall: false },
  { id: 11, cat: "Community", title: "Clean Water Access Project — Kandal", desc: "Vital Premium Water donates clean water infrastructure to three rural communities in Kandal Province.", date: "Feb 2026", icon: "🌱", gradient: "linear-gradient(145deg,#001a10,#005a38)", tall: true },
  { id: 12, cat: "Community", title: "Employee Volunteer Day", desc: "Staff from all subsidiaries joined hands for a community cleanup initiative in Phnom Penh's riverside district.", date: "Jan 2026", icon: "❤️", gradient: "linear-gradient(145deg,#1a0010,#5a0030)", tall: false },
  // Product Launches
  { id: 13, cat: "Product Launches", title: "One More Kitchen — New Oyster Sauce Range", desc: "Premium oyster sauce line unveiled at Cambodia Food & Beverage Expo, winning Gold in its category.", date: "Apr 2026", icon: "🥫", gradient: "linear-gradient(145deg,#1a0a00,#6a3000)", tall: false },
  { id: 14, cat: "Product Launches", title: "Vital Premium Sparkling Water Launch", desc: "New sparkling water SKU launched at a press event, targeting the premium hospitality segment.", date: "Mar 2026", icon: "✨", gradient: "linear-gradient(145deg,#001530,#003a7a)", tall: true },
  { id: 15, cat: "Product Launches", title: "One More Restaurant — Seasonal Menu Reveal", desc: "Chefs presented the new seasonal menu to media and food bloggers at an exclusive tasting event.", date: "May 2026", icon: "🍽️", gradient: "linear-gradient(145deg,#1a1000,#504000)", tall: false },
  // Team & Culture
  { id: 16, cat: "Team & Culture", title: "OML Sports Day 2026", desc: "Cross-subsidiary sports competition bringing together over 200 employees for a day of friendly competition.", date: "Mar 2026", icon: "⚽", gradient: "linear-gradient(145deg,#001020,#002860)", tall: false },
  { id: 17, cat: "Team & Culture", title: "Leadership Development Workshop Series", desc: "Eight-week professional development program for mid-level managers across all OML subsidiaries.", date: "Feb 2026", icon: "📚", gradient: "linear-gradient(145deg,#0a0018,#1a0050)", tall: true },
  { id: 18, cat: "Team & Culture", title: "International Women's Day Celebration", desc: "OML honored its female workforce with a special recognition event and panel discussion on leadership.", date: "Mar 2026", icon: "🌸", gradient: "linear-gradient(145deg,#1a0010,#5a0040)", tall: false },
];

const HEIGHTS = { tall: 320, normal: 220 };

/* ── HOOK ─────────────────────────────────────── */
function useReveal(ref, delay = 0) {
  const [v, setV] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setTimeout(() => setV(true), delay); obs.disconnect(); } }, { threshold: 0.06 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return v;
}

/* ── MASONRY ITEM ─────────────────────────────── */
function MasonryItem({ item, delay, onClick }) {
  const ref = useRef(null);
  const v = useReveal(ref, delay);
  const h = item.tall ? HEIGHTS.tall : HEIGHTS.normal;
  return (
    <div ref={ref} className={`masonry-item ${v ? "visible" : ""}`} style={{ transitionDelay: `${delay}ms` }} onClick={() => onClick(item)}>
      <div className="item-visual" style={{ height: h, background: item.gradient }}>
        <span className="item-icon">{item.icon}</span>
        <div className="item-overlay" />
        <div className="item-zoom">🔍</div>
        <div className="item-info">
          <div className="item-cat">{item.cat}</div>
          <div className="item-title">{item.title}</div>
        </div>
      </div>
    </div>
  );
}

/* ── LIST ITEM ────────────────────────────────── */
function ListItem({ item, delay, onClick }) {
  const ref = useRef(null);
  const v = useReveal(ref, delay);
  return (
    <div ref={ref} className={`list-item ${v ? "visible" : ""}`} style={{ transitionDelay: `${delay}ms` }} onClick={() => onClick(item)}>
      <div className="list-thumb" style={{ background: item.gradient }}>
        <span style={{ fontSize: 28 }}>{item.icon}</span>
      </div>
      <div className="list-body">
        <div className="list-cat">{item.cat}</div>
        <div className="list-title">{item.title}</div>
        <div className="list-desc">{item.desc}</div>
      </div>
      <div className="list-meta">
        <span>📅 {item.date}</span>
      </div>
      <div className="list-arrow">→</div>
    </div>
  );
}

/* ── LIGHTBOX ─────────────────────────────────── */
function Lightbox({ items, index, onClose, onNav }) {
  const item = items[index];
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [index]);

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-box" onClick={e => e.stopPropagation()}>
        <div className="lightbox-visual" style={{ background: item.gradient }}>
          <span className="lightbox-icon">{item.icon}</span>
          <span className="lightbox-cat-badge">{item.cat}</span>
          <button className="lightbox-nav prev" onClick={() => onNav(-1)}>‹</button>
          <button className="lightbox-nav next" onClick={() => onNav(1)}>›</button>
          <button className="lightbox-close" onClick={onClose}>✕</button>
        </div>
        <div className="lightbox-body">
          <div className="lightbox-meta">
            <span className="lightbox-cat">{item.cat}</span>
            <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 12 }}>·</span>
            <span className="lightbox-date">📅 {item.date}</span>
          </div>
          <h2 className="lightbox-title">{item.title}</h2>
          <p className="lightbox-desc">{item.desc}</p>
          <div className="lightbox-footer">
            <span className="lightbox-counter">{index + 1} / {items.length}</span>
            <div className="lightbox-dots">
              {items.slice(0, Math.min(items.length, 8)).map((_, i) => (
                <button key={i} className={`lb-dot ${i === index % 8 ? "active" : ""}`} onClick={() => {}} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── PAGE ─────────────────────────────────────── */
export default function GalleryPage() {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [view, setView] = useState("grid"); // grid | list
  const [lightbox, setLightbox] = useState(null); // index into filtered

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const filtered = activeTab === "All" ? ITEMS : ITEMS.filter(i => i.cat === activeTab);

  const openLightbox = useCallback((item) => {
    const idx = filtered.findIndex(i => i.id === item.id);
    setLightbox(idx);
  }, [filtered]);

  const navLightbox = useCallback((dir) => {
    setLightbox(prev => (prev + dir + filtered.length) % filtered.length);
  }, [filtered.length]);

  // lock body scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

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
          {["Home","About Us","Our Companies","Gallery","Careers","News","Contact"].map(l => (
            <li key={l}><a href="#" className={`nav-link ${l === "Gallery" ? "active" : ""}`}>{l}</a></li>
          ))}
        </ul>
        <button className="lang-toggle">🇬🇧 EN</button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-canvas">
          <div className="hero-grid" />
          <div className="hero-orb" style={{ width: 700, height: 700, top: -200, right: -100 }} />
          <div className="hero-orb" style={{ width: 300, height: 300, bottom: -80, left: 100, animationDelay: "2s" }} />
        </div>
        <div className="hero-content">
          <div className="breadcrumb">
            <a href="#">Home</a><span>/</span><span>Gallery</span>
          </div>
          <div className="hero-eyebrow">Visual Stories</div>
          <h1 className="hero-title">Our <em>&</em><br />Gallery</h1>
          <p className="hero-sub">A living record of OML's milestones, people, operations, and community — told through images across all six subsidiaries.</p>
        </div>
        <div className="hero-count-strip">
          <div className="hero-count-item">
            <div className="hci-num">18+</div>
            <div className="hci-label">Photos</div>
          </div>
          <div className="hero-count-item">
            <div className="hci-num">6</div>
            <div className="hci-label">Categories</div>
          </div>
          <div className="hero-count-item">
            <div className="hci-num">2024–26</div>
            <div className="hci-label">Coverage</div>
          </div>
        </div>
      </section>

      {/* FILTER BAR */}
      <div className="filter-bar">
        <div className="filter-bar-inner">
          <div className="filter-tabs">
            {CATEGORIES.map(c => (
              <button key={c} className={`filter-tab ${activeTab === c ? "active" : ""}`} onClick={() => setActiveTab(c)}>{c}</button>
            ))}
          </div>
          <div className="filter-right">
            <span className="count-badge">{filtered.length} items</span>
            <div className="view-toggle">
              <button className={`view-btn ${view === "grid" ? "active" : ""}`} onClick={() => setView("grid")}>⊞</button>
              <button className={`view-btn ${view === "list" ? "active" : ""}`} onClick={() => setView("list")}>☰</button>
            </div>
          </div>
        </div>
      </div>

      {/* GALLERY */}
      <div className="gallery-main">
        {view === "grid" ? (
          <div className="masonry">
            {filtered.map((item, i) => (
              <MasonryItem key={item.id} item={item} delay={i * 50} onClick={openLightbox} />
            ))}
          </div>
        ) : (
          <div className="list-view">
            {filtered.map((item, i) => (
              <ListItem key={item.id} item={item} delay={i * 40} onClick={openLightbox} />
            ))}
          </div>
        )}
      </div>

      {/* LIGHTBOX */}
      {lightbox !== null && (
        <Lightbox items={filtered} index={lightbox} onClose={() => setLightbox(null)} onNav={navLightbox} />
      )}

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <div className="cta-label">Stay Connected</div>
          <h2 className="cta-title">Follow our <em>journey</em></h2>
          <p className="cta-desc">See our latest activities, events, and milestones as they happen. Connect with OML across all platforms.</p>
          <div className="cta-btns">
            <a href="#" className="btn-primary">📘 Follow on Facebook</a>
            <a href="#" className="btn-ghost">📸 Instagram</a>
            <a href="#" className="btn-ghost">▶️ YouTube</a>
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
                {["📘","💼","✈️","📸","▶️"].map((ic,i) => <a key={i} className="footer-soc-link" href="#">{ic}</a>)}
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
