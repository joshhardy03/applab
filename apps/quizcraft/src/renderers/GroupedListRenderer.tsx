import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { RendererProps } from './types';
import { theme } from '../theme';

interface GroupLayout { group?: string }

function getGroup(a: { layout?: Record<string, unknown> }): string {
  return (a.layout as GroupLayout | undefined)?.group ?? 'Other';
}

/** `grouped-list` board: answers displayed in labelled sections by their layout.group. */
export function GroupedListRenderer({ quiz, foundIds, revealed }: RendererProps) {
  // Preserve declaration order for groups
  const groups: string[] = [];
  const grouped = new Map<string, typeof quiz.answers>();

  for (const a of quiz.answers) {
    const g = getGroup(a);
    if (!grouped.has(g)) { grouped.set(g, []); groups.push(g); }
    grouped.get(g)!.push(a);
  }

  return (
    <View style={styles.root}>
      {groups.map(g => (
        <View key={g} style={styles.section}>
          <Text style={styles.heading}>{g}</Text>
          <View style={styles.tiles}>
            {grouped.get(g)!.map(a => {
              const found = foundIds.has(a.id);
              const show  = found || revealed;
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
                    {show ? a.display : ' '}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: theme.space(5) },
  section: { gap: theme.space(2) },
  heading: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.color.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space(2) },
  slot: {
    minWidth: 140,
    flexGrow: 1,
    paddingVertical: theme.space(2.5),
    paddingHorizontal: theme.space(3),
    borderRadius: theme.radius.md,
    backgroundColor: theme.color.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.color.border,
  },
  slotFound:  { backgroundColor: theme.color.foundBg, borderColor: theme.color.found },
  slotMissed: { backgroundColor: theme.color.dangerBg, borderColor: 'rgba(239,68,68,0.4)' },
  label:       { fontSize: 14, color: theme.color.textMuted },
  labelFound:  { color: theme.color.foundText, fontWeight: '500' },
  labelMissed: { color: theme.color.danger },
});
