import { Link } from "@tanstack/react-router";
import {
  Server,
  Network,
  ShieldCheck,
  Cpu,
  Database,
  Cloud,
  Headset,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "./language";
import { solutions, localized, text } from "@/lib/site-data";
import { media, servicePhotos } from "@/lib/media";
export const icons = [Server, Network, ShieldCheck, Cpu, Database, Cloud, Headset];
export function SolutionGrid({
  compact = false,
  services = false,
}: {
  compact?: boolean;
  services?: boolean;
}) {
  const { lang } = useLanguage();
  return (
    <div
      className={`solution-grid ${compact ? "compact-grid" : ""} ${services ? "service-grid" : ""}`}
    >
      {solutions.slice(0, compact ? 6 : 7).map((solution, i) => {
        const Icon = icons[i] ?? Server;
        return (
          <Link
            key={solution.slug}
            to="/solutions/$slug"
            params={{ slug: solution.slug }}
            className="solution-card"
          >
            <div className="solution-image">
              <img
                src={
                  services
                    ? servicePhotos[solution.slug]
                    : i % 2 === 0
                      ? media.poster
                      : media.details[0]
                }
                alt={localized(solution.title, lang) ?? solution.name}
                loading="lazy"
              />
              <div className="solution-icon">
                <Icon size={25} />
              </div>
              <span className="card-number">0{i + 1}</span>
            </div>
            <div className="solution-copy">
              <span className="card-category">{solution.name}</span>
              <h3>{localized(solution.title, lang)}</h3>
              <p>{localized(solution.description, lang)}</p>
              <span className="card-link">
                {text(lang, "Подробнее", "Explore solution", "Batafsil")}
                <ArrowUpRight size={17} />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
