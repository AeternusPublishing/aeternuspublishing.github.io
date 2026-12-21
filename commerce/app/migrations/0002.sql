CREATE TABLE IF NOT EXISTS mail_setup_probes (
 id TEXT PRIMARY KEY,
 created TEXT NOT NULL,
 status TEXT NOT NULL CHECK (status IN ('PENDING','SENDING','SENT','FAILED')),
 smtp_code INTEGER,
 finished TEXT
);
