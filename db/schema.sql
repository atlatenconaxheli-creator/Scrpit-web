CREATE TABLE IF NOT EXISTS blackboard_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  revoked_at INTEGER
);

CREATE INDEX IF NOT EXISTS idx_blackboard_messages_created_at
  ON blackboard_messages(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_blackboard_messages_session_id
  ON blackboard_messages(session_id);
