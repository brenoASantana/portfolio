import type React from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { games } from "../data/games";
import styles from "./Games.module.css";

const Games: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section
      id="games"
      className={styles.gamesSection}
      aria-labelledby="games-heading"
    >
      <header className={styles.sectionHeader}>
        <h2 id="games-heading">{t("games.title")}</h2>
        <p>{t("games.intro")}</p>
      </header>

      <div className={styles.gamesGrid}>
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>

      <aside className={styles.labBanner} aria-labelledby="gamelab-heading">
        <div className={styles.labMark} aria-hidden="true">
          GL
        </div>
        <div>
          <h3 id="gamelab-heading">{t("games.lab.title")}</h3>
          <p>{t("games.lab.description")}</p>
          <p className={styles.labTitles}>{t("games.lab.titles")}</p>
        </div>
      </aside>
    </section>
  );
};

interface GameCardProps {
  game: (typeof games)[number];
}

const GameCard: React.FC<GameCardProps> = ({ game }) => {
  const { t } = useTranslation();
  const [coverLoaded, setCoverLoaded] = useState(Boolean(game.cover));
  const title = t(game.titleKey);

  return (
    <article
      className={`${styles.gameCard} ${game.featured ? styles.featuredCard : ""}`}
      aria-labelledby={`${game.id}-title`}
    >
      {game.cover && (
        <div
          className={`${styles.cover} ${!coverLoaded ? styles.coverFallback : ""}`}
          data-game={game.id}
        >
          {coverLoaded ? (
            <img
              src={game.cover.src}
              alt={t(game.cover.altKey)}
              loading="lazy"
              onError={() => setCoverLoaded(false)}
            />
          ) : (
            <div className={styles.fallbackContent} role="img" aria-label={title}>
              <span aria-hidden="true">▶</span>
              <strong>{title}</strong>
            </div>
          )}
          {game.featured && (
            <span className={styles.featuredLabel}>
              {t("games.featured")}
            </span>
          )}
        </div>
      )}

      <div className={styles.cardContent}>
        <div className={styles.badges}>
          <span className={`${styles.badge} ${styles.categoryBadge}`}>
            {t(game.categoryKey)}
          </span>
          <span className={`${styles.badge} ${styles.statusBadge}`}>
            {t(game.statusKey)}
          </span>
          <span className={`${styles.badge} ${styles.platformBadge}`}>
            {t(game.platformKey)}
          </span>
        </div>

        <h3 id={`${game.id}-title`}>{title}</h3>
        <p className={styles.genre}>{t(game.genreKey)}</p>
        <p className={styles.summary}>{t(game.summaryKey)}</p>

        <ul className={styles.technologyList} aria-label={t("games.stackLabel")}>
          {game.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        <details className={styles.details}>
          <summary>{t("games.detailsLabel")}</summary>
          <div className={styles.detailsContent}>
            <h4>{t("games.architectureLabel")}</h4>
            <p>{t(game.architectureKey)}</p>

            <h4>{t("games.highlightsLabel")}</h4>
            <ul>
              {game.highlightsKeys.map((highlightKey) => (
                <li key={highlightKey}>{t(highlightKey)}</li>
              ))}
            </ul>

            <h4>{t("games.contributionLabel")}</h4>
            <p>{t(game.contributionKey)}</p>
          </div>
        </details>

        <div className={styles.actions}>
          {game.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t(link.labelKey)} — ${title}`}
            >
              {t(link.labelKey)}
              <span aria-hidden="true"> ↗</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
};

export default Games;
