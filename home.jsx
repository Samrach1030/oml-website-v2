import { useState, useEffect, useRef } from "react";

// ─── CSS ────────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --blue: #007af5;
    --blue-dark: #005ecb;
    --blue-light: #e8f2ff;
    --white: #ffffff;
    --off-white: #f7f9fc;
    --gray-50: #f8fafc;
    --gray-100: #f1f5f9;
    --gray-200: #e2e8f0;
    --gray-400: #94a3b8;
    --gray-600: #475569;
    --gray-800: #1e293b;
    --gray-900: #0f172a;
    --nav-h: 72px;
    --section-pad: clamp(80px, 10vw, 128px);
  }

  html { scroll-behavior: smooth; }
  body { font-family: 'DM Sans', sans-serif; color: var(--gray-900); background: var(--white); overflow-x: hidden; }

  /* ── NAV ── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
    height: var(--nav-h);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 clamp(20px, 5vw, 80px);
    transition: background 0.35s, box-shadow 0.35s, backdrop-filter 0.35s;
  }
  .nav.scrolled {
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(12px);
    box-shadow: 0 1px 0 var(--gray-200);
  }
  .nav-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; }
  .nav-logo-mark {
    width: 38px; height: 38px; border-radius: 8px;
    background: var(--blue);
    display: flex; align-items: center; justify-content: center;
  }
  .nav-logo-mark svg { width: 22px; height: 22px; }
  .nav-logo-text { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; color: var(--white); letter-spacing: -0.02em; }
  .nav.scrolled .nav-logo-text { color: var(--gray-900); }
  .nav-links { display: flex; align-items: center; gap: 4px; }
  .nav-link {
    font-size: 14px; font-weight: 500; padding: 8px 14px; border-radius: 6px;
    color: rgba(255,255,255,0.85); text-decoration: none;
    transition: color 0.2s, background 0.2s;
  }
  .nav.scrolled .nav-link { color: var(--gray-600); }
  .nav-link:hover { color: var(--white); background: rgba(255,255,255,0.12); }
  .nav.scrolled .nav-link:hover { color: var(--blue); background: var(--blue-light); }
  .nav-right { display: flex; align-items: center; gap: 12px; }
  .lang-toggle {
    display: flex; align-items: center; gap: 6px;
    font-size: 13px; font-weight: 500;
    padding: 7px 12px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.25);
    color: rgba(255,255,255,0.85); background: transparent; cursor: pointer;
    transition: all 0.2s;
  }
  .nav.scrolled .lang-toggle { border-color: var(--gray-200); color: var(--gray-600); }
  .lang-toggle:hover { background: rgba(255,255,255,0.1); }
  .nav.scrolled .lang-toggle:hover { background: var(--gray-100); }
  .hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; padding: 4px; }
  .hamburger span { display: block; width: 24px; height: 2px; border-radius: 2px; background: var(--white); transition: 0.3s; }
  .nav.scrolled .hamburger span { background: var(--gray-900); }
  .mobile-nav {
    display: none; position: fixed; top: var(--nav-h); left: 0; right: 0;
    background: var(--white); border-bottom: 1px solid var(--gray-200);
    padding: 16px 24px; flex-direction: column; gap: 4px; z-index: 999;
  }
  .mobile-nav.open { display: flex; }
  .mobile-nav a { font-size: 15px; font-weight: 500; color: var(--gray-800); padding: 10px 12px; border-radius: 8px; text-decoration: none; }
  .mobile-nav a:hover { background: var(--blue-light); color: var(--blue); }

  /* ── HERO ── */
  .hero {
    position: relative; min-height: 100vh;
    display: flex; align-items: center;
    overflow: hidden;
  }
  .hero-bg-slides { position: absolute; inset: 0; }
  .hero-slide {
    position: absolute; inset: 0;
    opacity: 0; transition: opacity 1.2s ease;
  }
  .hero-slide.active { opacity: 1; }
  .hero-slide-shape {
    position: absolute; inset: 0;
    display: flex; align-items: center; justify-content: flex-end;
    padding-right: clamp(20px, 5vw, 80px);
  }
  .hero-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(105deg, rgba(10,20,50,0.92) 0%, rgba(10,20,50,0.7) 50%, rgba(10,20,50,0.3) 100%);
    z-index: 1;
  }
  .hero-content {
    position: relative; z-index: 2;
    display: grid; grid-template-columns: 1fr 1fr;
    align-items: center; gap: 60px;
    width: 100%; padding: 0 clamp(20px, 5vw, 80px);
    padding-top: var(--nav-h);
  }
  .hero-left { }
  .hero-tag {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 12px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
    color: var(--blue); background: rgba(0,122,245,0.15);
    border: 1px solid rgba(0,122,245,0.3);
    padding: 6px 14px; border-radius: 20px; margin-bottom: 24px;
    animation: fadeUp 0.7s 0.2s ease both;
  }
  .hero-h1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(42px, 5.5vw, 78px);
    font-weight: 800; line-height: 1.0; letter-spacing: -0.03em;
    color: var(--white); margin-bottom: 20px;
    animation: fadeUp 0.7s 0.4s ease both;
  }
  .hero-h1 .accent { color: var(--blue); }
  .hero-sub {
    font-size: clamp(16px, 1.6vw, 19px); font-weight: 300; line-height: 1.65;
    color: rgba(255,255,255,0.7); max-width: 480px; margin-bottom: 40px;
    animation: fadeUp 0.7s 0.6s ease both;
  }
  .hero-btns {
    display: flex; gap: 14px; flex-wrap: wrap;
    animation: fadeUp 0.7s 0.8s ease both;
  }
  .btn-primary {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--blue); color: var(--white);
    padding: 14px 28px; border-radius: 8px;
    font-size: 14px; font-weight: 600; text-decoration: none;
    border: 2px solid var(--blue);
    transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
  }
  .btn-primary:hover { background: var(--blue-dark); border-color: var(--blue-dark); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,122,245,0.35); }
  .btn-outline {
    display: inline-flex; align-items: center; gap: 8px;
    background: transparent; color: var(--white);
    padding: 14px 28px; border-radius: 8px;
    font-size: 14px; font-weight: 600; text-decoration: none;
    border: 2px solid rgba(255,255,255,0.4);
    transition: background 0.2s, border-color 0.2s, transform 0.2s;
  }
  .btn-outline:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.8); transform: translateY(-2px); }
  .hero-right {
    display: flex; justify-content: center; align-items: center;
    animation: fadeLeft 0.9s 0.5s ease both;
  }
  .hero-visual {
    position: relative; width: 100%; max-width: 520px; aspect-ratio: 4/3.2;
  }
  .hero-visual-main {
    position: absolute; inset: 0; border-radius: 16px; overflow: hidden;
    border: 1px solid rgba(255,255,255,0.12);
  }
  .hero-dots { position: absolute; bottom: -20px; right: -20px; display: flex; gap: 8px; }
  .hero-dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,0.25); cursor: pointer; transition: background 0.3s; }
  .hero-dot.active { background: var(--blue); }
  .hero-scroll {
    position: absolute; bottom: 32px; left: 50%; transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: 8px; z-index: 2;
    animation: fadeUp 1s 1.2s ease both;
  }
  .hero-scroll span { font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(255,255,255,0.45); }
  .scroll-bar { width: 1px; height: 40px; background: rgba(255,255,255,0.2); position: relative; overflow: hidden; }
  .scroll-bar::after { content: ''; position: absolute; top: -100%; left: 0; width: 100%; height: 100%; background: var(--blue); animation: scrollAnim 2s 1.5s ease infinite; }
  @keyframes scrollAnim { 0%{top:-100%} 50%{top:0} 100%{top:100%} }

  /* ── ABSTRACT SHAPES (used as image placeholders) ── */
  .shape-hero { width: 100%; height: 100%; }

  /* ── INTRO SECTION ── */
  .section { padding: var(--section-pad) clamp(20px, 5vw, 80px); }
  .section-alt { background: var(--gray-50); }
  .section-tag {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--blue); margin-bottom: 16px;
  }
  .section-tag::before { content: ''; width: 20px; height: 2px; background: var(--blue); border-radius: 2px; }
  .section-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(28px, 3.5vw, 48px);
    font-weight: 700; line-height: 1.1; letter-spacing: -0.025em;
    color: var(--gray-900); margin-bottom: 16px;
  }
  .section-sub {
    font-size: 17px; line-height: 1.7; font-weight: 300;
    color: var(--gray-600); max-width: 560px;
  }

  .intro-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
  .intro-text { }
  .intro-text p { font-size: 16px; line-height: 1.8; color: var(--gray-600); margin-bottom: 16px; }
  .intro-pillars { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 32px; }
  .intro-pillar {
    display: flex; align-items: center; gap: 12px;
    padding: 14px 16px; background: var(--white);
    border: 1px solid var(--gray-200); border-radius: 10px;
    transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
  }
  .intro-pillar:hover { border-color: var(--blue); box-shadow: 0 4px 16px rgba(0,122,245,0.1); transform: translateY(-2px); }
  .pillar-icon-box { width: 36px; height: 36px; border-radius: 8px; background: var(--blue-light); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .pillar-label { font-size: 13px; font-weight: 600; color: var(--gray-800); }
  .intro-visual { position: relative; }
  .intro-shape-wrap { border-radius: 16px; overflow: hidden; aspect-ratio: 1; background: var(--gray-100); display: flex; align-items: center; justify-content: center; }
  .intro-badge {
    position: absolute; bottom: -16px; left: -16px;
    background: var(--blue); color: var(--white);
    padding: 16px 20px; border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0,122,245,0.35);
  }
  .intro-badge-num { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800; line-height: 1; }
  .intro-badge-label { font-size: 11px; font-weight: 500; opacity: 0.85; margin-top: 2px; }

  /* ── COMPANIES GRID ── */
  .companies-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 48px; }
  .company-card {
    background: var(--white); border: 1px solid var(--gray-200); border-radius: 14px;
    overflow: hidden; text-decoration: none; color: inherit;
    transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
    display: flex; flex-direction: column;
  }
  .company-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(0,0,0,0.1); border-color: transparent; }
  .company-card-top { height: 5px; }
  .company-card-body { padding: 24px; flex: 1; display: flex; flex-direction: column; }
  .company-logo-wrap { height: 56px; display: flex; align-items: center; margin-bottom: 16px; }
  .company-logo-wrap img { max-height: 48px; max-width: 140px; object-fit: contain; }
  .company-logo-placeholder { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800; color: var(--gray-800); }
  .company-industry { font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gray-400); margin-bottom: 8px; }
  .company-name { font-family: 'Syne', sans-serif; font-size: 17px; font-weight: 700; color: var(--gray-900); margin-bottom: 8px; }
  .company-desc { font-size: 14px; line-height: 1.6; color: var(--gray-600); flex: 1; }
  .company-link {
    display: inline-flex; align-items: center; gap: 6px; margin-top: 16px;
    font-size: 13px; font-weight: 600; color: var(--blue);
    transition: gap 0.2s;
  }
  .company-card:hover .company-link { gap: 10px; }

  /* ── SERVICES ── */
  .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 48px; }
  .service-card {
    background: var(--white); border: 1px solid var(--gray-200);
    border-radius: 14px; padding: 32px 28px;
    transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
    position: relative; overflow: hidden;
  }
  .service-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: var(--blue); transform: scaleX(0); transform-origin: left;
    transition: transform 0.3s ease;
  }
  .service-card:hover::before { transform: scaleX(1); }
  .service-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.08); }
  .service-icon { width: 48px; height: 48px; background: var(--blue-light); border-radius: 10px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; }
  .service-icon svg { width: 24px; height: 24px; color: var(--blue); }
  .service-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; color: var(--gray-900); margin-bottom: 10px; }
  .service-desc { font-size: 14px; line-height: 1.65; color: var(--gray-600); }

  /* ── STATS ── */
  .stats-section {
    background: var(--gray-900); padding: var(--section-pad) clamp(20px, 5vw, 80px);
  }
  .stats-inner { display: grid; grid-template-columns: repeat(4, 1fr); gap: 40px; }
  .stat-item { text-align: center; }
  .stat-num { font-family: 'Syne', sans-serif; font-size: clamp(36px, 4vw, 56px); font-weight: 800; color: var(--white); line-height: 1; margin-bottom: 8px; }
  .stat-num span { color: var(--blue); }
  .stat-label { font-size: 14px; color: rgba(255,255,255,0.5); font-weight: 400; letter-spacing: 0.03em; }
  .stat-divider { width: 1px; background: rgba(255,255,255,0.08); }

  /* ── FEATURED PROJECTS ── */
  .projects-list { display: flex; flex-direction: column; gap: 0; margin-top: 48px; }
  .project-row {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 0; align-items: stretch;
    border-radius: 16px; overflow: hidden;
    margin-bottom: 20px; border: 1px solid var(--gray-200);
    transition: box-shadow 0.25s;
  }
  .project-row:hover { box-shadow: 0 12px 40px rgba(0,0,0,0.08); }
  .project-row.reverse { direction: rtl; }
  .project-row.reverse > * { direction: ltr; }
  .project-visual { background: var(--gray-100); min-height: 280px; display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .project-info { padding: 40px; display: flex; flex-direction: column; justify-content: center; background: var(--white); }
  .project-tag { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--blue); margin-bottom: 12px; }
  .project-title { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 700; color: var(--gray-900); margin-bottom: 12px; }
  .project-desc { font-size: 15px; line-height: 1.65; color: var(--gray-600); margin-bottom: 20px; }
  .project-link { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 600; color: var(--blue); text-decoration: none; transition: gap 0.2s; }
  .project-link:hover { gap: 10px; }

  /* ── NEWS ── */
  .news-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 48px; }
  .news-card {
    background: var(--white); border: 1px solid var(--gray-200); border-radius: 14px;
    overflow: hidden; text-decoration: none; color: inherit;
    transition: transform 0.25s, box-shadow 0.25s;
  }
  .news-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.09); }
  .news-thumb { aspect-ratio: 16/9; overflow: hidden; display: flex; align-items: center; justify-content: center; }
  .news-body { padding: 20px; }
  .news-cat { font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--blue); margin-bottom: 8px; }
  .news-title { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; color: var(--gray-900); line-height: 1.3; margin-bottom: 10px; }
  .news-excerpt { font-size: 14px; line-height: 1.6; color: var(--gray-600); margin-bottom: 14px; }
  .news-meta { font-size: 12px; color: var(--gray-400); display: flex; align-items: center; gap: 8px; }
  .news-meta-dot { width: 3px; height: 3px; border-radius: 50%; background: var(--gray-400); }

  /* ── PARTNERS ── */
  .partners-strip {
    display: flex; align-items: center; justify-content: center;
    flex-wrap: wrap; gap: 32px 48px; margin-top: 40px;
    padding: 32px; background: var(--white); border: 1px solid var(--gray-200);
    border-radius: 16px;
  }
  .partner-logo {
    height: 36px; opacity: 0.45; filter: grayscale(1);
    transition: opacity 0.2s, filter 0.2s;
    object-fit: contain;
  }
  .partner-logo:hover { opacity: 1; filter: none; }
  .partner-placeholder {
    font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
    color: var(--gray-400); letter-spacing: 0.08em; text-transform: uppercase;
    transition: color 0.2s;
  }
  .partner-placeholder:hover { color: var(--blue); }

  /* ── CTA BANNER ── */
  .cta-banner {
    background: var(--blue); padding: 80px clamp(20px, 5vw, 80px);
    text-align: center; position: relative; overflow: hidden;
  }
  .cta-banner::before {
    content: ''; position: absolute;
    top: -60%; right: -10%; width: 500px; height: 500px;
    background: rgba(255,255,255,0.05); border-radius: 50%;
    pointer-events: none;
  }
  .cta-banner::after {
    content: ''; position: absolute;
    bottom: -40%; left: -5%; width: 300px; height: 300px;
    background: rgba(0,0,0,0.06); border-radius: 50%;
    pointer-events: none;
  }
  .cta-title { font-family: 'Syne', sans-serif; font-size: clamp(28px, 3.5vw, 48px); font-weight: 800; color: var(--white); margin-bottom: 14px; position: relative; z-index: 1; letter-spacing: -0.02em; }
  .cta-sub { font-size: 17px; color: rgba(255,255,255,0.8); margin-bottom: 36px; position: relative; z-index: 1; }
  .btn-white {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--white); color: var(--blue);
    padding: 15px 32px; border-radius: 8px;
    font-size: 15px; font-weight: 700; text-decoration: none;
    transition: transform 0.2s, box-shadow 0.2s;
    position: relative; z-index: 1;
  }
  .btn-white:hover { transform: translateY(-3px); box-shadow: 0 16px 40px rgba(0,0,0,0.2); }

  /* ── FOOTER ── */
  .footer { background: var(--gray-900); padding: 64px clamp(20px, 5vw, 80px) 0; }
  .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 60px; padding-bottom: 48px; border-bottom: 1px solid rgba(255,255,255,0.08); }
  .footer-brand { }
  .footer-logo { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
  .footer-logo-text { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800; color: var(--white); }
  .footer-tagline { font-size: 15px; color: rgba(255,255,255,0.45); line-height: 1.6; margin-bottom: 24px; max-width: 300px; }
  .footer-contact-item { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 12px; }
  .footer-contact-label { font-size: 13px; color: rgba(255,255,255,0.35); min-width: 70px; }
  .footer-contact-val { font-size: 13px; color: rgba(255,255,255,0.7); }
  .footer-socials { display: flex; gap: 10px; margin-top: 24px; }
  .social-icon {
    width: 36px; height: 36px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12);
    display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.5);
    text-decoration: none; font-size: 14px; font-weight: 700;
    transition: border-color 0.2s, color 0.2s, background 0.2s;
  }
  .social-icon:hover { border-color: var(--blue); color: var(--white); background: rgba(0,122,245,0.15); }
  .footer-col h4 { font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.35); margin-bottom: 16px; }
  .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 8px; }
  .footer-col ul li a { font-size: 14px; color: rgba(255,255,255,0.55); text-decoration: none; transition: color 0.2s; }
  .footer-col ul li a:hover { color: var(--white); }
  .footer-bottom { padding: 20px 0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
  .footer-copy { font-size: 13px; color: rgba(255,255,255,0.3); }
  .footer-legal { display: flex; gap: 20px; }
  .footer-legal a { font-size: 13px; color: rgba(255,255,255,0.3); text-decoration: none; }
  .footer-legal a:hover { color: rgba(255,255,255,0.6); }

  /* ── REVEAL ── */
  .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.65s ease, transform 0.65s ease; }
  .reveal.visible { opacity: 1; transform: none; }
  .reveal-left { opacity: 0; transform: translateX(-28px); transition: opacity 0.65s ease, transform 0.65s ease; }
  .reveal-left.visible { opacity: 1; transform: none; }
  .reveal-right { opacity: 0; transform: translateX(28px); transition: opacity 0.65s ease, transform 0.65s ease; }
  .reveal-right.visible { opacity: 1; transform: none; }

  /* ── ANIMATIONS ── */
  @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
  @keyframes fadeLeft { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: none; } }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .intro-grid { grid-template-columns: 1fr; gap: 48px; }
    .companies-grid { grid-template-columns: repeat(2, 1fr); }
    .services-grid { grid-template-columns: repeat(2, 1fr); }
    .stats-inner { grid-template-columns: repeat(2, 1fr); gap: 32px; }
    .stat-divider { display: none; }
    .news-grid { grid-template-columns: repeat(2, 1fr); }
    .footer-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
    .project-row { grid-template-columns: 1fr; }
    .project-row.reverse { direction: ltr; }
  }
  @media (max-width: 768px) {
    .nav-links { display: none; }
    .lang-toggle { display: none; }
    .hamburger { display: flex; }
    .hero-content { grid-template-columns: 1fr; }
    .hero-right { display: none; }
    .companies-grid { grid-template-columns: 1fr; }
    .services-grid { grid-template-columns: 1fr; }
    .stats-inner { grid-template-columns: repeat(2, 1fr); }
    .news-grid { grid-template-columns: 1fr; }
    .intro-pillars { grid-template-columns: 1fr; }
    .footer-grid { grid-template-columns: 1fr; gap: 32px; }
    .footer-bottom { flex-direction: column; text-align: center; }
  }
`;

// ─── DATA ────────────────────────────────────────────────────────────────────
const HERO_SLIDES = [
  { id: 1, bg: "#0d2340", accent: "#1a4a8a" },
  { id: 2, bg: "#0a2218", accent: "#1a5c3a" },
  { id: 3, bg: "#1a1020", accent: "#3a1860" },
  { id: 4, bg: "#1a0d0d", accent: "#5c1a1a" },
  { id: 5, bg: "#0d1a2e", accent: "#1a3a6b" },
  { id: 6, bg: "#141414", accent: "#2a2a2a" },
];

const COMPANIES = [
  { name: "One More Restaurant", industry: "Food & Hospitality", desc: "A premium dining experience rooted in Cambodian culture and culinary tradition.", color: "#6B8C52", url: "https://www.onemorerestaurant.com/about-us/", logoKey: "restaurant" },
  { name: "NVC Corporation", industry: "Corporate Management", desc: "Manages Vital Premium Water operations and strategic corporate investments.", color: "#1A3A6B", url: null, logoKey: "nvc" },
  { name: "Vital Premium Water", industry: "Beverages", desc: "Cambodia's trusted bottled drinking water brand with nationwide distribution.", color: "#1B6FBF", url: "https://www.vital.com.kh/en/vital/", logoKey: "vital" },
  { name: "One More Kitchen", industry: "Food Products", desc: "Quality household sauces and seasonings — ketchup, soybean, oyster sauce, and more.", color: "#6B6B3A", url: null, logoKey: "kitchen" },
  { name: "One Fraternity Ltd", industry: "Distribution", desc: "Leading distributor of consumer goods with a logistics network covering every corner of Cambodia.", color: "#B8960C", url: "https://www.onefraternity.com.kh/en/", logoKey: "fraternity" },
  { name: "Mee Chiet", industry: "Food Manufacturing", desc: "An emerging instant noodle brand built for Cambodian taste and everyday affordability.", color: "#F07820", url: "https://www.meechiet.com.kh/", logoKey: "meechiet" },
];

const SERVICES = [
  { title: "Manufacturing", desc: "End-to-end production capabilities from raw materials to finished consumer goods, built on quality and precision.", icon: "M" },
  { title: "Marketing & Branding", desc: "360° brand activation strategies that build consumer demand and lasting brand equity across Cambodia.", icon: "B" },
  { title: "Sales & Distribution", desc: "Nationwide sales force and logistics network ensuring your products reach every consumer efficiently.", icon: "D" },
  { title: "Supply Chain Management", desc: "Optimized supply chain solutions reducing cost and increasing speed from procurement to last-mile delivery.", icon: "S" },
  { title: "Export & Trade", desc: "Connecting Cambodian products to ASEAN markets with full export documentation and compliance support.", icon: "E" },
  { title: "Business Consulting", desc: "Strategic advisory for market entry, operational efficiency, and growth in Southeast Asia.", icon: "C" },
];

const STATS = [
  { num: 16, suffix: "+", label: "Years of Experience" },
  { num: 500, suffix: "+", label: "Total Employees" },
  { num: 25, suffix: "", label: "Provinces Covered" },
  { num: 6, suffix: "", label: "Subsidiary Companies" },
];

const PROJECTS = [
  { tag: "Distribution Network", title: "Nationwide Consumer Goods Distribution", desc: "One Fraternity Ltd built a trusted logistics network covering all 25 provinces of Cambodia, connecting major FMCG brands directly to consumers.", color: "#1a3a6b" },
  { tag: "Brand Building", title: "Vital Premium Water Market Leadership", desc: "Over ten consecutive years, OML marketed Vital Premium Water to become a category leader in Cambodia's bottled water industry.", color: "#1B6FBF" },
  { tag: "Food Manufacturing", title: "Mee Chiet Instant Noodle Launch", desc: "From product development to nationwide shelf presence — OML built and scaled an emerging instant noodle brand beloved by Cambodian families.", color: "#F07820" },
];

const NEWS = [
  { cat: "Corporate News", title: "OML Expands Distribution Network to All 25 Provinces", excerpt: "One More Ltd strengthens its national logistics footprint to ensure faster, more reliable delivery for all partner brands.", date: "Dec 2024", read: "3 min read" },
  { cat: "Partnerships", title: "One Fraternity Signs New FMCG Distribution Agreement", excerpt: "A landmark partnership agreement positions One Fraternity Ltd as the exclusive national distributor for a leading regional brand.", date: "Nov 2024", read: "4 min read" },
  { cat: "Events", title: "OML Team Celebrates 16 Years of Business Excellence", excerpt: "One More Ltd marked its 16th anniversary with a celebration of growth, resilience, and commitment to improving life quality in Cambodia.", date: "Oct 2024", read: "2 min read" },
];

const PARTNERS = ["Unilever", "Nestlé", "P&G", "Coca-Cola", "Pepsi", "Caltex", "Samsung", "LG"];

// ─── ABSTRACT SHAPE COMPONENTS ──────────────────────────────────────────────
function HeroShape({ bg, accent }) {
  return (
    <svg viewBox="0 0 600 450" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      <rect width="600" height="450" fill={bg} />
      <circle cx="420" cy="160" r="180" fill={accent} opacity="0.4" />
      <circle cx="520" cy="320" r="100" fill={accent} opacity="0.25" />
      <rect x="60" y="80" width="200" height="3" rx="2" fill="rgba(255,255,255,0.1)" />
      <rect x="60" y="96" width="140" height="3" rx="2" fill="rgba(255,255,255,0.06)" />
      <rect x="60" y="112" width="170" height="3" rx="2" fill="rgba(255,255,255,0.08)" />
      <circle cx="300" cy="220" r="60" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      <circle cx="300" cy="220" r="90" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <rect x="100" y="280" width="80" height="80" rx="8" fill="rgba(255,255,255,0.04)" />
      <rect x="200" y="300" width="60" height="60" rx="8" fill="rgba(255,255,255,0.03)" />
      <path d="M380 60 L420 120 L340 120 Z" fill="rgba(255,255,255,0.05)" />
    </svg>
  );
}

function AbstractShape({ color = "#007af5", style = {} }) {
  return (
    <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", ...style }}>
      <rect width="400" height="400" fill={`${color}08`} />
      <circle cx="200" cy="200" r="120" fill={`${color}12`} />
      <circle cx="280" cy="130" r="70" fill={`${color}18`} />
      <circle cx="130" cy="280" r="50" fill={`${color}10`} />
      <rect x="160" y="160" width="80" height="80" rx="12" fill={`${color}20`} transform="rotate(20 200 200)" />
    </svg>
  );
}

function NewsThumb({ color = "#007af5" }) {
  return (
    <svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      <rect width="400" height="225" fill={`${color}10`} />
      <circle cx="200" cy="112" r="80" fill={`${color}18`} />
      <circle cx="320" cy="50" r="50" fill={`${color}12`} />
      <rect x="60" y="140" width="120" height="8" rx="4" fill={`${color}20`} />
      <rect x="60" y="156" width="80" height="8" rx="4" fill={`${color}14`} />
    </svg>
  );
}

// ─── SERVICE ICONS ──────────────────────────────────────────────────────────
function ServiceIcon({ type }) {
  const icons = {
    M: <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
    B: <><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></>,
    D: <><rect x="1" y="3" width="15" height="13" /><path d="M16 8l5-5m0 0v5m0-5h-5" /></>,
    S: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /></>,
    E: <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>,
    C: <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 24, height: 24, color: "var(--blue)" }}>
      {icons[type]}
    </svg>
  );
}

// ─── COUNTER ────────────────────────────────────────────────────────────────
function useCounter(target, active) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const dur = 1800;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * ease));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target]);
  return val;
}

function StatItem({ num, suffix, label }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const val = useCounter(num, active);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setActive(true); obs.disconnect(); } }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-num">{val}<span>{suffix}</span></div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

// ─── REVEAL HOOK ────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────
export default function OMLHomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [slide, setSlide] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 4500);
    return () => clearInterval(t);
  }, []);

  const navLinks = ["Home", "About Us", "Our Companies", "Gallery", "Careers", "News", "Contact"];

  return (
    <>
      <style>{styles}</style>

      {/* ── NAV ── */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <a href="#" className="nav-logo">
          <div className="nav-logo-mark">
            <svg viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4h6v6H4V4z" fill="white" opacity="0.9" />
              <path d="M12 4h6v6h-6V4z" fill="white" opacity="0.6" />
              <path d="M4 12h6v6H4v-6z" fill="white" opacity="0.6" />
              <path d="M12 12h6v6h-6v-6z" fill="white" opacity="0.9" />
            </svg>
          </div>
          <span className="nav-logo-text">One More Ltd</span>
        </a>
        <div className="nav-links">
          {navLinks.map(l => <a key={l} href="#" className="nav-link">{l}</a>)}
        </div>
        <div className="nav-right">
          <button className="lang-toggle">
            <span>🇬🇧</span> EN
          </button>
          <button className="hamburger" onClick={() => setMobileOpen(o => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-nav${mobileOpen ? " open" : ""}`}>
        {navLinks.map(l => <a key={l} href="#" onClick={() => setMobileOpen(false)}>{l}</a>)}
        <div style={{ display: "flex", gap: 12, padding: "12px 0" }}>
          <button className="lang-toggle" style={{ border: "1px solid #e2e8f0", color: "#475569" }}>🇬🇧 EN</button>
          <button className="lang-toggle" style={{ border: "1px solid #e2e8f0", color: "#475569" }}>🇰🇭 KH</button>
        </div>
      </div>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg-slides">
          {HERO_SLIDES.map((s, i) => (
            <div key={s.id} className={`hero-slide${i === slide ? " active" : ""}`}>
              <HeroShape bg={s.bg} accent={s.accent} />
            </div>
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-tag">🇰🇭 Cambodia's Business Conglomerate</div>
            <h1 className="hero-h1">Cambodia's<br /><span className="accent">Trusted</span><br />Partner.</h1>
            <p className="hero-sub">One More Ltd is a fully integrated conglomerate operating across manufacturing, marketing, sales, and distribution — improving life quality across the Kingdom.</p>
            <div className="hero-btns">
              <a href="#about" className="btn-primary">Learn More About OML →</a>
              <a href="#companies" className="btn-outline">Explore All Companies</a>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-visual">
              <div className="hero-visual-main">
                {HERO_SLIDES.map((s, i) => (
                  <div key={s.id} style={{ position: "absolute", inset: 0, opacity: i === slide ? 1 : 0, transition: "opacity 1.2s ease" }}>
                    <AbstractShape color={s.accent.replace("1a", "#1a")} style={{ width: "100%", height: "100%" }} />
                  </div>
                ))}
              </div>
              <div className="hero-dots">
                {HERO_SLIDES.map((_, i) => (
                  <div key={i} className={`hero-dot${i === slide ? " active" : ""}`} onClick={() => setSlide(i)} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-bar" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="section" id="about">
        <div className="intro-grid">
          <div className="intro-text reveal-left">
            <div className="section-tag">Who We Are</div>
            <h2 className="section-title">More Than a Company.<br />An Ecosystem.</h2>
            <p>One More Ltd (OML) is a Cambodian business conglomerate with over 16 years of experience operating at the intersection of manufacturing, brand building, and nationwide distribution.</p>
            <p>We are home to six subsidiary companies spanning food & beverage, hospitality, consumer goods, and distribution — all united under a single mission: to improve life quality in Cambodia and beyond.</p>
            <div className="intro-pillars">
              {[
                { icon: "🏭", label: "Manufacturing" },
                { icon: "📣", label: "Marketing" },
                { icon: "🚚", label: "Distribution" },
                { icon: "🤝", label: "Partnerships" },
              ].map(p => (
                <div className="intro-pillar" key={p.label}>
                  <div className="pillar-icon-box"><span style={{ fontSize: 18 }}>{p.icon}</span></div>
                  <span className="pillar-label">{p.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="intro-visual reveal-right">
            <div className="intro-shape-wrap">
              <AbstractShape color="#007af5" />
            </div>
            <div className="intro-badge">
              <div className="intro-badge-num">16+</div>
              <div className="intro-badge-label">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPANIES ── */}
      <section className="section section-alt" id="companies">
        <div className="reveal">
          <div className="section-tag">Our Business Ecosystem</div>
          <h2 className="section-title">Six Companies.<br />One Vision.</h2>
          <p className="section-sub">A diversified portfolio of businesses united by shared values and a commitment to excellence across Cambodia.</p>
        </div>
        <div className="companies-grid">
          {COMPANIES.map((c, i) => (
            <a
              key={c.name}
              className="company-card reveal"
              href={c.url || "#contact"}
              target={c.url ? "_blank" : "_self"}
              rel="noopener noreferrer"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="company-card-top" style={{ background: c.color }} />
              <div className="company-card-body">
                <div className="company-logo-wrap">
                  <div className="company-logo-placeholder" style={{ color: c.color }}>{c.name.split(" ").map(w => w[0]).join("").slice(0, 3)}</div>
                </div>
                <div className="company-industry">{c.industry}</div>
                <div className="company-name">{c.name}</div>
                <p className="company-desc">{c.desc}</p>
                <div className="company-link" style={{ color: c.color }}>
                  {c.url ? "Visit Website" : "Learn More"} →
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section" id="services">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 0 }}>
          <div className="reveal">
            <div className="section-tag">What We Do</div>
            <h2 className="section-title">Integrated Services<br />for Lasting Growth</h2>
          </div>
          <p className="section-sub reveal" style={{ marginBottom: 0 }}>From production floor to retail shelf — we provide the full commercial infrastructure your brand needs to thrive in Cambodia.</p>
        </div>
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <div className="service-card reveal" key={s.title} style={{ transitionDelay: `${i * 0.07}s` }}>
              <div className="service-icon"><ServiceIcon type={s.icon} /></div>
              <div className="service-title">{s.title}</div>
              <p className="service-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── STATS ── */}
      <div className="stats-section">
        <div className="stats-inner">
          {STATS.map((s, i) => (
            <StatItem key={s.label} {...s} />
          ))}
        </div>
      </div>

      {/* ── FEATURED PROJECTS ── */}
      <section className="section section-alt">
        <div className="reveal">
          <div className="section-tag">Featured Operations</div>
          <h2 className="section-title">Impact at Scale</h2>
          <p className="section-sub">Proven track record across Cambodia's most competitive consumer markets.</p>
        </div>
        <div className="projects-list">
          {PROJECTS.map((p, i) => (
            <div className={`project-row reveal${i % 2 === 1 ? " reverse" : ""}`} key={p.title}>
              <div className="project-visual">
                <AbstractShape color={p.color} />
              </div>
              <div className="project-info">
                <div className="project-tag">{p.tag}</div>
                <div className="project-title">{p.title}</div>
                <p className="project-desc">{p.desc}</p>
                <a href="#" className="project-link">Read Full Story →</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── NEWS ── */}
      <section className="section">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
          <div className="reveal">
            <div className="section-tag">Latest Updates</div>
            <h2 className="section-title">News & Media</h2>
          </div>
          <a href="#news" className="btn-primary reveal" style={{ marginBottom: 0 }}>View All News →</a>
        </div>
        <div className="news-grid">
          {NEWS.map((n, i) => (
            <a className="news-card reveal" href="#" key={n.title} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="news-thumb">
                <NewsThumb color={["#007af5", "#6B8C52", "#F07820"][i]} />
              </div>
              <div className="news-body">
                <div className="news-cat">{n.cat}</div>
                <div className="news-title">{n.title}</div>
                <p className="news-excerpt">{n.excerpt}</p>
                <div className="news-meta">{n.date}<span className="news-meta-dot" />{n.read}</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── PARTNERS ── */}
      <section className="section section-alt">
        <div className="reveal" style={{ textAlign: "center" }}>
          <div className="section-tag" style={{ justifyContent: "center" }}>Our Network</div>
          <h2 className="section-title">Partners & Clients</h2>
          <p className="section-sub" style={{ margin: "0 auto" }}>Trusted by leading regional and international brands across Cambodia.</p>
        </div>
        <div className="partners-strip reveal">
          {PARTNERS.map(p => (
            <span className="partner-placeholder" key={p}>{p}</span>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <div className="cta-banner">
        <h2 className="cta-title">Ready to Grow Your Business<br />Across Cambodia?</h2>
        <p className="cta-sub">Join hundreds of businesses that trust OML as their strategic partner.</p>
        <a href="#contact" className="btn-white">Get In Touch →</a>
      </div>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="nav-logo-mark" style={{ width: 32, height: 32 }}>
                <svg viewBox="0 0 22 22" fill="none" style={{ width: 18, height: 18 }}>
                  <path d="M4 4h6v6H4V4z" fill="white" opacity="0.9" />
                  <path d="M12 4h6v6h-6V4z" fill="white" opacity="0.6" />
                  <path d="M4 12h6v6H4v-6z" fill="white" opacity="0.6" />
                  <path d="M12 12h6v6h-6v-6z" fill="white" opacity="0.9" />
                </svg>
              </div>
              <span className="footer-logo-text">One More Ltd</span>
            </div>
            <p className="footer-tagline">Improving life quality through manufacturing, marketing, and distribution across the Kingdom of Cambodia.</p>
            <div className="footer-contact-item"><span className="footer-contact-label">Address</span><span className="footer-contact-val">Phnom Penh, Cambodia</span></div>
            <div className="footer-contact-item"><span className="footer-contact-label">Phone</span><span className="footer-contact-val">+855 XX XXX XXXX</span></div>
            <div className="footer-contact-item"><span className="footer-contact-label">Email</span><span className="footer-contact-val">info@oml.com.kh</span></div>
            <div className="footer-contact-item"><span className="footer-contact-label">Hours</span><span className="footer-contact-val">Mon–Fri, 8AM–6PM</span></div>
            <div className="footer-socials">
              {["f", "in", "tg", "ig", "yt"].map(s => <a key={s} href="#" className="social-icon">{s.toUpperCase()}</a>)}
            </div>
          </div>
          <div className="footer-col">
            <h4>Our Companies</h4>
            <ul>
              {COMPANIES.map(c => <li key={c.name}><a href={c.url || "#"}>{c.name}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {["About Us", "Our Services", "News & Media", "Gallery", "Careers", "Contact Us", "Privacy Policy", "Terms & Conditions"].map(l => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">© {new Date().getFullYear()} One More Ltd. All rights reserved. · Kingdom of Cambodia</div>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </footer>
    </>
  );
}
