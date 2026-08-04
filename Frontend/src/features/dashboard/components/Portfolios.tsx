import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ExternalLink,
  Github,
  Globe2,
  Linkedin,
  RefreshCw,
  Users,
} from "lucide-react";

import type { UserProfile } from "../../profile/types/profile";

type PortfolioLink = {
  name: string;
  url: string;
  isGithub: boolean;
};

type GithubStats = {
  publicRepos: number;
  followers: number;
  avatarUrl: string;
  profileUrl: string;
};

interface PortfoliosProps {
  profile: UserProfile | null;
  onResyncProfile: () => Promise<UserProfile | null>;
}

function toUrl(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return null;
  const withProtocol = /^https?:\/\//i.test(value.trim())
    ? value.trim()
    : `https://${value.trim()}`;

  try {
    return new URL(withProtocol).toString();
  } catch {
    return null;
  }
}

function isGithubLink(url: string, name = "") {
  return /(^|\.)github\.com$/i.test(new URL(url).hostname) || /github/i.test(name);
}

function getGithubUsername(url: string) {
  try {
    const parsedUrl = new URL(url);
    if (!/(^|\.)github\.com$/i.test(parsedUrl.hostname)) return null;
    return parsedUrl.pathname.split("/").filter(Boolean)[0] ?? null;
  } catch {
    return null;
  }
}

function getPortfolioLinks(profile: UserProfile | null): PortfolioLink[] {
  const parsed = profile?.parsed_profile as Record<string, any> | undefined;
  const basics = parsed?.basics ?? {};
  const sources = [
    ...((Array.isArray(parsed?.profiles) ? parsed.profiles : []) as Record<string, unknown>[]),
    { network: "Personal website", url: basics.website ?? basics.url },
  ];
  const usedUrls = new Set<string>();

  return sources.flatMap((source) => {
    const url = toUrl(source.url ?? source.link);
    if (!url || usedUrls.has(url)) return [];
    usedUrls.add(url);

    const name =
      typeof source.network === "string" && source.network.trim()
        ? source.network.trim()
        : new URL(url).hostname.replace(/^www\./, "");

    return [{ name, url, isGithub: isGithubLink(url, name) }];
  });
}

function LinkIcon({ link }: { link: PortfolioLink }) {
  if (link.isGithub) return <Github size={22} />;
  if (/linkedin/i.test(link.name) || /linkedin\.com/i.test(link.url)) {
    return <Linkedin size={22} />;
  }
  return <Globe2 size={22} />;
}

export default function Portfolios({ profile, onResyncProfile }: PortfoliosProps) {
  const links = useMemo(() => getPortfolioLinks(profile), [profile]);
  const githubLink = links.find((link) => link.isGithub);
  const [githubStats, setGithubStats] = useState<GithubStats | null>(null);
  const [githubError, setGithubError] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);

  const loadGithubStats = useCallback(async (link?: PortfolioLink) => {
    const username = link ? getGithubUsername(link.url) : null;
    if (!username) {
      setGithubStats(null);
      setGithubError("");
      return;
    }

    try {
      setGithubError("");
      const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!response.ok) throw new Error("GitHub profile details are unavailable right now.");

      const data = await response.json();
      setGithubStats({
        publicRepos: data.public_repos ?? 0,
        followers: data.followers ?? 0,
        avatarUrl: data.avatar_url ?? "",
        profileUrl: data.html_url ?? link.url,
      });
    } catch (error) {
      setGithubStats(null);
      setGithubError(error instanceof Error ? error.message : "Unable to load GitHub details.");
    }
  }, []);

  useEffect(() => {
    loadGithubStats(githubLink);
  }, [githubLink, loadGithubStats]);

  async function handleResync() {
    setIsSyncing(true);
    try {
      const latestProfile = await onResyncProfile();
      const latestGithubLink = getPortfolioLinks(latestProfile).find((link) => link.isGithub);
      await loadGithubStats(latestGithubLink);
    } finally {
      setIsSyncing(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl p-6 lg:p-8">
      <div className="flex flex-col gap-5 rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-500/15 via-slate-800 to-slate-800 p-6 sm:flex-row sm:items-start sm:justify-between sm:p-8">
        <div>
          <p className="mb-3 text-sm font-medium text-blue-300">Professional presence</p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">My Portfolios</h1>
          <p className="mt-3 max-w-xl text-slate-300">
            Links found in your profile and CV, kept together in one place.
          </p>
        </div>
        <button
          type="button"
          onClick={handleResync}
          disabled={isSyncing}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-400/40 bg-blue-500/15 px-4 py-2.5 text-sm font-medium text-blue-200 transition hover:bg-blue-500/25 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw size={17} className={isSyncing ? "animate-spin" : ""} />
          {isSyncing ? "Resyncing…" : "Refresh & resync"}
        </button>
      </div>

      {githubLink && (
        <section className="mt-6 rounded-2xl border border-slate-700 bg-slate-800 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            {githubStats?.avatarUrl ? (
              <img src={githubStats.avatarUrl} alt="GitHub profile" className="h-11 w-11 rounded-full" />
            ) : (
              <div className="rounded-xl bg-slate-900 p-3 text-slate-200"><Github size={22} /></div>
            )}
            <div>
              <h2 className="font-semibold text-white">GitHub activity</h2>
              <p className="text-sm text-slate-400">Live public data from your GitHub profile</p>
            </div>
          </div>
          {githubStats ? (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-900 p-4">
                <p className="text-2xl font-bold text-white">{githubStats.publicRepos}</p>
                <p className="mt-1 text-sm text-slate-400">Public repositories</p>
              </div>
              <div className="rounded-xl bg-slate-900 p-4">
                <p className="text-2xl font-bold text-white">{githubStats.followers}</p>
                <p className="mt-1 text-sm text-slate-400">Followers</p>
              </div>
            </div>
          ) : githubError ? (
            <p className="mt-5 text-sm text-amber-300">{githubError}</p>
          ) : (
            <p className="mt-5 text-sm text-slate-400">Loading GitHub activity…</p>
          )}
        </section>
      )}

      <section className="mt-6">
        <h2 className="mb-4 text-lg font-semibold text-white">Profile links</h2>
        {links.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-slate-700 bg-slate-800 p-5 transition hover:-translate-y-0.5 hover:border-blue-500/60"
              >
                <div className="rounded-xl bg-blue-500/10 p-3 text-blue-300"><LinkIcon link={link} /></div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-white">{link.name}</h3>
                  <p className="mt-1 truncate text-sm text-slate-400">{new URL(link.url).hostname.replace(/^www\./, "")}</p>
                </div>
                <ExternalLink size={18} className="text-slate-500 transition group-hover:text-blue-300" />
              </a>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-800 p-12 text-center">
            <Users className="mx-auto mb-4 text-slate-500" size={40} />
            <h3 className="text-lg font-semibold text-white">No portfolio links found</h3>
            <p className="mt-2 text-sm text-slate-400">Add your website or social profile links to your profile, then resync.</p>
          </div>
        )}
      </section>
    </div>
  );
}
