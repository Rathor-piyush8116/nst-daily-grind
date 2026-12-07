// ─── 2 ───

man rtag

mkdir -p labels/archive

tail -n 1 inbound/night.txt | rtag decode --flags - > labels/decoded.txt

rtag encode --v2 inbound/item.txt > labels/tag.txt

mv inbound/item.txt inbound/night.txt labels/archive

// ─── 6 ───
pwd