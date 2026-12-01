/**
 * build-us-states-geo.ts — generates public/geo/usStates.json from us-atlas.
 *
 * us-atlas stores coordinates in Albers USA pixel space (975×610 viewport).
 * We rescale them to "fake" lon/lat so MapRenderer's Mercator projection
 * renders correctly with negligible distortion at these small degree values.
 *
 * Usage: npx tsx scripts/build-us-states-geo.ts
 */
import { feature } from 'topojson-client';
import * as fs from 'fs';
import * as path from 'path';

// FIPS code → { abbreviation, name }
const STATES: Record<string, { abbr: string; name: string }> = {
  '01': { abbr: 'AL', name: 'Alabama' },
  '02': { abbr: 'AK', name: 'Alaska' },
  '04': { abbr: 'AZ', name: 'Arizona' },
  '05': { abbr: 'AR', name: 'Arkansas' },
  '06': { abbr: 'CA', name: 'California' },
  '08': { abbr: 'CO', name: 'Colorado' },
  '09': { abbr: 'CT', name: 'Connecticut' },
  '10': { abbr: 'DE', name: 'Delaware' },
  '12': { abbr: 'FL', name: 'Florida' },
  '13': { abbr: 'GA', name: 'Georgia' },
  '15': { abbr: 'HI', name: 'Hawaii' },
  '16': { abbr: 'ID', name: 'Idaho' },
  '17': { abbr: 'IL', name: 'Illinois' },
  '18': { abbr: 'IN', name: 'Indiana' },
  '19': { abbr: 'IA', name: 'Iowa' },
  '20': { abbr: 'KS', name: 'Kansas' },
  '21': { abbr: 'KY', name: 'Kentucky' },
  '22': { abbr: 'LA', name: 'Louisiana' },
  '23': { abbr: 'ME', name: 'Maine' },
  '24': { abbr: 'MD', name: 'Maryland' },
  '25': { abbr: 'MA', name: 'Massachusetts' },
  '26': { abbr: 'MI', name: 'Michigan' },
  '27': { abbr: 'MN', name: 'Minnesota' },
  '28': { abbr: 'MS', name: 'Mississippi' },
  '29': { abbr: 'MO', name: 'Missouri' },
  '30': { abbr: 'MT', name: 'Montana' },
  '31': { abbr: 'NE', name: 'Nebraska' },
  '32': { abbr: 'NV', name: 'Nevada' },
  '33': { abbr: 'NH', name: 'New Hampshire' },
  '34': { abbr: 'NJ', name: 'New Jersey' },
  '35': { abbr: 'NM', name: 'New Mexico' },
  '36': { abbr: 'NY', name: 'New York' },
  '37': { abbr: 'NC', name: 'North Carolina' },
  '38': { abbr: 'ND', name: 'North Dakota' },
  '39': { abbr: 'OH', name: 'Ohio' },
  '40': { abbr: 'OK', name: 'Oklahoma' },
  '41': { abbr: 'OR', name: 'Oregon' },
  '42': { abbr: 'PA', name: 'Pennsylvania' },
  '44': { abbr: 'RI', name: 'Rhode Island' },
  '45': { abbr: 'SC', name: 'South Carolina' },
  '46': { abbr: 'SD', name: 'South Dakota' },
  '47': { abbr: 'TN', name: 'Tennessee' },
  '48': { abbr: 'TX', name: 'Texas' },
  '49': { abbr: 'UT', name: 'Utah' },
  '50': { abbr: 'VT', name: 'Vermont' },
  '51': { abbr: 'VA', name: 'Virginia' },
  '53': { abbr: 'WA', name: 'Washington' },
  '54': { abbr: 'WV', name: 'West Virginia' },
  '55': { abbr: 'WI', name: 'Wisconsin' },
  '56': { abbr: 'WY', name: 'Wyoming' },
};

// Rescale Albers USA pixel coords (975×610) to fake lon/lat (-100…100, -50…50).
// The Y axis is flipped because SVG Y increases downward but lat increases upward.
function scalePt([x, y]: number[]): number[] {
  return [
    (x / 975) * 200 - 100,
    50 - (y / 610) * 100,
  ];
}

function scaleRing(ring: number[][]): number[][] {
  return ring.map(scalePt);
}

async function main() {
  console.log('Fetching us-atlas states-10m topology…');
  const res = await fetch('https://cdn.jsdelivr.net/npm/us-atlas@3.0.1/states-10m.json');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const topology = await res.json() as any;

  const collection = feature(topology, topology.objects.states) as any;

  const features: any[] = [];
  for (const f of collection.features) {
    const fips = String(f.id).padStart(2, '0');
    const info = STATES[fips];
    if (!info) continue; // skip DC (11) and territories

    let geometry: any;
    if (f.geometry.type === 'Polygon') {
      geometry = {
        type: 'Polygon',
        coordinates: (f.geometry.coordinates as number[][][]).map(scaleRing),
      };
    } else {
      geometry = {
        type: 'MultiPolygon',
        coordinates: (f.geometry.coordinates as number[][][][]).map(
          (poly: number[][][]) => poly.map(scaleRing),
        ),
      };
    }

    features.push({
      type: 'Feature',
      id: info.abbr,
      properties: { name: info.name },
      geometry,
    });
  }

  const output = { type: 'FeatureCollection', features };
  const outPath = path.join(process.cwd(), 'public', 'geo', 'usStates.json');
  fs.writeFileSync(outPath, JSON.stringify(output));
  console.log(`Wrote ${features.length} states → ${outPath}`);
}

main().catch(err => { console.error(err); process.exit(1); });
