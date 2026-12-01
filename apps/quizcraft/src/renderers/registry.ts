import type React from 'react';
import type { BoardType } from '../../core/quiz';
import type { RendererProps } from './types';
import { ListRenderer } from './ListRenderer';
import { GridRenderer } from './GridRenderer';
import { ImageGridRenderer } from './ImageGridRenderer';
import { MapRenderer } from './MapRenderer';
import { PitchRenderer } from './PitchRenderer';
import { GroupedListRenderer } from './GroupedListRenderer';

/**
 * THE EXTENSION POINT. To add a new board layout:
 *   1. add the literal to BOARD_TYPES in core/quiz.ts
 *   2. build a renderer component that takes RendererProps
 *   3. register it here
 */
const RENDERERS: Record<BoardType, React.ComponentType<RendererProps>> = {
  list: ListRenderer,
  grid: GridRenderer,
  'image-grid': ImageGridRenderer,
  map: MapRenderer,
  pitch: PitchRenderer,
  'grouped-list': GroupedListRenderer,
};

export function getRenderer(type: BoardType): React.ComponentType<RendererProps> {
  return RENDERERS[type] ?? ListRenderer;
}
