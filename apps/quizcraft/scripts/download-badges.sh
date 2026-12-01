#!/bin/bash
# Download EFL club badge PNGs from thesportsdb.com
# Stores them at /images/badges/{id}.png
# Safe to re-run — skips existing files.
set -euo pipefail

DEST=/var/www/quizcraft/images/badges
mkdir -p "$DEST"
OK=0; FAIL=0; SKIP=0

# Query thesportsdb API for a team badge and download it
dl_badge() {
  local id="$1" team="$2"
  local dest="$DEST/${id}.png"
  if [ -f "$dest" ]; then SKIP=$((SKIP+1)); return; fi

  local encoded
  encoded=$(python3 -c "import urllib.parse,sys; print(urllib.parse.quote(sys.argv[1]))" "$team")
  local url
  url=$(curl -s --max-time 15 "https://www.thesportsdb.com/api/v1/json/3/searchteams.php?t=${encoded}" \
    | python3 -c "import json,sys; d=json.load(sys.stdin); t=d.get('teams'); print(t[0].get('strBadge','') if t else '')" 2>/dev/null || echo "")

  if [ -z "$url" ]; then
    FAIL=$((FAIL+1)); echo "NOMATCH  $team ($id)"
    return
  fi

  if curl -L -s --max-time 30 -A "Mozilla/5.0 (compatible; QuizCraft/1.0)" -o "$dest" "$url"; then
    OK=$((OK+1)); echo "OK  $team"
  else
    FAIL=$((FAIL+1)); echo "ERR $team"
    rm -f "$dest"
  fi
}

echo "=== EFL Championship ==="
dl_badge "champ-burnley"     "Burnley"
dl_badge "champ-leeds"       "Leeds United"
dl_badge "champ-sunderland"  "Sunderland"
dl_badge "champ-norwich"     "Norwich City"
dl_badge "champ-sheffield-u" "Sheffield United"
dl_badge "champ-watford"     "Watford"
dl_badge "champ-west-brom"   "West Bromwich Albion"
dl_badge "champ-derby"       "Derby County"
dl_badge "champ-hull"        "Hull City"
dl_badge "champ-millwall"    "Millwall"
dl_badge "champ-swansea"     "Swansea City"
dl_badge "champ-boro"        "Middlesbrough"
dl_badge "champ-cardiff"     "Cardiff City"
dl_badge "champ-coventry"    "Coventry City"
dl_badge "champ-luton"       "Luton Town"
dl_badge "champ-oxford"      "Oxford United"
dl_badge "champ-plymouth"    "Plymouth Argyle"
dl_badge "champ-pompey"      "Portsmouth"
dl_badge "champ-pne"         "Preston North End"
dl_badge "champ-qpr"         "Queens Park Rangers"
dl_badge "champ-sheffield-w" "Sheffield Wednesday"
dl_badge "champ-stoke"       "Stoke City"
dl_badge "champ-blackburn"   "Blackburn Rovers"
dl_badge "champ-bristol-c"   "Bristol City"

echo "=== EFL League One ==="
dl_badge "l1-barnsley"       "Barnsley"
dl_badge "l1-birmingham"     "Birmingham City"
dl_badge "l1-bolton"         "Bolton Wanderers"
dl_badge "l1-charlton"       "Charlton Athletic"
dl_badge "l1-huddersfield"   "Huddersfield Town"
dl_badge "l1-peterborough"   "Peterborough United"
dl_badge "l1-reading"        "Reading"
dl_badge "l1-rotherham"      "Rotherham United"
dl_badge "l1-wigan"          "Wigan Athletic"
dl_badge "l1-wrexham"        "Wrexham AFC"
dl_badge "l1-wycombe"        "Wycombe Wanderers"
dl_badge "l1-leyton-orient"  "Leyton Orient"
dl_badge "l1-blackpool"      "Blackpool"
dl_badge "l1-cambridge"      "Cambridge United"
dl_badge "l1-exeter"         "Exeter City"
dl_badge "l1-lincoln"        "Lincoln City"
dl_badge "l1-northampton"    "Northampton Town"
dl_badge "l1-shrewsbury"     "Shrewsbury Town"
dl_badge "l1-stevenage"      "Stevenage"
dl_badge "l1-stockport"      "Stockport County"
dl_badge "l1-burton"         "Burton Albion"
dl_badge "l1-crawley"        "Crawley Town"
dl_badge "l1-bristol-r"      "Bristol Rovers"
dl_badge "l1-fleetwood"      "Fleetwood Town"

echo "=== EFL League Two ==="
dl_badge "l2-notts-county"   "Notts County"
dl_badge "l2-grimsby"        "Grimsby Town"
dl_badge "l2-bradford"       "Bradford City"
dl_badge "l2-doncaster"      "Doncaster Rovers"
dl_badge "l2-swindon"        "Swindon Town"
dl_badge "l2-walsall"        "Walsall"
dl_badge "l2-colchester"     "Colchester United"
dl_badge "l2-crewe"          "Crewe Alexandra"
dl_badge "l2-tranmere"       "Tranmere Rovers"
dl_badge "l2-gillingham"     "Gillingham"
dl_badge "l2-salford"        "Salford City"
dl_badge "l2-newport"        "Newport County"
dl_badge "l2-mk-dons"        "MK Dons"
dl_badge "l2-morecambe"      "Morecambe"
dl_badge "l2-port-vale"      "Port Vale"
dl_badge "l2-afc-wimbledon"  "AFC Wimbledon"
dl_badge "l2-accrington"     "Accrington Stanley"
dl_badge "l2-barrow"         "Barrow AFC"
dl_badge "l2-bromley"        "Bromley FC"
dl_badge "l2-carlisle"       "Carlisle United"
dl_badge "l2-cheltenham"     "Cheltenham Town"
dl_badge "l2-chesterfield"   "Chesterfield"
dl_badge "l2-forest-green"   "Forest Green Rovers"
dl_badge "l2-harrogate"      "Harrogate Town"

echo ""
echo "Done: $OK downloaded, $FAIL failed, $SKIP skipped"
