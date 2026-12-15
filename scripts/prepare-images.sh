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

# M02 mobile source photo hashes. The prior archive may not contain the
# separately exported mobile crop. Keep the desktop photo as a safe fallback;
# explicit warning means exact mobile imagery still requires asset transfer.
while read -r mobile desktop; do
 if unzip -p "$tmp/images.zip" "public/images/$mobile.webp" > "public/images/$mobile.webp" 2>/dev/null && test -s "public/images/$mobile.webp"; then
  echo "M02 source photo found: $mobile"
 else
  cp "public/images/$desktop.webp" "public/images/$mobile.webp"
  echo "::warning::M02 mobile source photo $mobile missing; temporary desktop photo $desktop used"
 fi
done <<'MOBILE_PHOTOS'
8eb5630da6e1cf3abf83 b60759514ad04f970287
f42d4ae87a16c188cedb e82d5097a50357d3cd4a
ce98b497450bd9313621 5cb110d78d3a582ee24a
3b4d7d3b669f9a466f17 989a05aaff62f9f10d57
15c5b6f4fb6cb11067dd 062ef666d0066d62239c
092045ccef6c36f8d1d3 c909ea68e1d7da2de904
5313eca7245d87e0facc 50e21d329fd9a0f0dace
fbc1cd867879274c316b 7bf376f255172f378cb0
MOBILE_PHOTOS

# M04: mobile academy assets, source SHA-256 prefixes. Keep explicit fallback warning.
while read -r mobile desktop; do
 if unzip -p "$tmp/images.zip" "public/images/$mobile.webp" > "public/images/$mobile.webp" 2>/dev/null && test -s "public/images/$mobile.webp"; then
  echo "M04 source photo found: $mobile"
 else
  cp "public/images/$desktop.webp" "public/images/$mobile.webp"
  echo "::warning::M04 mobile source photo $mobile missing; temporary desktop photo $desktop used"
 fi
done <<'M04_PHOTOS'
0c9c7c6e15e9ad7abb1f 1a9e08c05cc09ddbfb8a
39d5d55764b34d7df069 1a9e08c05cc09ddbfb8a
28855a24f83465f76aeb 8d2d4d7bafc310056255
31267db8a70667db4734 8d2d4d7bafc310056255
50a497e468263ba18543 f8e14104566ec9e70f82
4deae435b99782aaebf7 6976877c47de7569508e
226225ce89c6f94d8f33 6973799d49dca06f7b89
315ba12fb64029534a3d 9167d103b8400c084488
M04_PHOTOS

# M10 mobile directory photos matched to original SVG SHA-256 prefixes.
while read -r mobile desktop; do
 if unzip -p "$tmp/images.zip" "public/images/$mobile.webp" > "public/images/$mobile.webp" 2>/dev/null && test -s "public/images/$mobile.webp"; then
  echo "M10 source photo found: $mobile"
 else
  cp "public/images/$desktop.webp" "public/images/$mobile.webp"
  echo "::warning::M10 mobile source photo $mobile missing; temporary desktop photo $desktop used"
 fi
done <<'M10_PHOTOS'
a365560eb8417d506371 61331f417c0dede90bec
73f520e4198465920f98 bb77d349dc83a3b30943
59557ca66334f12e6891 b74b74674a82e0509924
75ae97be0a4d192f6b78 eed683becfe33637f21d
334bfc203eb8439e4605 2772e11a15d517e8728c
6ce18337cb39fc7b398a 6b9a2ff490ab144f513c
4793326bab500104dae8 199130e727a6f51f7ade
c845f7556bb83be8a5ff 72d5ea12c06103bb55e8
95a509e97a0cfb5e0ce6 73c8a32f75ef46ca2230
c0d3823053b076835178 057f4b77aab9335a53da
390ae347b128d2b800a2 a04fc1676c40d38a4ea2
407815595d6cd80614c0 933eb0938a51cc6c9218
14c584b00fe2035a72b0 e5066ee7d2a3c102139a
23a9cbc7125cc6ca8e9a 1730dff4bd07b92cceaf
d202e69cd298f468985f 88f9558b37da8cfe3353
0a4baf6406ae7579c44f 4ff4fbdd935d08b3155f
3f84052531624e10d188 632f37cd046337d119ab
b410be6e4af8980e0655 4bfd4ffa94e574f5dd2e
12bca831669c78bb3f4b c5f0c9e010f6dfd9341a
5bb7e6eb17d1c2ebacf8 d50a6fe904e7f1c59705
a05a46fbee7546effae3 fd106be76db60dcfd740
2b4cd72e30d85913daf0 b4cde1da1bb777390b0b
d71c85668025718fed8f 9b66d443dc5cfa9770e1
M10_PHOTOS

# R04 approved V06 authentication photo; recover only the exact source ID.
if unzip -p "$tmp/images.zip" "public/images/0beb0657154101484a0f.webp" > "public/images/0beb0657154101484a0f.webp" 2>/dev/null && test -s "public/images/0beb0657154101484a0f.webp"; then
 echo "R04 authentication source photo found: 0beb0657154101484a0f"
else
 rm -f public/images/0beb0657154101484a0f.webp
 echo "::warning::R04 authentication exact image unavailable in historical archive; native layout shows neutral panel, visual audit remains blocked"
fi
