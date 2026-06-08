import { useState, useEffect, useRef } from "react";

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
  .nav-logo-text { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; color: var(--gray-900); letter-spacing: -0.02em; }
  .nav-links { display: flex; align-items: center; gap: 4px; }
  .nav-link { font-size: 14px; font-weight: 500; padding: 8px 14px; border-radius: 6px; color: var(--gray-600); text-decoration: none; transition: color 0.2s, background 0.2s; }
  .nav-link:hover, .nav-link.active { color: var(--blue); background: var(--blue-light); }
  .nav-right { display: flex; align-items: center; gap: 12px; }
  .lang-toggle { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500; padding: 7px 12px; border-radius: 6px; border: 1px solid var(--gray-200); color: var(--gray-600); background: transparent; cursor: pointer; transition: all 0.2s; }
  .lang-toggle:hover { background: var(--gray-100); }
  .hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; padding: 4px; }
  .hamburger span { display: block; width: 24px; height: 2px; border-radius: 2px; background: var(--gray-900); transition: 0.3s; }
  .mobile-nav { display: none; position: fixed; top: var(--nav-h); left: 0; right: 0; background: var(--white); border-bottom: 1px solid var(--gray-200); padding: 16px 24px; flex-direction: column; gap: 4px; z-index: 999; }
  .mobile-nav.open { display: flex; }
  .mobile-nav a { font-size: 15px; font-weight: 500; color: var(--gray-800); padding: 10px 12px; border-radius: 8px; text-decoration: none; }
  .mobile-nav a:hover { background: var(--blue-light); color: var(--blue); }

  /* ── PAGE HERO ── */
  .page-hero {
    padding-top: var(--nav-h);
    background: var(--gray-900);
    position: relative; overflow: hidden;
    min-height: 380px;
    display: flex; align-items: center;
  }
  .page-hero-bg {
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 70% 80% at 80% 50%, rgba(0,122,245,0.12) 0%, transparent 70%),
                radial-gradient(ellipse 40% 50% at 20% 80%, rgba(0,94,203,0.08) 0%, transparent 60%);
  }
  .page-hero-grid {
    position: absolute; inset: 0;
    background-image: linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 48px 48px;
  }
  .page-hero-content {
    position: relative; z-index: 2;
    padding: 64px clamp(20px, 5vw, 80px);
    width: 100%;
  }
  .breadcrumb { display: flex; align-items: center; gap: 8px; margin-bottom: 20px; }
  .breadcrumb a { font-size: 13px; color: rgba(255,255,255,0.4); text-decoration: none; transition: color 0.2s; }
  .breadcrumb a:hover { color: rgba(255,255,255,0.8); }
  .breadcrumb-sep { font-size: 13px; color: rgba(255,255,255,0.2); }
  .breadcrumb-current { font-size: 13px; color: rgba(255,255,255,0.6); }
  .page-hero-tag { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); background: rgba(0,122,245,0.15); border: 1px solid rgba(0,122,245,0.3); padding: 6px 14px; border-radius: 20px; margin-bottom: 20px; }
  .page-hero-title { font-family: 'Syne', sans-serif; font-size: clamp(36px, 5vw, 64px); font-weight: 800; color: var(--white); line-height: 1.05; letter-spacing: -0.03em; margin-bottom: 16px; }
  .page-hero-title span { color: var(--blue); }
  .page-hero-sub { font-size: 18px; color: rgba(255,255,255,0.6); max-width: 560px; line-height: 1.6; font-weight: 300; }
  .page-hero-tabs {
    display: flex; gap: 4px; margin-top: 40px; flex-wrap: wrap;
  }
  .hero-tab {
    padding: 10px 20px; border-radius: 6px; font-size: 13px; font-weight: 600;
    color: rgba(255,255,255,0.5); background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.08); cursor: pointer;
    transition: all 0.2s; text-decoration: none;
  }
  .hero-tab:hover { color: var(--white); background: rgba(255,255,255,0.1); }
  .hero-tab.active { color: var(--white); background: var(--blue); border-color: var(--blue); }

  /* ── SHARED ── */
  .section { padding: var(--section-pad) clamp(20px, 5vw, 80px); }
  .section-alt { background: var(--gray-50); }
  .section-tag { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); margin-bottom: 16px; }
  .section-tag::before { content: ''; width: 20px; height: 2px; background: var(--blue); border-radius: 2px; }
  .section-title { font-family: 'Syne', sans-serif; font-size: clamp(28px, 3.5vw, 48px); font-weight: 700; line-height: 1.1; letter-spacing: -0.025em; color: var(--gray-900); margin-bottom: 16px; }
  .section-sub { font-size: 17px; line-height: 1.7; font-weight: 300; color: var(--gray-600); max-width: 560px; }
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
  .two-col-text p { font-size: 16px; line-height: 1.8; color: var(--gray-600); margin-bottom: 16px; }

  /* ── ABSTRACT SHAPES ── */
  .shape-box { border-radius: 16px; overflow: hidden; display: flex; align-items: center; justify-content: center; background: var(--gray-100); }

  /* ── STORY ── */
  .story-visual { position: relative; }
  .story-shape-wrap { aspect-ratio: 4/5; }
  .story-badge {
    position: absolute; top: -18px; right: -18px;
    background: var(--blue); color: var(--white);
    padding: 18px 22px; border-radius: 12px;
    box-shadow: 0 8px 28px rgba(0,122,245,0.35);
    text-align: center;
  }
  .story-badge-num { font-family: 'Syne', sans-serif; font-size: 30px; font-weight: 800; line-height: 1; }
  .story-badge-label { font-size: 11px; opacity: 0.85; margin-top: 3px; }
  .story-badge-2 {
    position: absolute; bottom: -18px; left: -18px;
    background: var(--gray-900); color: var(--white);
    padding: 16px 20px; border-radius: 12px;
    box-shadow: 0 8px 28px rgba(0,0,0,0.25);
  }
  .story-badge-2-label { font-size: 11px; color: rgba(255,255,255,0.5); margin-bottom: 4px; }
  .story-badge-2-val { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; }

  /* ── VISION MISSION ── */
  .vm-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 48px; }
  .vm-card {
    border-radius: 16px; padding: 40px 36px; position: relative; overflow: hidden;
  }
  .vm-card-vision { background: var(--blue); color: var(--white); }
  .vm-card-mission { background: var(--gray-900); color: var(--white); }
  .vm-card-label { font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.6; margin-bottom: 16px; }
  .vm-card-title { font-family: 'Syne', sans-serif; font-size: clamp(20px, 2.5vw, 28px); font-weight: 700; line-height: 1.2; margin-bottom: 16px; }
  .vm-card-text { font-size: 15px; line-height: 1.75; opacity: 0.75; font-weight: 300; }
  .vm-card::after {
    content: ''; position: absolute;
    bottom: -40px; right: -40px;
    width: 180px; height: 180px; border-radius: 50%;
    background: rgba(255,255,255,0.05);
    pointer-events: none;
  }

  /* ── CORE VALUES ── */
  .values-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; margin-top: 48px; }
  .value-card {
    background: var(--white); border: 1px solid var(--gray-200); border-radius: 14px;
    padding: 28px 20px; text-align: center;
    transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
    position: relative; overflow: hidden;
  }
  .value-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(0,0,0,0.08); border-color: var(--blue); }
  .value-letter {
    font-family: 'Syne', sans-serif; font-size: 48px; font-weight: 800;
    color: var(--blue-light); margin-bottom: 8px; line-height: 1;
    transition: color 0.25s;
  }
  .value-card:hover .value-letter { color: var(--blue); opacity: 0.15; }
  .value-icon { font-size: 28px; margin-bottom: 12px; }
  .value-title { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; color: var(--gray-900); margin-bottom: 8px; }
  .value-desc { font-size: 13px; color: var(--gray-600); line-height: 1.55; }
  .value-badge {
    position: absolute; top: 12px; left: 12px;
    width: 24px; height: 24px; border-radius: 6px;
    background: var(--blue); color: var(--white);
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 800;
  }

  /* ── LEADERSHIP ── */
  .leadership-wrap {
    display: grid; grid-template-columns: 1fr 1.4fr; gap: 80px; align-items: center;
  }
  .leader-photo-wrap { position: relative; }
  .leader-photo-box { aspect-ratio: 3/4; border-radius: 16px; overflow: hidden; }
  .leader-name-card {
    position: absolute; bottom: -20px; right: -20px;
    background: var(--white); border: 1px solid var(--gray-200);
    border-radius: 12px; padding: 16px 20px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.08);
  }
  .leader-name { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; color: var(--gray-900); margin-bottom: 3px; }
  .leader-role { font-size: 12px; color: var(--blue); font-weight: 600; }
  .leader-quote-wrap { }
  .quote-mark { font-family: 'Syne', sans-serif; font-size: 80px; font-weight: 800; color: var(--blue-light); line-height: 0.6; margin-bottom: 20px; display: block; }
  .leader-quote { font-family: 'Syne', sans-serif; font-size: clamp(18px, 2vw, 24px); font-weight: 600; line-height: 1.5; color: var(--gray-900); margin-bottom: 24px; letter-spacing: -0.01em; }
  .leader-full-letter {
    background: var(--gray-50); border-left: 3px solid var(--blue);
    border-radius: 0 12px 12px 0; padding: 24px 28px;
    font-size: 15px; line-height: 1.8; color: var(--gray-600); font-weight: 300;
    font-style: italic;
    max-height: 260px; overflow-y: auto;
  }
  .leader-full-letter::-webkit-scrollbar { width: 4px; }
  .leader-full-letter::-webkit-scrollbar-track { background: transparent; }
  .leader-full-letter::-webkit-scrollbar-thumb { background: var(--gray-200); border-radius: 2px; }
  .leader-sig { margin-top: 20px; }
  .leader-sig-name { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; color: var(--gray-900); }
  .leader-sig-title { font-size: 13px; color: var(--blue); font-weight: 600; margin-top: 3px; }

  /* ── TIMELINE ── */
  .timeline-wrap { position: relative; margin-top: 64px; }
  .timeline-line {
    position: absolute; left: 50%; top: 0; bottom: 0;
    width: 2px; background: var(--gray-200); transform: translateX(-50%);
  }
  .timeline-line-fill {
    position: absolute; top: 0; left: 0; right: 0;
    background: var(--blue); transition: height 1.5s ease;
  }
  .timeline-items { display: flex; flex-direction: column; gap: 0; }
  .timeline-item {
    display: grid; grid-template-columns: 1fr 60px 1fr;
    align-items: center; gap: 0; margin-bottom: 48px;
    position: relative;
  }
  .timeline-item-left { padding-right: 40px; text-align: right; }
  .timeline-item-right { padding-left: 40px; }
  .timeline-item:nth-child(even) .timeline-item-left { order: 3; text-align: left; padding-left: 40px; padding-right: 0; }
  .timeline-item:nth-child(even) .timeline-item-center { order: 2; }
  .timeline-item:nth-child(even) .timeline-item-right { order: 1; text-align: right; padding-right: 40px; padding-left: 0; }
  .timeline-center { display: flex; align-items: center; justify-content: center; position: relative; z-index: 2; }
  .timeline-dot {
    width: 48px; height: 48px; border-radius: 50%;
    background: var(--white); border: 3px solid var(--gray-200);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif; font-size: 12px; font-weight: 700;
    color: var(--gray-400); transition: border-color 0.3s, color 0.3s, background 0.3s;
  }
  .timeline-item.active .timeline-dot { border-color: var(--blue); color: var(--blue); background: var(--blue-light); }
  .timeline-card {
    background: var(--white); border: 1px solid var(--gray-200);
    border-radius: 12px; padding: 20px 24px;
    transition: border-color 0.3s, box-shadow 0.3s;
  }
  .timeline-item.active .timeline-card { border-color: rgba(0,122,245,0.2); box-shadow: 0 4px 16px rgba(0,122,245,0.08); }
  .timeline-year { font-size: 12px; font-weight: 700; color: var(--blue); margin-bottom: 6px; letter-spacing: 0.06em; }
  .timeline-event-title { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; color: var(--gray-900); margin-bottom: 6px; }
  .timeline-event-desc { font-size: 13px; color: var(--gray-600); line-height: 1.55; }
  .timeline-empty { }

  /* ── ACHIEVEMENTS ── */
  .achievements-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 48px; }
  .achievement-card {
    background: var(--white); border: 1px solid var(--gray-200); border-radius: 14px;
    padding: 28px; text-align: center; position: relative; overflow: hidden;
    transition: transform 0.25s, box-shadow 0.25s;
  }
  .achievement-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.08); }
  .achievement-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: var(--blue); }
  .ach-icon { font-size: 32px; margin-bottom: 12px; }
  .ach-num { font-family: 'Syne', sans-serif; font-size: 36px; font-weight: 800; color: var(--gray-900); line-height: 1; margin-bottom: 6px; }
  .ach-num span { color: var(--blue); }
  .ach-label { font-size: 14px; color: var(--gray-600); font-weight: 400; }

  /* ── ACTIVITIES ── */
  .activities-strip { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin-top: 48px; }
  .activity-thumb {
    border-radius: 10px; overflow: hidden; aspect-ratio: 1;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    transition: transform 0.25s, box-shadow 0.25s;
  }
  .activity-thumb:hover { transform: scale(1.04); box-shadow: 0 8px 24px rgba(0,0,0,0.12); }
  .activity-thumb:first-child { grid-column: span 2; grid-row: span 2; aspect-ratio: auto; }

  /* ── OFFICES ── */
  .offices-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 48px; }
  .office-card {
    background: var(--white); border: 1px solid var(--gray-200); border-radius: 14px;
    padding: 28px; transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
  }
  .office-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.08); border-color: var(--blue); }
  .office-type { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--blue); background: var(--blue-light); padding: 4px 10px; border-radius: 20px; margin-bottom: 14px; }
  .office-name { font-family: 'Syne', sans-serif; font-size: 17px; font-weight: 700; color: var(--gray-900); margin-bottom: 12px; }
  .office-detail { display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px; font-size: 14px; color: var(--gray-600); }
  .office-detail-icon { font-size: 14px; margin-top: 1px; flex-shrink: 0; }
  .office-map-btn { display: inline-flex; align-items: center; gap: 6px; margin-top: 16px; font-size: 13px; font-weight: 600; color: var(--blue); text-decoration: none; transition: gap 0.2s; }
  .office-map-btn:hover { gap: 10px; }

  /* ── CTA ── */
  .cta-banner { background: var(--blue); padding: 80px clamp(20px, 5vw, 80px); text-align: center; position: relative; overflow: hidden; }
  .cta-banner::before { content: ''; position: absolute; top: -60%; right: -10%; width: 500px; height: 500px; background: rgba(255,255,255,0.05); border-radius: 50%; pointer-events: none; }
  .cta-title { font-family: 'Syne', sans-serif; font-size: clamp(28px, 3.5vw, 44px); font-weight: 800; color: var(--white); margin-bottom: 14px; position: relative; z-index: 1; letter-spacing: -0.02em; }
  .cta-sub { font-size: 17px; color: rgba(255,255,255,0.8); margin-bottom: 36px; position: relative; z-index: 1; }
  .cta-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; position: relative; z-index: 1; }
  .btn-white { display: inline-flex; align-items: center; gap: 8px; background: var(--white); color: var(--blue); padding: 15px 32px; border-radius: 8px; font-size: 15px; font-weight: 700; text-decoration: none; transition: transform 0.2s, box-shadow 0.2s; }
  .btn-white:hover { transform: translateY(-3px); box-shadow: 0 16px 40px rgba(0,0,0,0.2); }
  .btn-outline-white { display: inline-flex; align-items: center; gap: 8px; background: transparent; color: var(--white); padding: 15px 32px; border-radius: 8px; font-size: 15px; font-weight: 700; text-decoration: none; border: 2px solid rgba(255,255,255,0.4); transition: all 0.2s; }
  .btn-outline-white:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.8); transform: translateY(-2px); }

  /* ── FOOTER ── */
  .footer { background: var(--gray-900); padding: 64px clamp(20px, 5vw, 80px) 0; }
  .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 60px; padding-bottom: 48px; border-bottom: 1px solid rgba(255,255,255,0.08); }
  .footer-logo { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
  .footer-logo-text { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800; color: var(--white); }
  .footer-tagline { font-size: 15px; color: rgba(255,255,255,0.45); line-height: 1.6; margin-bottom: 24px; max-width: 300px; }
  .footer-contact-item { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 12px; }
  .footer-contact-label { font-size: 13px; color: rgba(255,255,255,0.35); min-width: 70px; }
  .footer-contact-val { font-size: 13px; color: rgba(255,255,255,0.7); }
  .footer-socials { display: flex; gap: 10px; margin-top: 24px; }
  .social-icon { width: 36px; height: 36px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.5); text-decoration: none; font-size: 14px; font-weight: 700; transition: border-color 0.2s, color 0.2s, background 0.2s; }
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
  .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .reveal.visible { opacity: 1; transform: none; }
  .reveal-left { opacity: 0; transform: translateX(-24px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .reveal-left.visible { opacity: 1; transform: none; }
  .reveal-right { opacity: 0; transform: translateX(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .reveal-right.visible { opacity: 1; transform: none; }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .two-col { grid-template-columns: 1fr; gap: 48px; }
    .values-grid { grid-template-columns: repeat(3, 1fr); }
    .achievements-grid { grid-template-columns: repeat(2, 1fr); }
    .activities-strip { grid-template-columns: repeat(3, 1fr); }
    .activity-thumb:first-child { grid-column: span 2; }
    .timeline-item { grid-template-columns: 1fr; text-align: left !important; }
    .timeline-line { left: 24px; }
    .timeline-item-left,
    .timeline-item:nth-child(even) .timeline-item-left { order: 1; text-align: left; padding: 0 0 0 56px; }
    .timeline-item-center,
    .timeline-item:nth-child(even) .timeline-item-center { order: 0; position: absolute; left: 0; }
    .timeline-item-right,
    .timeline-item:nth-child(even) .timeline-item-right { display: none; }
    .timeline-item { position: relative; padding-left: 0; }
    .leadership-wrap { grid-template-columns: 1fr; gap: 48px; }
    .offices-grid { grid-template-columns: repeat(2, 1fr); }
    .footer-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
    .vm-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 768px) {
    .nav-links, .lang-toggle { display: none; }
    .hamburger { display: flex; }
    .values-grid { grid-template-columns: repeat(2, 1fr); }
    .achievements-grid { grid-template-columns: repeat(2, 1fr); }
    .activities-strip { grid-template-columns: repeat(2, 1fr); }
    .activity-thumb:first-child { grid-column: span 2; }
    .offices-grid { grid-template-columns: 1fr; }
    .footer-grid { grid-template-columns: 1fr; gap: 32px; }
    .footer-bottom { flex-direction: column; text-align: center; }
    .page-hero-tabs { gap: 8px; }
  }
`;

// ── DATA ──────────────────────────────────────────────────────────────────
const CORE_VALUES = [
  { letter: "Q", icon: "⭐", title: "Quality", desc: "We uphold the highest standards in every product, service, and interaction we deliver." },
  { letter: "R", icon: "🎯", title: "Result-Oriented", desc: "We are driven by measurable outcomes and relentless focus on achieving our goals." },
  { letter: "I", icon: "🤝", title: "Integrity", desc: "We conduct all business with honesty, transparency, and unwavering ethical standards." },
  { letter: "C", icon: "💬", title: "Communication", desc: "We build strong relationships through clear, open, and respectful communication." },
  { letter: "E", icon: "💡", title: "Entrepreneurship", desc: "We embrace innovation, take initiative, and pursue bold opportunities with confidence." },
];

const TIMELINE = [
  { year: "2008", title: "One More Ltd Founded", desc: "OML established in Phnom Penh with a vision to build Cambodia's leading business conglomerate." },
  { year: "2010", title: "Vital Premium Water Launched", desc: "Partnered with NVC Corporation to introduce Vital Premium Water to the Cambodian market." },
  { year: "2013", title: "Nationwide Distribution Network", desc: "One Fraternity Ltd expanded logistics coverage to all 25 provinces of Cambodia." },
  { year: "2016", title: "Mee Chiet Brand Established", desc: "Launched Mee Chiet instant noodles, targeting everyday Cambodian households." },
  { year: "2019", title: "One More Restaurant Opens", desc: "Entered the hospitality sector with One More Restaurant, celebrating Cambodian culinary culture." },
  { year: "2022", title: "One More Kitchen Launch", desc: "Expanded into household food products — ketchup, soybean sauce, oyster sauce, and seasonings." },
  { year: "2024", title: "16 Years & Growing", desc: "OML marks 16 years of excellence with 6 subsidiaries, 500+ employees, and full national coverage." },
];

const ACHIEVEMENTS = [
  { icon: "🏆", num: 16, suffix: "+", label: "Years of Excellence" },
  { icon: "👥", num: 500, suffix: "+", label: "Employees Nationwide" },
  { icon: "🗺️", num: 25, suffix: "", label: "Provinces Covered" },
  { icon: "🏢", num: 6, suffix: "", label: "Subsidiary Companies" },
  { icon: "📦", num: 240, suffix: "+", label: "Brand Partners" },
  { icon: "🚚", num: 10, suffix: "+", label: "Years Market Leader (Water)" },
  { icon: "🌏", num: 3, suffix: "", label: "ASEAN Trade Connections" },
  { icon: "🎖️", num: 100, suffix: "%", label: "National Coverage" },
];

const ACTIVITY_COLORS = [
  "#007af5", "#6B8C52", "#F07820", "#B8960C", "#1B6FBF",
  "#6B6B3A", "#1A3A6B", "#F07820", "#007af5", "#6B8C52",
];

const OFFICES = [
  { type: "Headquarters", name: "OML Head Office", address: "Phnom Penh, Kingdom of Cambodia", phone: "+855 XX XXX XXXX", email: "info@oml.com.kh", hours: "Mon–Fri, 8AM–6PM" },
  { type: "Branch Office", name: "Siem Reap Office", address: "Siem Reap Province, Cambodia", phone: "+855 XX XXX XXXX", email: "siemreap@oml.com.kh", hours: "Mon–Fri, 8AM–5PM" },
  { type: "Factory", name: "Production Facility", address: "Kandal Province, Cambodia", phone: "+855 XX XXX XXXX", email: "factory@oml.com.kh", hours: "Mon–Sat, 7AM–6PM" },
];

// ── SHAPES ────────────────────────────────────────────────────────────────
function AbstractShape({ color = "#007af5", variant = 1, style = {} }) {
  const variants = {
    1: (
      <>
        <rect width="400" height="500" fill={`${color}06`} />
        <circle cx="280" cy="150" r="140" fill={`${color}10`} />
        <circle cx="150" cy="320" r="90" fill={`${color}14`} />
        <rect x="120" y="120" width="100" height="100" rx="16" fill={`${color}18`} transform="rotate(15 170 170)" />
        <circle cx="320" cy="380" r="60" fill={`${color}0a`} />
        <rect x="40" y="60" width="60" height="4" rx="2" fill={`${color}20`} />
        <rect x="40" y="76" width="40" height="4" rx="2" fill={`${color}14`} />
      </>
    ),
    2: (
      <>
        <rect width="400" height="400" fill={`${color}06`} />
        <polygon points="200,40 360,280 40,280" fill={`${color}10`} />
        <circle cx="200" cy="220" r="100" fill={`${color}12`} />
        <rect x="140" y="140" width="120" height="120" rx="60" fill={`${color}18`} />
        <circle cx="80" cy="80" r="40" fill={`${color}0c`} />
        <circle cx="320" cy="320" r="50" fill={`${color}0a`} />
      </>
    ),
    3: (
      <>
        <rect width="400" height="280" fill={`${color}06`} />
        <rect x="20" y="20" width="160" height="240" rx="12" fill={`${color}10`} />
        <rect x="200" y="60" width="180" height="160" rx="12" fill={`${color}14`} />
        <circle cx="200" cy="140" r="70" fill={`${color}18`} />
        <rect x="60" y="100" width="80" height="8" rx="4" fill={`${color}25`} />
        <rect x="60" y="118" width="60" height="8" rx="4" fill={`${color}18`} />
      </>
    ),
  };
  return (
    <svg viewBox={`0 0 400 ${variant === 3 ? 280 : variant === 1 ? 500 : 400}`} xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", ...style }}>
      {variants[variant]}
    </svg>
  );
}

function ActivityShape({ color, index }) {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      <rect width="200" height="200" fill={`${color}10`} />
      <circle cx={80 + (index % 3) * 20} cy={80 + (index % 2) * 20} r={50 + (index % 3) * 10} fill={`${color}18`} />
      <rect x={index % 2 === 0 ? 20 : 80} y={index % 2 === 0 ? 120 : 20} width={60 + index * 4} height={60 + index * 4} rx="8" fill={`${color}12`} />
    </svg>
  );
}

// ── COUNTER ───────────────────────────────────────────────────────────────
function AchievementCard({ icon, num, suffix, label, delay = 0 }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setActive(true); obs.disconnect(); } }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => {
      let start = 0;
      const dur = 1600;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        setVal(Math.round(num * ease));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay);
    return () => clearTimeout(t);
  }, [active, num, delay]);

  return (
    <div className="achievement-card reveal" ref={ref}>
      <div className="ach-icon">{icon}</div>
      <div className="ach-num">{val}<span>{suffix}</span></div>
      <div className="ach-label">{label}</div>
    </div>
  );
}

// ── REVEAL ────────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ── MAIN ──────────────────────────────────────────────────────────────────
export default function OMLAboutPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("story");
  useReveal();

  const navLinks = ["home", "about", "our-companies", "gallery", "careers", "news", "contact"];
  const tabs = [
    { id: "story", label: "Our Story" },
    { id: "leadership", label: "Leadership" },
    { id: "timeline", label: "Timeline" },
    { id: "achievements", label: "Achievements" },
    { id: "locations", label: "Office Locations" },
  ];

  return (
    <>
      <style>{styles}</style>

      {/* ── NAV ── */}
      <nav className="nav">
        <a href="/" className="nav-logo">
          <div className="nav-logo-mark">
            <svg viewBox="0 0 22 22" fill="none">
              <path d="M4 4h6v6H4V4z" fill="white" opacity="0.9" />
              <path d="M12 4h6v6h-6V4z" fill="white" opacity="0.6" />
              <path d="M4 12h6v6H4v-6z" fill="white" opacity="0.6" />
              <path d="M12 12h6v6h-6v-6z" fill="white" opacity="0.9" />
            </svg>
          </div>
          <span className="nav-logo-text">One More Ltd</span>
        </a>
        <div className="nav-links">
          {navLinks.map(l => (
            <a key={l} href="#" className={`nav-link${l === "About Us" ? " active" : ""}`}>{l}</a>
          ))}
        </div>
        <div className="nav-right">
          <button className="lang-toggle">🇬🇧 EN</button>
          <button className="hamburger" onClick={() => setMobileOpen(o => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`mobile-nav${mobileOpen ? " open" : ""}`}>
        {navLinks.map(l => <a key={l} href="#" onClick={() => setMobileOpen(false)}>{l}</a>)}
      </div>

      {/* ── PAGE HERO ── */}
      <div className="page-hero">
        <div className="page-hero-bg" />
        <div className="page-hero-grid" />
        <div className="page-hero-content">
          <div className="breadcrumb">
            <a href="/">Home</a>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">About Us</span>
          </div>
          <div className="page-hero-tag">Our Company</div>
          <h1 className="page-hero-title">Built on <span>Integrity</span>.<br />Powered by Ambition.</h1>
          <p className="page-hero-sub">16 years of building Cambodia's most trusted business conglomerate — one company, one value, one vision at a time.</p>
          <div className="page-hero-tabs">
            {tabs.map(t => (
              <a key={t.id} href={`#${t.id}`} className={`hero-tab${activeTab === t.id ? " active" : ""}`} onClick={() => setActiveTab(t.id)}>{t.label}</a>
            ))}
          </div>
        </div>
      </div>

      {/* ── OUR STORY ── */}
      <section className="section" id="story">
        <div className="two-col">
          <div className="two-col-text reveal-left">
            <div className="section-tag">Our Story</div>
            <h2 className="section-title">More Than a Company.<br />A Cambodian Legacy.</h2>
            <p>One More Ltd was founded in Phnom Penh in 2008 with a clear and ambitious purpose: to become Cambodia's most trusted integrated business conglomerate — improving life quality through manufacturing, marketing, and nationwide distribution.</p>
            <p>Over the past 16 years, we have grown from a regional distributor into a diversified group of six subsidiary companies, each operating with its own identity while sharing the same foundational values that OML was built on.</p>
            <p>From bottled drinking water that reaches every province, to instant noodles on every family's table, to a restaurant celebrating Cambodian culinary culture — everything we do is in service of one mission: <strong>improving life quality.</strong></p>
          </div>
          <div className="story-visual reveal-right">
            <div className="shape-box story-shape-wrap">
              <AbstractShape color="#007af5" variant={1} />
            </div>
            <div className="story-badge">
              <div className="story-badge-num">2008</div>
              <div className="story-badge-label">Year Founded</div>
            </div>
            <div className="story-badge-2">
              <div className="story-badge-2-label">Headquartered in</div>
              <div className="story-badge-2-val">Phnom Penh 🇰🇭</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VISION & MISSION ── */}
      <section className="section section-alt">
        <div style={{ textAlign: "center", maxWidth: 560, margin: "0 auto" }} className="reveal">
          <div className="section-tag" style={{ justifyContent: "center" }}>Our Direction</div>
          <h2 className="section-title">Vision & Mission</h2>
          <p className="section-sub" style={{ margin: "0 auto" }}>Two commitments that guide every decision we make across all six of our companies.</p>
        </div>
        <div className="vm-grid">
          <div className="vm-card vm-card-vision reveal-left">
            <div className="vm-card-label">Our Vision</div>
            <div className="vm-card-title">To be Cambodia's most trusted and impactful business conglomerate across Southeast Asia.</div>
            <p className="vm-card-text">We envision a future where OML's brands are present in every Cambodian household — built on decades of trust, quality, and genuine care for the communities we serve.</p>
          </div>
          <div className="vm-card vm-card-mission reveal-right">
            <div className="vm-card-label">Our Mission</div>
            <div className="vm-card-title">To improve life quality through excellence in manufacturing, marketing, sales, and distribution.</div>
            <p className="vm-card-text">We exist to connect the best products to the people of Cambodia — through an integrated ecosystem of companies that operate with integrity, efficiency, and an entrepreneurial spirit.</p>
          </div>
        </div>
      </section>

      {/* ── CORE VALUES ── */}
      <section className="section">
        <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto" }} className="reveal">
          <div className="section-tag" style={{ justifyContent: "center" }}>What We Stand For</div>
          <h2 className="section-title">Our Core Values — QRICE</h2>
          <p className="section-sub" style={{ margin: "0 auto" }}>Five principles that define how we think, act, and grow — across every company under the OML umbrella.</p>
        </div>
        <div className="values-grid">
          {CORE_VALUES.map((v, i) => (
            <div className="value-card reveal" key={v.letter} style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="value-badge">{v.letter}</div>
              <div className="value-icon">{v.icon}</div>
              <div className="value-title">{v.title}</div>
              <p className="value-desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── LEADERSHIP ── */}
      <section className="section section-alt" id="leadership">
        <div className="leadership-wrap">
          <div className="leader-photo-wrap reveal-left">
            <div className="leader-photo-box shape-box">
              <AbstractShape color="#007af5" variant={1} />
            </div>
            <div className="leader-name-card">
              <div className="leader-name">Lork Chumteav Choeung Sokuntheavy</div>
              <div className="leader-role">Chairman of the Board of Directors</div>
            </div>
          </div>
          <div className="leader-quote-wrap reveal-right">
            <div className="section-tag">From Our Founder</div>
            <h2 className="section-title">A Message from<br />Our Chairman</h2>
            <span className="quote-mark">"</span>
            <p className="leader-quote">We are a strategic partner who can help build your brand and grow your business. Together, we can explore opportunities and find the best practical solutions to meet your business needs.</p>
            <div className="leader-full-letter">
              Dear Valued Customers and Business Partners,
              <br /><br />
              We are a strategic partner who can help build your brand and grow your business. Our great strengths and expertise are centralized around marketing, sales and distribution. With clear mission, our company was established to provide products and services to enhance human life and society.
              <br /><br />
              One Fraternity bridges the relationship between manufacturers and consumers. Our teams are driven to provide exceptional services to our clients. Every step of the way, our dedicated and experienced teams ensure our business partners' products reach their consumers in the most efficient and effective ways.
              <br /><br />
              One Fraternity is a leading distributor of consumer goods with a trusted logistics network covering every corner of the country. Over ten consecutive years, we have marketed a brand leader in bottled drinking water. We have also helped build an emerging instant noodle brand in Cambodia.
              <br /><br />
              We take seriously the trust you place in us, and we are honored to service your company and customers. We welcome and encourage you to contact us and meet our teams. Together, we can explore opportunities and find the best practical and most efficient solutions to meet your business needs and challenges.
              <br /><br />
              With an unwavering commitment to conducting business with integrity, we are fully dedicated to growing together, while contributing to a prosperous society.
              <br /><br />
              We look forward to working with you.
            </div>
            <div className="leader-sig">
              <div className="leader-sig-name">Lork Chumteav Choeung Sokuntheavy</div>
              <div className="leader-sig-title">Chairman of the Board of Directors, One More Ltd</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="section" id="timeline">
        <div style={{ textAlign: "center", maxWidth: 560, margin: "0 auto" }} className="reveal">
          <div className="section-tag" style={{ justifyContent: "center" }}>Our Journey</div>
          <h2 className="section-title">16 Years of Growth</h2>
          <p className="section-sub" style={{ margin: "0 auto" }}>From a single vision in 2008 to a six-company conglomerate — every milestone shaped who we are today.</p>
        </div>
        <div className="timeline-wrap">
          <div className="timeline-line">
            <div className="timeline-line-fill" style={{ height: "100%" }} />
          </div>
          <div className="timeline-items">
            {TIMELINE.map((item, i) => (
              <div className="timeline-item active reveal" key={item.year} style={{ transitionDelay: `${i * 0.1}s` }}>
                {i % 2 === 0 ? (
                  <>
                    <div className="timeline-item-left">
                      <div className="timeline-card">
                        <div className="timeline-year">{item.year}</div>
                        <div className="timeline-event-title">{item.title}</div>
                        <p className="timeline-event-desc">{item.desc}</p>
                      </div>
                    </div>
                    <div className="timeline-item-center timeline-center">
                      <div className="timeline-dot">{item.year.slice(2)}</div>
                    </div>
                    <div className="timeline-item-right timeline-empty" />
                  </>
                ) : (
                  <>
                    <div className="timeline-item-left timeline-empty" />
                    <div className="timeline-item-center timeline-center">
                      <div className="timeline-dot">{item.year.slice(2)}</div>
                    </div>
                    <div className="timeline-item-right">
                      <div className="timeline-card">
                        <div className="timeline-year">{item.year}</div>
                        <div className="timeline-event-title">{item.title}</div>
                        <p className="timeline-event-desc">{item.desc}</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ── */}
      <section className="section section-alt" id="achievements">
        <div style={{ textAlign: "center", maxWidth: 560, margin: "0 auto" }} className="reveal">
          <div className="section-tag" style={{ justifyContent: "center" }}>By the Numbers</div>
          <h2 className="section-title">Our Impact</h2>
          <p className="section-sub" style={{ margin: "0 auto" }}>Sixteen years of measurable results across every corner of Cambodia.</p>
        </div>
        <div className="achievements-grid">
          {ACHIEVEMENTS.map((a, i) => (
            <AchievementCard key={a.label} {...a} delay={i * 120} />
          ))}
        </div>
      </section>

      {/* ── ACTIVITIES ── */}
      <section className="section">
        <div className="two-col" style={{ marginBottom: 0 }}>
          <div className="reveal-left">
            <div className="section-tag">Company Life</div>
            <h2 className="section-title">Activities &<br />Highlights</h2>
          </div>
          <p className="section-sub reveal-right" style={{ alignSelf: "flex-end" }}>A glimpse into the people, culture, and energy that drives One More Ltd every day.</p>
        </div>
        <div className="activities-strip reveal">
          {ACTIVITY_COLORS.map((color, i) => (
            <div className="activity-thumb" key={i}>
              <ActivityShape color={color} index={i} />
            </div>
          ))}
        </div>
      </section>

      {/* ── OFFICE LOCATIONS ── */}
      <section className="section section-alt" id="locations">
        <div className="reveal">
          <div className="section-tag">Where We Are</div>
          <h2 className="section-title">Office Locations</h2>
          <p className="section-sub">Our offices, factories, and logistics hubs across the Kingdom of Cambodia.</p>
        </div>
        <div className="offices-grid">
          {OFFICES.map((o, i) => (
            <div className="office-card reveal" key={o.name} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="office-type">📍 {o.type}</div>
              <div className="office-name">{o.name}</div>
              <div className="office-detail"><span className="office-detail-icon">🏢</span><span>{o.address}</span></div>
              <div className="office-detail"><span className="office-detail-icon">📞</span><span>{o.phone}</span></div>
              <div className="office-detail"><span className="office-detail-icon">✉️</span><span>{o.email}</span></div>
              <div className="office-detail"><span className="office-detail-icon">🕐</span><span>{o.hours}</span></div>
              <a href="#" className="office-map-btn">Get Directions →</a>
            </div>
          ))}
        </div>

        {/* Map placeholder */}
        <div className="reveal" style={{ marginTop: 32, borderRadius: 16, overflow: "hidden", border: "1px solid var(--gray-200)", height: 300, background: "var(--gray-100)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🗺️</div>
            <div style={{ fontFamily: "Syne, sans-serif", fontSize: 18, fontWeight: 700, color: "var(--gray-400)", marginBottom: 6 }}>Interactive Map</div>
            <div style={{ fontSize: 14, color: "var(--gray-400)" }}>Google Maps embed — replace with real coordinates</div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <div className="cta-banner">
        <h2 className="cta-title">Ready to Partner with OML?</h2>
        <p className="cta-sub">Explore our companies, view open positions, or get in touch with our team.</p>
        <div className="cta-btns">
          <a href="/contact" className="btn-white">Contact Us →</a>
          <a href="/careers" className="btn-outline-white">View Careers</a>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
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
            <p className="footer-tagline">Improving life quality through manufacturing, marketing, and distribution across Cambodia.</p>
            <div className="footer-contact-item"><span className="footer-contact-label">Address</span><span className="footer-contact-val">Phnom Penh, Cambodia</span></div>
            <div className="footer-contact-item"><span className="footer-contact-label">Phone</span><span className="footer-contact-val">+855 XX XXX XXXX</span></div>
            <div className="footer-contact-item"><span className="footer-contact-label">Email</span><span className="footer-contact-val">info@oml.com.kh</span></div>
            <div className="footer-socials">
              {["f", "in", "tg", "ig", "yt"].map(s => <a key={s} href="#" className="social-icon">{s.toUpperCase()}</a>)}
            </div>
          </div>
          <div className="footer-col">
            <h4>About</h4>
            <ul>
              {["Our Story", "Vision & Mission", "Core Values", "Leadership", "Company Timeline", "Achievements", "Activities", "Office Locations"].map(l => <li key={l}><a href="#">{l}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {["Home", "Our Companies", "News & Media", "Gallery", "Careers", "Contact Us", "Privacy Policy", "Terms & Conditions"].map(l => <li key={l}><a href="#">{l}</a></li>)}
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
