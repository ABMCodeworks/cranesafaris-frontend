#!/usr/bin/env bash
set -euo pipefail

image_root="${1:-public/images}"

while IFS= read -r -d '' source; do
  output="${source%.*}.webp"
  extension="${source##*.}"
  case "$extension" in
    png|PNG)
      magick "$source" -strip -define webp:lossless=true -define webp:method=6 "$output"
      ;;
    jpg|JPG|jpeg|JPEG)
      magick "$source" -auto-orient -resize '2400x2400>' -strip -quality 78 -define webp:method=6 "$output"
      ;;
  esac

  if [[ -s "$output" ]]; then
    rm "$source"
  else
    echo "Conversion failed: $source" >&2
    exit 1
  fi
done < <(find "$image_root" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' \) -print0)
