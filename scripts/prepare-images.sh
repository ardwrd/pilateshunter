#!/usr/bin/env bash
set -euo pipefail
# Asset-only recovery from the prior checked-in image archive. The SHA-derived
# filenames were independently matched to the embedded images in the new SVG.
# Do not extract any design JSON, runtime renderer or old code.
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
git show 42beb4d88ed45a98222e58b3f15691d89e60c20e:frontend-data-R02-image-fix.zip > "$tmp/images.zip"
mkdir -p public/images
for name in e5b9a573aa4313dd838d 24b0b61d4eaa2ccb8fac b60759514ad04f970287 e82d5097a50357d3cd4a 5cb110d78d3a582ee24a 989a05aaff62f9f10d57 062ef666d0066d62239c c909ea68e1d7da2de904 50e21d329fd9a0f0dace a064bbd4e309a0c0a9ae 7bf376f255172f378cb0 5cc26c79e51bf4cc9484 6d1bf4ac3c0957f88106; do
 unzip -p "$tmp/images.zip" "public/images/$name.webp" > "public/images/$name.webp"
 test -s "public/images/$name.webp"
done
