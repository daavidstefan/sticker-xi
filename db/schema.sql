BEGIN;
CREATE TABLE owners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE albums (
  owner_id uuid NOT NULL REFERENCES owners(id),
  edition text NOT NULL,
  revision bigint NOT NULL DEFAULT 0 CHECK (revision BETWEEN 0 AND 9007199254740991),
  counts jsonb NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(counts) = 'object'),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (owner_id, edition)
);

WITH personal AS (INSERT INTO owners DEFAULT VALUES RETURNING id)
INSERT INTO albums (owner_id, edition) SELECT id, 'SL2627' FROM personal;

-- V1 resolves a single designated owner. Never select an arbitrary first user.
CREATE TABLE personal_album (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  owner_id uuid NOT NULL REFERENCES owners(id)
);
INSERT INTO personal_album(owner_id) SELECT id FROM owners;
COMMIT;
