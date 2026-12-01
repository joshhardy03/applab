import React, { useState } from 'react';
import { View, Text, StyleSheet, type LayoutChangeEvent } from 'react-native';
import Svg, {
  Rect, Circle, Line, Ellipse, Text as SvgText,
} from 'react-native-svg';
import type { RendererProps } from './types';
import { theme } from '../theme';

interface PitchLayout { x: number; y: number; position: string }

function getPitchLayout(answer: { layout?: Record<string, unknown> }): PitchLayout | null {
  const l = answer.layout as PitchLayout | undefined;
  if (!l || typeof l.x !== 'number' || typeof l.y !== 'number') return null;
  return l;
}

// ── Pitch drawing ─────────────────────────────────────────────────────────────

function PitchSvg({ w, h, children }: {
  w: number; h: number; children?: React.ReactNode;
}) {
  const lw = 1.5;         // line width
  const lc = 'rgba(255,255,255,0.55)';
  const pw = w;            // pitch width
  const ph = h;            // pitch height
  const pb = 0;            // pitch border offset

  // Penalty box dimensions (as fractions)
  const boxW   = pw * 0.45;   // width of penalty box
  const boxH   = ph * 0.17;   // depth of penalty box
  const sixW   = pw * 0.22;   // 6-yard box
  const sixH   = ph * 0.07;
  const spotR  = ph * 0.012;  // penalty spot radius
  const spotDY = ph * 0.12;   // spot distance from goal line

  return (
    <Svg width={w} height={h}>
      {/* Pitch background */}
      <Rect x={pb} y={pb} width={pw} height={ph} fill="#1A4F1A" rx={4} />

      {/* Outer border */}
      <Rect x={pb} y={pb} width={pw} height={ph} stroke={lc} strokeWidth={lw} fill="none" />

      {/* Centre line */}
      <Line x1={pb} y1={ph/2} x2={pb+pw} y2={ph/2} stroke={lc} strokeWidth={lw} />

      {/* Centre circle */}
      <Circle cx={pw/2} cy={ph/2} r={ph * 0.12} stroke={lc} strokeWidth={lw} fill="none" />
      <Circle cx={pw/2} cy={ph/2} r={3} fill={lc} />

      {/* Top penalty box */}
      <Rect
        x={(pw - boxW) / 2} y={pb}
        width={boxW} height={boxH}
        stroke={lc} strokeWidth={lw} fill="none"
      />
      {/* Top 6-yard box */}
      <Rect
        x={(pw - sixW) / 2} y={pb}
        width={sixW} height={sixH}
        stroke={lc} strokeWidth={lw} fill="none"
      />
      {/* Top penalty spot */}
      <Circle cx={pw/2} cy={pb + spotDY} r={spotR} fill={lc} />

      {/* Bottom penalty box */}
      <Rect
        x={(pw - boxW) / 2} y={ph - boxH}
        width={boxW} height={boxH}
        stroke={lc} strokeWidth={lw} fill="none"
      />
      {/* Bottom 6-yard box */}
      <Rect
        x={(pw - sixW) / 2} y={ph - sixH}
        width={sixW} height={sixH}
        stroke={lc} strokeWidth={lw} fill="none"
      />
      {/* Bottom penalty spot */}
      <Circle cx={pw/2} cy={ph - spotDY} r={spotR} fill={lc} />

      {children}
    </Svg>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────

export function PitchRenderer({ quiz, foundIds, revealed, highlightedId }: RendererProps) {
  const [width, setWidth] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);
  const height = Math.min(width * 1.55, 560);

  const r = Math.max(width * 0.065, 20);   // player circle radius
  const fontSize = Math.max(r * 0.55, 9);

  return (
    <View onLayout={onLayout} style={styles.wrap}>
      {width > 0 && (
        <PitchSvg w={width} h={height}>
          {quiz.answers.map(a => {
            const pl = getPitchLayout(a);
            if (!pl) return null;

            const cx = pl.x * width;
            const cy = pl.y * height;
            const found    = foundIds.has(a.id);
            const missed   = !found && revealed;
            const spotlit  = a.id === highlightedId && !found;

            const fillColor = found   ? theme.color.found
                            : spotlit ? theme.color.warning
                            : missed  ? theme.color.danger
                            : 'rgba(255,255,255,0.12)';
            const strokeColor = found   ? theme.color.found
                              : spotlit ? theme.color.warning
                              : missed  ? theme.color.danger
                              : 'rgba(255,255,255,0.4)';
            const textColor = found || spotlit || missed ? '#fff' : 'rgba(255,255,255,0.5)';

            const label = found || revealed ? a.display : pl.position;
            // Trim display name to fit the circle
            const shortLabel = label.split(' ').pop() ?? label;

            return (
              <React.Fragment key={a.id}>
                <Circle
                  cx={cx} cy={cy} r={r}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth={spotlit ? 2.5 : 1.5}
                />
                <SvgText
                  x={cx} y={cy + fontSize * 0.38}
                  textAnchor="middle"
                  fontSize={found ? fontSize * 0.72 : fontSize}
                  fontWeight="700"
                  fill={textColor}
                >
                  {found ? shortLabel : pl.position}
                </SvgText>
                {found && (
                  <SvgText
                    x={cx} y={cy + r + fontSize * 1.1}
                    textAnchor="middle"
                    fontSize={fontSize * 0.72}
                    fontWeight="500"
                    fill="rgba(255,255,255,0.85)"
                  >
                    {shortLabel}
                  </SvgText>
                )}
              </React.Fragment>
            );
          })}
        </PitchSvg>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: '100%' },
});
