# Staging în LAN și promovare manuală

Acest ghid pornește de la o producție existentă. Verifică întâi contextul cu `kubectl config current-context` pe fiecare mașină. Folosește Bash pe Linux, Git, kubectl, curl, OpenSSL și flock. Comenzile pornesc din rădăcina repo-ului.

| Mediu | Namespace | Actualizare | Acces |
| --- | --- | --- | --- |
| Test | `stickerxi-stg` | Argo CD, `deploy/staging/app.yaml` | Caddy pe IP-ul LAN, portul 8788 |
| Producție | `stickerxi` | `bash scripts/promote.sh` | Site-ul HTTPS existent |

În fiecare namespace rulează aplicația și PostgreSQL 17, fiecare în propriul pod. Bazele folosesc secrete, volume și directoare diferite. Stagingul începe cu un album gol. Nu există replicare sau import de rânduri între medii.

## 1. Pe nodul Kubernetes al aplicației

Așteaptă primul commit `Stage Sticker XI` de la GitHub Actions. Verifică dacă volumul de producție este montat din `/var/lib/stickerxi/postgres` și calea nouă `/var/lib/stickerxi-stg/postgres` e liberă. La instalarea inițială nu reutiliza un director cu date.

```sh
git pull --ff-only
bash scripts/setup-staging.sh ARGO_SERVICE_ACCOUNT_NAMESPACE
kubectl -n stickerxi-stg get pods,pvc
```

Înlocuiește `ARGO_SERVICE_ACCOUNT_NAMESPACE` cu namespace-ul contului `argocd-deployer` folosit deja pentru producție. Scriptul creează namespace-ul de staging, un PV local Retain de 2 GiB declarați, PVC-ul, parole aleatorii, schema inițială, rolul de migrare și permisiunile Argo CD. În acest punct vezi doar `postgres-0` și PVC-ul Bound. Păstrează secretele pe cluster. Dacă GHCR necesită autentificare, asigură separat accesul de citire în namespace-ul nou.

## 2. Pe mașina de administrare Argo CD

Folosește o copie actualizată a repo-ului. Înlocuiește `CLUSTER_SECRET` cu numele Secret-ului de cluster folosit deja pentru producție. Scriptul verifică destinația, [oprește sincronizarea automată](https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/) a vechii aplicații `stickerxi`, adaugă namespace-ul la lista permisă și creează `stickerxi-stg`. Păstrează intrările existente și setarea `clusterResources`.

```sh
bash scripts/argocd-staging.sh CLUSTER_SECRET
kubectl -n argocd get applications -w
```

Așteaptă `Synced / Healthy` pentru staging. Dacă vechea aplicație rămâne în Argo CD, nu apăsa Sync pe ea. După promovare poate arăta OutOfSync. Pentru a o scoate din interfață, folosește exclusiv [ștergerea fără cascadă](https://argo-cd.readthedocs.io/en/stable/user-guide/app_deletion/) a vechii Application. Ștergerea în cascadă poate elimina resursele de producție. Scriptul nu șterge aplicații sau resurse.

## 3. Caddy pe nodul aplicației

```sh
kubectl -n stickerxi-stg get pods,svc,pvc
ip -4 route show scope link
ip_stg=$(kubectl -n stickerxi-stg get svc sticker-xi -o jsonpath='{.spec.clusterIP}')
echo "$ip_stg"
curl -fsS "http://$ip_stg:8787/api/version"
```

Confirmă `"staging":true`. Adaugă [blocul Caddy](../deploy/Caddyfile.staging.example) separat de site-urile existente. Înlocuiește integral `{$STG_LAN_IP}` cu IP-ul IPv4 al interfeței LAN, `{$STG_LAN_CIDR}` cu subrețeaua reală a telefonului și `{$STG_CLUSTER_IP}` cu valoarea afișată de echo. Nu folosi rețeaua podurilor sau un interval generic de IP-uri private.

```sh
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

Folosește HTTP doar în LAN-ul de încredere, cu date de test. Permite TCP 8788 numai pe interfața LAN din subrețeaua aleasă, inclusiv în firewall. Fără redirecționare pe router, DNS public, tunel sau proxy public către staging. [Filtrul remote_ip](https://caddyserver.com/docs/caddyfile/matchers#remote-ip) vede adresa sursă a conexiunii. Verifică în Safari `http://IP-LAN:8788` pe Wi-Fi și confirmă că accesul eșuează de pe date mobile cu VPN oprit. HTTP pe IP privat nu reproduce toate funcțiile iOS care cer un context securizat.

## 4. La fiecare versiune

Un push pe `main` cu schimbări ale aplicației, bazei, manifestului de staging sau build-ului pornește testele pe PostgreSQL 17. GitHub Actions construiește imaginea AMD64 și o publică în GHCR. `VERSION` conține MAJOR.MINOR, iar PATCH este numărul rulării workflow-ului. De exemplu, seria 1.0 și rularea 17 dau `v1.0.17`. Crește manual MAJOR pentru incompatibilități și MINOR pentru funcții noi. Numărul rulării poate sări valori. Rularea manuală a workflow-ului publică doar imaginea cu tagul commitului.

Botul scrie digestul în manifestul de staging. Argo CD sincronizează Service și Deployment. Verifică versiunea afișată și testează albumul. Pe nodul de producție poți verifica fără să aplici schimbări, apoi promova.

```sh
bash scripts/promote.sh --check
bash scripts/promote.sh
```

Pentru a promova numai versiunea testată, de exemplu 1.0.17, folosește `bash scripts/promote.sh 1.0.17` în locul celei de-a doua comenzi. Dacă s-au schimbat scripturile, actualizează copia locală cu `git pull --ff-only`. Când digestul local diferă de cel din staging, scriptul citește manifestul din `origin/main` prin Git. Versiunea selectată folosește exact imaginea din staging, fără rebuild.

Scriptul verifică starea aplicației și separarea PVC-urilor, validează manifestul, salvează un pg_dump privat al producției în `$HOME/.local/share/stickerxi/backups/` și verifică sumarul arhivei. Python 3 scrie istoricul în subdirectorul `history/`. Păstrează copii ale întregului director și în afara nodului, testează restaurarea și urmărește spațiul liber. Fișierele parțiale au extensia .partial. Nu există curățare automată.

La prima promovare se creează rolul `sticker_migrator` care preia proprietatea celor trei tabele. Aplicația păstrează rolul limitat `sticker_app`. Un [init container](https://kubernetes.io/docs/concepts/workloads/pods/init-containers/) rulează aceleași [migrări SQL](../db/migrations/README.md) în fiecare bază înainte de pornire. Tabela `schema_migrations` reține numele, suma de control și momentul aplicării. Schimbările manuale din staging nu sunt preluate. Un ALTER TABLE poate afecta date, deci verifică SQL-ul înainte de promovare.

Strategia Recreate implică o scurtă întrerupere. La eșecul unei migrări, tranzacția SQL este anulată și podul așteaptă o corecție. Verifică `kubectl -n stickerxi logs deployment/sticker-xi -c migrate` și `kubectl -n stickerxi describe deployment sticker-xi`. Dacă migrarea a reușit dar aplicația nu pornește, schema rămâne actualizată. Nu modifica migrările deja aplicate.

Pentru [rollback](../scripts/README.md#rollback), începe cu `bash scripts/rollback.sh --list` și `bash scripts/rollback.sh --check`. În caz de eroare la comutarea bazelor, verifică mai întâi numele bazelor cu `kubectl -n stickerxi exec postgres-0 -- psql -U postgres -d postgres -c '\l'` și starea Deployment-ului. Aplicația poate rămâne oprită. O restaurare întreruptă poate lăsa o copie de lucru `stickerxi_restore_…`. Păstrează copiile până confirmi versiunea și datele active.
