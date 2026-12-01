/**
 * build-geo.ts — run once to generate per-continent GeoJSON files from world-atlas.
 * Output: public/geo/{africa,asia,northAmerica,southAmerica,oceania}.json
 * Each feature gets id = ISO alpha-3 code for matching with quiz answers.
 *
 * Usage: npx tsx scripts/build-geo.ts
 */
import { feature } from 'topojson-client';
import * as fs from 'fs';
import * as path from 'path';

// ISO 3166-1 numeric → { alpha3, name, continent }
// 'europe' is intentionally omitted — that continent is handled by local polygon data
const COUNTRIES: Record<string, { alpha3: string; name: string; continent: string }> = {
  // ── Africa ──────────────────────────────────────────────────────────────
  '12':  { alpha3: 'DZA', name: 'Algeria',                  continent: 'africa' },
  '24':  { alpha3: 'AGO', name: 'Angola',                   continent: 'africa' },
  '204': { alpha3: 'BEN', name: 'Benin',                    continent: 'africa' },
  '72':  { alpha3: 'BWA', name: 'Botswana',                 continent: 'africa' },
  '854': { alpha3: 'BFA', name: 'Burkina Faso',             continent: 'africa' },
  '108': { alpha3: 'BDI', name: 'Burundi',                  continent: 'africa' },
  '120': { alpha3: 'CMR', name: 'Cameroon',                 continent: 'africa' },
  '132': { alpha3: 'CPV', name: 'Cape Verde',               continent: 'africa' },
  '140': { alpha3: 'CAF', name: 'Central African Republic', continent: 'africa' },
  '148': { alpha3: 'TCD', name: 'Chad',                     continent: 'africa' },
  '174': { alpha3: 'COM', name: 'Comoros',                  continent: 'africa' },
  '178': { alpha3: 'COG', name: 'Republic of the Congo',    continent: 'africa' },
  '180': { alpha3: 'COD', name: 'DR Congo',                 continent: 'africa' },
  '384': { alpha3: 'CIV', name: "Cote d'Ivoire",            continent: 'africa' },
  '262': { alpha3: 'DJI', name: 'Djibouti',                 continent: 'africa' },
  '818': { alpha3: 'EGY', name: 'Egypt',                    continent: 'africa' },
  '226': { alpha3: 'GNQ', name: 'Equatorial Guinea',        continent: 'africa' },
  '232': { alpha3: 'ERI', name: 'Eritrea',                  continent: 'africa' },
  '748': { alpha3: 'SWZ', name: 'Eswatini',                 continent: 'africa' },
  '231': { alpha3: 'ETH', name: 'Ethiopia',                 continent: 'africa' },
  '266': { alpha3: 'GAB', name: 'Gabon',                    continent: 'africa' },
  '270': { alpha3: 'GMB', name: 'Gambia',                   continent: 'africa' },
  '288': { alpha3: 'GHA', name: 'Ghana',                    continent: 'africa' },
  '324': { alpha3: 'GIN', name: 'Guinea',                   continent: 'africa' },
  '624': { alpha3: 'GNB', name: 'Guinea-Bissau',            continent: 'africa' },
  '404': { alpha3: 'KEN', name: 'Kenya',                    continent: 'africa' },
  '426': { alpha3: 'LSO', name: 'Lesotho',                  continent: 'africa' },
  '430': { alpha3: 'LBR', name: 'Liberia',                  continent: 'africa' },
  '434': { alpha3: 'LBY', name: 'Libya',                    continent: 'africa' },
  '450': { alpha3: 'MDG', name: 'Madagascar',               continent: 'africa' },
  '454': { alpha3: 'MWI', name: 'Malawi',                   continent: 'africa' },
  '466': { alpha3: 'MLI', name: 'Mali',                     continent: 'africa' },
  '478': { alpha3: 'MRT', name: 'Mauritania',               continent: 'africa' },
  '480': { alpha3: 'MUS', name: 'Mauritius',                continent: 'africa' },
  '504': { alpha3: 'MAR', name: 'Morocco',                  continent: 'africa' },
  '508': { alpha3: 'MOZ', name: 'Mozambique',               continent: 'africa' },
  '516': { alpha3: 'NAM', name: 'Namibia',                  continent: 'africa' },
  '562': { alpha3: 'NER', name: 'Niger',                    continent: 'africa' },
  '566': { alpha3: 'NGA', name: 'Nigeria',                  continent: 'africa' },
  '646': { alpha3: 'RWA', name: 'Rwanda',                   continent: 'africa' },
  '678': { alpha3: 'STP', name: 'Sao Tome and Principe',    continent: 'africa' },
  '686': { alpha3: 'SEN', name: 'Senegal',                  continent: 'africa' },
  '694': { alpha3: 'SLE', name: 'Sierra Leone',             continent: 'africa' },
  '706': { alpha3: 'SOM', name: 'Somalia',                  continent: 'africa' },
  '710': { alpha3: 'ZAF', name: 'South Africa',             continent: 'africa' },
  '728': { alpha3: 'SSD', name: 'South Sudan',              continent: 'africa' },
  '729': { alpha3: 'SDN', name: 'Sudan',                    continent: 'africa' },
  '834': { alpha3: 'TZA', name: 'Tanzania',                 continent: 'africa' },
  '768': { alpha3: 'TGO', name: 'Togo',                     continent: 'africa' },
  '788': { alpha3: 'TUN', name: 'Tunisia',                  continent: 'africa' },
  '800': { alpha3: 'UGA', name: 'Uganda',                   continent: 'africa' },
  '894': { alpha3: 'ZMB', name: 'Zambia',                   continent: 'africa' },
  '716': { alpha3: 'ZWE', name: 'Zimbabwe',                 continent: 'africa' },

  // ── Asia ────────────────────────────────────────────────────────────────
  '4':   { alpha3: 'AFG', name: 'Afghanistan',              continent: 'asia' },
  '51':  { alpha3: 'ARM', name: 'Armenia',                  continent: 'asia' },
  '31':  { alpha3: 'AZE', name: 'Azerbaijan',               continent: 'asia' },
  '48':  { alpha3: 'BHR', name: 'Bahrain',                  continent: 'asia' },
  '50':  { alpha3: 'BGD', name: 'Bangladesh',               continent: 'asia' },
  '64':  { alpha3: 'BTN', name: 'Bhutan',                   continent: 'asia' },
  '96':  { alpha3: 'BRN', name: 'Brunei',                   continent: 'asia' },
  '116': { alpha3: 'KHM', name: 'Cambodia',                 continent: 'asia' },
  '156': { alpha3: 'CHN', name: 'China',                    continent: 'asia' },
  '268': { alpha3: 'GEO', name: 'Georgia',                  continent: 'asia' },
  '356': { alpha3: 'IND', name: 'India',                    continent: 'asia' },
  '360': { alpha3: 'IDN', name: 'Indonesia',                continent: 'asia' },
  '364': { alpha3: 'IRN', name: 'Iran',                     continent: 'asia' },
  '368': { alpha3: 'IRQ', name: 'Iraq',                     continent: 'asia' },
  '376': { alpha3: 'ISR', name: 'Israel',                   continent: 'asia' },
  '392': { alpha3: 'JPN', name: 'Japan',                    continent: 'asia' },
  '400': { alpha3: 'JOR', name: 'Jordan',                   continent: 'asia' },
  '398': { alpha3: 'KAZ', name: 'Kazakhstan',               continent: 'asia' },
  '414': { alpha3: 'KWT', name: 'Kuwait',                   continent: 'asia' },
  '417': { alpha3: 'KGZ', name: 'Kyrgyzstan',               continent: 'asia' },
  '418': { alpha3: 'LAO', name: 'Laos',                     continent: 'asia' },
  '422': { alpha3: 'LBN', name: 'Lebanon',                  continent: 'asia' },
  '458': { alpha3: 'MYS', name: 'Malaysia',                 continent: 'asia' },
  '462': { alpha3: 'MDV', name: 'Maldives',                 continent: 'asia' },
  '496': { alpha3: 'MNG', name: 'Mongolia',                 continent: 'asia' },
  '104': { alpha3: 'MMR', name: 'Myanmar',                  continent: 'asia' },
  '524': { alpha3: 'NPL', name: 'Nepal',                    continent: 'asia' },
  '408': { alpha3: 'PRK', name: 'North Korea',              continent: 'asia' },
  '512': { alpha3: 'OMN', name: 'Oman',                     continent: 'asia' },
  '586': { alpha3: 'PAK', name: 'Pakistan',                 continent: 'asia' },
  '275': { alpha3: 'PSE', name: 'Palestine',                continent: 'asia' },
  '608': { alpha3: 'PHL', name: 'Philippines',              continent: 'asia' },
  '634': { alpha3: 'QAT', name: 'Qatar',                    continent: 'asia' },
  '682': { alpha3: 'SAU', name: 'Saudi Arabia',             continent: 'asia' },
  '702': { alpha3: 'SGP', name: 'Singapore',                continent: 'asia' },
  '410': { alpha3: 'KOR', name: 'South Korea',              continent: 'asia' },
  '144': { alpha3: 'LKA', name: 'Sri Lanka',                continent: 'asia' },
  '760': { alpha3: 'SYR', name: 'Syria',                    continent: 'asia' },
  '762': { alpha3: 'TJK', name: 'Tajikistan',               continent: 'asia' },
  '626': { alpha3: 'TLS', name: 'Timor-Leste',              continent: 'asia' },
  '764': { alpha3: 'THA', name: 'Thailand',                 continent: 'asia' },
  '792': { alpha3: 'TUR', name: 'Turkey',                   continent: 'asia' },
  '795': { alpha3: 'TKM', name: 'Turkmenistan',             continent: 'asia' },
  '784': { alpha3: 'ARE', name: 'United Arab Emirates',     continent: 'asia' },
  '860': { alpha3: 'UZB', name: 'Uzbekistan',               continent: 'asia' },
  '704': { alpha3: 'VNM', name: 'Vietnam',                  continent: 'asia' },
  '887': { alpha3: 'YEM', name: 'Yemen',                    continent: 'asia' },

  // ── North America ────────────────────────────────────────────────────────
  '28':  { alpha3: 'ATG', name: 'Antigua and Barbuda',      continent: 'northAmerica' },
  '44':  { alpha3: 'BHS', name: 'Bahamas',                  continent: 'northAmerica' },
  '52':  { alpha3: 'BRB', name: 'Barbados',                 continent: 'northAmerica' },
  '84':  { alpha3: 'BLZ', name: 'Belize',                   continent: 'northAmerica' },
  '124': { alpha3: 'CAN', name: 'Canada',                   continent: 'northAmerica' },
  '188': { alpha3: 'CRI', name: 'Costa Rica',               continent: 'northAmerica' },
  '192': { alpha3: 'CUB', name: 'Cuba',                     continent: 'northAmerica' },
  '212': { alpha3: 'DMA', name: 'Dominica',                 continent: 'northAmerica' },
  '214': { alpha3: 'DOM', name: 'Dominican Republic',       continent: 'northAmerica' },
  '222': { alpha3: 'SLV', name: 'El Salvador',              continent: 'northAmerica' },
  '308': { alpha3: 'GRD', name: 'Grenada',                  continent: 'northAmerica' },
  '320': { alpha3: 'GTM', name: 'Guatemala',                continent: 'northAmerica' },
  '332': { alpha3: 'HTI', name: 'Haiti',                    continent: 'northAmerica' },
  '340': { alpha3: 'HND', name: 'Honduras',                 continent: 'northAmerica' },
  '388': { alpha3: 'JAM', name: 'Jamaica',                  continent: 'northAmerica' },
  '484': { alpha3: 'MEX', name: 'Mexico',                   continent: 'northAmerica' },
  '558': { alpha3: 'NIC', name: 'Nicaragua',                continent: 'northAmerica' },
  '591': { alpha3: 'PAN', name: 'Panama',                   continent: 'northAmerica' },
  '659': { alpha3: 'KNA', name: 'Saint Kitts and Nevis',    continent: 'northAmerica' },
  '662': { alpha3: 'LCA', name: 'Saint Lucia',              continent: 'northAmerica' },
  '670': { alpha3: 'VCT', name: 'Saint Vincent',            continent: 'northAmerica' },
  '780': { alpha3: 'TTO', name: 'Trinidad and Tobago',      continent: 'northAmerica' },
  '840': { alpha3: 'USA', name: 'United States',            continent: 'northAmerica' },

  // ── South America ────────────────────────────────────────────────────────
  '32':  { alpha3: 'ARG', name: 'Argentina',                continent: 'southAmerica' },
  '68':  { alpha3: 'BOL', name: 'Bolivia',                  continent: 'southAmerica' },
  '76':  { alpha3: 'BRA', name: 'Brazil',                   continent: 'southAmerica' },
  '152': { alpha3: 'CHL', name: 'Chile',                    continent: 'southAmerica' },
  '170': { alpha3: 'COL', name: 'Colombia',                 continent: 'southAmerica' },
  '218': { alpha3: 'ECU', name: 'Ecuador',                  continent: 'southAmerica' },
  '328': { alpha3: 'GUY', name: 'Guyana',                   continent: 'southAmerica' },
  '600': { alpha3: 'PRY', name: 'Paraguay',                 continent: 'southAmerica' },
  '604': { alpha3: 'PER', name: 'Peru',                     continent: 'southAmerica' },
  '740': { alpha3: 'SUR', name: 'Suriname',                 continent: 'southAmerica' },
  '858': { alpha3: 'URY', name: 'Uruguay',                  continent: 'southAmerica' },
  '862': { alpha3: 'VEN', name: 'Venezuela',                continent: 'southAmerica' },

  // ── Oceania ──────────────────────────────────────────────────────────────
  '36':  { alpha3: 'AUS', name: 'Australia',                continent: 'oceania' },
  '242': { alpha3: 'FJI', name: 'Fiji',                     continent: 'oceania' },
  '296': { alpha3: 'KIR', name: 'Kiribati',                 continent: 'oceania' },
  '584': { alpha3: 'MHL', name: 'Marshall Islands',         continent: 'oceania' },
  '583': { alpha3: 'FSM', name: 'Micronesia',               continent: 'oceania' },
  '520': { alpha3: 'NRU', name: 'Nauru',                    continent: 'oceania' },
  '554': { alpha3: 'NZL', name: 'New Zealand',              continent: 'oceania' },
  '585': { alpha3: 'PLW', name: 'Palau',                    continent: 'oceania' },
  '598': { alpha3: 'PNG', name: 'Papua New Guinea',         continent: 'oceania' },
  '882': { alpha3: 'WSM', name: 'Samoa',                    continent: 'oceania' },
  '90':  { alpha3: 'SLB', name: 'Solomon Islands',          continent: 'oceania' },
  '776': { alpha3: 'TON', name: 'Tonga',                    continent: 'oceania' },
  '798': { alpha3: 'TUV', name: 'Tuvalu',                   continent: 'oceania' },
  '548': { alpha3: 'VUT', name: 'Vanuatu',                  continent: 'oceania' },
};

type ContinentKey = 'africa' | 'asia' | 'northAmerica' | 'southAmerica' | 'oceania';

const CONTINENT_NAMES: Record<ContinentKey, string> = {
  africa: 'Africa',
  asia: 'Asia',
  northAmerica: 'North America',
  southAmerica: 'South America',
  oceania: 'Oceania',
};

async function main() {
  console.log('Fetching world-atlas 110m topology…');
  const res = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json');
  if (!res.ok) throw new Error(`Failed to fetch world-atlas: ${res.status}`);
  const topology = await res.json() as any;

  console.log('Converting to GeoJSON…');
  const collection = feature(topology, topology.objects.countries) as any;

  // Group features by continent
  const groups: Record<ContinentKey, any[]> = {
    africa: [], asia: [], northAmerica: [], southAmerica: [], oceania: [],
  };

  let mapped = 0;
  for (const f of collection.features) {
    // world-atlas stores IDs as zero-padded strings ('032', '076', etc.)
    // Normalise to unpadded string to match our COUNTRIES keys
    const rawId = String(f.id);
    const normalId = String(parseInt(rawId, 10));
    const info = COUNTRIES[rawId] ?? COUNTRIES[normalId];
    if (!info) continue;
    const continent = info.continent as ContinentKey;
    if (!groups[continent]) continue;
    groups[continent].push({
      type: 'Feature',
      id: info.alpha3,
      properties: { name: info.name },
      geometry: f.geometry,
    });
    mapped++;
  }

  console.log(`Mapped ${mapped} / ${Object.keys(COUNTRIES).length} countries`);

  // Write per-continent GeoJSON files
  const geoDir = path.join(process.cwd(), 'public', 'geo');
  fs.mkdirSync(geoDir, { recursive: true });

  for (const [key, features] of Object.entries(groups) as [ContinentKey, any[]][]) {
    const outPath = path.join(geoDir, `${key}.json`);
    fs.writeFileSync(outPath, JSON.stringify({ type: 'FeatureCollection', features }));
    const kb = Math.round(fs.statSync(outPath).size / 1024);
    console.log(`  ${CONTINENT_NAMES[key]}: ${features.length} countries → ${key}.json (${kb} KB)`);
  }

  console.log('\nDone. Add "build-geo" to your build pipeline to keep geo data up to date.');
}

main().catch((err) => { console.error(err); process.exit(1); });
