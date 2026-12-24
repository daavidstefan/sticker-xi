# Promovare și rollback

`promote.sh` publică în `stickerxi` exact imaginea care rulează în `stickerxi-stg`. Datele de test rămân în staging.

Rulează comenzile din rădăcina repo-ului pe nodul de producție, cu același utilizator Linux de fiecare dată. Ai nevoie și de Python 3, fără pachete suplimentare.

## Promovare

După ce testezi aplicația, notează versiunea afișată. Verifică mai întâi contextul Kubernetes și configurația.

```bash
kubectl config current-context
bash scripts/promote.sh --check
```

`--check` verifică stagingul și validează manifestul pentru producție fără să aplice schimbări în cluster. Nu execută migrările SQL.

Alege **o singură comandă** pentru promovare.

| Comandă | Efect |
| --- | --- |
| `bash scripts/promote.sh 1.0.6` | Recomandat. Înlocuiește `1.0.6` cu versiunea testată. Scriptul se oprește dacă stagingul are altă versiune. |
| `bash scripts/promote.sh` | Promovează versiunea curentă din staging. |

### Ce se întâmplă la promovare

1. Scriptul salvează un backup PostgreSQL al producției în `$HOME/.local/share/stickerxi/backups/`.
2. Actualizează aplicația și aplică migrările SQL incluse în imagine. Accesul se poate întrerupe pentru scurt timp.
3. Verifică disponibilitatea și versiunea aplicației. La succes afișează `Production ready`.

Dacă aceeași imagine rulează deja în producție, scriptul verifică aplicația și iese fără să o repornească.

## Rollback

| Comandă | Efect |
| --- | --- |
| `bash scripts/rollback.sh --list` | Arată istoricul local pentru volumul de producție curent. |
| `bash scripts/rollback.sh --check` | Verifică revenirea la versiunea precedentă fără să aplice schimbări. |
| `bash scripts/rollback.sh` | Revine la versiunea precedentă și păstrează datele actuale. |
| `bash scripts/rollback.sh 1.0.6` | Revine la cea mai recentă copie a versiunii indicate. |

Istoricul începe la prima promovare cu aceste scripturi. În listă, versiunea din stânga este cea salvată înaintea schimbării, iar cea din dreapta este destinația încercată. Poți folosi `legacy` pentru versiunea inițială fără număr, dacă apare în listă. Versiunile `unverified` nu pot fi selectate.

Rollback-ul obișnuit se oprește dacă structura bazei sau istoricul migrărilor diferă. Verifică întâi dacă poți corecta problema printr-o versiune nouă.

### Restaurarea opțională a datelor

**Modificările ulterioare backupului dispar din albumul activ.** Verifică data arhivei afișate și spațiul disponibil pentru încă o bază. Exemplu pentru versiunea 1.0.6

```bash
bash scripts/rollback.sh 1.0.6 --restore-db --check
bash scripts/rollback.sh 1.0.6 --restore-db
```

Prima comandă verifică manifestul, suma de control și sumarul arhivei. A doua cere să tastezi `RESTORE stickerxi 1.0.6`. Scriptul restaurează și verifică o copie separată, oprește temporar aplicația, salvează încă un backup și comută bazele. Baza înlocuită rămâne pe volum sub numele `stickerxi_before_…`, cu conexiunile dezactivate.

Păstrează împreună fișierele `.dump` și directorul `history/` din `$HOME/.local/share/stickerxi/backups/` sau `$STICKERXI_BACKUP_DIR`. Arhivele vechi fără istoric nu sunt asociate automat unei versiuni. Nu există ștergere automată sau revenire automată la eroare. Vezi [diagnosticarea](../docs/staging.md#4-la-fiecare-versiune).
