-- Gift vouchers sold online. One row per order; `code` is set once GoPay confirms the payment.
CREATE TABLE IF NOT EXISTS vouchers (
  id           TEXT PRIMARY KEY,            -- order number sent to GoPay
  status       TEXT NOT NULL DEFAULT 'pending', -- pending | paid | failed
  amount       INTEGER NOT NULL,            -- CZK
  balance      INTEGER,                     -- CZK left to use
  recipient    TEXT NOT NULL,
  sender       TEXT,
  buyer_email  TEXT NOT NULL,
  message      TEXT,
  lang         TEXT NOT NULL DEFAULT 'cs',
  gopay_id     TEXT,
  code         TEXT UNIQUE,
  email_sent   INTEGER NOT NULL DEFAULT 0,  -- 0 = no, 2 = sending, 1 = sent
  created_at   TEXT NOT NULL,
  paid_at      TEXT,
  expires_at   TEXT
);
CREATE INDEX IF NOT EXISTS vouchers_gopay ON vouchers (gopay_id);
CREATE TABLE IF NOT EXISTS redemptions (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  code      TEXT NOT NULL,
  amount    INTEGER NOT NULL,
  note      TEXT,
  at        TEXT NOT NULL
);
