#!/bin/sh
# Bundle small side views independently of WebP decoding and the 3D renderer.
set -eu
cd "$(dirname "$0")/.."
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT
for src in assets/kit??.webp; do
  convert "$src" -crop 896x504+1792+504 +repage -resize 320x180 -channel A -threshold 48% +channel "$temp/$(basename "$src" .webp).png"
done
montage "$temp"/kit??.png -tile 8x10 -geometry 320x180+0+0 -background none "$temp/profiles.png"
convert "$temp/profiles.png" +dither -colors 240 -strip PNG8:assets/profiles.png

# An emergency sprite set for a browser that cannot fetch or decode any WebP.
montage assets/compat-pilot00.webp assets/compat-pilot10.webp -tile 1x2 -background none -geometry 1120x560+0+0 "$temp/people.png"
montage assets/compat-hand00.webp assets/compat-hand10.webp assets/compat-hand20.webp -tile 1x3 -background none -geometry 640x360+0+0 "$temp/gloves.png"
convert "$temp/people.png" "$temp/gloves.png" -background none +append -channel A -threshold 48% +channel +dither -colors 220 -strip PNG8:assets/rescue.png
