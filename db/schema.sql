-- safe to run again: it only creates what is missing
CREATE TABLE IF NOT EXISTS links (
  slug       TEXT PRIMARY KEY,
  url        TEXT NOT NULL,
  key_hash   TEXT NOT NULL,
  clicks     INTEGER NOT NULL DEFAULT 0,
  status     TEXT NOT NULL DEFAULT 'live', -- live, deleted (by its maker) or blocked (by the team)
  created_at INTEGER NOT NULL
);

-- running counts, never people (aky, 2026-12-27). kinds for a link: hour (utc, like 2026-12-27T14),
-- country and source. an empty slug holds the whole site: total, up (health checks a day) and up-from
CREATE TABLE IF NOT EXISTS tallies (
  slug TEXT NOT NULL,
  kind TEXT NOT NULL,
  name TEXT NOT NULL,
  n    INTEGER NOT NULL,
  PRIMARY KEY (slug, kind, name)
) WITHOUT ROWID;
INSERT OR IGNORE INTO tallies SELECT '', 'total', 'links', count(*) FROM links;
INSERT OR IGNORE INTO tallies SELECT '', 'total', 'clicks', coalesce(sum(clicks), 0) FROM links;
