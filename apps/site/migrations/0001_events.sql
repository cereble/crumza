-- What crumza.com counts, a row for each thing that happened. Nothing in it names a person: worker/visit.ts says what a
-- row may hold, and `who` tells visitors apart for one day alone.
CREATE TABLE events (
  at INTEGER NOT NULL, -- Seconds since 1970.
  day TEXT NOT NULL, -- The day and hour where the owner is, as 2026-12-22 and 0 to 23.
  hour INTEGER NOT NULL,
  who TEXT NOT NULL,
  kind TEXT NOT NULL,
  path TEXT NOT NULL,
  detail TEXT NOT NULL,
  value INTEGER NOT NULL,
  source TEXT NOT NULL,
  channel TEXT NOT NULL,
  campaign TEXT NOT NULL,
  country TEXT NOT NULL,
  device TEXT NOT NULL,
  browser TEXT NOT NULL,
  entry INTEGER NOT NULL
);

CREATE INDEX events_by_day ON events (day, kind);
