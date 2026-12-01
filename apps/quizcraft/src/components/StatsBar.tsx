import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

interface Props {
  clock: string;
  found: number;
  total: number;
  percent: number;
  urgent?: boolean;
}

export function StatsBar({ clock, found, total, percent, urgent }: Props) {
  const pct = Math.round(percent);

  return (
    <View style={styles.wrap}>
      <View style={styles.chips}>
        <View style={[styles.chip, urgent && styles.chipUrgent]}>
          <Text style={styles.chipLabel}>TIME</Text>
          <Text style={[styles.chipValue, styles.mono, urgent && styles.chipValueUrgent]}>
            {clock}
          </Text>
        </View>

        <View style={[styles.chip, styles.chipScore]}>
          <Text style={styles.chipLabel}>SCORE</Text>
          <View style={styles.scoreRow}>
            <Text style={styles.chipValue}>{found}</Text>
            <Text style={styles.chipSlash}> / {total}</Text>
          </View>
        </View>

        <View style={[styles.chip, styles.chipPct]}>
          <Text style={styles.chipLabel}>DONE</Text>
          <Text style={[styles.chipValue, { color: pct >= 100 ? theme.color.foundText : theme.color.accentLight }]}>
            {pct}%
          </Text>
        </View>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { width: `${pct}%` as unknown as number },
            urgent && styles.fillUrgent,
            pct >= 100 && styles.fillWon,
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: theme.space(2) },

  chips: { flexDirection: 'row', gap: theme.space(2) },

  chip: {
    flex: 1,
    backgroundColor: theme.color.card,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.color.border,
    paddingVertical: theme.space(2),
    paddingHorizontal: theme.space(3),
    gap: 2,
  },
  chipUrgent: {
    backgroundColor: theme.color.dangerBg,
    borderColor: 'rgba(239,68,68,0.4)',
  },
  chipScore: {},
  chipPct: {},

  chipLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: theme.color.textDim,
  },

  chipValue: {
    fontSize: 22,
    fontWeight: '700',
    color: theme.color.text,
  },
  chipValueUrgent: { color: theme.color.danger },
  mono: { fontVariant: ['tabular-nums'] },

  scoreRow: { flexDirection: 'row', alignItems: 'baseline' },
  chipSlash: { fontSize: 14, color: theme.color.textMuted },

  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.color.card,
    borderWidth: 1,
    borderColor: theme.color.border,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: theme.color.accentLight,
    borderRadius: 3,
  },
  fillUrgent: { backgroundColor: theme.color.danger },
  fillWon: { backgroundColor: theme.color.found },
});
