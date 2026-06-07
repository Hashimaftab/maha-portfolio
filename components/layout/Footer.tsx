import Link from "next/link";
import { profile } from "@/lib/content/maha";
import { TeddyBear } from "@/components/decorative/TeddyBear";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-pink-200/60 bg-pink-100/50 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 md:flex-row md:justify-between md:px-6">
        <div className="flex items-center gap-3">
          <TeddyBear size={32} />
          <div>
            <p className="font-display text-pink-400">{profile.name}</p>
            <p className="text-sm text-text-muted">{profile.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-text-muted">
          <Link
            href={`mailto:${profile.email}`}
            className="hover:text-pink-400 transition-colors"
          >
            {profile.email}
          </Link>
          <span className="text-pink-300">♡</span>
          <Link
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 transition-colors"
          >
            LinkedIn
          </Link>
        </div>
        <p className="text-xs text-text-muted">
          Made with ♡ · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
