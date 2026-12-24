# Promovare în producție

`promote.sh` publică în `stickerxi` exact imaginea care rulează în `stickerxi-stg`. Datele de test rămân în staging.

## Utilizare

După ce testezi aplicația, notează versiunea afișată. Pe nodul de producție, din rădăcina repo-ului, verifică mai întâi contextul Kubernetes și configurația.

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

## Ce se întâmplă la promovare

1. Scriptul salvează un backup PostgreSQL al producției în `$HOME/.local/share/stickerxi/backups/`.
2. Actualizează aplicația și aplică migrările SQL incluse în imagine. Accesul se poate întrerupe pentru scurt timp.
3. Verifică disponibilitatea și versiunea aplicației. La succes afișează `Production ready`.

Dacă aceeași imagine rulează deja în producție, scriptul verifică aplicația și iese fără să o repornească.

**În caz de eroare, restaurarea nu este automată.** Vezi [diagnosticarea și recuperarea](../docs/staging.md#4-la-fiecare-versiune).
