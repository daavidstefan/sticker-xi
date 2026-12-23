# Instalare pe server

Traseu propus pentru album.example.com prin HTTPS

```text
Safari → Caddy existent → Service sticker-xi:8787 → Deployment sticker-xi (1 pod)
                                                       ↓
                              Service postgres:5432 → StatefulSet postgres (1 pod)
                                                       ↓
                                                  PVC postgres-data
                                                       ↓
                                              PV stickerxi-postgres
```

Toate resursele aplicației folosesc namespace-ul stickerxi. Nu sunt necesare alte poduri pentru v1. Caddy rulează pe gazdă. PostgreSQL are un Service headless intern și o NetworkPolicy de intrare care permite traficul aplicației pe 5432. Verifică dacă pluginul de rețea aplică politicile. Nu redirecționa 5432 pe router.

## Înainte de instalare

1. Verifică pe server contextul kubectl și eticheta hostname a nodului ales. Există o singură replică pentru fiecare componentă. Actualizările pot întrerupe temporar accesul.

   ```sh
   kubectl config current-context
   kubectl -n kube-system get configmap kubeadm-config -o name
   kubectl get nodes -L kubernetes.io/arch,kubernetes.io/hostname
   ```

2. Pe nodul ales, pregătește directorul dedicat PostgreSQL (UID și GID 999). La prima instalare, dacă directorul există deja, verifică ce conține înainte de a continua. Nu reutiliza datele altui serviciu.

   ```sh
   sudo install -d -m 0700 -o 999 -g 999 /var/lib/stickerxi/postgres
   df -h /var/lib/stickerxi/postgres
   ```

3. Din rădăcina proiectului, setează NODE_HOSTNAME la valoarea etichetei kubernetes.io/hostname. Volumul local static folosește ReadWriteOnce, Retain și o capacitate declarată de 2 GiB, fără StorageClass. Un director obișnuit nu impune o cotă de 2 GiB. Datele rămân pe nodul ales. Verifică starea Bound și asocierea cu stickerxi/postgres-data înainte de a porni baza.

   ```sh
   kubectl apply -f deploy/namespace.yaml
   bash deploy/render.sh "$NODE_HOSTNAME" storage | kubectl apply --dry-run=server -f -
   bash deploy/render.sh "$NODE_HOSTNAME" storage | kubectl apply -f -
   kubectl -n stickerxi wait --for=jsonpath='{.status.phase}'=Bound pvc/postgres-data --timeout=60s
   kubectl get pv stickerxi-postgres
   kubectl -n stickerxi get pvc postgres-data
   ```

4. În GitHub deschide Actions → Publish GHCR image → Run workflow. Alege arhitectura nodului. Fluxul manual rulează testele cu PostgreSQL 17 și publică o imagine OCI prin Podman în [GitHub Container Registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry). Nu se conectează la server. Fiecare tag corespunde unui commit pentru o singură arhitectură.

   Setează IMAGE_SHA la SHA-ul complet din sumarul fluxului. Pentru o imagine privată, configurează în namespace un secret de tip kubernetes.io/dockerconfigjson cu acces de citire la GHCR și referă-l în spec.template.spec.imagePullSecrets din deploy/app.yaml.
5. Creează prin mecanismul de secrete al serverului un Secret Opaque numit `stickerxi-db` în acest namespace cu două chei independente, `admin-password` și `app-password`. Folosește valori aleatorii puternice. Aplicația primește doar app-password. Nu salva aceste valori în repo.
6. Folosește scriptul de mai jos pentru a completa numele nodului și tagul imaginii. Aplicarea directă cu `kubectl apply -k .` ar păstra valorile de substituție.

```sh
bash deploy/render.sh "$NODE_HOSTNAME" "$IMAGE_SHA" | kubectl apply --dry-run=server -f -
bash deploy/render.sh "$NODE_HOSTNAME" "$IMAGE_SHA" | kubectl apply -f -
kubectl -n stickerxi rollout status statefulset/postgres
kubectl -n stickerxi rollout status deployment/sticker-xi
kubectl -n stickerxi get pods,svc,pvc
kubectl -n stickerxi port-forward service/sticker-xi 8787:8787
```

Testează la http://127.0.0.1:8787 pe mașina cu port-forward. Verifică /readyz, salvarea și recitirea. Port-forward este temporar.

## Actualizări

Pașii de mai sus sunt pentru inițializarea unei instalări noi cu schema inițială. Dacă ai deja producția funcțională, mergi direct la [staging și promovare](staging.md). Manifestul inițial `deploy/app.yaml` rămâne fix pentru tranziția de la vechiul flux. Nu îl sincroniza după prima promovare.

Pentru instalarea de la zero, pornește cu un build compatibil cu schema inițială. După configurarea stagingului, folosește promovarea pentru a instala versiunea curentă și toate migrările. După prima promovare, include și rolul `sticker_migrator` la restaurare.

## HTTPS

Înlocuiește album.example.com cu domeniul tău. Verifică actualizarea DDNS inclusiv pentru IPv6 dacă există AAAA. Caddy rulează direct pe sistemul de operare. Verifică de pe gazdă accesul la Service înainte de a adăuga [blocul Caddy](../deploy/Caddyfile.example) separat de celelalte site-uri.

```sh
ip=$(kubectl -n stickerxi get service sticker-xi -o jsonpath='{.spec.clusterIP}')
curl -fsS "http://${ip}:8787/readyz"
```

Dacă testul răspunde cu HTTP 200, setează STICKERXI_UPSTREAM în mediul serviciului Caddy la valoarea IP:8787 verificată. Dacă recreezi Service-ul, verifică din nou IP-ul. Păstrează configurația celuilalt site și verifică ambele domenii după activare.

**V1 are acces public fără autentificare.** HTTPS protejează transportul. Oricine descoperă adresa poate citi și înlocui colecția. Numele domeniului poate apărea în [jurnalele publice de certificate](https://letsencrypt.org/docs/ct-logs/). Folosește date de test și păstrează backupuri separate.

## Date și recuperare

Scripturile SQL din ConfigMap rulează în ordinea 01, 02 la prima inițializare a unui volum gol. Modificările ulterioare de schemă necesită migrări explicite. Schimbarea Secret-ului singură nu rotește parolele din baza existentă. Păstrează PVC-ul la actualizări și nu șterge namespace-ul pentru redeploy.

Un volum persistent nu asigură singur recuperarea. Înainte de actualizări exportă JSON și păstrează o copie PostgreSQL în afara nodului. Exemplu dintr-un shell Linux, într-un director privat de backup:

```sh
kubectl -n stickerxi exec postgres-0 -- pg_dump -U postgres -d stickerxi -Fc > "stickerxi-$(date +%Y%m%d-%H%M%S).dump"
```

Testează restaurarea cu pg_restore într-o bază separată cu rolul sticker_app disponibil. Verifică proprietarul, revizia și cantitățile înainte de a schimba baza activă.
