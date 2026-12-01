import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, type LayoutChangeEvent } from 'react-native';
import type { RendererProps } from './types';
import { theme } from '../theme';

interface ImageLayout {
  imageUrl: string;
}

/**
 * `image-grid` board: a responsive grid of image tiles.
 *
 * Modes controlled by board.showImages:
 *   false (default) — images hidden behind "?" until guessed (classic reveal).
 *   true            — images always visible; player identifies them by name.
 *
 * Spotlight mode (board.mode === 'spotlight' via highlightedId prop):
 *   Shows one large image at a time. After the round, all tiles shown in grid.
 */
export function ImageGridRenderer({ quiz, foundIds, revealed, highlightedId }: RendererProps) {
  const columns = quiz.board.columns ?? 4;
  const identifyMode = !!quiz.board.showImages;
  const spotlightMode = !!quiz.board.mode && quiz.board.mode === 'spotlight';

  const [width, setWidth] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

  const gap = theme.space(2);
  const tile = width > 0 ? (width - gap * (columns - 1)) / columns : 0;

  // Spotlight: show one big image while playing, full grid after round ends
  if (spotlightMode && !revealed && highlightedId !== null && highlightedId !== undefined) {
    const current = quiz.answers.find(a => a.id === highlightedId);
    const { imageUrl } = (current?.layout ?? {}) as unknown as ImageLayout;
    const found = current ? foundIds.has(current.id) : false;
    const imgH = width * 1.4;

    return (
      <View onLayout={onLayout} style={styles.spotlightWrap}>
        {width > 0 && (
          <>
            <View style={[
              styles.spotlightBox,
              { width, height: Math.min(imgH, 480) },
              found && styles.imageBoxFound,
            ]}>
              {imageUrl ? (
                <Image
                  source={{ uri: imageUrl }}
                  style={styles.image}
                  resizeMode="contain"
                />
              ) : (
                <Text style={styles.placeholder}>?</Text>
              )}
            </View>
            {/* Mini found strip */}
            {foundIds.size > 0 && (
              <View style={styles.foundStrip}>
                {quiz.answers
                  .filter(a => foundIds.has(a.id))
                  .map(a => (
                    <View key={a.id} style={styles.foundChip}>
                      <Text style={styles.foundChipText} numberOfLines={1}>{a.display}</Text>
                    </View>
                  ))}
              </View>
            )}
          </>
        )}
      </View>
    );
  }

  // Normal grid (or post-round reveal)
  return (
    <View onLayout={onLayout} style={styles.board}>
      {tile > 0 &&
        quiz.answers.map((a) => {
          const { imageUrl } = (a.layout ?? {}) as unknown as ImageLayout;
          const found = foundIds.has(a.id);
          const show = found || revealed;
          const showImage = identifyMode || show;
          const showLabel = show;

          return (
            <View key={a.id} style={[styles.tile, { width: tile }]}>
              <View
                style={[
                  styles.imageBox,
                  { width: tile, height: tile * 0.66 },
                  found && styles.imageBoxFound,
                  !found && revealed && !!a.id && styles.imageBoxMissed,
                ]}
              >
                {showImage && imageUrl ? (
                  <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
                ) : (
                  <Text style={styles.placeholder}>?</Text>
                )}
              </View>
              <Text style={[styles.label, found && styles.labelFound]} numberOfLines={1}>
                {showLabel ? a.display : '?'}
              </Text>
            </View>
          );
        })}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space(2) },
  tile: { alignItems: 'center' },
  imageBox: {
    borderRadius: theme.radius.sm,
    backgroundColor: theme.color.surface,
    borderWidth: 1.5,
    borderColor: theme.color.border,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageBoxFound:  { borderColor: theme.color.found },
  imageBoxMissed: { borderColor: theme.color.danger },
  image: { width: '100%', height: '100%' },
  placeholder: { fontSize: 20, color: theme.color.textMuted },
  label: { fontSize: 12, marginTop: 4, color: theme.color.textMuted },
  labelFound: { color: theme.color.foundText, fontWeight: '500' },

  // Spotlight styles
  spotlightWrap: { width: '100%', gap: theme.space(3) },
  spotlightBox: {
    borderRadius: theme.radius.md,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderColor: theme.color.borderBright,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  foundStrip: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space(1) },
  foundChip: {
    paddingVertical: theme.space(1),
    paddingHorizontal: theme.space(2),
    borderRadius: theme.radius.sm,
    backgroundColor: theme.color.foundBg,
    borderWidth: 1,
    borderColor: theme.color.found,
  },
  foundChipText: { fontSize: 12, color: theme.color.foundText, fontWeight: '500' },
});
