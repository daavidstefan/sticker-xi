\getenv app_password APP_PASSWORD
CREATE ROLE sticker_app LOGIN PASSWORD :'app_password';
GRANT SELECT ON personal_album, albums TO sticker_app;
GRANT UPDATE (counts, revision, updated_at) ON albums TO sticker_app;
