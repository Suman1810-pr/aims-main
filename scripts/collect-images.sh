#!/bin/bash
# Collect images for AIMS Group website. Sequential to avoid 429.
set -u
mkdir -p /tmp/aims-img
cd /tmp/aims-img

declare -A QUERIES=(
  [hero]="yellow construction excavator working on job site at golden hour"
  [komatsu]="Komatsu heavy hydraulic excavator on construction site"
  [propel]="stone crushing and screening plant with conveyor belts"
  [lubricants]="industrial lubricant oil drums warehouse"
  [tyres]="heavy equipment OTR tyre on mining dump truck"
  [ev]="modern electric three wheeler cargo vehicle India"
  [lt]="yellow wheel loader construction equipment India"
  [service]="mechanic servicing heavy equipment engine with tools"
  [industries]="aerial view of large infrastructure construction highway project"
  [mining]="open pit mine quarry dump trucks heavy machinery aerial"
  [team]="professional engineers team hard hats reviewing plans construction site"
  [gujarat]="Ahmedabad Gujarat India industrial business district skyline"
  [crushing]="jaw crusher machine in quarry with rocks"
  [fleet]="fleet of yellow construction trucks lined up"
  [factory]="cement factory industrial heavy machinery"
  [technician]="field service technician inspecting excavator hydraulic"
)

for name in hero komatsu propel lubricants tyres ev lt service industries mining team gujarat crushing fleet factory technician; do
  if [ -f "${name}.json" ] && grep -q '"original_url"' "${name}.json" 2>/dev/null; then
    echo "✓ ${name} cached"
    continue
  fi
  query="${QUERIES[$name]}"
  echo "→ ${name}: ${query}"
  z-ai image-search -q "$query" -c 3 --gl us --no-rank 2>/dev/null > "${name}.json"
  sleep 3
done

echo ""
echo "=== RESULTS ==="
for name in hero komatsu propel lubricants tyres ev lt service industries mining team gujarat crushing fleet factory technician; do
  echo ""
  echo "## ${name}"
  grep -oE '"original_url": "[^"]+"' "${name}.json" 2>/dev/null | head -3 | sed 's/"original_url"://; s/"//g; s/^ *//'
done
