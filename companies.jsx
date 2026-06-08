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
    --gray-400: #94a3b8;
    --gray-600: #475569;
    --gray-800: #1e293b;
    --gray-900: #0f172a;
    --nav-h: 72px;
    --pad: clamp(20px, 5vw, 80px);
    --section-pad: clamp(80px, 10vw, 128px);
  }

  html { scroll-behavior: smooth; }
  body { font-family: 'DM Sans', sans-serif; color: var(--gray-900); background: var(--white); overflow-x: hidden; }

  /* ── NAV ── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
    height: var(--nav-h);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 var(--pad);
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(12px);
    box-shadow: 0 1px 0 var(--gray-200);
  }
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
  .page-hero {
    padding-top: var(--nav-h);
    background: var(--gray-900);
    position: relative; overflow: hidden;
    min-height: 380px; display: flex; align-items: center;
  }
  .page-hero-bg {
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 70% 80% at 80% 50%, rgba(0,122,245,0.12) 0%, transparent 70%),
                radial-gradient(ellipse 40% 50% at 15% 80%, rgba(0,94,203,0.08) 0%, transparent 60%);
  }
  .page-hero-grid {
    position: absolute; inset: 0;
    background-image: linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 48px 48px;
  }
  .page-hero-content { position: relative; z-index: 2; padding: 64px var(--pad); width: 100%; }
  .breadcrumb { display: flex; align-items: center; gap: 8px; margin-bottom: 20px; }
  .breadcrumb a { font-size: 13px; color: rgba(255,255,255,0.4); text-decoration: none; }
  .breadcrumb-sep { font-size: 13px; color: rgba(255,255,255,0.2); }
  .breadcrumb-current { font-size: 13px; color: rgba(255,255,255,0.6); }
  .page-hero-tag { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); background: rgba(0,122,245,0.15); border: 1px solid rgba(0,122,245,0.3); padding: 6px 14px; border-radius: 20px; margin-bottom: 20px; }
  .page-hero-title { font-family: 'Syne', sans-serif; font-size: clamp(36px, 5vw, 64px); font-weight: 800; color: var(--white); line-height: 1.05; letter-spacing: -0.03em; margin-bottom: 16px; }
  .page-hero-title span { color: var(--blue); }
  .page-hero-sub { font-size: 18px; color: rgba(255,255,255,0.6); max-width: 580px; line-height: 1.6; font-weight: 300; }

  /* ── SHARED ── */
  .section { padding: var(--section-pad) var(--pad); }
  .section-alt { background: var(--gray-50); }
  .section-dark { background: var(--gray-900); }
  .section-tag { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); margin-bottom: 16px; }
  .section-tag::before { content: ''; width: 20px; height: 2px; background: var(--blue); border-radius: 2px; }
  .section-tag-white { color: rgba(255,255,255,0.5); }
  .section-tag-white::before { background: rgba(255,255,255,0.3); }
  .section-title { font-family: 'Syne', sans-serif; font-size: clamp(28px, 3.5vw, 48px); font-weight: 700; line-height: 1.1; letter-spacing: -0.025em; color: var(--gray-900); margin-bottom: 16px; }
  .section-title-white { color: var(--white); }
  .section-sub { font-size: 17px; line-height: 1.7; font-weight: 300; color: var(--gray-600); max-width: 560px; }
  .section-sub-white { color: rgba(255,255,255,0.55); }
  .centered { text-align: center; }
  .centered .section-tag { justify-content: center; }
  .centered .section-sub { margin: 0 auto; }

  /* ── ECOSYSTEM STATS ROW ── */
  .eco-stats {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 1px; background: var(--gray-200);
    border: 1px solid var(--gray-200); border-radius: 16px;
    overflow: hidden; margin-top: 48px;
  }
  .eco-stat {
    background: var(--white); padding: 32px 28px;
    text-align: center;
    transition: background 0.25s;
  }
  .eco-stat:hover { background: var(--blue-light); }
  .eco-stat-num { font-family: 'Syne', sans-serif; font-size: 40px; font-weight: 800; color: var(--gray-900); line-height: 1; margin-bottom: 6px; }
  .eco-stat-num span { color: var(--blue); }
  .eco-stat-label { font-size: 13px; color: var(--gray-500, #64748b); font-weight: 400; }

  /* ── ECOSYSTEM DIAGRAM ── */
  .ecosystem-wrap {
    margin-top: 64px; position: relative;
    display: flex; align-items: center; justify-content: center;
  }
  .eco-diagram {
    width: 100%; max-width: 680px; aspect-ratio: 1;
    position: relative;
  }
  .eco-center {
    position: absolute; top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    width: 120px; height: 120px; border-radius: 50%;
    background: var(--blue);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    z-index: 10;
    box-shadow: 0 0 0 12px rgba(0,122,245,0.1), 0 0 0 24px rgba(0,122,245,0.05);
  }
  .eco-center-text { font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 800; color: var(--white); text-align: center; line-height: 1.2; }
  .eco-center-sub { font-size: 10px; color: rgba(255,255,255,0.7); margin-top: 2px; }
  .eco-orbit {
    position: absolute; inset: 0;
    border: 1px dashed rgba(0,122,245,0.15); border-radius: 50%;
    animation: rotate 40s linear infinite;
  }
  .eco-orbit-2 {
    position: absolute; inset: 15%;
    border: 1px dashed rgba(0,122,245,0.1); border-radius: 50%;
    animation: rotate 30s linear infinite reverse;
  }
  @keyframes rotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  .eco-node {
    position: absolute; transform: translate(-50%, -50%);
    display: flex; flex-direction: column; align-items: center; gap: 8px;
    cursor: pointer; z-index: 5;
  }
  .eco-node-bubble {
    width: 72px; height: 72px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    border: 2px solid transparent;
    transition: transform 0.3s, box-shadow 0.3s;
    position: relative;
  }
  .eco-node:hover .eco-node-bubble { transform: scale(1.15); }
  .eco-node-label {
    font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
    color: var(--gray-700, #374151); text-align: center; max-width: 80px;
    line-height: 1.3; white-space: pre-wrap;
  }
  .eco-line {
    position: absolute; top: 50%; left: 50%;
    transform-origin: 0 0;
    height: 1px; background: linear-gradient(90deg, rgba(0,122,245,0.3), transparent);
    z-index: 1; pointer-events: none;
  }

  /* ── FEATURED COMPANY GRID ── */
  .companies-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 24px; margin-top: 56px;
  }
  .company-card {
    border-radius: 20px; overflow: hidden;
    border: 1px solid var(--gray-200);
    background: var(--white);
    display: flex; flex-direction: column;
    transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s;
    text-decoration: none; color: inherit;
  }
  .company-card:hover { transform: translateY(-8px); box-shadow: 0 24px 60px rgba(0,0,0,0.1); }
  .company-card-banner {
    height: 6px; flex-shrink: 0;
  }
  .company-card-visual {
    height: 140px; display: flex; align-items: center; justify-content: center;
    position: relative; overflow: hidden;
  }
  .company-card-body { padding: 24px; flex: 1; display: flex; flex-direction: column; }
  .company-industry-tag {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
    padding: 4px 10px; border-radius: 20px; margin-bottom: 12px;
    width: fit-content;
  }
  .company-name { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800; color: var(--gray-900); margin-bottom: 8px; line-height: 1.2; }
  .company-desc { font-size: 14px; line-height: 1.65; color: var(--gray-600); flex: 1; margin-bottom: 20px; }
  .company-card-footer { display: flex; align-items: center; justify-content: space-between; padding-top: 16px; border-top: 1px solid var(--gray-100); }
  .company-link-btn {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 13px; font-weight: 700; text-decoration: none;
    padding: 8px 16px; border-radius: 8px;
    transition: gap 0.2s, transform 0.2s;
  }
  .company-link-btn:hover { gap: 10px; transform: translateX(2px); }
  .company-logo-abbr { font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700; color: var(--gray-400); letter-spacing: 0.06em; }

  /* ── STRENGTHS ── */
  .strengths-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; margin-top: 48px; }
  .strength-card {
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px; padding: 28px 20px; text-align: center;
    transition: background 0.25s, border-color 0.25s, transform 0.25s;
  }
  .strength-card:hover { background: rgba(0,122,245,0.1); border-color: rgba(0,122,245,0.25); transform: translateY(-4px); }
  .strength-icon { font-size: 32px; margin-bottom: 14px; display: block; }
  .strength-title { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; color: var(--white); margin-bottom: 8px; }
  .strength-desc { font-size: 13px; color: rgba(255,255,255,0.45); line-height: 1.55; }

  /* ── STATS DARK ── */
  .stats-dark-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: rgba(255,255,255,0.06); border-radius: 16px; overflow: hidden; margin-top: 56px; }
  .stat-dark { background: rgba(255,255,255,0.03); padding: 36px 24px; text-align: center; transition: background 0.25s; }
  .stat-dark:hover { background: rgba(0,122,245,0.1); }
  .stat-dark-num { font-family: 'Syne', sans-serif; font-size: 48px; font-weight: 800; color: var(--white); line-height: 1; margin-bottom: 8px; }
  .stat-dark-num span { color: var(--blue); }
  .stat-dark-label { font-size: 13px; color: rgba(255,255,255,0.4); }

  /* ── INDUSTRY COVERAGE ── */
  .industries-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; margin-top: 0; }
  .industries-list { display: flex; flex-direction: column; gap: 12px; }
  .industry-row {
    display: flex; align-items: center; gap: 16px;
    padding: 16px 20px; background: var(--white);
    border: 1px solid var(--gray-200); border-radius: 12px;
    transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
  }
  .industry-row:hover { border-color: var(--blue); transform: translateX(6px); box-shadow: 0 4px 16px rgba(0,122,245,0.08); }
  .industry-row-icon { font-size: 24px; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; background: var(--gray-50); border-radius: 10px; flex-shrink: 0; }
  .industry-row-name { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; color: var(--gray-900); flex: 1; }
  .industry-row-companies { font-size: 12px; color: var(--gray-400); margin-top: 2px; }
  .industry-bar-wrap { width: 80px; }
  .industry-bar-track { height: 4px; background: var(--gray-100); border-radius: 2px; }
  .industry-bar-fill { height: 100%; border-radius: 2px; background: var(--blue); }

  .industries-visual { position: relative; }
  .industries-shape { aspect-ratio: 1; border-radius: 20px; overflow: hidden; background: var(--gray-100); display: flex; align-items: center; justify-content: center; }
  .industries-caption { margin-top: 20px; }
  .industries-caption-title { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; color: var(--gray-900); margin-bottom: 8px; }
  .industries-caption-sub { font-size: 14px; color: var(--gray-600); line-height: 1.6; }

  /* ── REGIONAL OPS ── */
  .regional-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 60px; align-items: start; }
  .map-placeholder { aspect-ratio: 4/5; border-radius: 16px; background: var(--gray-100); border: 1px solid var(--gray-200); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; }
  .map-placeholder-icon { font-size: 48px; }
  .map-placeholder-text { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; color: var(--gray-400); }
  .map-placeholder-sub { font-size: 13px; color: var(--gray-400); }
  .regions-list { display: flex; flex-direction: column; gap: 16px; }
  .region-item { display: flex; align-items: center; gap: 16px; padding: 16px; border: 1px solid var(--gray-200); border-radius: 12px; background: var(--white); }
  .region-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--blue); flex-shrink: 0; }
  .region-name { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; color: var(--gray-900); }
  .region-count { font-size: 12px; color: var(--gray-400); margin-top: 2px; }
  .region-coverage { margin-left: auto; font-size: 13px; font-weight: 700; color: var(--blue); }

  /* ── CTA ── */
  .cta-banner { background: var(--blue); padding: 80px var(--pad); text-align: center; position: relative; overflow: hidden; }
  .cta-banner::before { content: ''; position: absolute; top: -60%; right: -10%; width: 500px; height: 500px; background: rgba(255,255,255,0.05); border-radius: 50%; pointer-events: none; }
  .cta-banner::after { content: ''; position: absolute; bottom: -40%; left: -5%; width: 300px; height: 300px; background: rgba(0,0,0,0.06); border-radius: 50%; pointer-events: none; }
  .cta-title { font-family: 'Syne', sans-serif; font-size: clamp(28px, 3.5vw, 44px); font-weight: 800; color: var(--white); margin-bottom: 14px; position: relative; z-index: 1; letter-spacing: -0.02em; }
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

  /* ── REVEAL ── */
  .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .reveal.visible { opacity: 1; transform: none; }
  .reveal-left { opacity: 0; transform: translateX(-24px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .reveal-left.visible { opacity: 1; transform: none; }
  .reveal-right { opacity: 0; transform: translateX(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .reveal-right.visible { opacity: 1; transform: none; }

  /* ── RESPONSIVE ── */
  @media (max-width: 1100px) {
    .companies-grid { grid-template-columns: repeat(2, 1fr); }
    .strengths-grid { grid-template-columns: repeat(3, 1fr); }
    .stats-dark-grid { grid-template-columns: repeat(2, 1fr); }
    .eco-stats { grid-template-columns: repeat(2, 1fr); }
    .industries-wrap { grid-template-columns: 1fr; }
    .regional-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 768px) {
    .nav-links, .lang-toggle { display: none; }
    .hamburger { display: flex; }
    .companies-grid { grid-template-columns: 1fr; }
    .strengths-grid { grid-template-columns: repeat(2, 1fr); }
    .eco-stats { grid-template-columns: repeat(2, 1fr); }
    .footer-grid { grid-template-columns: 1fr; gap: 32px; }
    .footer-bottom { flex-direction: column; text-align: center; }
    .eco-diagram { max-width: 320px; }
  }
`;

// ── DATA ──────────────────────────────────────────────────────────────────
const COMPANIES = [
  {
    name: "One More Restaurant",
    industry: "Food & Hospitality",
    industryIcon: "🍽️",
    desc: "A premium dining destination celebrating authentic Cambodian culinary culture and modern hospitality. Delivering exceptional dining experiences across all touchpoints.",
    color: "#6B8C52",
    colorLight: "#f0f5ec",
    url: "https://www.onemorerestaurant.com/about-us/",
    abbr: "OMR",
    founded: "2019",
    shape: 0,
  },
  {
    name: "NVC Corporation",
    industry: "Corporate Management",
    industryIcon: "🏢",
    desc: "The strategic corporate management arm of OML overseeing operations, governance, and executive direction of Vital Premium Water's market presence.",
    color: "#1A3A6B",
    colorLight: "#eaeff8",
    url: null,
    abbr: "NVC",
    founded: "2010",
    shape: 1,
  },
  {
    name: "Vital Premium Water",
    industry: "Beverages",
    industryIcon: "💧",
    desc: "Cambodia's trusted bottled drinking water brand. A category leader for over 10 consecutive years, distributed to every province in the Kingdom.",
    color: "#1B6FBF",
    colorLight: "#e8f2ff",
    url: "https://www.vital.com.kh/en/vital/",
    abbr: "VPW",
    founded: "2010",
    shape: 2,
  },
  {
    name: "One More Kitchen",
    industry: "Food Products",
    industryIcon: "🥫",
    desc: "Quality household sauces and seasonings crafted for the Cambodian kitchen — including ketchup, soybean sauce, oyster sauce, and two signature food seasonings.",
    color: "#6B6B3A",
    colorLight: "#f5f5ec",
    url: null,
    abbr: "OMK",
    founded: "2022",
    shape: 3,
  },
  {
    name: "One Fraternity Ltd",
    industry: "Distribution & Logistics",
    industryIcon: "🚚",
    desc: "Cambodia's leading distributor of consumer goods with a trusted logistics network covering every corner of the country — connecting manufacturers to consumers efficiently.",
    color: "#B8960C",
    colorLight: "#fdf8e8",
    url: "https://www.onefraternity.com.kh/en/",
    abbr: "OFL",
    founded: "2013",
    shape: 4,
  },
  {
    name: "Mee Chiet",
    industry: "Food Manufacturing",
    industryIcon: "🍜",
    desc: "An emerging and beloved instant noodle brand built for Cambodian taste, values, and everyday affordability — growing rapidly across the national market.",
    color: "#F07820",
    colorLight: "#fff4ec",
    url: "https://www.meechiet.com.kh/",
    abbr: "MCH",
    founded: "2016",
    shape: 5,
  },
];

const INDUSTRIES = [
  { icon: "🍽️", name: "Food & Hospitality", companies: "One More Restaurant", pct: 85 },
  { icon: "💧", name: "Beverages", companies: "Vital Premium Water, NVC Corp", pct: 100 },
  { icon: "🥫", name: "Food Manufacturing & Products", companies: "Mee Chiet, One More Kitchen", pct: 90 },
  { icon: "🚚", name: "Distribution & Logistics", companies: "One Fraternity Ltd", pct: 95 },
  { icon: "🏢", name: "Corporate Management", companies: "NVC Corporation", pct: 75 },
];

const STRENGTHS = [
  { icon: "🗺️", title: "Nationwide Reach", desc: "Full coverage across all 25 provinces of Cambodia." },
  { icon: "👥", title: "Experienced Teams", desc: "500+ professionals with deep local market knowledge." },
  { icon: "⭐", title: "Quality Standards", desc: "ISO-aligned processes across all subsidiary operations." },
  { icon: "📈", title: "Scalable Infrastructure", desc: "Logistics, production, and sales networks built to scale." },
  { icon: "🌱", title: "Long-Term Growth", desc: "16 years of sustainable expansion across multiple sectors." },
];

const REGIONS = [
  { name: "Phnom Penh Capital Region", count: "HQ + 2 facilities", coverage: "100%" },
  { name: "Northern Provinces", count: "Siem Reap, Kampong Thom, Preah Vihear", coverage: "100%" },
  { name: "Southern Coast", count: "Sihanoukville, Kampot, Kep", coverage: "95%" },
  { name: "Western Region", count: "Battambang, Pailin, Banteay Meanchey", coverage: "100%" },
  { name: "Eastern Provinces", count: "Kampong Cham, Kratie, Mondulkiri", coverage: "90%" },
];

const STATS = [
  { num: 16, suffix: "+", label: "Years of Experience" },
  { num: 500, suffix: "+", label: "Total Employees" },
  { num: 25, suffix: "", label: "Provinces Covered" },
  { num: 240, suffix: "+", label: "Brand Partners" },
];

// ── SHAPES ────────────────────────────────────────────────────────────────
function CompanyVisualShape({ color, index }) {
  const shapes = [
    // Restaurant - warm organic
    <><circle cx="200" cy="140" r="100" fill={`${color}18`} /><circle cx="280" cy="100" r="60" fill={`${color}12`} /><circle cx="140" cy="200" r="50" fill={`${color}20`} /><path d="M160 80 Q200 40 240 80 Q280 120 240 160 Q200 200 160 160 Q120 120 160 80Z" fill={`${color}25`} /></>,
    // NVC - corporate geometric
    <><rect x="60" y="60" width="280" height="160" rx="8" fill={`${color}10`} /><rect x="80" y="80" width="80" height="120" rx="4" fill={`${color}20`} /><rect x="180" y="100" width="60" height="100" rx="4" fill={`${color}18`} /><rect x="260" y="120" width="60" height="80" rx="4" fill={`${color}15`} /></>,
    // Vital - water droplet flow
    <><ellipse cx="200" cy="160" rx="120" ry="100" fill={`${color}10`} /><ellipse cx="200" cy="150" rx="80" ry="70" fill={`${color}18`} /><ellipse cx="200" cy="140" rx="40" ry="35" fill={`${color}28`} /><path d="M200 60 Q230 100 200 130 Q170 100 200 60Z" fill={`${color}35`} /></>,
    // Kitchen - grid pattern
    <><rect x="50" y="50" width="90" height="90" rx="8" fill={`${color}15`} /><rect x="160" y="50" width="90" height="90" rx="8" fill={`${color}20`} /><rect x="50" y="160" width="90" height="90" rx="8" fill={`${color}20`} /><rect x="160" y="160" width="90" height="90" rx="8" fill={`${color}12`} /></>,
    // Fraternity - flow arrows
    <><path d="M60 150 L140 100 L220 150 L300 100 L380 150" stroke={`${color}30`} strokeWidth="3" fill="none" /><path d="M60 180 L140 130 L220 180 L300 130 L380 180" stroke={`${color}20`} strokeWidth="2" fill="none" /><circle cx="140" cy="100" r="20" fill={`${color}25`} /><circle cx="300" cy="100" r="20" fill={`${color}25`} /></>,
    // Mee Chiet - wavy fun
    <><path d="M40 150 Q100 100 160 150 Q220 200 280 150 Q340 100 400 150" stroke={`${color}35`} strokeWidth="4" fill="none" /><circle cx="120" cy="120" r="60" fill={`${color}12`} /><circle cx="280" cy="180" r="40" fill={`${color}18`} /><circle cx="200" cy="150" r="30" fill={`${color}25`} /></>,
  ];
  return (
    <svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      <rect width="400" height="280" fill={`${color}06`} />
      {shapes[index]}
    </svg>
  );
}

function EcoDiagramShape({ color }) {
  return (
    <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      <circle cx="200" cy="200" r="180" fill={`${color}06`} />
      <circle cx="200" cy="200" r="120" fill={`${color}10`} />
      <circle cx="200" cy="200" r="60" fill={`${color}18`} />
    </svg>
  );
}

// ── COUNTER ───────────────────────────────────────────────────────────────
function useCounter(target, active) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const dur = 1600;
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

function StatDark({ num, suffix, label }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const val = useCounter(num, active);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setActive(true); obs.disconnect(); } }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div className="stat-dark reveal" ref={ref}>
      <div className="stat-dark-num">{val}<span>{suffix}</span></div>
      <div className="stat-dark-label">{label}</div>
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

// ── ECOSYSTEM DIAGRAM ─────────────────────────────────────────────────────
function EcosystemDiagram() {
  const [hovered, setHovered] = useState(null);
  const size = 520;
  const cx = size / 2;
  const cy = size / 2;
  const r = 210;

  const nodes = COMPANIES.map((c, i) => {
    const angle = (i / COMPANIES.length) * 2 * Math.PI - Math.PI / 2;
    return {
      ...c,
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  });

  return (
    <div style={{ width: "100%", maxWidth: 560, margin: "0 auto", position: "relative" }}>
      <svg viewBox={`0 0 ${size} ${size}`} style={{ width: "100%", overflow: "visible" }}>
        {/* Orbit rings */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(0,122,245,0.08)" strokeWidth="1" strokeDasharray="6 4" />
        <circle cx={cx} cy={cy} r={r * 0.55} fill="none" stroke="rgba(0,122,245,0.05)" strokeWidth="1" strokeDasharray="4 6" />

        {/* Lines from center to nodes */}
        {nodes.map((n) => (
          <line
            key={n.name + "-line"}
            x1={cx} y1={cy} x2={n.x} y2={n.y}
            stroke={hovered === n.name ? n.color : "rgba(0,122,245,0.1)"}
            strokeWidth={hovered === n.name ? 2 : 1}
            strokeDasharray={hovered === n.name ? "none" : "4 4"}
            style={{ transition: "stroke 0.3s, stroke-width 0.3s" }}
          />
        ))}

        {/* Center node */}
        <circle cx={cx} cy={cy} r={54} fill="#007af5" />
        <circle cx={cx} cy={cy} r={62} fill="none" stroke="rgba(0,122,245,0.25)" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r={72} fill="none" stroke="rgba(0,122,245,0.12)" strokeWidth="1" />
        <text x={cx} y={cy - 8} textAnchor="middle" fill="white" fontSize="13" fontFamily="Syne, sans-serif" fontWeight="800">OML</text>
        <text x={cx} y={cy + 10} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9" fontFamily="DM Sans, sans-serif">GROUP</text>

        {/* Company nodes */}
        {nodes.map((n) => (
          <g
            key={n.name}
            onMouseEnter={() => setHovered(n.name)}
            onMouseLeave={() => setHovered(null)}
            style={{ cursor: "pointer" }}
          >
            <circle
              cx={n.x} cy={n.y} r={36}
              fill={hovered === n.name ? n.color : "white"}
              stroke={n.color}
              strokeWidth="2"
              style={{ transition: "fill 0.3s, r 0.3s", filter: hovered === n.name ? `drop-shadow(0 4px 12px ${n.color}50)` : "none" }}
            />
            <text x={n.x} y={n.y + 4} textAnchor="middle"
              fill={hovered === n.name ? "white" : n.color}
              fontSize="11" fontFamily="Syne, sans-serif" fontWeight="800"
              style={{ transition: "fill 0.3s" }}>
              {n.abbr}
            </text>
            {/* Label below node */}
            <text x={n.x} y={n.y + 52} textAnchor="middle"
              fill={hovered === n.name ? n.color : "#64748b"}
              fontSize="9.5" fontFamily="DM Sans, sans-serif" fontWeight="600"
              style={{ transition: "fill 0.3s" }}>
              {n.name.length > 16 ? n.name.slice(0, 14) + "…" : n.name}
            </text>
          </g>
        ))}
      </svg>

      {/* Hover tooltip */}
      {hovered && (() => {
        const c = COMPANIES.find(c => c.name === hovered);
        return (
          <div style={{
            position: "absolute", bottom: -8, left: "50%", transform: "translateX(-50%)",
            background: c.color, color: "white", padding: "10px 20px", borderRadius: 10,
            fontSize: 13, fontWeight: 600, whiteSpace: "nowrap",
            boxShadow: `0 8px 24px ${c.color}50`,
            fontFamily: "Syne, sans-serif",
            pointerEvents: "none",
          }}>
            {c.name} · {c.industry}
          </div>
        );
      })()}
    </div>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────────
export default function OMLCompaniesPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  useReveal();

  const navLinks = ["Home", "About Us", "Our Companies", "Gallery", "Careers", "News", "Contact"];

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
            <a key={l} href="#" className={`nav-link${l === "Our Companies" ? " active" : ""}`}>{l}</a>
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
          <div className="breadcrumb">
            <a href="/">Home</a>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">Our Companies</span>
          </div>
          <div className="page-hero-tag">Business Ecosystem</div>
          <h1 className="page-hero-title">Six Companies.<br /><span>One Vision.</span></h1>
          <p className="page-hero-sub">A diversified portfolio of businesses spanning food & beverage, hospitality, manufacturing, and distribution — all united under One More Ltd's mission to improve life quality.</p>
        </div>
      </div>

      {/* ECO STATS ROW */}
      <section className="section section-alt">
        <div className="centered reveal">
          <div className="section-tag">At a Glance</div>
          <h2 className="section-title">The OML Ecosystem</h2>
          <p className="section-sub">One umbrella. Six companies. Decades of proven market presence across Cambodia.</p>
        </div>
        <div className="eco-stats reveal">
          <div className="eco-stat">
            <div className="eco-stat-num">6<span></span></div>
            <div className="eco-stat-label">Subsidiary Companies</div>
          </div>
          <div className="eco-stat">
            <div className="eco-stat-num">5<span>+</span></div>
            <div className="eco-stat-label">Industries Covered</div>
          </div>
          <div className="eco-stat">
            <div className="eco-stat-num">25<span></span></div>
            <div className="eco-stat-label">Provinces Reached</div>
          </div>
          <div className="eco-stat">
            <div className="eco-stat-num">16<span>+</span></div>
            <div className="eco-stat-label">Years in Operation</div>
          </div>
        </div>

        {/* Ecosystem Diagram */}
        <div className="reveal" style={{ marginTop: 64 }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div className="section-tag" style={{ justifyContent: "center" }}>Interactive Diagram</div>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(22px, 2.5vw, 32px)", fontWeight: 700, color: "var(--gray-900)", marginBottom: 8 }}>How Our Companies Connect</h3>
            <p style={{ fontSize: 15, color: "var(--gray-600)" }}>Hover over each node to explore the relationship.</p>
          </div>
          <EcosystemDiagram />
        </div>
      </section>

      {/* FEATURED COMPANY GRID */}
      <section className="section" id="companies">
        <div className="reveal">
          <div className="section-tag">Our Portfolio</div>
          <h2 className="section-title">Meet the Companies</h2>
          <p className="section-sub">Each subsidiary operates with its own identity and expertise — bound together by shared OML values and infrastructure.</p>
        </div>
        <div className="companies-grid">
          {COMPANIES.map((c, i) => (
            <a
              key={c.name}
              className="company-card reveal"
              href={c.url || "/contact"}
              target={c.url ? "_blank" : "_self"}
              rel="noopener noreferrer"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="company-card-banner" style={{ background: c.color }} />
              <div className="company-card-visual" style={{ background: c.colorLight }}>
                <CompanyVisualShape color={c.color} index={i} />
              </div>
              <div className="company-card-body">
                <div
                  className="company-industry-tag"
                  style={{ background: c.colorLight, color: c.color }}
                >
                  <span>{c.industryIcon}</span> {c.industry}
                </div>
                <div className="company-name">{c.name}</div>
                <p className="company-desc">{c.desc}</p>
                <div className="company-card-footer">
                  <div
                    className="company-link-btn"
                    style={{ background: c.colorLight, color: c.color }}
                  >
                    {c.url ? "Visit Website →" : "Learn More →"}
                  </div>
                  <div className="company-logo-abbr">Est. {c.founded}</div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* INDUSTRY COVERAGE */}
      <section className="section section-alt">
        <div className="industries-wrap">
          <div className="reveal-left">
            <div className="section-tag">Sector Presence</div>
            <h2 className="section-title">Industries We<br />Operate In</h2>
            <p className="section-sub" style={{ marginBottom: 32 }}>OML's companies operate across five distinct sectors, giving the group resilience and diversified revenue across Cambodia's growing economy.</p>
            <div className="industries-list">
              {INDUSTRIES.map((ind, i) => (
                <div className="industry-row reveal" key={ind.name} style={{ transitionDelay: `${i * 0.07}s` }}>
                  <div className="industry-row-icon">{ind.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div className="industry-row-name">{ind.name}</div>
                    <div className="industry-row-companies">{ind.companies}</div>
                  </div>
                  <div className="industry-bar-wrap">
                    <div className="industry-bar-track">
                      <div className="industry-bar-fill" style={{ width: `${ind.pct}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="industries-visual reveal-right">
            <div className="industries-shape">
              <svg viewBox="0 0 400 400" style={{ width: "100%", height: "100%" }}>
                <rect width="400" height="400" fill="#f8fafc" />
                {COMPANIES.map((c, i) => {
                  const angle = (i / COMPANIES.length) * 2 * Math.PI;
                  const r = 130;
                  const x = 200 + r * Math.cos(angle);
                  const y = 200 + r * Math.sin(angle);
                  return (
                    <g key={c.name}>
                      <line x1="200" y1="200" x2={x} y2={y} stroke={c.color} strokeWidth="1.5" opacity="0.3" />
                      <circle cx={x} cy={y} r="22" fill={c.color} opacity="0.15" />
                      <circle cx={x} cy={y} r="14" fill={c.color} opacity="0.5" />
                      <text x={x} y={y + 4} textAnchor="middle" fill="white" fontSize="8" fontFamily="Syne, sans-serif" fontWeight="800">{c.abbr}</text>
                    </g>
                  );
                })}
                <circle cx="200" cy="200" r="42" fill="#007af5" />
                <text x="200" y="196" textAnchor="middle" fill="white" fontSize="12" fontFamily="Syne, sans-serif" fontWeight="800">OML</text>
                <text x="200" y="212" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8" fontFamily="DM Sans, sans-serif">GROUP</text>
              </svg>
            </div>
            <div className="industries-caption">
              <div className="industries-caption-title">Integrated by Design</div>
              <p className="industries-caption-sub">Our subsidiaries don't operate in isolation — they share logistics infrastructure, marketing resources, and distribution channels, creating compounding advantages for every brand in the ecosystem.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS STRENGTHS */}
      <section className="section section-dark">
        <div className="centered reveal">
          <div className="section-tag section-tag-white">Why OML</div>
          <h2 className="section-title section-title-white">Business Strengths</h2>
          <p className="section-sub section-sub-white" style={{ margin: "0 auto" }}>Five pillars that make OML the strategic partner of choice for brands entering or expanding in Cambodia.</p>
        </div>
        <div className="strengths-grid">
          {STRENGTHS.map((s, i) => (
            <div className="strength-card reveal" key={s.title} style={{ transitionDelay: `${i * 0.08}s` }}>
              <span className="strength-icon">{s.icon}</span>
              <div className="strength-title">{s.title}</div>
              <p className="strength-desc">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="stats-dark-grid reveal" style={{ marginTop: 64 }}>
          {STATS.map((s, i) => <StatDark key={s.label} {...s} />)}
        </div>
      </section>

      {/* REGIONAL OPERATIONS */}
      <section className="section">
        <div className="regional-grid">
          <div className="reveal-left">
            <div className="map-placeholder">
              <span className="map-placeholder-icon">🗺️</span>
              <span className="map-placeholder-text">National Coverage Map</span>
              <span className="map-placeholder-sub">Google Maps embed — replace with real coordinates</span>
            </div>
          </div>
          <div className="reveal-right">
            <div className="section-tag">Where We Operate</div>
            <h2 className="section-title">National Operations<br />Summary</h2>
            <p className="section-sub" style={{ marginBottom: 32 }}>One Fraternity's logistics network and OML's subsidiary operations together cover every province in Cambodia — making us a truly national business group.</p>
            <div className="regions-list">
              {REGIONS.map((r, i) => (
                <div className="region-item reveal" key={r.name} style={{ transitionDelay: `${i * 0.07}s` }}>
                  <div className="region-dot" />
                  <div>
                    <div className="region-name">{r.name}</div>
                    <div className="region-count">{r.count}</div>
                  </div>
                  <div className="region-coverage">{r.coverage}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="cta-banner">
        <h2 className="cta-title">Partner with One More Ltd</h2>
        <p className="cta-sub">Whether you want to distribute, manufacture, or market in Cambodia — OML is your partner.</p>
        <div className="cta-btns">
          <a href="/contact" className="btn-white">Work With Us →</a>
          <a href="/careers" className="btn-outline-white">Explore Careers</a>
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
            <div className="footer-contact-item"><span className="footer-contact-label">Phone</span><span className="footer-contact-val">+855 XX XXX XXXX</span></div>
            <div className="footer-contact-item"><span className="footer-contact-label">Email</span><span className="footer-contact-val">info@oml.com.kh</span></div>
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
