import React, { useEffect, useState } from "react";
import { profile, skills, experience, projects, certificates, education } from "./portfolioContent";
import "./portfolio.css";

const h = React.createElement;
const e = (type, props, ...children) => h(type, props, ...children);
const icon = (name, extra = "") => e("i", { className: "fas fa-" + name + " " + extra, "aria-hidden": true });
const brand = (name) => e("i", { className: "fab fa-" + name, "aria-hidden": true });
const external = { target: "_blank", rel: "noopener noreferrer" };
const arrow = () => e("span", { "aria-hidden": true }, "↗");
const tags = (items) => e("div", { className: "tags" }, ...items.map((item) => e("span", { key: item }, item)));
const sectionTitle = (id, label, title, description) =>
  e("div", { className: "section-heading" },
    e("p", { className: "eyebrow" }, label),
    e("h2", { id }, title),
    description && e("p", { className: "section-description" }, description)
  );

function Dashboard() {
  return e("aside", { className: "dashboard", "aria-label": "Highlights from banking analytics work" },
    e("div", { className: "dashboard-header" },
      e("div", { className: "dashboard-icon" }, icon("chart-line")),
      e("div", null, e("strong", null, "Analytics impact"), e("small", null, "Professional results")),
      e("span", { className: "dash-indicator" }, e("span"), "CAREER HIGHLIGHTS")
    ),
    e("div", { className: "dashboard-hero" },
      e("p", null, "Portfolios supported"),
      e("strong", null, "$50M+", e("span", null, " USD")),
      e("div", { className: "dashboard-footnote" }, "Across banking portfolios: SFR, Collections & Auto")
    ),
    e("div", { className: "dashboard-bottom" },
      e("div", { className: "dash-card" },
        e("p", null, "SQL execution time"),
        e("strong", null, "45%", e("span", null, " ↓")),
        e("div", { className: "mini-meter", role: "img", "aria-label": "SQL execution time reduced by 45 percent" }, e("span")),
        e("small", null, "Faster query execution")
      ),
      e("div", { className: "dash-card reporting" },
        e("p", null, "Reporting cycle"),
        e("div", { className: "report-row" }, e("span", null, "Before"), e("div", { className: "report-track" }, e("span", { style: { width: "100%" } })), e("b", null, "24h")),
        e("div", { className: "report-row" }, e("span", null, "After"), e("div", { className: "report-track after" }, e("span", { style: { width: "16.667%" } })), e("b", null, "4h")),
        e("small", null, "20 hours saved per cycle")
      )
    ),
    e("div", { className: "dash-footer" }, icon("check-circle"), "Measured outcomes from my current role")
  );
}

function ProjectCard({ project }) {
  return e("article", { className: "project-card" },
    e("div", { className: "project-visual " + (project.category === "NLP" ? "nlp" : "analytics") },
      e("div", { className: "project-visual-top" }, e("span", { className: "project-icon" }, icon(project.icon)), e("span", null, project.category)),
      e("p", { className: "workflow-label" }, "Project workflow"),
      e("div", { className: "project-flow" }, ...project.steps.map((step, i) =>
        e(React.Fragment, { key: step },
          i > 0 && e("span", { className: "flow-arrow", "aria-hidden": true }, "→"),
          e("div", { className: "flow-node" }, e("span", { className: "flow-dot", "aria-hidden": true }, icon(i === 0 ? "database" : i === 1 ? "cogs" : project.icon)), step)
        )
      ))
    ),
    e("div", { className: "project-body" },
      e("h3", null, project.name),
      e("p", null, project.description),
      tags(project.tools),
      e("a", { href: profile.github + "/" + project.repo, ...external, className: "project-link" }, brand("github"), "View repository", arrow())
    )
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark"; }
    catch (err) { return "dark"; }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [heroPhotoFailed, setHeroPhotoFailed] = useState(false);
  useEffect(() => {
    try { localStorage.setItem("portfolio-theme", theme); } catch (err) {}
    document.documentElement.style.colorScheme = theme;
  }, [theme]);
  const nav = [
    ["#projects", "Work"], ["#skills", "Expertise"], ["#experience", "Experience"],
    ["#achievements", "Credentials"], ["#contact", "Contact"]
  ];
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(document.querySelectorAll(".section-heading, .project-card, .skill-card, .job, .certificate-card, .contact-content, .impact-grid"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add("revealed");
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px 24px 0px" });
    items.forEach((item) => {
      if (item.getBoundingClientRect().top > window.innerHeight) {
        item.classList.add("reveal-pending");
        observer.observe(item);
      }
    });
    return () => {
      observer.disconnect();
      items.forEach((item) => item.classList.remove("reveal-pending", "revealed"));
    };
  }, []);
  const visibleProjects = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const closeMenu = () => setMenuOpen(false);
  return e("div", { className: "portfolio", "data-theme": theme },
    e("a", { className: "skip-link", href: "#main" }, "Skip to content"),
    e("header", { className: "site-header" },
      e("div", { className: "shell navbar" },
        e("a", { href: "#home", className: "logo", onClick: closeMenu, "aria-label": "Akshay Raut home" },
          e("img", { className: "logo-mark", src: "/assets/images/akshay-monogram.png", alt: "", width: 43, height: 43 }), e("span", null, "Akshay", e("b", null, " Raut"))
        ),
        e("nav", { className: "nav-links" + (menuOpen ? " open" : ""), id: "main-navigation", "aria-label": "Main navigation" },
          ...nav.map(([href, label]) => e("a", { href, key: href, onClick: closeMenu }, label))
        ),
        e("div", { className: "nav-actions" },
          e("button", { className: "icon-button theme-button", type: "button", onClick: () => setTheme(theme === "dark" ? "light" : "dark"), "aria-label": theme === "dark" ? "Switch to light theme" : "Switch to dark theme", title: theme === "dark" ? "Light theme" : "Dark theme" }, e("span", { "aria-hidden": true }, theme === "dark" ? "☀" : "☾")),
          e("a", { className: "nav-resume", href: "/Akshay_Raut_Data_Engineer_Resume.pdf", download: "Akshay_Raut_Data_Engineer_Resume.pdf", "aria-label": "Download Resume PDF" }, icon("file-alt"), "Resume"),
          e("button", { className: "icon-button menu-button", type: "button", onClick: () => setMenuOpen(!menuOpen), "aria-label": menuOpen ? "Close navigation" : "Open navigation", "aria-expanded": menuOpen, "aria-controls": "main-navigation" }, e("span", { "aria-hidden": true }, menuOpen ? "×" : "☰"))
        )
      )
    ),
    e("main", { id: "main" },
      e("section", { id: "home", className: "hero" },
        e("div", { className: "shell hero-grid" },
          e("div", { className: "hero-content" },
            e("div", { className: "availability" }, e("span", { className: "status-dot" }), "Open to opportunities"),
            e("p", { className: "hero-intro" }, "Hi, I’m"),
            e("h1", null, "Akshay", e("span", null, "Raut.")),
            e("p", { className: "role" }, profile.role),
            e("p", { className: "hero-summary" }, profile.summary),
            e("div", { className: "hero-actions" },
              e("a", { href: "#projects", className: "button primary" }, "Explore my work", e("span", { "aria-hidden": true }, "→")),
              e("a", { href: "#contact", className: "button secondary" }, "Get in touch")
            ),
            e("div", { className: "hero-links" },
              e("a", { href: profile.github, ...external }, brand("github"), "GitHub", arrow()),
              e("a", { href: profile.linkedin, ...external }, brand("linkedin"), "LinkedIn", arrow()),
              e("span", { className: "print-location" }, profile.location),
              e("a", { href: "mailto:" + profile.email, className: "print-email" }, profile.email)
            )
          ),
          e("div", { className: "hero-portrait" },
            e("div", { className: "portrait-frame" + (heroPhotoFailed ? " fallback-frame" : "") },
              heroPhotoFailed && avatarFailed ? e("span", { className: "portrait-fallback", "aria-label": "Akshay Raut" }, "AR") : e("img", { src: heroPhotoFailed ? profile.avatar : profile.heroPortrait, alt: "Akshay Raut", width: 1024, height: 1280, onError: () => heroPhotoFailed ? setAvatarFailed(true) : setHeroPhotoFailed(true) })
            ),
            e("div", { className: "portrait-note" }, e("span", { className: "portrait-line", "aria-hidden": true }), "Based in ", profile.location)
          )
        ),
        e("div", { className: "shell stats", "aria-label": "Career highlights" },
          ...[
            ["4+", "Years of experience"],
            ["$50M+", "Banking portfolios supported"],
            ["45%", "Faster SQL execution"],
            ["30%", "Faster decision-making"]
          ].map(([number, label]) => e("div", { className: "stat", key: label }, e("strong", null, number), e("span", null, label)))
        )
      ),
      e("section", { className: "section shell", id: "projects", "aria-labelledby": "projects-heading" },
        e("div", { className: "project-heading" },
          sectionTitle("projects-heading", "Portfolio", "Selected work.", "An exploration of predictive analytics, banking and natural language processing."),
          e("a", { className: "text-link", href: profile.github, ...external }, brand("github"), "All repositories", arrow())
        ),
        e("div", { className: "filter-group", role: "group", "aria-label": "Filter projects" },
          ...["All", "Analytics", "NLP"].map((item) => e("button", { key: item, type: "button", className: "filter-button" + (filter === item ? " active" : ""), "aria-pressed": filter === item, onClick: () => setFilter(item) }, item))
        ),
        e("div", { className: "project-grid", "aria-live": "polite" }, ...visibleProjects.map((project) => e(ProjectCard, { project, key: project.repo })))
      ),
      e("section", { className: "section shell", id: "skills", "aria-labelledby": "skills-heading" },
        sectionTitle("skills-heading", "Expertise", "How I work.", "The technical tools and domain expertise behind my work."),
        e("div", { className: "skill-grid" }, ...skills.map((skill) =>
          e("article", { className: "skill-card", key: skill.title },
            e("div", { className: "card-icon" }, icon(skill.icon)),
            e("h3", null, skill.title), e("p", null, skill.description), tags(skill.tools)
          )
        ))
      ),
      e("section", { className: "section section-tinted", id: "experience", "aria-labelledby": "experience-heading" },
        e("div", { className: "shell" },
          sectionTitle("experience-heading", "Experience", "A career built on impact.", "My professional journey in analytics, business intelligence and data science."),
          e("div", { className: "impact-grid" },
            e("div", { className: "impact-intro" }, e("h3", null, "Real results, not just reports."), e("p", null, "In my current role, banking analytics and automation make complex financial data faster to access, easier to understand and more useful for decision-making.")),
            e(Dashboard)
          ),
          e("div", { className: "timeline" }, ...experience.map((job, i) =>
            e("article", { className: "job", key: job.company },
              e("div", { className: "timeline-side" }, e("span", { className: "timeline-dot" }), e("time", null, job.dates), i === 0 && e("span", { className: "current" }, "Current role")),
              e("div", { className: "job-card" },
                e("div", { className: "job-title" }, e("h3", null, job.role), e("p", null, job.company)),
                e("p", { className: "job-description" }, job.description),
                e("ul", null, ...job.achievements.map((item) => e("li", { key: item }, item))), tags(job.stack)
              )
            )
          ))
        )
      ),
      e("section", { className: "section section-tinted", id: "achievements", "aria-labelledby": "certification-heading" },
        e("div", { className: "shell" },
          sectionTitle("certification-heading", "Credentials", "Always learning.", "Certificates in analytics, SQL, business intelligence and data science."),
          e("div", { className: "certificate-grid" }, ...certificates.map(([title, issuer, date, image]) =>
            e("article", { className: "certificate-card", key: image },
              e("a", { href: "/assets/images/" + image, ...external, className: "certificate-image", "aria-label": "View illustrative certificate preview: " + title },
                e("img", { src: "/assets/images/" + image, loading: "lazy", alt: title + " illustrative certificate mockup" }),
                e("span", { className: "certificate-expand", "aria-hidden": true }, "↗")
              ),
              e("div", { className: "certificate-body" }, e("h3", null, title), e("p", null, issuer), e("time", null, date))
            )
          )),
          e("div", { className: "education-card" },
            e("div", { className: "card-icon" }, icon("graduation-cap")),
            e("div", null, e("p", { className: "eyebrow" }, "Education"), e("h3", null, education.degree), e("p", { className: "education-school" }, education.school)),
            e("time", null, education.date)
          )
        )
      ),
      e("section", { className: "section shell resume-section", id: "resume", "aria-labelledby": "resume-heading" },
        e("div", { className: "resume-card" },
          e("div", null, e("p", { className: "eyebrow" }, "Resume"), e("h2", { id: "resume-heading" }, "Take my experience with you."), e("p", null, "Download my latest Data Engineer resume in PDF format.")),
          e("a", { className: "button primary", href: "/Akshay_Raut_Data_Engineer_Resume.pdf", download: "Akshay_Raut_Data_Engineer_Resume.pdf" }, icon("download"), "Download PDF")
        )
      ),
      e("section", { className: "contact-section", id: "contact", "aria-labelledby": "contact-heading" },
        e("div", { className: "shell contact-grid" },
          e("div", { className: "contact-content" },
            e("p", { className: "eyebrow" }, "Get in touch"),
            e("h2", { id: "contact-heading" }, "Let’s turn data", e("span", null, " into opportunity.")),
            e("p", null, "I'm open to new opportunities, interesting analytics projects and professional conversations."),
            e("a", { className: "button primary", href: "mailto:" + profile.email }, icon("envelope"), "Email me", arrow()),
            e("div", { className: "contact-socials" },
              e("a", { href: profile.linkedin, ...external }, brand("linkedin"), "LinkedIn", arrow()),
              e("a", { href: profile.github, ...external }, brand("github"), "GitHub", arrow())
            )
          ),
          e("div", { className: "contact-profile" },
            e("div", { className: "avatar" }, avatarFailed ? "AR" : e("img", { src: profile.avatar, alt: "Akshay Raut", loading: "lazy", onError: () => setAvatarFailed(true) })),
            e("h3", null, profile.name),
            e("p", null, profile.role),
            e("span", { className: "profile-location" }, icon("map-marker-alt"), profile.location),
            e("div", { className: "profile-available" }, e("span", { className: "status-dot" }), "Open to opportunities")
          )
        )
      )
    ),
    e("footer", { className: "site-footer" },
      e("div", { className: "shell footer-inner" },
        e("p", null, "© ", new Date().getFullYear(), " Akshay Raut"),
        e("a", { href: "mailto:" + profile.email }, profile.email),
        e("a", { href: "#home" }, "Back to top ", e("span", {"aria-hidden": true}, "↑"))
      )
    )
  );
}

export default App;
