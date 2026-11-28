import { GitHubIcon } from "@/components/reusable/icons";

const USERNAME = "eswar-7116";

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar { totalContributions }
    }
  }
}`;

async function getContributions(): Promise<number | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: QUERY, variables: { login: USERNAME } }),
      next: { revalidate: 60 * 60 * 6 }, // refresh every 6 hours
    });
    if (!res.ok) return null;
    const json = await res.json();
    return (
      json?.data?.user?.contributionsCollection?.contributionCalendar
        ?.totalContributions ?? null
    );
  } catch {
    return null;
  }
}

export default async function GitHubStats() {
  const total = await getContributions();
  if (total === null) return null;

  return (
    <div className="p-6 rounded-2xl bg-foreground/3 border border-foreground/10">
      <h3 className="text-sm font-mono text-accent uppercase tracking-widest mb-3 font-bold">
        /GitHub
      </h3>
      <div className="flex items-start gap-3">
        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="mt-0.5 text-foreground/80 hover:text-accent transition-colors"
        >
          <GitHubIcon className="w-6 h-6" />
        </a>
        <div>
          <p className="text-lg font-semibold tabular-nums">
            {total.toLocaleString("en-US")} contributions
          </p>
          <p className="text-foreground/60 font-body">
            On GitHub in the last year
          </p>
        </div>
      </div>
    </div>
  );
}
