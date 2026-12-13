CREATE TABLE IF NOT EXISTS play_purchases (
  token TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  product_id TEXT NOT NULL,
  item TEXT NOT NULL,
  checked_at INTEGER NOT NULL,
  active INTEGER NOT NULL DEFAULT 0 CHECK (active IN (0, 1))
);

CREATE INDEX IF NOT EXISTS play_purchases_user_active ON play_purchases(user_id, active, checked_at);
