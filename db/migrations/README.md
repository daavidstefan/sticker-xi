# Migrări

Păstrează schema inițială din db/schema.sql și db/permissions.sql. Adaugă aici fișiere SQL numerotate, de exemplu 0001_create_preferences.sql și 0002_grant_preferences.sql. Fiecare conține o singură comandă CREATE TABLE, CREATE INDEX, ALTER TABLE sau GRANT, fără comentariu înaintea comenzii. Acordă explicit permisiunile necesare rolului sticker_app.

Folosește schimbări aditive compatibile cu versiunea anterioară. Nu edita fișiere deja aplicate și nu include date de test, comenzi de tranzacție sau date exportate. Verificarea tipului comenzii este un filtru de erori, nu o garanție că SQL-ul nu poate afecta date. Verifică fiecare modificare înainte de promovare. Schimbările făcute direct în baza de test nu se propagă.
