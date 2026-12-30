#!/bin/zsh
# Canlı Supabase veritabanının günlük yedeği (kullanıcılar ve sonuçlar).
#
# Bağlantı bilgisi dosyada durmaz: her çalışmada Vercel projesinden okunur ve yalnızca bellekte kalır.
# Bu yüzden "vercel login" yapılmış olmalı ve bu klasör jajji-english projesine bağlı olmalı.
# Yedekler repo dışındadır, içlerinde e-posta adresleri vardır: ~/Munisaxon/db-backups
# Yedek en çok 30 gün durur, sonra kalıcı silinir (delete.html ve privacy.html bunu söylüyor).
# Silme yalnızca yeni yedek başarıyla alındıktan sonra çalışır.
#
# Elle:     zsh scripts/backup-db.sh
# Otomatik: ~/Library/LaunchAgents/uz.jajjienglish.db-backup.plist (her gün 21:15)
# İçine bakma:  pg_restore --list <dosya>.dump
# Geri yükleme: önce supabase/schema.sql çalıştırılır, sonra
#   pg_restore --data-only --disable-triggers -d "<bağlantı>" <dosya>.dump
set -euo pipefail
umask 077
export PATH="$HOME/.npm-global/bin:/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin"

PG_BIN=/opt/homebrew/opt/libpq/bin
REPO="${0:A:h:h}"
ROOT="$HOME/Munisaxon/db-backups"
mkdir -p "$ROOT"; chmod 700 "$ROOT"
log() { print -r -- "$(date '+%Y-%m-%d %H:%M:%S') $*" | tee -a "$ROOT/backup.log"; }

OUT="$ROOT/jajji-$(date '+%Y-%m-%d_%H%M').dump"
TMP="$OUT.part"
trap 'rm -f "$TMP"' EXIT

cd "$REPO"
export PG_BIN TMP
if ! vercel env run -e production -- /bin/zsh -c '
  # Parola komut satırına yazılmaz, yoksa işlem listesinde görünür.
  rest="${POSTGRES_URL_NON_POOLING#*://}"; address="${rest##*@}"; address="${address%%/*}"
  export PGUSER="${rest%%:*}" PGHOST="${address%%:*}" PGPORT="${address##*:}" PGPASSWORD="$POSTGRES_PASSWORD"
  export PGDATABASE=postgres PGSSLMODE=require PGCONNECT_TIMEOUT=30
  exec "$PG_BIN/pg_dump" --format=custom --no-owner --no-privileges --schema=public --schema=auth --file="$TMP"
' > "$ROOT/last-run.log" 2>&1; then
  log "HATA: yedek alınamadı, ayrıntı: $ROOT/last-run.log"; exit 1
fi

# Boş ya da bozuk dosya yedek sayılmasın.
LISTING="$("$PG_BIN/pg_restore" --list "$TMP")"
for table in "public progress" "auth users" "auth identities"; do
  print -r -- "$LISTING" | grep -q "TABLE DATA $table " || { log "HATA: yedekte $table verisi yok"; exit 1; }
done
mv "$TMP" "$OUT"
log "tamam: ${OUT:t} ($(du -h "$OUT" | cut -f1 | tr -d ' '))"

find "$ROOT" -name 'jajji-*.dump' -mtime +28 -print0 | while IFS= read -r -d '' old; do
  rm -f -- "$old" && log "süresi doldu, silindi: ${old:t}"
done
