import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <div className="home-hero fade-up">
        <div className="hero-badge">Web Engineering · Assignment 03</div>
        <h1 className="hero-title">
          Manage your<br />
          <span className="hero-accent">items with ease.</span>
        </h1>
        <p className="hero-sub">
          A full-stack SPA built with React, Firebase Firestore, and React Router DOM.
          Create, read, update, and delete items — all without a page reload.
        </p>
        <div className="hero-actions">
          <Link to="/create" className="btn-primary">Create an Item →</Link>
          <Link to="/items"  className="btn-ghost">Browse All Items</Link>
        </div>
      </div>

      <div className="home-features fade-up" style={{ animationDelay: "0.15s" }}>
        {[
          { icon: "✦", label: "SPA Routing",    desc: "React Router DOM with dynamic routes and no page reloads." },
          { icon: "🔥", label: "Firestore CRUD", desc: "Real-time database for Create, Read, Update & Delete." },
          { icon: "⚡", label: "Live Hosting",   desc: "Deployed on Firebase Hosting / Vercel for public access." },
          { icon: "⬡", label: "Dynamic Routes", desc: "View single documents at /items/:id with live Firestore data." },
        ].map((f) => (
          <div key={f.label} className="feature-card">
            <span className="feature-icon">{f.icon}</span>
            <strong>{f.label}</strong>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
