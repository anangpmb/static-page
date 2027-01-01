#!/bin/bash
set -Eeuo pipefail

# Finder starts .command files with a minimal PATH.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
repo_dir="$(cd "$(dirname "$0")" && pwd -P)"
source_url="https://github.com/anangpmb/China-Boy.git"
game_dir="$repo_dir/china-boy"
tmp_dir=""

finish() {
  status=$?
  trap - EXIT
  if [[ -n "$tmp_dir" ]]; then rm -rf "$tmp_dir"; fi
  if (( status != 0 )); then
    printf '\nGagal (kode %s). Periksa pesan di atas; jika push gagal, jalankan kembali file ini.\n' "$status"
  fi
  if [[ -t 0 ]]; then
    printf '\nTekan Enter untuk menutup jendela...'
    read -r _ || true
  fi
  exit "$status"
}
trap finish EXIT

for tool in git node npm rsync gh; do
  if ! command -v "$tool" >/dev/null 2>&1; then
    printf 'Program %s tidak ditemukan. Instal terlebih dahulu.\n' "$tool" >&2
    exit 1
  fi
done

cd "$repo_dir"
if [[ "$(git rev-parse --show-toplevel)" != "$repo_dir" ]] ||
   [[ "$(git branch --show-current)" != main ]]; then
  echo 'Buka file ini dari root repo static-page pada branch main.' >&2
  exit 1
fi
if [[ -n "$(git status --porcelain --untracked-files=no)" ]]; then
  echo 'Ada perubahan Git yang belum disimpan. Commit atau simpan perubahan tersebut sebelum melanjutkan.' >&2
  exit 1
fi
if [[ -n "$(git ls-files --others --directory --no-empty-directory -- china-boy/)" ]]; then
  echo 'Ada file lokal yang belum dilacak di china-boy/. Pindahkan atau commit file tersebut sebelum melanjutkan.' >&2
  exit 1
fi
if [[ -L "$game_dir" ]]; then
  echo 'china-boy/ tidak boleh berupa symbolic link.' >&2
  exit 1
fi

echo 'Memeriksa akses GitHub...'
gh auth status --hostname github.com
echo 'Menyelaraskan repo static-page...'
git pull --ff-only origin main

tmp_dir="$(mktemp -d "${TMPDIR:-/tmp}/china-boy-deploy.XXXXXX")"
echo 'Mengambil versi main terbaru dari repo China-Boy...'
git clone --depth 1 --branch main "$source_url" "$tmp_dir/source"
source_commit="$(git -C "$tmp_dir/source" rev-parse --short HEAD)"

echo 'Memasang dependensi, menjalankan tes, dan membangun game...'
cd "$tmp_dir/source"
npm ci
npm test
npm run build -- "$tmp_dir/build"
test -s "$tmp_dir/build/index.html"
test -s "$tmp_dir/build/js/app.js"

echo 'Menyalin hasil build...'
mkdir -p "$game_dir"
rsync -a --delete --exclude=meta.json "$tmp_dir/build/" "$game_dir/"
cd "$repo_dir"
git add -- china-boy/
if git diff --cached --quiet -- china-boy/; then
  echo 'Tidak ada perubahan game. Memastikan main sudah terkirim dan menjalankan ulang deployment...'
  git push origin main
  gh workflow run deploy-share-web.yml --repo anangpmb/static-page --ref main
else
  git commit -m "Update China-Boy game ($source_commit)" -- china-boy/
  git push origin main
fi

printf '\nDeployment dimulai. Periksa status di:\n%s\n\nGame: %s\n' \
  'https://github.com/anangpmb/static-page/actions/workflows/deploy-share-web.yml' \
  'https://anangpmb.github.io/static-page/china-boy/'
