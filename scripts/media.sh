#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
mkdir -p public/media
for width in 360 640 900; do
  magick assets/snapgram.io_v27wyt5jjs0z.jpg -auto-orient -strip -resize "${width}x" -quality 84 "public/media/hero-${width}.webp"
done
for width in 320 600; do
  magick assets/snapgram.io_s9jeq34gn3ny.jpg -auto-orient -strip -resize "${width}x" -quality 82 "public/media/guarda-roupa-${width}.webp"
done
for width in 280 360; do
  magick assets/snapgram.io_zyf8wogs40ig.jpg -crop 364x516+171+178 +repage -strip -resize "${width}x" -quality 85 "public/media/tuany-${width}.webp"
done
magick assets/snapgram.io_fexwc0w7qboh.jpg -crop 240x309+101+378 +repage -strip -quality 87 public/media/batom-vinho.webp
magick assets/snapgram.io_fexwc0w7qboh.jpg -crop 240x309+193+751 +repage -strip -quality 87 public/media/batom-coral.webp
magick assets/snapgram.io_y8xrqqoda1i2.jpg -crop 1126x213+0+913 +repage -strip -quality 78 public/media/cetim.webp
magick -size 1200x630 canvas:'#650b10' \( assets/snapgram.io_v27wyt5jjs0z.jpg -resize 630x630 \) -gravity east -composite \
  -gravity northwest -stroke '#bc8d46' -strokewidth 1 -draw 'line 56,83 145,83' -stroke none \
  -font "$(fc-match Montserrat -f '%{file}')" -fill '#e5c38e' -pointsize 16 -annotate +56+113 'COLORAÇÃO PESSOAL  ·  PORTEIRINHA – MG' \
  -font "$(fc-match 'Liberation Serif:style=Italic' -f '%{file}')" -fill '#fff5e9' -pointsize 63 -annotate +56+179 $'Descubra as cores\nque realçam a\nsua beleza.' \
  -font "$(fc-match Montserrat -f '%{file}')" -pointsize 20 -annotate +56+515 'TUANY MARQUES MIRANDA' -strip -quality 88 public/media/social.jpg
