\getenv migration_password MIGRATION_PASSWORD
BEGIN;
SELECT 'CREATE ROLE sticker_migrator LOGIN'
WHERE NOT EXISTS (SELECT FROM pg_roles WHERE rolname='sticker_migrator') \gexec
ALTER ROLE sticker_migrator PASSWORD :'migration_password';
GRANT USAGE, CREATE ON SCHEMA public TO sticker_migrator;
ALTER TABLE public.owners OWNER TO sticker_migrator;
ALTER TABLE public.albums OWNER TO sticker_migrator;
ALTER TABLE public.personal_album OWNER TO sticker_migrator;
COMMIT;
