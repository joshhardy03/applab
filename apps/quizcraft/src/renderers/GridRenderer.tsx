import React, { useState } from 'react';
import { View, Text, StyleSheet, type LayoutChangeEvent } from 'react-native';
import type { RendererProps } from './types';
import { theme } from '../theme';

interface GridLayout {
  row: number;
  col: number;
  symbol?: string;
}

/**
 * `grid` board: places each answer at (row, col) on a rows x cols grid. Cell
 * size is derived from the measured container width so it scales to any device.
 * Works for the periodic table, calendars, seating charts, etc.
 */
export function GridRenderer({ quiz, foundIds, revealed }: RendererProps) {
  const cols = quiz.board.cols ?? 18;
  const rows = quiz.board.rows ?? 10;
  const [width, setWidth] = useState(0);

  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

  const gap = 3;
  const cell = width > 0 ? (width - gap * (cols - 1)) / cols : 0;
  const height = cell > 0 ? rows * cell + gap * (rows - 1) : 0;

  return (
    <View onLayout={onLayout} style={[styles.board, { height }]}>
      {cell > 0 &&
        quiz.answers.map((a) => {
          const { row, col, symbol } = (a.layout ?? {}) as unknown as GridLayout;
          if (!row || !col) return null;
          const found = foundIds.has(a.id);
          const show = found || revealed;
          return (
            <View
              key={a.id}
              style={[
                styles.cell,
                {
                  width: cell,
                  height: cell,
                  left: (col - 1) * (cell + gap),
                  top: (row - 1) * (cell + gap),
                },
                found && styles.cellFound,
                !found && revealed && styles.cellMissed,
              ]}
            >
              <Text
                style={[styles.symbol, found && styles.symbolFound, { fontSize: Math.max(11, cell * 0.4) }]}
                numberOfLines={1}
              >
                {show ? symbol ?? a.display : ''}
              </Text>
            </View>
          );
        })}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { width: '100%', position: 'relative' },
  cell: {
    position: 'absolute',
    borderRadius: theme.radius.sm,
    backgroundColor: theme.color.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.color.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellFound: { backgroundColor: theme.color.foundBg, borderColor: theme.color.found },
  cellMissed: { backgroundColor: theme.color.bg, borderColor: theme.color.danger },
  symbol: { fontWeight: '500', color: theme.color.text },
  symbolFound: { color: theme.color.foundText },
});
