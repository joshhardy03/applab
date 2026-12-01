import React, { useEffect, useMemo, useState } from 'react';
import { View, ActivityIndicator, StyleSheet, type LayoutChangeEvent } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import type { RendererProps } from './types';
import { getGeo, type GeoCollection, type GeoFeature } from '../../core/samples/worldMapGeo';
import { theme } from '../theme';

interface MapLayout { regionId: string }

// ── Projection ──────────────────────────────────────────────────────────────

function mercY(lat: number): number {
  const phi = (lat * Math.PI) / 180;
  return Math.log(Math.tan(Math.PI / 4 + phi / 2));
}

interface Proj {
  lonMin: number; lonRange: number;
  mYMin: number; mYRange: number;
}

function allRings(f: GeoFeature): number[][][] {
  if (f.geometry.type === 'MultiPolygon') {
    return (f.geometry.coordinates as unknown as number[][][][]).flat(1);
  }
  return f.geometry.coordinates as unknown as number[][][];
}

function buildProjection(geo: GeoCollection): Proj {
  let lonMin = Infinity, lonMax = -Infinity;
  let latMin = Infinity, latMax = -Infinity;
  for (const f of geo.features) {
    for (const ring of allRings(f)) {
      for (const pt of ring) {
        if (pt[0] < lonMin) lonMin = pt[0];
        if (pt[0] > lonMax) lonMax = pt[0];
        if (pt[1] < latMin) latMin = pt[1];
        if (pt[1] > latMax) latMax = pt[1];
      }
    }
  }
  const lonPad = (lonMax - lonMin) * 0.04;
  const latPad = (latMax - latMin) * 0.04;
  lonMin -= lonPad; lonMax += lonPad;
  latMin -= latPad; latMax += latPad;
  return {
    lonMin, lonRange: lonMax - lonMin,
    mYMin: mercY(latMin), mYRange: mercY(latMax) - mercY(latMin),
  };
}

function ringToSVG(ring: number[][], proj: Proj, w: number, h: number): string {
  const pts =
    ring[ring.length - 1][0] === ring[0][0] && ring[ring.length - 1][1] === ring[0][1]
      ? ring.slice(0, -1)
      : ring;
  const coords = pts.map(([lon, lat]) => {
    const x = ((lon - proj.lonMin) / proj.lonRange) * w;
    const y = (1 - (mercY(lat) - proj.mYMin) / proj.mYRange) * h;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return `M${coords.join('L')}Z`;
}

function featureToD(f: GeoFeature, proj: Proj, w: number, h: number): string {
  return allRings(f).map(ring => ringToSVG(ring, proj, w, h)).join(' ');
}

// ── Async geo loading ────────────────────────────────────────────────────────

const geoCache = new Map<string, GeoCollection>();

async function loadGeo(key: string): Promise<GeoCollection | undefined> {
  if (geoCache.has(key)) return geoCache.get(key);
  const local = getGeo(key);
  if (local) { geoCache.set(key, local); return local; }
  try {
    const res = await fetch(`/geo/${key}.json`);
    if (!res.ok) return undefined;
    const data: GeoCollection = await res.json();
    geoCache.set(key, data);
    return data;
  } catch {
    return undefined;
  }
}

// ── Component ────────────────────────────────────────────────────────────────

interface PathEntry { regionId: string; answerId: string | undefined; d: string }

export function MapRenderer({ quiz, foundIds, revealed, highlightedId }: RendererProps) {
  const geoKey = quiz.board.geo as string | undefined;
  const boardAspectRatio = (quiz.board.aspectRatio as number | undefined) ?? 0.65;
  const boardMaxHeight   = (quiz.board.maxHeight   as number | undefined) ?? 520;

  const [geo, setGeo] = useState<GeoCollection | undefined>(() =>
    geoKey ? getGeo(geoKey) : undefined,
  );
  const [loading, setLoading] = useState(!geo && !!geoKey);

  useEffect(() => {
    if (!geoKey || geo) return;
    let cancelled = false;
    loadGeo(geoKey).then(data => {
      if (!cancelled) { setGeo(data); setLoading(false); }
    });
    return () => { cancelled = true; };
  }, [geoKey]);

  const [width, setWidth] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);
  const height = Math.min(width * boardAspectRatio, boardMaxHeight);

  const regionToAnswer = useMemo(() => {
    const m = new Map<string, string>();
    for (const a of quiz.answers) {
      const rid = (a.layout as unknown as MapLayout | undefined)?.regionId;
      if (rid) m.set(rid, a.id);
    }
    return m;
  }, [quiz]);

  const paths = useMemo((): PathEntry[] => {
    if (!geo || width === 0) return [];
    const proj = buildProjection(geo);
    return geo.features.map(f => ({
      regionId: f.id,
      answerId: regionToAnswer.get(f.id),
      d: featureToD(f, proj, width, height),
    }));
  }, [geo, width, height, regionToAnswer]);

  return (
    <View onLayout={onLayout} style={styles.board}>
      {loading && <ActivityIndicator style={styles.spinner} color={theme.color.accent} />}
      {!loading && geo && width > 0 && (
        <Svg width={width} height={height}>
          {paths.map(p => {
            const found    = !!p.answerId && foundIds.has(p.answerId);
            const missed   = !found && revealed && !!p.answerId;
            const spotlit  = !!p.answerId && p.answerId === highlightedId && !found;
            const fill = found   ? theme.color.found
                       : spotlit ? theme.color.warning
                       : missed  ? 'rgba(239,68,68,0.35)'
                       : '#1E1E3A';
            const stroke = spotlit ? theme.color.warning : theme.color.borderBright;
            return (
              <Path
                key={p.regionId}
                d={p.d}
                fill={fill}
                stroke={stroke}
                strokeWidth={spotlit ? 1.5 : 0.7}
              />
            );
          })}
        </Svg>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { width: '100%', minHeight: 60 },
  spinner: { marginVertical: 40 },
});
