-- safe to run again: it only creates what is missing
CREATE TABLE IF NOT EXISTS links (
  slug       TEXT PRIMARY KEY,
  url        TEXT NOT NULL,
  key_hash   TEXT NOT NULL,
  clicks     INTEGER NOT NULL DEFAULT 0,
  status     TEXT NOT NULL DEFAULT 'live', -- live, deleted (by its maker) or blocked (by the team)
  created_at INTEGER NOT NULL
);
