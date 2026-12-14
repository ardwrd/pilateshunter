#!/usr/bin/env bash
set -euo pipefail
# Asset-only recovery from the prior checked-in image archive. The SHA-derived
# filenames were independently matched to the embedded images in the new SVG.
# Do not extract any design JSON, runtime renderer or old code.
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
git show 42beb4d88ed45a98222e58b3f15691d89e60c20e:frontend-data-R02-image-fix.zip > "$tmp/images.zip"
mkdir -p public/images
for name in e5b9a573aa4313dd838d 24b0b61d4eaa2ccb8fac b60759514ad04f970287 e82d5097a50357d3cd4a 5cb110d78d3a582ee24a 989a05aaff62f9f10d57 062ef666d0066d62239c c909ea68e1d7da2de904 50e21d329fd9a0f0dace a064bbd4e309a0c0a9ae 7bf376f255172f378cb0 5cc26c79e51bf4cc9484 6d1bf4ac3c0957f88106 bb77d349dc83a3b30943 b74b74674a82e0509924 eed683becfe33637f21d 2772e11a15d517e8728c 61331f417c0dede90bec 6b9a2ff490ab144f513c 199130e727a6f51f7ade 72d5ea12c06103bb55e8 73c8a32f75ef46ca2230 057f4b77aab9335a53da a04fc1676c40d38a4ea2 933eb0938a51cc6c9218 e5066ee7d2a3c102139a 1730dff4bd07b92cceaf 88f9558b37da8cfe3353 4ff4fbdd935d08b3155f 632f37cd046337d119ab 4bfd4ffa94e574f5dd2e c5f0c9e010f6dfd9341a d50a6fe904e7f1c59705 fd106be76db60dcfd740 b4cde1da1bb777390b0b 9b66d443dc5cfa9770e1 1a9e08c05cc09ddbfb8a 998ee3f85db72a8f044c 890d6c8b3ab5f58b4369 8d2d4d7bafc310056255 f8e14104566ec9e70f82 6976877c47de7569508e 6973799d49dca06f7b89 9167d103b8400c084488 ed0a33e5ce6bf67ff0cb 4ea51bb2c600935e52f0 eba825e3ed9b1e8b538b; do
 unzip -p "$tmp/images.zip" "public/images/$name.webp" > "public/images/$name.webp"
 test -s "public/images/$name.webp"
done
