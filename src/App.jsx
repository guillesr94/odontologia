import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation, NavLink } from "react-router-dom";
import heroimg from '../src/assets/imagenes/heroimg.png';
import testimonialimg from "./assets/imagenes/testimonialimg.jpg";
import blog1 from "./assets/imagenes/blog1.jpg";
import blog2 from "./assets/imagenes/blog2.jpg";
import blog3 from "./assets/imagenes/blog3.jpg";
import whyusImg from "./assets/imagenes/whyus.jpg";
import whyusapp from "./assets/imagenes/whyusapp.jpeg";
import serviceImg from "./assets/imagenes/service.jpeg";
import team1 from "./assets/imagenes/team1.png";
import team2 from "./assets/imagenes/team2.png"; 
import team3 from "./assets/imagenes/team3.png";
import teamappo from "./assets/imagenes/teamappo.jpeg";
import pricingImg from "./assets/imagenes/picing.jpg";
import solutions1 from "./assets/imagenes/solutions1.jpg";

// ─── GLOBAL STYLES ───────────────────────────────────────────────────────────
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
  @import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css');

  :root {
    --primary: #4e4bff;
    --blueMid: #8a7aff;
    --light: #f5f6ff;
    --gradient: linear-gradient(135deg, #6b63ff, #4b3df2);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #f3f4fb;
    font-family: 'Poppins', Arial, sans-serif;
    overflow-x: hidden;
  }

  /* ── NAVBAR ── */
  .main-nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 1000;
    padding: 16px 0;
    transition: background 0.3s ease, box-shadow 0.3s ease;
  }
  .main-nav.scrolled {
    background: #fff;
    box-shadow: 0 8px 25px rgba(0,0,0,0.08);
  }

  .nav-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .brand-logo {
    display: flex;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    color: #fff;
  }
  .brand-logo h4 { font-weight: 800; font-size: 18px; color: #fff; transition: color 0.3s; }
  .brand-logo i { font-size: 22px; color: #fff; transition: color 0.3s; }

  .main-nav.scrolled .brand-logo h4 { color: var(--blueMid); }
  .main-nav.scrolled .brand-logo i { color: var(--blueMid); }
  .main-nav.scrolled .brand-logo { color: var(--blueMid); }

  .nav-links { display: flex; gap: 4px; list-style: none; }
  .nav-links a {
    color: #fff;
    font-weight: 500;
    font-size: 14px;
    text-decoration: none;
    padding: 6px 14px;
    border-radius: 8px;
    transition: background 0.2s, color 0.3s;
  }
  .nav-links a:hover, .nav-links a.active { background: rgba(255,255,255,0.18); }

  .main-nav.scrolled .nav-links a { color: var(--blueMid); }
  .main-nav.scrolled .nav-links a:hover,
  .main-nav.scrolled .nav-links a.active { background: rgba(138,122,255,0.12); }

  .btn-nav {
    background: rgba(255,255,255,0.2);
    color: #fff;
    border: 2px solid rgba(255,255,255,0.5);
    border-radius: 10px;
    padding: 10px 22px;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    transition: 0.3s;
    text-decoration: none;
  }
  .btn-nav:hover { background: rgba(255,255,255,0.35); transform: translateY(-2px); }

  .main-nav.scrolled .btn-nav {
    background: var(--gradient);
    border-color: transparent;
    color: #fff;
  }
  .main-nav.scrolled .btn-nav:hover { opacity: 0.88; }

  /* mobile menu */
  .hamburger {
    background: none;
    border: none;
    color: #fff;
    font-size: 28px;
    cursor: pointer;
    display: none;
    transition: color 0.3s;
  }
  .main-nav.scrolled .hamburger { color: var(--blueMid); }
  .mobile-menu {
    position: fixed;
    top: 0; right: -320px;
    width: 280px;
    height: 100vh;
    background: var(--blueMid);
    z-index: 2000;
    padding: 28px;
    transition: right 0.35s cubic-bezier(.4,0,.2,1);
    box-shadow: -10px 0 40px rgba(0,0,0,0.15);
  }
  .mobile-menu.open { right: 0; }
  .mobile-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.4);
    z-index: 1999;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s;
  }
  .mobile-overlay.open { opacity: 1; pointer-events: all; }
  .mobile-menu .close-btn {
    background: none;
    border: none;
    color: #fff;
    font-size: 26px;
    cursor: pointer;
    display: block;
    margin-left: auto;
    margin-bottom: 24px;
  }
  .mobile-menu ul { list-style: none; }
  .mobile-menu ul li { margin-bottom: 8px; }
  .mobile-menu ul a {
    color: #fff;
    text-decoration: none;
    font-weight: 500;
    font-size: 15px;
    display: block;
    padding: 10px 12px;
    border-radius: 8px;
    transition: background 0.2s;
  }
  .mobile-menu ul a:hover { background: rgba(255,255,255,0.2); }
  .mobile-menu .btn-nav { width: 100%; text-align: center; margin-top: 16px; display: block; }

  @media (max-width: 768px) {
    .nav-links, .nav-desktop-btn { display: none !important; }
    .hamburger { display: block; }
  }

  /* ── HERO (index) ── */
  .hero-modern {
    padding: 120px 0 90px;
    background: linear-gradient(180deg, #4b3df2 0%, #8a7aff 20%, #bfc4ff 45%, #eef0ff 70%, #fff 100%);
    border-radius: 0 0 35px 35px;
    color: #fff;
  }
  .hero-inner { max-width: 1200px; margin: 0 auto; padding: 0 24px; display: flex; align-items: center; gap: 40px; flex-wrap: wrap; }
  .hero-text-side { flex: 1; min-width: 280px; }
  .hero-title { font-weight: 800; font-size: 38px; line-height: 1.2; }
  .hero-desc { margin-top: 12px; max-width: 420px; color: rgba(255,255,255,0.92); }
  .hero-btn-primary {
    background: #fff;
    color: var(--primary);
    border-radius: 12px;
    font-weight: 600;
    padding: 12px 28px;
    border: none;
    cursor: pointer;
    margin-top: 20px;
    font-size: 14px;
    transition: 0.3s;
    text-decoration: none;
    display: inline-block;
  }
  .hero-btn-primary:hover { transform: translateY(-2px); opacity: 0.9; }
  .hero-rating {
    background: var(--blueMid);
    border-radius: 16px;
    padding: 10px 18px;
    width: max-content;
    margin-top: 14px;
    color: #fff;
  }
  .rating-value { font-weight: 800; font-size: 20px; }
  .rating-text { opacity: 0.9; margin-left: 6px; font-size: 13px; }
  .hero-img-side { flex: 1; min-width: 240px; display: flex; justify-content: center; }
  .hero-img { width: 280px; position: relative; }

  /* ── APPOINTMENT BAR ── */
  .appointment-bar {
    max-width: 1200px;
    margin: -40px auto 0;
    padding: 22px 28px;
    background: var(--light);
    border-radius: 15px;
    box-shadow: 0 20px 35px rgba(0,0,0,0.08);
    position: relative;
    z-index: 10;
  }
  .appt-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; align-items: end; }
  .appt-field label { display: block; font-weight: 600; font-size: 13px; margin-bottom: 6px; }
  .appt-field input, .appt-field select {
    width: 100%;
    border: 1px solid #dde0f5;
    border-radius: 12px;
    padding: 10px 14px;
    font-family: inherit;
    font-size: 13px;
    outline: none;
    transition: border 0.2s;
  }
  .appt-field input:focus, .appt-field select:focus { border-color: var(--blueMid); }
  .make-btn {
    background: var(--blueMid);
    color: #fff;
    border: none;
    border-radius: 25px;
    padding: 12px 20px;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    width: 100%;
    transition: 0.2s;
    font-family: inherit;
  }
  .make-btn:hover { opacity: 0.9; transform: translateY(-2px); }

  /* ── SECTION WRAPPER ── */
  .section { max-width: 1200px; margin: 0 auto; padding: 60px 24px; }
  .section-header { text-align: center; margin-bottom: 40px; }
  .section-header h2 { font-weight: 800; font-size: 28px; }
  .section-header p { color: #777; margin-top: 8px; }

  /* ── FEATURES ── */
  .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
  .feature-item { text-align: center; padding: 24px; }
  .feature-icon { font-size: 42px; color: var(--blueMid); margin-bottom: 8px; }
  .feature-item h5 { font-weight: 700; margin-bottom: 6px; }
  .feature-item p { color: #666; font-size: 14px; }

  /* ── STATS ── */
  .stats-box {
    background: linear-gradient(135deg, #6b63ff, #a69eff);
    padding: 32px;
    border-radius: 18px;
    color: #fff;
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    justify-content: space-around;
    align-items: center;
  }
  .stat-item { text-align: center; }
  .stats-icon { font-size: 36px; color: var(--light); margin-bottom: 8px; }
  .counter { font-size: 32px; font-weight: 800; color: beige; }
  .stats-label { color: beige; font-size: 14px; }

  /* ── TESTIMONIAL ── */
  .testimonial-box {
    border-radius: 18px;
    overflow: hidden;
    display: flex;
    flex-wrap: wrap;
  }
  .testimonial-img { width: 100%; max-width: 360px; height: 350px; object-fit: cover; flex: 1 1 240px; }
  .testimonial-content {
    flex: 1 1 260px;
    padding: 40px;
    text-align: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .tag { color: var(--blueMid); font-weight: 600; letter-spacing: 0.5px; font-size: 12px; text-transform: uppercase; }
  .quote-icon { font-size: 32px; color: var(--blueMid); margin: 12px 0; }
  .testimonial-text { color: #666; font-style: italic; max-width: 400px; margin: 0 auto; font-size: 15px; }
  .review-person { margin-top: 18px; display: flex; justify-content: center; gap: 10px; align-items: center; }
  .review-avatar { width: 42px; height: 42px; border-radius: 50%; background: var(--blueMid); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 700; }

  /* ── BLOG ── */
  .blog-card {
    background: #fff;
    border-radius: 18px;
    padding: 16px;
    display: flex;
    gap: 14px;
    align-items: center;
    box-shadow: 0 6px 20px rgba(0,0,0,0.05);
    transition: 0.25s;
  }
  .blog-card:hover { transform: translateY(-4px); }
  .blog-img-box { width: 120px; height: 120px; border-radius: 12px; background: linear-gradient(135deg, #e8ecff, #bfc4ff); flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 36px; color: var(--blueMid); }
  .blog-tag { color: var(--blueMid); font-weight: 600; font-size: 12px; text-transform: uppercase; }
  .blog-card h6 { font-weight: 700; margin: 6px 0 4px; font-size: 14px; }
  .blog-card p { color: #777; font-size: 13px; margin-bottom: 6px; }
  .read-link { color: var(--blueMid); font-weight: 600; text-decoration: none; font-size: 13px; }

  /* ── FAQ ── */
  .faq-item { border: 1px solid #eef1ff; border-radius: 14px; margin-bottom: 10px; overflow: hidden; }
  .faq-question {
    width: 100%;
    background: #f5f8ff;
    border: none;
    padding: 16px 20px;
    text-align: left;
    font-weight: 600;
    font-size: 14px;
    font-family: inherit;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: background 0.2s;
  }
  .faq-question.open { color: #4b3df2; background: #e8ecff; }
  .faq-answer { padding: 0 20px; max-height: 0; overflow: hidden; transition: max-height 0.3s ease, padding 0.3s; font-size: 14px; color: #555; }
  .faq-answer.open { max-height: 200px; padding: 14px 20px; }

  /* ── CTA ── */
  .cta-box {
    background: linear-gradient(135deg, #6b63ff, #a69eff);
    padding: 32px 40px;
    border-radius: 18px;
    color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
  }
  .cta-box h3 { font-weight: 800; font-size: 22px; }
  .cta-box p { color: rgba(255,255,255,0.85); font-size: 14px; margin-top: 4px; }
  .cta-btn {
    background: #fff;
    color: #4b3df2;
    font-weight: 700;
    padding: 12px 28px;
    border-radius: 25px;
    border: none;
    cursor: pointer;
    font-family: inherit;
    transition: 0.2s;
    font-size: 14px;
    white-space: nowrap;
  }
  .cta-btn:hover { background: var(--blueMid); color: #fff; transform: translateY(-2px); }

  /* ── INNER HERO (other pages) ── */
  .hero-section {
    min-height: 60vh;
    padding-top: 120px;
    padding-bottom: 60px;
    background: linear-gradient(180deg, #4b3df2 0%, #8a7aff 25%, #bfc4ff 55%, #eef0ff 80%, #fff 100%);
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
  }
  .hero-section h1 { color: #fff; font-weight: 800; font-size: 38px; max-width: 680px; margin: 0 auto; }
  .hero-section p { color: rgba(255,255,255,0.85); max-width: 600px; margin: 14px auto 0; font-size: 15px; }
  .hero-btn {
    display: inline-block;
    margin-top: 22px;
    background: #fff;
    color: #4b3df2;
    font-weight: 600;
    border-radius: 10px;
    padding: 12px 32px;
    text-decoration: none;
    transition: 0.3s;
    font-size: 14px;
  }
  .hero-btn:hover { transform: translateY(-2px); opacity: 0.9; }

  /* ── CARDS GRID ── */
  .cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }

  /* solution card */
  .solution-card {
    background: #fff;
    border-radius: 20px;
    padding: 28px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.06);
    transition: 0.3s;
    border: 1px solid rgba(75,61,242,0.12);
  }
  .solution-card:hover { transform: translateY(-6px); box-shadow: 0 28px 50px rgba(0,0,0,0.12); }
  .solution-icon {
    width: 55px; height: 55px;
    border-radius: 14px;
    background: var(--gradient);
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 26px;
    margin-bottom: 14px;
  }
  .solution-card h5 { font-weight: 700; margin-bottom: 8px; }
  .solution-card p { color: #555; font-size: 14px; margin-bottom: 14px; }
  .solution-link { text-decoration: none; font-weight: 600; color: #4b3df2; transition: 0.2s; font-size: 14px; }
  .solution-link:hover { opacity: 0.7; }

  /* service card */
  .service-card {
    background: #fff;
    border-radius: 18px;
    padding: 30px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.06);
    transition: 0.25s;
  }
  .service-card:hover { transform: translateY(-6px); }
  .service-card .svc-icon { font-size: 38px; color: var(--primary); margin-bottom: 12px; }
  .service-card h5 { font-weight: 700; margin-bottom: 8px; }
  .service-card p { color: #6d6d6d; font-size: 14px; }
  .service-card a { color: var(--primary); font-weight: 600; text-decoration: none; font-size: 14px; }

  /* price card */
  .price-card {
    background: #fff;
    border-radius: 20px;
    padding: 28px;
    text-align: center;
    box-shadow: 0 20px 40px rgba(0,0,0,0.06);
    border: 1px solid rgba(75,61,242,0.15);
    transition: 0.3s;
    position: relative;
  }
  .price-card:hover { transform: translateY(-6px); }
  .price-card.popular { border: 2px solid #4b3df2; }
  .badge-popular {
    position: absolute;
    top: -12px; right: 16px;
    background: #4b3df2;
    color: #fff;
    padding: 4px 12px;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 600;
  }
  .price-card h5 { font-weight: 700; margin-bottom: 6px; }
  .price { color: #4b3df2; font-weight: 800; font-size: 38px; margin: 10px 0 16px; }
  .price-list { list-style: none; padding: 0; margin: 0 0 20px; }
  .price-list li { margin-bottom: 8px; color: #555; font-size: 14px; }
  .price-btn {
    background: #4b3df2;
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: 10px 24px;
    font-weight: 600;
    cursor: pointer;
    font-family: inherit;
    transition: 0.2s;
    font-size: 14px;
  }
  .price-btn:hover { opacity: 0.88; }

  /* team card */
  .team-card {
    background: #fff;
    border-radius: 18px;
    padding: 28px;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0,0,0,0.06);
    transition: 0.25s;
  }
  .team-card:hover { transform: translateY(-6px); }
  .team-avatar {
    width: 100px; height: 100px;
    border-radius: 50%;
    background: linear-gradient(135deg, #e8ecff, #bfc4ff);
    margin: 0 auto 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 42px; color: var(--blueMid);
  }
  .team-card h5 { font-weight: 700; margin-bottom: 4px; }
  .team-card p { color: #777; font-size: 13px; margin-bottom: 10px; }
  .team-link { color: #4b3df2; font-weight: 600; text-decoration: none; font-size: 13px; }

  /* why-team box */
  .why-team-box {
    background: #fff;
    border-radius: 18px;
    padding: 28px;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0,0,0,0.06);
    transition: 0.25s;
  }
  .why-team-box:hover { transform: translateY(-6px); }
  .why-team-box i { font-size: 32px; color: #4b3df2; }
  .why-team-box h5 { font-weight: 700; margin: 10px 0 6px; }
  .why-team-box p { color: #777; font-size: 14px; }

  /* ── APPOINTMENT SPLIT BOX ── */
  .appt-split {
    display: flex;
    border-radius: 22px;
    overflow: hidden;
    box-shadow: 0 20px 50px rgba(0,0,0,0.1);
  }
  .appt-split-left {
    flex: 7;
    background: var(--gradient);
    padding: 50px;
    position: relative;
    overflow: hidden;
  }
  .appt-split-left::before, .appt-split-left::after {
    content: '';
    position: absolute;
    width: 200px; height: 200px;
    border-radius: 50%;
    background: rgba(255,255,255,0.12);
  }
  .appt-split-left::before { top: -40px; left: -20px; }
  .appt-split-left::after { bottom: -30px; right: 30px; }
  .appt-split-left h3 { color: #fff; font-weight: 800; font-size: 24px; position: relative; z-index: 1; }
  .appt-split-left p { color: rgba(255,255,255,0.7); margin: 12px 0 20px; position: relative; z-index: 1; font-size: 14px; }
  .btn-light-appt {
    background: #fff;
    color: #4b3df2;
    border: none;
    border-radius: 10px;
    padding: 12px 24px;
    font-weight: 600;
    cursor: pointer;
    font-family: inherit;
    position: relative; z-index: 1;
    font-size: 14px;
    transition: 0.2s;
  }
  .btn-light-appt:hover { transform: translateY(-2px); opacity: 0.9; }
  .appt-split-right { flex: 5; }
  .appt-split-right img { width: 100%; height: 100%; object-fit: cover; display: block; min-height: 240px; }
  @media (max-width: 640px) {
    .appt-split { flex-direction: column; }
    .appt-split-right { min-height: 200px; }
    .appt-split-right img { min-height: 200px; }
  }

  /* Why Us page */
  .why-content { display: flex; gap: 40px; flex-wrap: wrap; align-items: center; }
  .why-img-box { flex: 1 1 280px; }
  .why-img-box img { width: 100%; border-radius: 22px; box-shadow: 0 15px 35px rgba(0,0,0,0.08); }
  .why-text { flex: 2 1 320px; }
  .why-text h2 { font-weight: 800; font-size: 26px; margin-bottom: 12px; }
  .why-text p { color: #666; font-size: 14px; margin-bottom: 16px; }
  .why-list { list-style: none; padding: 0; }
  .why-list li { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; font-size: 14px; color: #444; }
  .why-list i { color: #4b3df2; font-size: 18px; }

  /* ── FOOTER ── */
  .footer-section { background: #fff; padding: 60px 0 30px; margin-top: 60px; }
  .footer-inner { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
  .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1.5fr 1.5fr; gap: 32px; flex-wrap: wrap; }
  @media (max-width: 860px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 520px) { .footer-grid { grid-template-columns: 1fr; } }
  .footer-grid h6 { font-weight: 700; margin-bottom: 14px; font-size: 14px; }
  .newsletter-box { display: flex; gap: 8px; }
  .newsletter-box input {
    flex: 1;
    border: 1px solid #dde0f5;
    border-radius: 8px;
    padding: 10px 14px;
    font-family: inherit;
    font-size: 13px;
    outline: none;
  }
  .newsletter-box button {
    background: var(--gradient);
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 10px 16px;
    font-weight: 600;
    cursor: pointer;
    font-family: inherit;
    font-size: 13px;
    white-space: nowrap;
  }
  .footer-links-list { list-style: none; padding: 0; }
  .footer-links-list li { margin-bottom: 8px; }
  .footer-links-list a { color: #555; text-decoration: none; font-size: 13px; transition: color 0.2s; }
  .footer-links-list a:hover { color: var(--primary); }
  .footer-contact-list { list-style: none; padding: 0; }
  .footer-contact-list li { display: flex; align-items: flex-start; gap: 8px; margin-bottom: 10px; font-size: 13px; color: #444; }
  .footer-contact-list i { color: var(--primary); font-size: 15px; margin-top: 2px; flex-shrink: 0; }
  .footer-hr { border: none; border-top: 1px solid #eee; margin: 28px 0; }
  .footer-bottom { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }
  .footer-brand { display: flex; align-items: center; gap: 8px; color: var(--blueMid); font-weight: 700; }
  .footer-brand i { font-size: 18px; }
  .footer-copy { color: #888; font-size: 12px; text-align: center; }
  .footer-copy a { color: var(--primary); text-decoration: none; }
  .social-icons { display: flex; gap: 12px; }
  .social-icons i { font-size: 18px; cursor: pointer; color: var(--blueMid); transition: color 0.2s; }
  .social-icons i:hover { color: var(--primary); }

  /* ── ANIMATIONS ── */
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .fade-in { animation: fadeInUp 0.6s ease both; }
  .fade-in-2 { animation: fadeInUp 0.6s ease 0.15s both; }
  .fade-in-3 { animation: fadeInUp 0.6s ease 0.3s both; }

  @media (max-width: 640px) {
    .hero-title { font-size: 28px; }
    .hero-section h1 { font-size: 26px; }
    .cta-box { flex-direction: column; text-align: center; }
    .appt-grid { grid-template-columns: 1fr; }
  }
`;

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navClass = ["main-nav", scrolled ? "scrolled" : ""].filter(Boolean).join(" ");

  const links = [
    { to: "/", label: "Inicio" },
    { to: "/por-que-elegirnos", label: "Por Qué Elegirnos" },
    { to: "/servicios", label: "Servicios" },
    { to: "/equipo", label: "Equipo" },
    { to: "/precios", label: "Precios" },
    { to: "/soluciones", label: "Soluciones" },
  ];

  // Mensaje prearmado para el Navbar
  const waLink = "https://wa.me/5492235551234?text=Hola!%20Vengo%20de%20la%20página%20web.%20Me%20gustaría%20reservar%20un%20turno.";

  return (
    <>
      <nav className={navClass}>
        <div className="nav-container">
          <Link to="/" className="brand-logo">
            <i className="bi bi-heart-pulse-fill" />
            <h4>Prime Dental</h4>
          </Link>
          <ul className="nav-links">
            {links.map(l => (
              <li key={l.to}>
                <NavLink to={l.to} className={({ isActive }) => isActive ? "active" : ""}
                  end={l.to === "/"}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          {/* Botón Desktop modificado */}
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-nav nav-desktop-btn">
            Reservar Ahora
          </a>
          <button className="hamburger" onClick={() => setMenuOpen(true)}>
            <i className="bi bi-list" />
          </button>
        </div>
      </nav>

      <div className={`mobile-overlay${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(false)} />
      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <button className="close-btn" onClick={() => setMenuOpen(false)}>
          <i className="bi bi-x" />
        </button>
        <ul>
          {links.map(l => (
            <li key={l.to}>
              <Link to={l.to}>{l.label}</Link>
            </li>
          ))}
        </ul>
        {/* Botón Mobile modificado */}
        <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-nav">
          Reservar Ahora
        </a>
      </div>
    </>
  );
}

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <h6>Suscribite a nuestro Boletín</h6>
            <p style={{ color: "#888", fontSize: "13px", marginBottom: "14px" }}>
              Recibí consejos de salud dental, recordatorios de prevención y promociones exclusivas.
            </p>
            <div className="newsletter-box">
              <input type="email" placeholder="Ingresá tu email" />
              <button>Suscribirse</button>
            </div>
          </div>

          <div>
            <h6>Menú</h6>
            <ul className="footer-links-list">
              {[
                ["/", "Inicio"],
                ["/por-que-elegirnos", "Por Qué Elegirnos"],
                ["/servicios", "Servicios"],
                ["/equipo", "Equipo"],
                ["/precios", "Precios"],
                ["/soluciones", "Soluciones Dentales"],
              ].map(([to, label]) => (
                <li key={to}><Link to={to} style={{ color: "#555", textDecoration: "none", fontSize: "13px" }}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h6>Páginas Útiles</h6>
            <ul className="footer-links-list">
              {["Guía de Estilos", "Acceso Privado", "Error 404", "Empezá Aquí", "Licencias", "Registro de Cambios"].map(t => (
                <li key={t}><a href="#" style={{ color: "#555", textDecoration: "none", fontSize: "13px" }}>{t}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h6>Contacto</h6>
            <ul className="footer-contact-list">
              <li><i className="bi bi-envelope" />contacto@primedental.com</li>
              {/* Convertimos el teléfono en un link de WhatsApp */}
              <li>
                <i className="bi bi-telephone" />
                <a 
                  href="https://wa.me/5492235551234?text=Hola!%20Me%20comunico%20desde%20su%20página%20web." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  +54 9 223 555-1234
                </a>
              </li>
              <li><i className="bi bi-geo-alt" /><span>Av. Colón 1234<br />Mar del Plata, Buenos Aires</span></li>
            </ul>
          </div>
        </div>

        <hr className="footer-hr" />

        <div className="footer-bottom">
          <div className="footer-brand">
            <i className="bi bi-heart-pulse-fill" />
            <strong>Prime Dental</strong>
          </div>
          <small className="footer-copy">
            © Prime Dental — Diseñado por BRIX Templates<br />
            Desarrollado por{" "}
            <a href="https://github.com/farahabuassi17" target="_blank" rel="noreferrer">Farah Abuassi</a>
            {" "}• Distribuido por{" "}
            <a href="https://themewagon.com" target="_blank" rel="noreferrer">ThemeWagon</a>
          </small>
          
          {/* ACÁ ESTÁ EL CAMBIO DE LAS REDES SOCIALES */}
          <div className="social-icons">
            {[
              { id: "facebook", url: "https://www.facebook.com" },
              { id: "twitter", url: "https://www.twitter.com" }, // O x.com si preferís
              { id: "instagram", url: "https://www.instagram.com" },
              { id: "youtube", url: "https://www.youtube.com" },
              { id: "linkedin", url: "https://www.linkedin.com" },
            ].map(social => (
              <a 
                key={social.id} 
                href={social.url} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                <i className={`bi bi-${social.id}`} />
              </a>
            ))}
          </div>
          
        </div>
      </div>
    </footer>
  );
}

function AppointmentSplit({ title, desc, btnLabel, imagePlaceholder }) {
  return (
    <div className="appt-split">
      <div className="appt-split-left">
        <h3>{title}</h3>
        <p>{desc}</p>
        <a 
          href="https://wa.me/5492235551234?text=Hola!%20Estaba%20viendo%20su%20web%20y%20me%20gustaría%20agendar%20un%20turno." 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-light-appt"
          style={{ textDecoration: "none", display: "inline-block", textAlign: "center", boxSizing: "border-box" }}
        >
          {btnLabel}
        </a>
      </div>
      <div className="appt-split-right">
        <div style={{
          width: "100%", height: "100%", minHeight: "240px",
          background: "linear-gradient(135deg, #bfc4ff 0%, #8a7aff 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "60px", color: "#fff"
        }}>
          {imagePlaceholder}
        </div>
      </div>
    </div>
  );
}

// ─── FAQ ITEM ─────────────────────────────────────────────────────────────────
function FaqItem({ question, answer, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen || false);
  return (
    <div className="faq-item">
      <button className={`faq-question${open ? " open" : ""}`} onClick={() => setOpen(!open)}>
        {question}
        <i className={`bi bi-chevron-${open ? "up" : "down"}`} />
      </button>
      <div className={`faq-answer${open ? " open" : ""}`}>{answer}</div>
    </div>
  );
}

// ─── PAGE: INICIO ─────────────────────────────────────────────────────────────
function Inicio() {
  const [form, setForm] = useState({ nombre: "", email: "", servicio: "", fecha: "" });

  // Función para enviar los datos del formulario a WhatsApp
  const handleReservar = (e) => {
    e.preventDefault();

    const mensaje = `Hola! Vengo de la página web y quiero agendar una cita.%0A%0A*Mis datos:*%0A- Nombre: ${form.nombre || 'No especificado'}%0A- Correo: ${form.email || 'No especificado'}%0A- Servicio: ${form.servicio || 'No especificado'}%0A- Fecha preferida: ${form.fecha || 'No especificada'}`;
    const numero = "5492235551234";
    const url = `https://wa.me/${numero}?text=${mensaje}`;
    
    window.open(url, "_blank");
  };

  return (
    <>
      {/* Hero */}
      <section className="hero-modern">
        <div className="hero-inner">
          <div className="hero-text-side fade-in">
            <h1 className="hero-title">Cuidado Dental Profesional y Moderno</h1>
            <p className="hero-desc">
              Tratamientos de alta calidad, tecnología avanzada y un equipo médico atento,
              ayudándole a lograr una sonrisa saludable y segura.
            </p>
            <Link to="/servicios" className="hero-btn-primary">Ver Servicios</Link>
            <div className="hero-rating fade-in-2">
              <span className="rating-value">4.9★</span>
              <span className="rating-text">Índice de Satisfacción del Paciente</span>
            </div>
          </div>
          <div className="hero-img-side fade-in-3">
            <img
              src={heroimg}
              alt="Imagen de la clínica"
              style={{
                width: 260,
                height: 300,
                borderRadius: 24,
                objectFit: "cover", 
                boxShadow: "0 10px 15px rgba(0,0,0,0.1)" 
              }}
            />
          </div>
        </div>
      </section>

      {/* Appointment Bar */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div className="appointment-bar" id="reservar">
          <form className="appt-grid" onSubmit={handleReservar}>
            {[
              { label: "Nombre", key: "nombre", type: "text", placeholder: "Su Nombre" },
              { label: "Correo Electrónico", key: "email", type: "email", placeholder: "Su Correo" },
            ].map(f => (
              <div className="appt-field" key={f.key}>
                <label>{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} required={f.key === "nombre"} 
                  value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
              </div>
            ))}
            <div className="appt-field">
              <label>Servicio</label>
              <select value={form.servicio} onChange={e => setForm({ ...form, servicio: e.target.value })}>
                <option value="">Seleccionar Servicio</option>
                {["Limpieza Dental", "Implantes Dentales", "Ortodoncia", "Odontología Estética"].map(s => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="appt-field">
              <label>Fecha</label>
              <input type="date" value={form.fecha} onChange={e => setForm({ ...form, fecha: e.target.value })} />
            </div>
            <div className="appt-field">
              <button type="submit" className="make-btn">Agendar Cita</button>
            </div>
          </form>
        </div>
      </div>

      {/* Features */}
      <div className="section">
        <div className="features-grid">
          {[
            { icon: "bi-stars", title: "Limpieza Dental Avanzada", desc: "Tratamiento de limpieza por ultrasonido cómodo y seguro." },
            { icon: "bi-braces", title: "Ortodoncia Invisible", desc: "Alineadores transparentes que corrigen tu sonrisa sin brackets." },
            { icon: "bi-capsule", title: "Implantes Dentales", desc: "Reemplazo permanente con implantes de titanio de alta gama." },
            { icon: "bi-heart-pulse", title: "Atención Preventiva", desc: "Controles periódicos para mantener tu salud bucal óptima." },
          ].map(f => (
            <div className="feature-item" key={f.title}>
              <i className={`bi ${f.icon} feature-icon`} />
              <h5>{f.title}</h5>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="section" style={{ paddingTop: 0 }}>
        <div className="stats-box">
          {[
            { icon: "bi-people-fill", count: "12,500+", label: "Pacientes Atendidos" },
            { icon: "bi-patch-check-fill", count: "18+", label: "Años de Experiencia" },
            { icon: "bi-emoji-smile-fill", count: "98%", label: "Satisfacción" },
            { icon: "bi-award-fill", count: "35+", label: "Premios Recibidos" },
          ].map(s => (
            <div className="stat-item" key={s.label}>
              <i className={`bi ${s.icon} stats-icon`} />
              <div className="counter">{s.count}</div>
              <div className="stats-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonial */}
      <div className="section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <h2>Lo Que Dicen Nuestros Pacientes</h2>
        </div>
        <div className="testimonial-box" style={{ boxShadow: "0 20px 50px rgba(0,0,0,0.08)" }}>
          <img
            src={testimonialimg}
            alt="Paciente feliz"
            style={{ flex: "1 1 240px", minHeight: 300, maxWidth: 360, width: "100%", objectFit: "cover" }}
          />
          <div className="testimonial-content">
            <p className="tag">RESEÑA VERIFICADA</p>
            <div className="quote-icon"><i className="bi bi-quote" /></div>
            <p className="testimonial-text">
              "El equipo de Prime Dental superó mis expectativas. El ambiente es muy profesional
              y el tratamiento fue indoloro. ¡Recomiendo totalmente!"
            </p>
            <div className="review-person">
              <div className="review-avatar">M</div>
              <div>
                <strong style={{ fontSize: 14 }}>María González</strong>
                <div style={{ color: "#888", fontSize: 12 }}>Paciente desde 2022</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Blog */}
      <div className="section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <h2>Artículos Recientes</h2>
          <p>Consejos y novedades sobre salud dental</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
          {[
            { img: blog1, tag: "ESTÉTICA", title: "¿Es seguro el blanqueamiento dental en casa?", desc: "Conocé las diferencias entre los métodos profesionales y los caseros.", date: "12 Abr 2025" },
            { img: blog2, tag: "ORTODONCIA", title: "Alineadores invisibles vs. brackets tradicionales", desc: "Todo lo que necesitás saber para elegir el tratamiento correcto.", date: "3 May 2025" },
            { img: blog3, tag: "IMPLANTES", title: "Guía completa sobre implantes dentales en 2025", desc: "Duración, costos y cuidados postoperatorios explicados.", date: "20 Abr 2025" },
          ].map(b => (
            <div className="blog-card" key={b.title}>
              <div className="blog-img-box">
                <img src={b.img} alt={b.title} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "12px" }} />
              </div>
              <div>
                <p className="blog-tag">{b.tag}</p>
                <h6>{b.title}</h6>
                <p>{b.desc}</p>
                <a href="#" className="read-link">Leer más →</a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <p style={{ color: "var(--blueMid)", fontWeight: 600, textTransform: "uppercase", fontSize: 12 }}>PREGUNTAS FRECUENTES</p>
          <h2>¿Tenés dudas?</h2>
        </div>
        {[
          { q: "¿El blanqueamiento dental es seguro?", a: "Sí, cuando es realizado por un dentista, el blanqueamiento es seguro y no daña el esmalte dental.", open: true },
          { q: "¿Con qué frecuencia debo visitar al dentista?", a: "Recomendamos un chequeo cada 6 meses para limpieza y cuidado preventivo." },
          { q: "¿Duelen los implantes dentales?", a: "El procedimiento se realiza bajo anestesia local, por lo que los pacientes suelen sentir mínimas molestias." },
          { q: "¿Cuánto dura el tratamiento de ortodoncia?", a: "En promedio, entre 12 y 24 meses, dependiendo de la alineación y la complejidad del caso." },
        ].map(f => (
          <FaqItem key={f.q} question={f.q} answer={f.a} defaultOpen={f.open} />
        ))}
      </div>

      {/* CTA */}
      <div className="section" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className="cta-box">
          <div>
            <h3>¿Listo para Agendar su Cita Dental?</h3>
            <p>Programe su visita hoy; nuestro equipo estará encantado de atenderle.</p>
          </div>
          <a 
            href="https://wa.me/5492235551234?text=Hola!%20Vengo%20de%20la%20página%20de%20Inicio.%20Me%20gustaría%20agendar%20una%20cita."
            target="_blank" 
            rel="noopener noreferrer" 
            className="cta-btn"
            style={{ textDecoration: "none", display: "inline-block", textAlign: "center" }}
          >
            Agendar Cita
          </a>
        </div>
      </div>
    </>
  );
}

// ─── PAGE: SOLUCIONES ─────────────────────────────────────────────────────────
function Soluciones() {
  const soluciones = [
    { icon: "bi-emoji-frown", title: "Tratamiento de Caries", desc: "Empastes profesionales y procedimientos de restauración para tratar las caries y proteger la estructura del diente." },
    { icon: "bi-bandaid", title: "Cuidado de las Encías", desc: "Limpiezas profundas y terapia periodontal para restaurar la salud de sus encías y prevenir complicaciones severas." },
    { icon: "bi-braces", title: "Alineación Dental", desc: "Brackets ortodónticos y alineadores invisibles diseñados para mejorar la mordida y la simetría de su sonrisa." },
    { icon: "bi-emoji-dizzy", title: "Alivio de la Sensibilidad", desc: "Tratamientos desensibilizantes y fortalecimiento del esmalte para reducir el dolor al consumir alimentos fríos o calientes." },
    { icon: "bi-emoji-smile", title: "Estética y Diseño de Sonrisa", desc: "Blanqueamiento, carillas y remodelación cosmética para mejorar el aspecto de su sonrisa y aumentar su confianza." },
    { icon: "bi-hospital", title: "Implantes y Prótesis", desc: "Soluciones de implantes permanentes para reemplazar dientes perdidos, restaurando la función y la estética natural." },
  ];

  return (
    <>
      <section className="hero-section">
        <div>
          <h1>Soluciones Dentales y Tratamientos Especializados</h1>
          <p>Brindamos soluciones de tratamiento integrales y confiables para una amplia variedad de problemas dentales.</p>
          <a 
            href="https://wa.me/5492235551234?text=Hola!%20Vengo%20de%20la%20sección%20de%20Soluciones%20en%20su%20web.%20Me%20gustaría%20reservar%20un%20turno%20y%20consultar." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hero-btn"
            style={{ textDecoration: "none", display: "inline-block" }}
          >
            Reservar un Turno
          </a>
        </div>
      </section>

      <div className="section" id="soluciones-cards">
        <div className="section-header">
          <h2>Nuestras Soluciones Dentales</h2>
          <p>Opciones de tratamiento eficaces para los problemas dentales más comunes.</p>
        </div>
        <div className="cards-grid">
          {soluciones.map(s => (
            <div className="solution-card" key={s.title}>
              <div className="solution-icon"><i className={`bi ${s.icon}`} /></div>
              <h5>{s.title}</h5>
              <p>{s.desc}</p>
              <a href="#" className="solution-link">Saber más →</a>
            </div>
          ))}
        </div>
      </div>

      <div className="section" style={{ paddingTop: 0 }}>
        <AppointmentSplit
          title="¿No estás seguro de qué tratamiento necesitas?"
          desc="Agenda una consulta de evaluación y nuestros especialistas te guiarán hacia la solución perfecta para tu caso."
          btnLabel="Agendar Evaluación"
          imagePlaceholder={
            <img src={solutions1} alt="Evaluación dental" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          }
        />
      </div>
    </>
  );
}

// ─── PAGE: PRECIOS ────────────────────────────────────────────────────────────
function Precios() {
  const planes = [
    {
      title: "Atención Odontológica Básica",
      subtitle: "Revisión dental esencial y limpieza",
      price: "$60",
      items: ["Examen dental completo", "Limpieza dental básica", "Consulta de higiene bucal", "Radiografía (si es necesario)"],
    },
    {
      title: "Atención Odontológica Avanzada",
      subtitle: "Tratamiento restaurador y cuidado de encías",
      price: "$120",
      items: ["Limpieza profunda y pulido", "Arreglo de caries (empastes)", "Sesión de tratamiento periodontal", "Consulta de seguimiento"],
      popular: true,
    },
    {
      title: "Atención Estética Premium",
      subtitle: "Diseño de sonrisa y tratamientos estéticos",
      price: "$250",
      items: ["Blanqueamiento profesional", "Evaluación para carillas", "Consulta de diseño de sonrisa", "Previsualización digital antes/después"],
    },
  ];

  return (
    <>
      <section className="hero-section">
        <div>
          <h1>Precios Odontológicos Transparentes y Accesibles</h1>
          <p>Planes de tratamiento claros con opciones de pago flexibles y razonables para el cuidado de tu sonrisa.</p>
          <a 
            href="https://wa.me/5492235551234?text=Hola!%20Vengo%20de%20la%20sección%20de%20Precios%20en%20su%20web.%20Me%20gustaría%20reservar%20un%20turno%20y%20consultar%20sobre%20opciones%20de%20pago." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hero-btn"
            style={{ textDecoration: "none", display: "inline-block" }}
          >
            Reservar un Turno
          </a>
        </div>
      </section>

      <div className="section" id="precios-planes">
        <div className="section-header">
          <h2>Planes de Precios</h2>
          <p>Elegí el plan de atención dental que mejor se adapte a las necesidades de tu tratamiento.</p>
        </div>
        <div className="cards-grid">
          {planes.map(p => (
            <div className={`price-card${p.popular ? " popular" : ""}`} key={p.title}>
              {p.popular && <span className="badge-popular">Más Popular</span>}
              <h5>{p.title}</h5>
              <p style={{ color: "#888", fontSize: 13 }}>{p.subtitle}</p>
              <div className="price">{p.price}</div>
              <ul className="price-list">
                {p.items.map(item => <li key={item}>✔ {item}</li>)}
              </ul>
              <button className="price-btn">Elegir Plan</button>
            </div>
          ))}
        </div>
      </div>

      <div className="section" style={{ paddingTop: 0 }}>
        <AppointmentSplit
          title="¿Necesitás ayuda para elegir el plan adecuado?"
          desc="Agendá una consulta y nuestros odontólogos te guiarán hacia la mejor opción de tratamiento para vos."
          btnLabel="Agendar un Turno"
          imagePlaceholder={
            <img src={pricingImg} alt="Consulta sobre planes" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          }
        />
      </div>
    </>
  );
}

// ─── PAGE: SERVICIOS ──────────────────────────────────────────────────────────
function Servicios() {
  const servicios = [
    { icon: "bi-brightness-high", title: "Odontología Estética", desc: "Blanqueamiento dental, carillas, diseño de sonrisa y más." },
    { icon: "bi-braces", title: "Ortodoncia", desc: "Brackets tradicionales y alineadores invisibles para una alineación perfecta." },
    { icon: "bi-brush", title: "Higiene Bucal", desc: "Limpiezas profundas, destartraje y tratamientos para la salud de las encías." },
    { icon: "bi-emoji-smile", title: "Tratamientos Dentales", desc: "Arreglos estéticos, restauraciones y tratamiento integral de caries." },
    { icon: "bi-hospital", title: "Cirugía Dental", desc: "Extracciones complejas y cirugías periodontales realizadas por expertos." },
    { icon: "bi-capsule", title: "Implantes Dentales", desc: "Reemplazo permanente de piezas dentales con implantes de titanio de alta gama." },
  ];

  return (
    <>
      <section className="hero-section">
        <div>
          <h1>Atención Odontológica Moderna y Profesional</h1>
          <p>Ofrecemos soluciones dentales avanzadas y de alta calidad para mantener tu sonrisa sana y brillante.</p>
          <a 
            href="https://wa.me/5492235551234?text=Hola!%20Vengo%20de%20la%20sección%20de%20Servicios%20en%20su%20web.%20Me%20gustaría%20reservar%20un%20turno%20para%20una%20consulta." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hero-btn"
            style={{ textDecoration: "none", display: "inline-block" }}
          >
            Reservar un Turno
          </a>
        </div>
      </section>

      <div className="section" id="servicios-cards">
        <div className="section-header">
          <h2>Nuestros Servicios</h2>
          <p>Brindamos atención odontológica integral, avanzada y personalizada.</p>
        </div>
        <div className="cards-grid">
          {servicios.map(s => (
            <div className="service-card" key={s.title}>
              <i className={`bi ${s.icon} svc-icon`} />
              <h5>{s.title}</h5>
              <p>{s.desc}</p>
              <a href="#">Saber Más →</a>
            </div>
          ))}
        </div>
      </div>

      <div className="section" style={{ paddingTop: 0 }}>
        <AppointmentSplit
          title="Agendá tu consulta virtual o presencial hoy mismo"
          desc="Tenemos consultas disponibles tanto en nuestra clínica como de forma online para tu mayor comodidad."
          btnLabel="Agendar un Turno"
          imagePlaceholder={
            <img src={serviceImg} alt="Servicios de la clínica" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          }
        />
      </div>
    </>
  );
}

// ─── PAGE: EQUIPO ─────────────────────────────────────────────────────────────
function Equipo() {
  const team = [
    { img: team1, name: "Dra. Nour Amara", role: "Especialista en Ortodoncia" },
    { img: team2, name: "Dr. Adam Hussein", role: "Odontología Estética" },
    { img: team3, name: "Dr. Khaled Hassan", role: "Cirujano Dental" },
  ];

  const reasons = [
    { icon: "bi-patch-check-fill", title: "Profesionales Altamente Capacitados", desc: "Nuestros dentistas son especialistas certificados con amplia experiencia clínica." },
    { icon: "bi-heart-pulse-fill", title: "Atención Centrada en el Paciente", desc: "Valoramos la comodidad, la comunicación clara y el trato respetuoso para cada paciente." },
    { icon: "bi-people-fill", title: "Trabajo Colaborativo", desc: "Nuestros doctores trabajan como un equipo unificado para garantizar diagnósticos precisos." },
  ];

  return (
    <>
      <section className="hero-section">
        <div>
          <h1>Conocé a Nuestro Equipo de Profesionales</h1>
          <p>Odontólogos altamente capacitados y con amplia experiencia, dedicados a brindarte la mejor atención.</p>
          <a 
            href="https://wa.me/5492235551234?text=Hola!%20Vengo%20de%20la%20sección%20de%20Equipo%20en%20su%20web.%20Me%20gustaría%20reservar%20un%20turno%20con%20un%20especialista." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hero-btn"
            style={{ textDecoration: "none", display: "inline-block" }}
          >
            Reservar un Turno
          </a>
        </div>
      </section>

      <div className="section" id="team-cards">
        <div className="section-header">
          <h2>Nuestro Equipo Médico</h2>
          <p>Un equipo de odontólogos, ortodoncistas y cirujanos de absoluta confianza.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
          {team.map(m => (
            <div className="team-card" key={m.name}>
              <div className="team-avatar" style={{ padding: 0, overflow: "hidden", background: "transparent" }}>
                <img src={m.img} alt={`Foto de ${m.name}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <h5>{m.name}</h5>
              <p>{m.role}</p>
              <a href="#" className="team-link">Ver Perfil →</a>
            </div>
          ))}
        </div>
      </div>

      <div className="section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <h2>¿Por Qué Elegir a Nuestro Equipo?</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
          {reasons.map(r => (
            <div className="why-team-box" key={r.title}>
              <i className={`bi ${r.icon}`} />
              <h5>{r.title}</h5>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="section" style={{ paddingTop: 0 }}>
        <AppointmentSplit
          title="¿Necesitás una Consulta?"
          desc="Da el primer paso hacia una sonrisa perfecta. Agendá un turno con uno de nuestros especialistas hoy mismo."
          btnLabel="Agendar un Turno"
          imagePlaceholder={
            <img src={teamappo} alt="Consulta con especialista" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          }
        />
      </div>
    </>
  );
}

// ─── PAGE: POR QUÉ ELEGIRNOS ──────────────────────────────────────────────────
function PorQueElegirnos() {
  return (
    <>
      <section className="hero-section">
        <div>
          <h1>¿Por qué elegir Prime Dental?</h1>
          <p>Brindamos atención dental confiable, cálida y de alta calidad para garantizar su comodidad y confianza.</p>
          <a 
            href="https://wa.me/5492235551234?text=Hola!%20Vengo%20de%20la%20sección%20Por%20Qué%20Elegirnos%20en%20su%20web.%20Me%20gustaría%20agendar%20una%20consulta." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hero-btn"
            style={{ textDecoration: "none", display: "inline-block" }}
          >
            Reservar un Turno
          </a>
        </div>
      </section>

      <div className="section" id="whyus-content">
        <div className="why-content">
          <div className="why-img-box">
            <img
              src={whyusImg}
              alt="Por qué elegir Prime Dental"
              style={{
                width: "100%",
                minHeight: "340px",
                objectFit: "cover",
                borderRadius: "22px",
                boxShadow: "0 15px 30px rgba(0,0,0,0.1)"
              }}
            />
          </div>
          <div className="why-text">
            <h2>¿Por qué elegir Prime Dental?</h2>
            <p>
              En Prime Dental, nos enfocamos en brindar atención odontológica precisa, cómoda y de alta calidad
              utilizando tecnología moderna y los más altos estándares médicos. Nuestro equipo trabaja con cuidado
              y transparencia para proporcionar planes de tratamiento personalizados y un entorno clínico amigable
              donde los pacientes se sientan seguros, confiados y apoyados a lo largo de todo su tratamiento dental.
            </p>
            <ul className="why-list">
              {[
                "Odontólogos certificados y altamente calificados",
                "Tecnología moderna y equipamiento dental avanzado",
                "Experiencia de tratamiento amigable y centrada en el paciente",
                "Planes de tratamiento accesibles y horarios flexibles",
              ].map(item => (
                <li key={item}>
                  <i className="bi bi-check-circle-fill" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="section" style={{ paddingTop: 0 }}>
        <AppointmentSplit
          title="Tu sonrisa es nuestra prioridad"
          desc="Reserva tu visita y deja que nuestro equipo de especialistas cuide de tu salud dental."
          btnLabel="Agendar Cita"
          imagePlaceholder={
            <img src={whyusapp} alt="Agendar cita" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          }
        />
      </div>
    </>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <style>{globalStyles}</style>
      <BrowserRouter>
        <Navbar />
        <div style={{ paddingTop: 0 }}>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/por-que-elegirnos" element={<PorQueElegirnos />} />
            <Route path="/servicios" element={<Servicios />} />
            <Route path="/equipo" element={<Equipo />} />
            <Route path="/precios" element={<Precios />} />
            <Route path="/soluciones" element={<Soluciones />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}