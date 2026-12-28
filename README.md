# Sticker XI

Album personal Panini SuperLiga România 2026/27. Include 360 de stickere de bază și 48 din actualizarea de iarnă. Catalogul din `dist/app.js` provine din trackerul Excel. Nu există sincronizare cu Excel.

<img src="docs/album.png" alt="Vizualizarea albumului" width="225"> <img src="docs/details.png" alt="Detaliile unui sticker" width="225"> <img src="docs/mobile.png" alt="Editarea unei echipe" width="225">

<img src="docs/pack.png" alt="Stickere de lipit și dubluri în plic" width="225"> <img src="docs/pack-summary.png" alt="Rezumatul plicului" width="225"> <img src="docs/trade-summary.png" alt="Rezumatul schimbului" width="225">

Emblemele provin de la [Liga Profesionistă de Fotbal](https://lpf.ro/) și [Federația Română de Fotbal](https://www.frf.ro/). Sigla albă din banner provine de pe [site-ul SuperLiga](https://www.superliga.ro/images/logo.png). Aplicația le livrează local.

## Utilizare

- Albumul pornește în vizualizare. Atinge un număr pentru a vedea secțiunea, seria, starea, numărul de exemplare și dublurile disponibile pentru schimb.
- Pe paginile cluburilor, fiecare sticker de jucător deschide și [fișa fotbalistului](docs/players.md). Numărul din titlu identifică stickerul, iar cel de pe tricoul gri este numărul jucătorului.
- Apasă „Editează” și atinge un număr ca să îl lipești. Atingerile următoare adaugă dubluri. Fiecare modificare se salvează imediat. „Gata”, trecerea în fundal sau cinci minute de inactivitate încheie editarea și dezactivează „Scade”.
- „Adaugă plic” colorează în verde stickerele de lipit și în roșu dublurile. Dacă îți lipsește 33 și scrii `33 33`, primul apare verde și al doilea roșu. Poți folosi și intervale sau coduri precum `12-16 U34`. Un interval invers sau un cod invalid blochează salvarea întregului plic.
- Apasă **+** lângă „Schimburi” și completează „Primesc” și „Ofer”. Poți oferi numai dubluri pe care le aveai înainte de schimb. Cantitățile pot fi diferite. Apasă „Salvează schimbul” pentru a actualiza ambele liste simultan.
- După salvare, rezumatul arată în verde ce ai primit sau ai de lipit și în roșu ce ai oferit sau ai în plus. Numerele repetate sunt grupate, de exemplu `22 ×2`.
- „Scade” comută pe eliminare. Săgeata curbată anulează ultima modificare din sesiune, inclusiv un plic sau un schimb întreg.
- Filtrele de secțiune și serie determină progresul și listele de schimb. Căutarea unui număr trece la tot albumul. WhatsApp deschide un mesaj pe care îl trimiți tu.
- Din pictograma cu dischetă poți exporta un backup JSON oricând. Restaurarea este disponibilă în editare și **înlocuiește** colecția. Formatul existent `SL2627` este compatibil.
- Pe iPhone, deschide site-ul în Safari, apoi Partajare → Adaugă pe ecranul principal. Manifestul și pictograma sunt în `dist/`. Varianta web necesită conexiune, fără scrieri offline în așteptare. La revenirea în aplicație se recitește albumul.

## Dezvoltare

Pentru o previzualizare locală deschide `dist/index.html` direct, cu restul directorului alături. Modul file folosește localStorage și cheia originală. Păstrează browserul, profilul și calea fișierului. Exportă datele înainte de a muta fișiere. Importă apoi backupul în aplicația de pe server. Nu există migrare automată din browser sau SQLite.

Pentru server folosește Node.js 22 și PostgreSQL 17. Într-o bază **nouă** configurează variabilele libpq PGHOST, PGPORT, PGDATABASE, PGUSER și PGPASSWORD pentru administrator. Setează APP_PASSWORD separat cu o parolă aleatorie pentru aplicație, în afara Git. Exemplu pentru un shell POSIX cu aceste variabile deja definite:

```sh
npm ci
psql -v ON_ERROR_STOP=1 -f db/schema.sql -f db/permissions.sql
export PGUSER=sticker_app PGPASSWORD="$APP_PASSWORD"
unset APP_PASSWORD
npm start
```

Deschide http://127.0.0.1:8787/. HOST și PORT sunt configurabile. Serverul livrează doar resursele declarate în `server.js`. GET /healthz verifică procesul. GET /readyz verifică și citirea albumului.

`npm test` verifică validarea și cererile HTTP. Setează TEST_DATABASE_URL către o bază de test cu drept de creare de scheme pentru a include testul de concurență și separare între proprietari. Acesta creează și elimină o schemă proprie.

## Schema PostgreSQL

```mermaid
erDiagram
  owners ||--o{ albums : detine
  owners ||--o| personal_album : desemnat
  owners {
    uuid id PK
    timestamptz created_at
  }
  albums {
    uuid owner_id PK,FK
    text edition PK
    bigint revision
    jsonb counts
    timestamptz updated_at
  }
  personal_album {
    boolean singleton PK
    uuid owner_id FK
  }
```

- `owners` reprezintă proprietari fără credențiale. `personal_album` conține un singur rând pentru proprietarul implicit din v1. Cheia booleană admite doar true.
- `albums` are un rând pentru fiecare pereche proprietar–ediție. Pentru cele 408 coduri, citirea și scrierea întregului album într-un document JSONB păstrează operațiile atomice. Exemplul `{"253":3,"U48":1}` înseamnă două dubluri la 253. Absența unui cod înseamnă zero.
- GET /api/album întoarce revision și counts. PUT /api/album acceptă exact aceste câmpuri, cu Content-Type application/json și X-Sticker-XI setat la 1. Serverul validează codurile și cantitățile întregi între 0 și 99999. UPDATE verifică proprietarul, ediția și revizia. La conflict, HTTP 409 aduce starea curentă și interfața șterge istoricul local de anulare.
- La introducerea conturilor, leagă identitățile verificate de owners.id, atribuie explicit albumul personal titularului și înlocuiește resolveOwner cu rezolvarea sesiunii. Creează câte un album pentru fiecare proprietar nou. Clientul nu alege owner_id. **V1 nu autentifică vizitatorii.** Toți cei care pot accesa API-ul pot citi și modifica același album.

## Kubernetes

Argo CD urmărește `deploy/staging/app.yaml` în `stickerxi-stg`. După testarea în LAN, rulează `bash scripts/promote.sh` pe nodul de producție. Fiecare mediu are baza proprie. Imaginea conține [migrările SQL](db/migrations/README.md) și versiunea aplicației. Vezi [configurarea și promovarea](docs/staging.md) sau [instalarea inițială](docs/deployment.md).
