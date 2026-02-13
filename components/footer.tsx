import { siteConfig, socialLinks } from "@/lib/data";
import { GitHubIcon, LinkedInIcon, TwitterIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
          reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-fg"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-fg"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a
            href={socialLinks.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-fg"
            aria-label="Twitter"
          >
            <TwitterIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
