#!/usr/bin/env bash
# Baixa as 10 imagens originais da pasta do Google Drive da usuária para
# public/imagens (qualidade máxima, sem placeholders).
#
# Uso: bash scripts/download-imagens.sh
set -euo pipefail

DEST="$(dirname "$0")/../public/imagens"
mkdir -p "$DEST"

fetch () {
  local id="$1" out="$2"
  echo "→ $out"
  curl -L --fail --silent --show-error \
    "https://drive.usercontent.google.com/download?id=${id}&export=download" \
    -o "$DEST/$out"
  echo "   $(wc -c < "$DEST/$out") bytes"
}

# ————— IMAGENS DA SIRIN —————
fetch 1sHhEU9Doqb83-koxe_biyqtON2Vw0dBm "elegancia-sob-a-chuva-noturna.png"
fetch 1_9mitNgu3EhzYD_kV6oWoW4gvkxtc_9k "mulher-contemplativa-janela-chuvosa.webp"

# ————— IMAGENS DOS AMBIENTES —————
fetch 1y1U_PX3uEGFsvZcEZjyJeFkJUCTW4GSl "lobby-luxuoso-golden-teak.png"
fetch 1GKXZFH1kbyP2jEbumxlrnatk_vHxx6u_ "corredor-hotel-templo-dourado.png"
fetch 1c-sB-NFa8pmoPet4648EduFgspmXca5u "corredor-vintage-livro-hospedes.png"
fetch 1BsMHqvxPfM9wTZ_uf8dYu5MQ6zdEMNAC "escritorio-executivo-dourado.png"
fetch 1Qklz2fIg-mJumUFJonrZudjV6hwP3YfZ "documentos-segredos-lamparina.png"
fetch 1V53dZjWEpQbiOggaGhRwGSiIi8HAjT4d "entrada-tropical-pos-chuva.webp"
fetch 1eajmpngOgxzGMTRs7s66HOmeBpWqjVVr "cha-elegante-orquideas-vermelhas.webp"

# ————— CAPA OFICIAL —————
fetch 1QAHZtGLdNqjGvH0WTcu4gprFGDdlReNb "capa-oficial.jpg"

echo "✔ 10 imagens em $DEST"
