CREATE TABLE IF NOT EXISTS voice_blocks (
  blocker TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  blocked TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (blocker, blocked),
  CHECK (blocker <> blocked)
);
CREATE INDEX IF NOT EXISTS voice_blocks_blocked ON voice_blocks(blocked, blocker);

CREATE TABLE IF NOT EXISTS voice_reports (
  id TEXT PRIMARY KEY,
  reporter TEXT REFERENCES users(id) ON DELETE SET NULL,
  reported TEXT REFERENCES users(id) ON DELETE SET NULL,
  room TEXT NOT NULL,
  reason TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  resolved_at INTEGER
);
CREATE INDEX IF NOT EXISTS voice_reports_open ON voice_reports(resolved_at, created_at);
CREATE INDEX IF NOT EXISTS voice_reports_reporter ON voice_reports(reporter, created_at);

CREATE TABLE IF NOT EXISTS voice_bans (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE
);
