import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link to="/" className="font-display text-2xl font-bold">
              <span className="text-gradient">{profile.shortName}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              {profile.role} crafting scalable web applications with Laravel, PHP, FastAPI, Next.js,
              React, and Generative AI.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Explore</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/skills" className="hover:text-foreground">
                  Skills
                </Link>
              </li>
              <li>
                <Link to="/qualification" className="hover:text-foreground">
                  Qualification
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-foreground">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Get in touch</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <a href={`mailto:${profile.email}`} className="hover:text-foreground">
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <a href={profile.phoneHref} className="hover:text-foreground">
                  {profile.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{profile.shortLocation}</span>
              </li>
            </ul>
            <div className="mt-4 flex gap-2">
              <a
                aria-label="GitHub"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border p-2 text-muted-foreground hover:border-brand hover:text-foreground"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                aria-label="LinkedIn"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border p-2 text-muted-foreground hover:border-brand hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>Built with care · Laravel · Next.js · FastAPI · TypeScript · GenAI</p>
        </div>
      </div>
    </footer>
  );
}
