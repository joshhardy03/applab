import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { RendererProps } from './types';
import { theme } from '../theme';

/** `list` board: wrapped slots, filled when found, revealed (muted) when over. */
export function ListRenderer({ quiz, foundIds, revealed }: RendererProps) {
  return (
    <View style={styles.wrap}>
      {quiz.answers.map((a) => {
        const found = foundIds.has(a.id);
        const show = found || revealed;
        return (
          <View
            key={a.id}
            style={[
              styles.slot,
              found && styles.slotFound,
              !found && revealed && styles.slotMissed,
            ]}
          >
            <Text
              style={[
                styles.label,
                found && styles.labelFound,
                !found && revealed && styles.labelMissed,
              ]}
              numberOfLines={1}
            >
              {show ? a.display : '\u00A0'}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space(2) },
  slot: {
    minWidth: 120,
    flexGrow: 1,
    paddingVertical: theme.space(2.5),
    paddingHorizontal: theme.space(3),
    borderRadius: theme.radius.md,
    backgroundColor: theme.color.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.color.border,
  },
  slotFound: { backgroundColor: theme.color.foundBg, borderColor: theme.color.found },
  slotMissed: { backgroundColor: theme.color.dangerBg, borderColor: 'rgba(239,68,68,0.4)' },
  label: { fontSize: 15, color: theme.color.textMuted },
  labelFound: { color: theme.color.foundText, fontWeight: '500' },
  labelMissed: { color: theme.color.danger },
});
