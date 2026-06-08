import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --blue: #007af5;
    --blue-dark: #005ecb;
    --blue-light: #e8f2ff;
    --white: #ffffff;
    --gray-50: #f8fafc;
    --gray-100: #f1f5f9;
    --gray-200: #e2e8f0;
    --gray-300: #cbd5e1;
    --gray-400: #94a3b8;
    --gray-500: #64748b;
    --gray-600: #475569;
    --gray-700: #334155;
    --gray-800: #1e293b;
    --gray-900: #0f172a;
    --green: #16a34a;
    --green-light: #dcfce7;
    --nav-h: 72px;
    --pad: clamp(20px, 5vw, 80px);
    --section-pad: clamp(72px, 9vw, 120px);
  }

  html { scroll-behavior: smooth; }
  body { font-family: 'DM Sans', sans-serif; color: var(--gray-900); background: var(--white); overflow-x: hidden; }

  /* ── NAV ── */
  .nav { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; height: var(--nav-h); display: flex; align-items: center; justify-content: space-between; padding: 0 var(--pad); background: rgba(255,255,255,0.95); backdrop-filter: blur(12px); box-shadow: 0 1px 0 var(--gray-200); }
  .nav-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; }
  .nav-logo-mark { width: 38px; height: 38px; border-radius: 8px; background: var(--blue); display: flex; align-items: center; justify-content: center; }
  .nav-logo-text { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; color: var(--gray-900); letter-spacing: -0.02em; }
  .nav-links { display: flex; align-items: center; gap: 4px; }
  .nav-link { font-size: 14px; font-weight: 500; padding: 8px 14px; border-radius: 6px; color: var(--gray-600); text-decoration: none; transition: color 0.2s, background 0.2s; }
  .nav-link:hover, .nav-link.active { color: var(--blue); background: var(--blue-light); }
  .nav-right { display: flex; align-items: center; gap: 12px; }
  .lang-toggle { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500; padding: 7px 12px; border-radius: 6px; border: 1px solid var(--gray-200); color: var(--gray-600); background: transparent; cursor: pointer; transition: all 0.2s; }
  .lang-toggle:hover { background: var(--gray-100); }
  .hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; padding: 4px; }
  .hamburger span { display: block; width: 24px; height: 2px; border-radius: 2px; background: var(--gray-900); }
  .mobile-nav { display: none; position: fixed; top: var(--nav-h); left: 0; right: 0; background: var(--white); border-bottom: 1px solid var(--gray-200); padding: 16px 24px; flex-direction: column; gap: 4px; z-index: 999; }
  .mobile-nav.open { display: flex; }
  .mobile-nav a { font-size: 15px; font-weight: 500; color: var(--gray-800); padding: 10px 12px; border-radius: 8px; text-decoration: none; }
  .mobile-nav a:hover { background: var(--blue-light); color: var(--blue); }

  /* ── PAGE HERO ── */
  .page-hero { padding-top: var(--nav-h); background: var(--gray-900); position: relative; overflow: hidden; min-height: 420px; display: flex; align-items: center; }
  .page-hero-bg { position: absolute; inset: 0; background: radial-gradient(ellipse 70% 80% at 80% 50%, rgba(0,122,245,0.12) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 15% 80%, rgba(0,94,203,0.08) 0%, transparent 60%); }
  .page-hero-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px); background-size: 48px 48px; }
  .page-hero-content { position: relative; z-index: 2; padding: 64px var(--pad); width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
  .breadcrumb { display: flex; align-items: center; gap: 8px; margin-bottom: 20px; }
  .breadcrumb a { font-size: 13px; color: rgba(255,255,255,0.4); text-decoration: none; }
  .breadcrumb-sep { font-size: 13px; color: rgba(255,255,255,0.2); }
  .breadcrumb-current { font-size: 13px; color: rgba(255,255,255,0.6); }
  .page-hero-tag { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); background: rgba(0,122,245,0.15); border: 1px solid rgba(0,122,245,0.3); padding: 6px 14px; border-radius: 20px; margin-bottom: 20px; }
  .page-hero-title { font-family: 'Syne', sans-serif; font-size: clamp(34px, 5vw, 60px); font-weight: 800; color: var(--white); line-height: 1.05; letter-spacing: -0.03em; margin-bottom: 16px; }
  .page-hero-title span { color: var(--blue); }
  .page-hero-sub { font-size: 17px; color: rgba(255,255,255,0.6); max-width: 480px; line-height: 1.65; font-weight: 300; margin-bottom: 32px; }
  .hero-cta-row { display: flex; gap: 12px; flex-wrap: wrap; }
  .btn-blue { display: inline-flex; align-items: center; gap: 8px; background: var(--blue); color: var(--white); padding: 13px 26px; border-radius: 8px; font-size: 14px; font-weight: 600; text-decoration: none; border: 2px solid var(--blue); transition: background 0.2s, transform 0.2s; }
  .btn-blue:hover { background: var(--blue-dark); transform: translateY(-2px); }
  .btn-ghost-white { display: inline-flex; align-items: center; gap: 8px; background: transparent; color: var(--white); padding: 13px 26px; border-radius: 8px; font-size: 14px; font-weight: 600; text-decoration: none; border: 2px solid rgba(255,255,255,0.3); transition: all 0.2s; }
  .btn-ghost-white:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.7); transform: translateY(-2px); }
  .hero-stats-mini { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .hero-stat-mini { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 20px; }
  .hero-stat-mini-num { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800; color: var(--white); line-height: 1; margin-bottom: 4px; }
  .hero-stat-mini-num span { color: var(--blue); }
  .hero-stat-mini-label { font-size: 12px; color: rgba(255,255,255,0.45); }

  /* ── SHARED ── */
  .section { padding: var(--section-pad) var(--pad); }
  .section-alt { background: var(--gray-50); }
  .section-dark { background: var(--gray-900); }
  .section-tag { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); margin-bottom: 16px; }
  .section-tag::before { content: ''; width: 20px; height: 2px; background: var(--blue); border-radius: 2px; }
  .section-title { font-family: 'Syne', sans-serif; font-size: clamp(26px, 3.2vw, 44px); font-weight: 700; line-height: 1.1; letter-spacing: -0.025em; color: var(--gray-900); margin-bottom: 16px; }
  .section-title-white { color: var(--white); }
  .section-sub { font-size: 16px; line-height: 1.7; font-weight: 300; color: var(--gray-600); max-width: 560px; }
  .section-sub-white { color: rgba(255,255,255,0.55); }
  .centered { text-align: center; }
  .centered .section-tag { justify-content: center; }
  .centered .section-sub { margin: 0 auto; }
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: center; }

  /* ── CULTURE BANNER ── */
  .culture-banner {
    background: var(--blue); border-radius: 20px; padding: 48px;
    display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center;
    position: relative; overflow: hidden;
  }
  .culture-banner::before { content: ''; position: absolute; top: -40%; right: -10%; width: 400px; height: 400px; background: rgba(255,255,255,0.05); border-radius: 50%; pointer-events: none; }
  .culture-banner-text { position: relative; z-index: 1; }
  .culture-banner-title { font-family: 'Syne', sans-serif; font-size: clamp(22px, 2.5vw, 32px); font-weight: 800; color: var(--white); margin-bottom: 12px; line-height: 1.2; }
  .culture-banner-sub { font-size: 15px; color: rgba(255,255,255,0.75); line-height: 1.65; margin-bottom: 28px; font-weight: 300; }
  .culture-banner-btns { display: flex; gap: 12px; flex-wrap: wrap; }
  .btn-white-solid { display: inline-flex; align-items: center; gap: 8px; background: var(--white); color: var(--blue); padding: 12px 24px; border-radius: 8px; font-size: 14px; font-weight: 700; text-decoration: none; transition: transform 0.2s, box-shadow 0.2s; }
  .btn-white-solid:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0,0,0,0.15); }
  .btn-outline-white-sm { display: inline-flex; align-items: center; gap: 8px; background: transparent; color: var(--white); padding: 12px 24px; border-radius: 8px; font-size: 14px; font-weight: 600; text-decoration: none; border: 2px solid rgba(255,255,255,0.35); transition: all 0.2s; }
  .btn-outline-white-sm:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.7); }
  .culture-banner-visual { position: relative; z-index: 1; }
  .culture-stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .culture-stat { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; padding: 18px; }
  .culture-stat-num { font-family: 'Syne', sans-serif; font-size: 26px; font-weight: 800; color: var(--white); line-height: 1; margin-bottom: 3px; }
  .culture-stat-label { font-size: 12px; color: rgba(255,255,255,0.6); }

  /* ── WHY WORK WITH US ── */
  .why-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 48px; }
  .why-card { background: var(--white); border: 1px solid var(--gray-200); border-radius: 16px; padding: 28px 24px; transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s; position: relative; overflow: hidden; }
  .why-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: var(--blue); transform: scaleX(0); transform-origin: left; transition: transform 0.35s ease; }
  .why-card:hover::before { transform: scaleX(1); }
  .why-card:hover { transform: translateY(-5px); box-shadow: 0 16px 40px rgba(0,0,0,0.08); }
  .why-icon { font-size: 32px; margin-bottom: 16px; }
  .why-title { font-family: 'Syne', sans-serif; font-size: 17px; font-weight: 700; color: var(--gray-900); margin-bottom: 8px; }
  .why-desc { font-size: 14px; color: var(--gray-600); line-height: 1.6; }

  /* ── BENEFITS ── */
  .benefits-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 48px; }
  .benefit-card { border-radius: 14px; padding: 24px; border: 1px solid var(--gray-200); background: var(--white); display: flex; gap: 16px; align-items: flex-start; transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s; }
  .benefit-card:hover { border-color: var(--blue); transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,122,245,0.08); }
  .benefit-icon-wrap { width: 44px; height: 44px; border-radius: 10px; background: var(--blue-light); display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 20px; }
  .benefit-title { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; color: var(--gray-900); margin-bottom: 5px; }
  .benefit-desc { font-size: 13px; color: var(--gray-600); line-height: 1.55; }

  /* ── CULTURE ── */
  .culture-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin-top: 48px; }
  .culture-card { border-radius: 14px; overflow: hidden; aspect-ratio: 3/4; display: flex; flex-direction: column; justify-content: flex-end; position: relative; cursor: pointer; transition: transform 0.25s; }
  .culture-card:hover { transform: scale(1.03); }
  .culture-card:first-child { grid-column: span 2; grid-row: span 2; aspect-ratio: auto; min-height: 300px; }
  .culture-card-bg { position: absolute; inset: 0; }
  .culture-card-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(10,20,50,0.8) 0%, transparent 60%); }
  .culture-card-label { position: relative; z-index: 2; padding: 16px; color: var(--white); font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700; }

  /* ── PROCESS ── */
  .process-steps { display: grid; grid-template-columns: repeat(5, 1fr); gap: 0; margin-top: 56px; position: relative; }
  .process-steps::before { content: ''; position: absolute; top: 36px; left: 10%; right: 10%; height: 2px; background: var(--gray-200); z-index: 0; }
  .process-step { text-align: center; padding: 0 8px; position: relative; z-index: 1; }
  .process-bubble { width: 72px; height: 72px; border-radius: 50%; margin: 0 auto 20px; border: 2px solid var(--gray-200); background: var(--white); display: flex; align-items: center; justify-content: center; flex-direction: column; transition: border-color 0.3s, background 0.3s, box-shadow 0.3s; }
  .process-step:hover .process-bubble { border-color: var(--blue); background: var(--blue-light); box-shadow: 0 4px 16px rgba(0,122,245,0.15); }
  .process-num { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800; color: var(--gray-300); transition: color 0.3s; }
  .process-step:hover .process-num { color: var(--blue); }
  .process-icon { font-size: 22px; }
  .process-title { font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700; color: var(--gray-800); margin-bottom: 6px; }
  .process-desc { font-size: 12px; color: var(--gray-500); line-height: 1.5; }

  /* ── JOB SEARCH ── */
  .search-bar { background: var(--white); border: 1px solid var(--gray-200); border-radius: 16px; padding: 20px 24px; display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin-bottom: 24px; box-shadow: 0 2px 12px rgba(0,0,0,0.04); }
  .search-input-wrap { flex: 1; min-width: 200px; display: flex; align-items: center; gap: 10px; border: 1px solid var(--gray-200); border-radius: 10px; padding: 10px 16px; transition: border-color 0.2s; }
  .search-input-wrap:focus-within { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(0,122,245,0.08); }
  .search-input-wrap svg { flex-shrink: 0; color: var(--gray-400); }
  .search-input-wrap input { border: none; outline: none; font-family: 'DM Sans', sans-serif; font-size: 14px; color: var(--gray-900); background: transparent; width: 100%; }
  .search-input-wrap input::placeholder { color: var(--gray-400); }
  .filter-select { border: 1px solid var(--gray-200); border-radius: 10px; padding: 10px 14px; font-family: 'DM Sans', sans-serif; font-size: 14px; color: var(--gray-700); background: var(--white); outline: none; cursor: pointer; transition: border-color 0.2s; min-width: 150px; }
  .filter-select:focus { border-color: var(--blue); }
  .search-btn { background: var(--blue); color: var(--white); border: none; padding: 11px 24px; border-radius: 10px; font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; cursor: pointer; transition: background 0.2s, transform 0.2s; white-space: nowrap; }
  .search-btn:hover { background: var(--blue-dark); transform: translateY(-1px); }

  /* ── JOB CATEGORY TABS ── */
  .cat-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 28px; }
  .cat-tab { padding: 8px 18px; border-radius: 20px; border: 1px solid var(--gray-200); font-size: 13px; font-weight: 600; color: var(--gray-600); cursor: pointer; background: var(--white); transition: all 0.2s; }
  .cat-tab:hover { border-color: var(--blue); color: var(--blue); background: var(--blue-light); }
  .cat-tab.active { background: var(--blue); color: var(--white); border-color: var(--blue); }

  /* ── JOB CARDS ── */
  .jobs-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
  .job-card { background: var(--white); border: 1px solid var(--gray-200); border-radius: 14px; padding: 24px; display: flex; flex-direction: column; gap: 0; transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s; }
  .job-card:hover { border-color: var(--blue); box-shadow: 0 8px 28px rgba(0,122,245,0.08); transform: translateY(-2px); }
  .job-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
  .job-title { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; color: var(--gray-900); margin-bottom: 4px; }
  .job-company { font-size: 13px; color: var(--blue); font-weight: 600; }
  .job-new-badge { background: var(--green-light); color: var(--green); font-size: 10px; font-weight: 700; letter-spacing: 0.08em; padding: 4px 10px; border-radius: 20px; white-space: nowrap; flex-shrink: 0; }
  .job-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
  .job-tag { font-size: 12px; color: var(--gray-600); background: var(--gray-100); padding: 4px 10px; border-radius: 6px; display: flex; align-items: center; gap: 4px; }
  .job-desc { font-size: 13px; color: var(--gray-600); line-height: 1.6; margin-bottom: 18px; flex: 1; }
  .job-card-footer { display: flex; align-items: center; justify-content: space-between; padding-top: 16px; border-top: 1px solid var(--gray-100); }
  .job-date { font-size: 12px; color: var(--gray-400); }
  .job-apply-btn { display: inline-flex; align-items: center; gap: 6px; background: var(--blue-light); color: var(--blue); border: none; padding: 8px 16px; border-radius: 8px; font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700; cursor: pointer; transition: background 0.2s, gap 0.2s; text-decoration: none; }
  .job-apply-btn:hover { background: var(--blue); color: var(--white); gap: 10px; }

  /* ── INTERNSHIP ── */
  .internship-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-top: 48px; }
  .internship-card { border-radius: 16px; padding: 32px; border: 1px solid var(--gray-200); background: var(--white); position: relative; overflow: hidden; transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s; }
  .internship-card:hover { transform: translateY(-5px); box-shadow: 0 16px 40px rgba(0,0,0,0.08); border-color: var(--blue); }
  .internship-card::after { content: ''; position: absolute; bottom: -30px; right: -30px; width: 120px; height: 120px; border-radius: 50%; background: var(--blue-light); opacity: 0.5; }
  .internship-icon { font-size: 36px; margin-bottom: 16px; }
  .internship-title { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; color: var(--gray-900); margin-bottom: 10px; }
  .internship-desc { font-size: 14px; color: var(--gray-600); line-height: 1.65; margin-bottom: 20px; }
  .internship-perks { display: flex; flex-direction: column; gap: 8px; }
  .internship-perk { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--gray-700); }
  .perk-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--blue); flex-shrink: 0; }

  /* ── TESTIMONIALS ── */
  .testi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 48px; }
  .testi-card { background: var(--white); border: 1px solid var(--gray-200); border-radius: 16px; padding: 28px; position: relative; transition: border-color 0.25s, box-shadow 0.25s; }
  .testi-card:hover { border-color: rgba(0,122,245,0.2); box-shadow: 0 8px 24px rgba(0,0,0,0.06); }
  .testi-card::before { content: '"'; font-family: 'Syne', sans-serif; font-size: 64px; color: var(--blue-light); position: absolute; top: 16px; right: 20px; line-height: 1; }
  .testi-quote { font-size: 15px; line-height: 1.7; color: var(--gray-700); margin-bottom: 20px; font-style: italic; }
  .testi-author { display: flex; align-items: center; gap: 12px; }
  .testi-avatar { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 800; color: var(--white); flex-shrink: 0; }
  .testi-name { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; color: var(--gray-900); }
  .testi-role { font-size: 12px; color: var(--gray-500); margin-top: 2px; }

  /* ── CTA ── */
  .cta-banner { background: var(--blue); padding: 80px var(--pad); text-align: center; position: relative; overflow: hidden; }
  .cta-banner::before { content: ''; position: absolute; top: -60%; right: -10%; width: 500px; height: 500px; background: rgba(255,255,255,0.05); border-radius: 50%; pointer-events: none; }
  .cta-banner::after { content: ''; position: absolute; bottom: -40%; left: -5%; width: 300px; height: 300px; background: rgba(0,0,0,0.06); border-radius: 50%; pointer-events: none; }
  .cta-title { font-family: 'Syne', sans-serif; font-size: clamp(26px, 3.5vw, 44px); font-weight: 800; color: var(--white); margin-bottom: 14px; position: relative; z-index: 1; letter-spacing: -0.02em; }
  .cta-sub { font-size: 17px; color: rgba(255,255,255,0.8); margin-bottom: 36px; position: relative; z-index: 1; }
  .cta-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; position: relative; z-index: 1; }
  .btn-white { display: inline-flex; align-items: center; gap: 8px; background: var(--white); color: var(--blue); padding: 15px 32px; border-radius: 8px; font-size: 15px; font-weight: 700; text-decoration: none; transition: transform 0.2s, box-shadow 0.2s; }
  .btn-white:hover { transform: translateY(-3px); box-shadow: 0 16px 40px rgba(0,0,0,0.2); }
  .btn-outline-white { display: inline-flex; align-items: center; gap: 8px; background: transparent; color: var(--white); padding: 15px 32px; border-radius: 8px; font-size: 15px; font-weight: 700; text-decoration: none; border: 2px solid rgba(255,255,255,0.4); transition: all 0.2s; }
  .btn-outline-white:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.8); transform: translateY(-2px); }

  /* ── FOOTER ── */
  .footer { background: var(--gray-900); padding: 64px var(--pad) 0; }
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

  /* ── EMPTY STATE ── */
  .empty-jobs { text-align: center; padding: 64px 32px; background: var(--gray-50); border-radius: 16px; border: 1px dashed var(--gray-300); }
  .empty-jobs-icon { font-size: 48px; margin-bottom: 16px; }
  .empty-jobs-title { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; color: var(--gray-700); margin-bottom: 8px; }
  .empty-jobs-sub { font-size: 14px; color: var(--gray-500); }

  /* ── REVEAL ── */
  .reveal { opacity: 0; transform: translateY(22px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .reveal.visible { opacity: 1; transform: none; }
  .reveal-left { opacity: 0; transform: translateX(-22px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .reveal-left.visible { opacity: 1; transform: none; }
  .reveal-right { opacity: 0; transform: translateX(22px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .reveal-right.visible { opacity: 1; transform: none; }

  /* ── RESPONSIVE ── */
  @media (max-width: 1100px) {
    .why-grid { grid-template-columns: repeat(2, 1fr); }
    .benefits-grid { grid-template-columns: repeat(2, 1fr); }
    .culture-grid { grid-template-columns: repeat(3, 1fr); }
    .culture-card:first-child { grid-column: span 2; }
    .process-steps { grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .process-steps::before { display: none; }
    .testi-grid { grid-template-columns: repeat(2, 1fr); }
    .culture-banner { grid-template-columns: 1fr; gap: 32px; }
    .page-hero-content { grid-template-columns: 1fr; }
    .hero-stats-mini { grid-template-columns: repeat(4, 1fr); }
    .footer-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
  }
  @media (max-width: 768px) {
    .nav-links, .lang-toggle { display: none; }
    .hamburger { display: flex; }
    .why-grid { grid-template-columns: 1fr; }
    .benefits-grid { grid-template-columns: 1fr; }
    .culture-grid { grid-template-columns: repeat(2, 1fr); }
    .culture-card:first-child { grid-column: span 2; }
    .process-steps { grid-template-columns: 1fr 1fr; }
    .jobs-grid { grid-template-columns: 1fr; }
    .internship-grid { grid-template-columns: 1fr; }
    .testi-grid { grid-template-columns: 1fr; }
    .hero-stats-mini { grid-template-columns: repeat(2, 1fr); }
    .footer-grid { grid-template-columns: 1fr; gap: 32px; }
    .footer-bottom { flex-direction: column; text-align: center; }
    .two-col { grid-template-columns: 1fr; gap: 40px; }
    .search-bar { flex-direction: column; }
    .search-input-wrap, .filter-select { width: 100%; }
  }
`;

// ── DATA ──────────────────────────────────────────────────────────────────
const WHY_WORK = [
  { icon: "📈", title: "Career Growth", desc: "Clear promotion pathways and regular performance reviews to accelerate your professional trajectory." },
  { icon: "🎓", title: "Professional Development", desc: "Training programs, workshops, and learning resources to sharpen your skills and expertise." },
  { icon: "🤝", title: "Supportive Environment", desc: "A culture built on collaboration, mutual respect, and looking out for each other every day." },
  { icon: "💡", title: "Innovation & Technology", desc: "We embrace modern tools and forward-thinking approaches across all our business operations." },
  { icon: "👥", title: "Team Collaboration", desc: "Work alongside passionate, experienced professionals who are genuinely invested in shared success." },
  { icon: "🌱", title: "Long-Term Stability", desc: "Join a 16-year established conglomerate with sustainable growth and a secure future for its people." },
];

const BENEFITS = [
  { icon: "💰", title: "Competitive Salary", desc: "Market-aligned compensation reviewed annually with performance bonuses." },
  { icon: "🎓", title: "Training & Development", desc: "Fully funded training, certifications, and professional courses." },
  { icon: "🏥", title: "Health Benefits", desc: "Comprehensive health insurance coverage for you and your dependents." },
  { icon: "⏰", title: "Flexible Work Support", desc: "Flexible scheduling options and hybrid arrangements where applicable." },
  { icon: "🚀", title: "Career Advancement", desc: "Internal promotion priority and fast-track programs for high performers." },
  { icon: "🎉", title: "Team Events & Activities", desc: "Regular team outings, annual parties, and company-wide celebrations." },
];

const CULTURE_CARDS = [
  { label: "Team Collaboration", color: "#007af5" },
  { label: "Workplace Activities", color: "#6B8C52" },
  { label: "Leadership & Mentorship", color: "#B8960C" },
  { label: "Diversity & Inclusion", color: "#1B6FBF" },
  { label: "Work Environment", color: "#F07820" },
  { label: "Employee Experience", color: "#6B6B3A" },
  { label: "Innovation Culture", color: "#1A3A6B" },
];

const PROCESS = [
  { num: "01", icon: "📝", title: "Submit Application", desc: "Fill out the form or email your CV and cover letter to our HR team." },
  { num: "02", icon: "👀", title: "HR Review", desc: "Our HR team reviews every application within 5–7 business days." },
  { num: "03", icon: "🗣️", title: "Interview Process", desc: "Panel interview with HR and department heads, may include a task." },
  { num: "04", icon: "✅", title: "Final Selection", desc: "Reference checks completed and offer letter extended to the candidate." },
  { num: "05", icon: "🎉", title: "Onboarding", desc: "Structured onboarding program to help you hit the ground running." },
];

const ALL_JOBS = [
  { title: "Frontend Developer", dept: "Technology", company: "One More Ltd", location: "Phnom Penh", type: "Full-time", level: "Mid", desc: "Build and maintain responsive web interfaces using React and modern CSS. Collaborate with designers and backend engineers to deliver exceptional user experiences.", posted: "Dec 10, 2024", isNew: true },
  { title: "Backend Developer", dept: "Technology", company: "One More Ltd", location: "Phnom Penh", type: "Full-time", level: "Mid", desc: "Design and develop scalable REST APIs using FastAPI and Python. Manage PostgreSQL databases and ensure high performance across all backend services.", posted: "Dec 10, 2024", isNew: true },
  { title: "Full Stack Developer", dept: "Technology", company: "One Fraternity Ltd", location: "Phnom Penh", type: "Full-time", level: "Senior", desc: "Lead end-to-end development of internal logistics and distribution management systems. Own architecture decisions and mentor junior developers.", posted: "Dec 8, 2024", isNew: true },
  { title: "UI/UX Designer", dept: "Technology", company: "One More Ltd", location: "Phnom Penh", type: "Full-time", level: "Mid", desc: "Design intuitive, user-centered interfaces for web and mobile platforms. Create wireframes, prototypes, and design systems using Figma.", posted: "Dec 5, 2024", isNew: false },
  { title: "IT Support Specialist", dept: "Technology", company: "One More Ltd", location: "Phnom Penh", type: "Full-time", level: "Junior", desc: "Provide first and second-line technical support across all OML offices and subsidiaries. Manage hardware, software, and network infrastructure.", posted: "Nov 28, 2024", isNew: false },
  { title: "Data Analyst", dept: "Technology", company: "Vital Premium Water", location: "Phnom Penh", type: "Full-time", level: "Mid", desc: "Analyze sales data, market trends, and distribution metrics to generate actionable business insights. Proficiency in SQL and data visualization tools required.", posted: "Nov 25, 2024", isNew: false },
  { title: "Digital Marketing Executive", dept: "Marketing & Business", company: "One More Ltd", location: "Phnom Penh", type: "Full-time", level: "Mid", desc: "Plan and execute digital campaigns across Facebook, LinkedIn, and Instagram. Manage content calendars, analytics dashboards, and paid media budgets.", posted: "Dec 9, 2024", isNew: true },
  { title: "Brand Manager", dept: "Marketing & Business", company: "Mee Chiet", location: "Phnom Penh", type: "Full-time", level: "Senior", desc: "Own and grow the Mee Chiet brand identity across all consumer touchpoints. Develop brand strategy, packaging, and campaign activations.", posted: "Dec 6, 2024", isNew: false },
  { title: "Sales Executive", dept: "Marketing & Business", company: "One More Kitchen", location: "Phnom Penh", type: "Full-time", level: "Junior–Mid", desc: "Drive revenue by acquiring new retail and wholesale accounts for One More Kitchen products. Manage territory coverage and client relationships.", posted: "Dec 4, 2024", isNew: false },
  { title: "Logistics Coordinator", dept: "Logistics", company: "One Fraternity Ltd", location: "Phnom Penh", type: "Full-time", level: "Mid", desc: "Coordinate daily delivery schedules, fleet management, and third-party carrier relationships for our nationwide distribution network.", posted: "Dec 7, 2024", isNew: true },
  { title: "Warehouse Supervisor", dept: "Operations", company: "One Fraternity Ltd", location: "Kandal Province", type: "Full-time", level: "Mid", desc: "Oversee warehouse operations including receiving, storage, inventory control, and dispatch. Manage a team of 15–20 warehouse staff.", posted: "Nov 30, 2024", isNew: false },
  { title: "Supply Chain Analyst", dept: "Operations", company: "One More Ltd", location: "Phnom Penh", type: "Full-time", level: "Mid", desc: "Analyze procurement costs, supplier performance, and inventory levels to optimize OML's end-to-end supply chain efficiency.", posted: "Nov 22, 2024", isNew: false },
  { title: "HR Executive", dept: "Human Resources", company: "One More Ltd", location: "Phnom Penh", type: "Full-time", level: "Mid", desc: "Manage end-to-end recruitment, onboarding, and HR operations across OML's growing team. Support talent development and employee engagement initiatives.", posted: "Dec 3, 2024", isNew: false },
  { title: "Accounting Officer", dept: "Finance", company: "One More Ltd", location: "Phnom Penh", type: "Full-time", level: "Junior", desc: "Handle accounts payable/receivable, monthly financial reporting, and reconciliation for multiple OML subsidiaries.", posted: "Nov 20, 2024", isNew: false },
  { title: "Internship — Business Development", dept: "Internship", company: "One More Ltd", location: "Phnom Penh", type: "Part-time", level: "Entry", desc: "Support the business development team in market research, partnership coordination, and preparing commercial proposals for potential clients.", posted: "Dec 1, 2024", isNew: false },
  { title: "Internship — Software Development", dept: "Internship", company: "One More Ltd", location: "Phnom Penh", type: "Part-time", level: "Entry", desc: "Work alongside senior developers on real-world projects. Gain hands-on experience in React, FastAPI, and modern development workflows.", posted: "Dec 1, 2024", isNew: false },
];

const CATEGORIES = ["All", "Technology", "Marketing & Business", "Logistics", "Operations", "Human Resources", "Finance", "Internship"];

const TESTIMONIALS = [
  { quote: "Joining OML was the best career decision I've made. The level of ownership I was given from day one, combined with a team that truly supports growth, is rare to find.", name: "Dara Pheng", role: "Senior Frontend Developer · 2 years at OML", color: "#007af5" },
  { quote: "As a fresh graduate, I was nervous about my first role. The onboarding program and mentorship here made the transition smooth and gave me real confidence.", name: "Sreymom Chan", role: "Marketing Executive · 1.5 years at OML", color: "#6B8C52" },
  { quote: "What sets OML apart is the culture. People here genuinely care about each other's success, and leadership is accessible and transparent about the company's direction.", name: "Vibol Kem", role: "Logistics Coordinator · 3 years at OML", color: "#B8960C" },
];

const INTERNSHIPS = [
  {
    icon: "🎓",
    title: "Student Internship Program",
    desc: "A structured 3–6 month internship designed for current university students. Work on real projects, gain mentorship, and build your professional network.",
    perks: ["Flexible schedule around your classes", "Mentorship from senior staff", "Certificate of completion", "Potential fast-track to full-time offer"],
  },
  {
    icon: "🚀",
    title: "Fresh Graduate Program",
    desc: "A 12-month accelerated development program for recent graduates. Rotate across departments, develop leadership skills, and find your ideal career path.",
    perks: ["Cross-department rotations", "Direct mentorship from management", "Competitive graduate salary", "Full benefits package"],
  },
  {
    icon: "🔧",
    title: "Professional Training Program",
    desc: "Upskilling and reskilling programs for career changers and mid-career professionals looking to transition into OML's growing business ecosystem.",
    perks: ["Technical and soft skills training", "Industry certification support", "Real-world project assignments", "Job placement assistance"],
  },
  {
    icon: "🤝",
    title: "Professional Mentorship",
    desc: "Pair with experienced OML leaders for one-on-one coaching sessions focused on your career goals, professional growth, and industry knowledge.",
    perks: ["1-on-1 sessions with department heads", "Goal-setting and accountability", "Network building opportunities", "Access to OML's leadership community"],
  },
];

// ── CULTURE SHAPE ─────────────────────────────────────────────────────────
function CultureShape({ color, index }) {
  return (
    <svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}>
      <rect width="300" height="300" fill={`${color}15`} />
      <circle cx={100 + (index % 3) * 40} cy={100 + (index % 2) * 40} r={80 + index * 8} fill={`${color}20`} />
      <circle cx={200 - (index % 2) * 30} cy={200 - (index % 3) * 20} r={50 + index * 5} fill={`${color}18`} />
      <rect x={60 + index * 10} y={60 + index * 8} width="80" height="80" rx="10" fill={`${color}12`} transform={`rotate(${index * 15} 150 150)`} />
    </svg>
  );
}

// ── REVEAL ────────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
    }, { threshold: 0.07 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ── MAIN ──────────────────────────────────────────────────────────────────
export default function OMLCareersPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");
  useReveal();

  const navLinks = ["Home", "About Us", "Our Companies", "Gallery", "Careers", "News", "Contact"];

  const filteredJobs = ALL_JOBS.filter(job => {
    const matchCat = activeCategory === "All" || job.dept === activeCategory;
    const matchSearch = !searchQuery || job.title.toLowerCase().includes(searchQuery.toLowerCase()) || job.company.toLowerCase().includes(searchQuery.toLowerCase()) || job.dept.toLowerCase().includes(searchQuery.toLowerCase());
    const matchDept = deptFilter === "All" || job.dept === deptFilter;
    const matchType = typeFilter === "All" || job.type === typeFilter;
    const matchLocation = locationFilter === "All" || job.location.includes(locationFilter);
    const matchLevel = levelFilter === "All" || job.level === levelFilter;
    return matchCat && matchSearch && matchDept && matchType && matchLocation && matchLevel;
  });

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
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
            <a key={l} href="#" className={`nav-link${l === "Careers" ? " active" : ""}`}>{l}</a>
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

      {/* PAGE HERO */}
      <div className="page-hero">
        <div className="page-hero-bg" />
        <div className="page-hero-grid" />
        <div className="page-hero-content">
          <div>
            <div className="breadcrumb">
              <a href="/">Home</a>
              <span className="breadcrumb-sep">/</span>
              <span className="breadcrumb-current">Careers</span>
            </div>
            <div className="page-hero-tag">We're Hiring</div>
            <h1 className="page-hero-title">Grow With<br /><span>One More Ltd</span></h1>
            <p className="page-hero-sub">Build your career at one of Cambodia's most dynamic business conglomerates. We invest in people who are driven, curious, and ready to make an impact.</p>
            <div className="hero-cta-row">
              <a href="#positions" className="btn-blue">View Open Positions →</a>
              <a href="#contact-hr" className="btn-ghost-white">Submit Your CV</a>
            </div>
          </div>
          <div className="hero-stats-mini">
            {[
              { num: "16", suffix: "+", label: "Years Established" },
              { num: "500", suffix: "+", label: "Team Members" },
              { num: "6", suffix: "", label: "Companies to Join" },
              { num: "16", suffix: "", label: "Open Positions" },
            ].map(s => (
              <div className="hero-stat-mini" key={s.label}>
                <div className="hero-stat-mini-num">{s.num}<span>{s.suffix}</span></div>
                <div className="hero-stat-mini-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CULTURE BANNER */}
      <section className="section">
        <div className="culture-banner reveal">
          <div className="culture-banner-text">
            <div className="culture-banner-title">Join a Culture Built on<br />Trust & Ambition</div>
            <p className="culture-banner-sub">At OML, your career isn't just a job — it's a journey. We create an environment where talented people can do their best work, take ownership, and grow alongside Cambodia's most impactful business group.</p>
            <div className="culture-banner-btns">
              <a href="#positions" className="btn-white-solid">View Open Positions →</a>
              <a href="#internship" className="btn-outline-white-sm">Internship Programs</a>
            </div>
          </div>
          <div className="culture-banner-visual">
            <div className="culture-stat-grid">
              {[
                { num: "95%", label: "Employee Satisfaction" },
                { num: "80%", label: "Internal Promotions" },
                { num: "4.7★", label: "Team Culture Rating" },
                { num: "12mo", label: "Avg. Onboarding Success" },
              ].map(s => (
                <div className="culture-stat" key={s.label}>
                  <div className="culture-stat-num">{s.num}</div>
                  <div className="culture-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY WORK WITH US */}
      <section className="section section-alt">
        <div className="centered reveal">
          <div className="section-tag">Why OML</div>
          <h2 className="section-title">Why Work With Us</h2>
          <p className="section-sub">Six reasons why OML is a place where careers flourish and people thrive.</p>
        </div>
        <div className="why-grid">
          {WHY_WORK.map((w, i) => (
            <div className="why-card reveal" key={w.title} style={{ transitionDelay: `${i * 0.07}s` }}>
              <div className="why-icon">{w.icon}</div>
              <div className="why-title">{w.title}</div>
              <p className="why-desc">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMPANY CULTURE */}
      <section className="section">
        <div className="two-col" style={{ marginBottom: 0 }}>
          <div className="reveal-left">
            <div className="section-tag">Life at OML</div>
            <h2 className="section-title">Our Company<br />Culture</h2>
            <p className="section-sub">We believe the best work happens when people feel respected, energized, and genuinely connected to what they're building.</p>
          </div>
          <div className="reveal-right">
            <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--gray-600)" }}>From daily standups to company-wide celebrations, we nurture a culture of open communication, continuous learning, and shared purpose. Diversity is celebrated, leadership is accessible, and everyone's voice matters in shaping OML's future.</p>
          </div>
        </div>
        <div className="culture-grid reveal" style={{ marginTop: 36 }}>
          {CULTURE_CARDS.map((c, i) => (
            <div className="culture-card" key={c.label}>
              <div className="culture-card-bg">
                <CultureShape color={c.color} index={i} />
              </div>
              <div className="culture-card-overlay" />
              <div className="culture-card-label">{c.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section section-alt">
        <div className="centered reveal">
          <div className="section-tag">What You Get</div>
          <h2 className="section-title">Employee Benefits</h2>
          <p className="section-sub">We take care of our people — because great work starts with feeling supported and valued.</p>
        </div>
        <div className="benefits-grid">
          {BENEFITS.map((b, i) => (
            <div className="benefit-card reveal" key={b.title} style={{ transitionDelay: `${i * 0.07}s` }}>
              <div className="benefit-icon-wrap">{b.icon}</div>
              <div>
                <div className="benefit-title">{b.title}</div>
                <p className="benefit-desc">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RECRUITMENT PROCESS */}
      <section className="section">
        <div className="centered reveal">
          <div className="section-tag">How It Works</div>
          <h2 className="section-title">Our Recruitment Process</h2>
          <p className="section-sub">A clear, fair, and respectful process from application to your first day on the job.</p>
        </div>
        <div className="process-steps">
          {PROCESS.map((p, i) => (
            <div className="process-step reveal" key={p.num} style={{ transitionDelay: `${i * 0.09}s` }}>
              <div className="process-bubble">
                <span className="process-icon">{p.icon}</span>
              </div>
              <div className="process-title">{p.title}</div>
              <p className="process-desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* JOB LISTINGS */}
      <section className="section section-alt" id="positions">
        <div className="reveal">
          <div className="section-tag">Open Roles</div>
          <h2 className="section-title">Open Positions</h2>
          <p className="section-sub">Find the role that fits your skills, ambition, and career goals.</p>
        </div>

        {/* Search + Filters */}
        <div className="search-bar reveal" style={{ marginTop: 36 }}>
          <div className="search-input-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search by job title, company, or department..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <select className="filter-select" value={deptFilter} onChange={e => setDeptFilter(e.target.value)}>
            <option value="All">All Departments</option>
            {["Technology", "Marketing & Business", "Logistics", "Operations", "Human Resources", "Finance", "Internship"].map(d => <option key={d}>{d}</option>)}
          </select>
          <select className="filter-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
            <option value="All">Employment Type</option>
            <option>Full-time</option>
            <option>Part-time</option>
          </select>
          <select className="filter-select" value={locationFilter} onChange={e => setLocationFilter(e.target.value)}>
            <option value="All">All Locations</option>
            <option>Phnom Penh</option>
            <option>Kandal</option>
            <option>Siem Reap</option>
          </select>
          <select className="filter-select" value={levelFilter} onChange={e => setLevelFilter(e.target.value)}>
            <option value="All">Experience Level</option>
            <option>Entry</option>
            <option>Junior</option>
            <option>Mid</option>
            <option>Senior</option>
          </select>
          <button className="search-btn" onClick={() => {}}>Search</button>
        </div>

        {/* Category Tabs */}
        <div className="cat-tabs reveal">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`cat-tab${activeCategory === cat ? " active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat} {cat === "All" ? `(${ALL_JOBS.length})` : `(${ALL_JOBS.filter(j => j.dept === cat).length})`}
            </button>
          ))}
        </div>

        {/* Job Cards */}
        {filteredJobs.length > 0 ? (
          <div className="jobs-grid">
            {filteredJobs.map((job, i) => (
              <div className="job-card reveal" key={job.title + job.company} style={{ transitionDelay: `${(i % 4) * 0.07}s` }}>
                <div className="job-card-top">
                  <div>
                    <div className="job-title">{job.title}</div>
                    <div className="job-company">{job.company}</div>
                  </div>
                  {job.isNew && <div className="job-new-badge">NEW</div>}
                </div>
                <div className="job-tags">
                  <span className="job-tag">🏢 {job.dept}</span>
                  <span className="job-tag">📍 {job.location}</span>
                  <span className="job-tag">⏰ {job.type}</span>
                  <span className="job-tag">⭐ {job.level}</span>
                </div>
                <p className="job-desc">{job.desc}</p>
                <div className="job-card-footer">
                  <span className="job-date">Posted {job.posted}</span>
                  <a href="#contact-hr" className="job-apply-btn">Apply Now →</a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-jobs reveal">
            <div className="empty-jobs-icon">🔍</div>
            <div className="empty-jobs-title">No positions found</div>
            <p className="empty-jobs-sub">Try adjusting your filters or search query. You can also submit your CV below and we'll reach out when a match opens up.</p>
          </div>
        )}
      </section>

      {/* INTERNSHIP */}
      <section className="section" id="internship">
        <div className="reveal">
          <div className="section-tag">Early Career</div>
          <h2 className="section-title">Internship & Graduate<br />Programs</h2>
          <p className="section-sub">Start your journey at OML — whether you're a student, fresh graduate, or career changer looking for the right launchpad.</p>
        </div>
        <div className="internship-grid">
          {INTERNSHIPS.map((p, i) => (
            <div className="internship-card reveal" key={p.title} style={{ transitionDelay: `${i * 0.09}s` }}>
              <div className="internship-icon">{p.icon}</div>
              <div className="internship-title">{p.title}</div>
              <p className="internship-desc">{p.desc}</p>
              <div className="internship-perks">
                {p.perks.map(perk => (
                  <div className="internship-perk" key={perk}>
                    <div className="perk-dot" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section section-alt">
        <div className="centered reveal">
          <div className="section-tag">Our People</div>
          <h2 className="section-title">Employee Stories</h2>
          <p className="section-sub">Hear directly from the people who call OML home.</p>
        </div>
        <div className="testi-grid">
          {TESTIMONIALS.map((t, i) => (
            <div className="testi-card reveal" key={t.name} style={{ transitionDelay: `${i * 0.1}s` }}>
              <p className="testi-quote">{t.quote}</p>
              <div className="testi-author">
                <div className="testi-avatar" style={{ background: t.color }}>
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="cta-banner" id="contact-hr">
        <h2 className="cta-title">Ready to Join One More Ltd?</h2>
        <p className="cta-sub">Apply for an open role, submit your CV, or reach out to our HR team directly.</p>
        <div className="cta-btns">
          <a href="#positions" className="btn-white">View Open Positions →</a>
          <a href="/contact" className="btn-outline-white">Contact HR Team</a>
        </div>
      </div>

      {/* FOOTER */}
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
            <div className="footer-contact-item"><span className="footer-contact-label">HR Email</span><span className="footer-contact-val">hr@oml.com.kh</span></div>
            <div className="footer-contact-item"><span className="footer-contact-label">Phone</span><span className="footer-contact-val">+855 XX XXX XXXX</span></div>
            <div className="footer-socials">
              {["f", "in", "tg", "ig", "yt"].map(s => <a key={s} href="#" className="social-icon">{s.toUpperCase()}</a>)}
            </div>
          </div>
          <div className="footer-col">
            <h4>Careers</h4>
            <ul>
              {["Open Positions", "Internship Programs", "Fresh Graduate Program", "Professional Training", "Employee Benefits", "Our Culture", "Submit Your CV"].map(l => <li key={l}><a href="#">{l}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {["Home", "About Us", "Our Companies", "News & Media", "Gallery", "Contact Us", "Privacy Policy", "Terms & Conditions"].map(l => <li key={l}><a href="#">{l}</a></li>)}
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
