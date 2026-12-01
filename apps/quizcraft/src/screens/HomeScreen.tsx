import React, { useEffect, useMemo, useState } from 'react';
import {
  View, Text, Pressable, ScrollView, StyleSheet, TextInput,
  ActivityIndicator, useWindowDimensions,
} from 'react-native';
import { parseQuiz, type Quiz } from '../../core/quiz';
import { SAMPLE_QUIZZES } from '../../core/samples';
import { theme } from '../theme';

// ── Category definitions ─────────────────────────────────────────────────────

interface Category {
  id: string;
  label: string;
  icon: string;
  color: string;
  quizIds?: Set<string>;
}

const CATEGORIES: Category[] = [
  { id: 'all', label: 'All', icon: '⚡', color: theme.color.accent },
  {
    id: 'geography', label: 'Geography', icon: '🗺️', color: '#06B6D4',
    quizIds: new Set([
      'europe-map', 'europe-spotlight', 'africa-map', 'asia-map',
      'north-america-map', 'south-america-map', 'oceania-map',
      'world-capitals', 'us-states', 'us-states-map', 'us-state-abbreviations',
      'countries-of-world', 'world-flags', 'longest-coastlines',
    ]),
  },
  {
    id: 'sports', label: 'Sports', icon: '🏆', color: '#F59E0B',
    quizIds: new Set([
      'premier-league-2425', 'f1-circuits', 'nba-teams', 'f1-champions',
      'efl-championship', 'efl-league-one', 'efl-league-two', 'efl-logos',
      'efl-all-teams', 'football-pitch',
      'birmingham-2526', 'wrexham-2526', 'charlton-2526',
      'huddersfield-2526', 'peterborough-2526', 'bradford-2526',
      'notts-county-2526', 'chesterfield-2526', 'mk-dons-2526', 'swindon-2526',
    ]),
  },
  {
    id: 'entertainment', label: 'Entertainment', icon: '🎬', color: '#EC4899',
    quizIds: new Set([
      'harry-potter-characters', 'oscar-best-picture', 'brand-logos', 'film-posters',
    ]),
  },
  {
    id: 'science', label: 'Science', icon: '🔬', color: '#10B981',
    quizIds: new Set(['periodic-table', 'longest-rivers', 'common-english-words']),
  },
  {
    id: 'history', label: 'History', icon: '📜', color: '#A78BFA',
    quizIds: new Set(['ww2-countries', 'us-presidents']),
  },
];

function getCategoryForQuiz(quizId: string): Category {
  return CATEGORIES.find(c => c.quizIds?.has(quizId)) ?? CATEGORIES[0];
}

// ── Difficulty ───────────────────────────────────────────────────────────────

function difficultyLabel(quiz: Quiz): { text: string; color: string; bg: string } {
  const apm = quiz.answers.length / (quiz.timeLimitSec / 60);
  if (apm < 5)  return { text: 'Easy',   color: '#34D399', bg: 'rgba(16,185,129,0.15)' };
  if (apm < 12) return { text: 'Medium', color: '#FCD34D', bg: 'rgba(245,158,11,0.15)' };
  return               { text: 'Hard',   color: '#F87171', bg: 'rgba(239,68,68,0.15)'  };
}

// ── Quiz card ────────────────────────────────────────────────────────────────

function QuizCard({ quiz, onSelect, cardWidth }: {
  quiz: Quiz;
  onSelect: (q: Quiz) => void;
  cardWidth: number;
}) {
  const cat = getCategoryForQuiz(quiz.id);
  const diff = difficultyLabel(quiz);
  const mins = Math.ceil(quiz.timeLimitSec / 60);
  const [hovered, setHovered] = useState(false);

  return (
    <Pressable
      onPress={() => onSelect(quiz)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={[styles.card, { width: cardWidth }, hovered && styles.cardHover]}
    >
      {/* category accent stripe */}
      <View style={[styles.cardStripe, { backgroundColor: cat.color }]} />

      <View style={styles.cardBody}>
        {/* category label */}
        <View style={styles.cardCatRow}>
          <Text style={styles.cardCatIcon}>{cat.icon}</Text>
          <Text style={[styles.cardCatLabel, { color: cat.color }]}>{cat.label}</Text>
        </View>

        {/* title */}
        <Text style={styles.cardTitle} numberOfLines={2}>{quiz.title}</Text>

        {/* description */}
        {quiz.description ? (
          <Text style={styles.cardDesc} numberOfLines={2}>{quiz.description}</Text>
        ) : null}

        {/* footer */}
        <View style={styles.cardFoot}>
          <Text style={styles.cardMeta}>
            {quiz.answers.length} answers · {mins} min
          </Text>
          <View style={[styles.diffBadge, { backgroundColor: diff.bg }]}>
            <Text style={[styles.diffText, { color: diff.color }]}>{diff.text}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

// ── Sidebar / category bar ───────────────────────────────────────────────────

function CategoryButton({
  cat, active, count, onPress, horizontal,
}: {
  cat: Category;
  active: boolean;
  count: number;
  onPress: () => void;
  horizontal?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.catBtn,
        horizontal && styles.catBtnH,
        active && { backgroundColor: cat.color + '22', borderColor: cat.color + '80' },
      ]}
    >
      <Text style={styles.catIcon}>{cat.icon}</Text>
      <Text style={[styles.catLabel, active && { color: cat.color }]}>{cat.label}</Text>
      {!horizontal && (
        <View style={[styles.catCount, active && { backgroundColor: cat.color + '33' }]}>
          <Text style={[styles.catCountText, active && { color: cat.color }]}>{count}</Text>
        </View>
      )}
    </Pressable>
  );
}

function Sidebar({
  quizzes, selected, onSelect, search, onSearch,
}: {
  quizzes: Quiz[];
  selected: string;
  onSelect: (id: string) => void;
  search: string;
  onSearch: (s: string) => void;
}) {
  return (
    <View style={styles.sidebar}>
      <View style={styles.sidebarLogo}>
        <Text style={styles.sidebarLogoIcon}>⚡</Text>
        <Text style={styles.sidebarLogoText}>QuizCraft</Text>
      </View>

      <View style={styles.searchWrap}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          value={search}
          onChangeText={onSearch}
          placeholder="Search quizzes…"
          placeholderTextColor={theme.color.textDim}
          style={styles.searchInput}
          autoCorrect={false}
          autoCapitalize="none"
        />
        {search.length > 0 && (
          <Pressable onPress={() => onSearch('')} hitSlop={8}>
            <Text style={styles.searchClear}>✕</Text>
          </Pressable>
        )}
      </View>

      <Text style={styles.sidebarSectionLabel}>CATEGORIES</Text>

      {CATEGORIES.map(cat => {
        const count = cat.quizIds
          ? quizzes.filter(q => cat.quizIds!.has(q.id)).length
          : quizzes.length;
        return (
          <CategoryButton
            key={cat.id}
            cat={cat}
            active={selected === cat.id}
            count={count}
            onPress={() => onSelect(cat.id)}
          />
        );
      })}
    </View>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────

function Hero({ total, categoryCount }: { total: number; categoryCount: number }) {
  return (
    <View style={styles.hero}>
      <View style={styles.heroGlow} pointerEvents="none" />
      <Text style={styles.heroEyebrow}>WELCOME TO</Text>
      <Text style={styles.heroTitle}>QuizCraft</Text>
      <Text style={styles.heroTagline}>
        Pick a quiz. Type the answers.{'\n'}Beat the clock.
      </Text>
      <View style={styles.heroPills}>
        <View style={styles.heroPill}>
          <Text style={styles.heroPillText}>{total} quizzes</Text>
        </View>
        <View style={styles.heroPill}>
          <Text style={styles.heroPillText}>{categoryCount} categories</Text>
        </View>
        <View style={styles.heroPill}>
          <Text style={styles.heroPillText}>free to play</Text>
        </View>
      </View>
    </View>
  );
}

// ── Main screen ───────────────────────────────────────────────────────────────

export function HomeScreen({ onSelect }: { onSelect: (q: Quiz) => void }) {
  const [quizzes, setQuizzes] = useState<Quiz[]>(SAMPLE_QUIZZES);
  const [loading, setLoading] = useState(true);
  const [activeCat, setActiveCat] = useState('all');
  const [search, setSearch] = useState('');

  const { width: screenWidth } = useWindowDimensions();
  const showSidebar = screenWidth >= 700;
  const sidebarW = showSidebar ? 230 : 0;
  const mainW = screenWidth - sidebarW;
  const hPad = theme.space(4);
  const gridW = mainW - hPad * 2;
  const numCols = gridW >= 520 ? 2 : 1;
  const cardW = numCols === 2 ? (gridW - theme.space(3)) / 2 : gridW;

  useEffect(() => {
    fetch('/quizzes.json')
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then((data: unknown[]) => {
        if (!Array.isArray(data)) return;
        const parsed = data.flatMap(q => {
          try { return [parseQuiz(q)]; } catch { return []; }
        });
        if (parsed.length > 0) setQuizzes(parsed);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const visibleQuizzes = useMemo(() => {
    let result = quizzes;
    if (activeCat !== 'all') {
      const cat = CATEGORIES.find(c => c.id === activeCat);
      if (cat?.quizIds) result = result.filter(q => cat.quizIds!.has(q.id));
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        qz => qz.title.toLowerCase().includes(q) ||
              qz.description?.toLowerCase().includes(q),
      );
    }
    return result;
  }, [quizzes, activeCat, search]);

  const content = (
    <ScrollView
      style={styles.mainScroll}
      contentContainerStyle={[styles.mainContent, { paddingHorizontal: hPad }]}
      showsVerticalScrollIndicator={false}
    >
      {!showSidebar && (
        <>
          <Hero total={quizzes.length} categoryCount={CATEGORIES.length - 1} />
          {/* mobile search */}
          <View style={styles.mobileSearch}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              value={search}
              onChangeText={s => { setSearch(s); setActiveCat('all'); }}
              placeholder="Search quizzes…"
              placeholderTextColor={theme.color.textDim}
              style={styles.searchInput}
              autoCorrect={false}
              autoCapitalize="none"
            />
            {search.length > 0 && (
              <Pressable onPress={() => setSearch('')} hitSlop={8}>
                <Text style={styles.searchClear}>✕</Text>
              </Pressable>
            )}
          </View>
          {/* mobile category pills */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catRow}
          >
            {CATEGORIES.map(cat => {
              const count = cat.quizIds
                ? quizzes.filter(q => cat.quizIds!.has(q.id)).length
                : quizzes.length;
              return (
                <CategoryButton
                  key={cat.id}
                  cat={cat}
                  active={activeCat === cat.id}
                  count={count}
                  onPress={() => setActiveCat(cat.id)}
                  horizontal
                />
              );
            })}
          </ScrollView>
        </>
      )}

      {showSidebar && (
        <Hero total={quizzes.length} categoryCount={CATEGORIES.length - 1} />
      )}

      {/* section header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          {search.trim()
            ? `Results for "${search}"`
            : activeCat === 'all'
              ? 'All Quizzes'
              : CATEGORIES.find(c => c.id === activeCat)?.label ?? 'Quizzes'}
        </Text>
        <Text style={styles.sectionCount}>{visibleQuizzes.length}</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={theme.color.accent} style={styles.loader} />
      ) : visibleQuizzes.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🔍</Text>
          <Text style={styles.emptyText}>No quizzes found</Text>
          <Pressable onPress={() => { setSearch(''); setActiveCat('all'); }}>
            <Text style={styles.emptyReset}>Clear filters</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.grid}>
          {visibleQuizzes.map(q => (
            <QuizCard key={q.id} quiz={q} onSelect={onSelect} cardWidth={cardW} />
          ))}
        </View>
      )}

      <View style={{ height: theme.space(12) }} />
    </ScrollView>
  );

  if (!showSidebar) return content;

  return (
    <View style={styles.row}>
      <Sidebar
        quizzes={quizzes}
        selected={activeCat}
        onSelect={id => { setActiveCat(id); setSearch(''); }}
        search={search}
        onSearch={s => { setSearch(s); if (s) setActiveCat('all'); }}
      />
      {content}
    </View>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  row: { flex: 1, flexDirection: 'row' },

  // ── Sidebar ──
  sidebar: {
    width: 230,
    backgroundColor: theme.color.surface,
    borderRightWidth: 1,
    borderRightColor: theme.color.border,
    paddingTop: theme.space(5),
    paddingHorizontal: theme.space(3),
    paddingBottom: theme.space(6),
  },
  sidebarLogo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.space(2),
    marginBottom: theme.space(5),
    paddingHorizontal: theme.space(2),
  },
  sidebarLogoIcon: { fontSize: 22 },
  sidebarLogoText: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.color.text,
    letterSpacing: -0.3,
  },

  // search
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.color.card,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.color.border,
    paddingHorizontal: theme.space(3),
    marginBottom: theme.space(5),
    gap: theme.space(2),
  },
  searchIcon: { fontSize: 14, opacity: 0.6 },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 14,
    color: theme.color.text,
    outlineStyle: 'none',
  } as object,
  searchClear: { fontSize: 13, color: theme.color.textMuted, padding: 4 },

  // section label
  sidebarSectionLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: theme.color.textDim,
    letterSpacing: 1.2,
    marginBottom: theme.space(2),
    paddingHorizontal: theme.space(2),
  },

  // category button (sidebar)
  catBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.space(2),
    borderRadius: theme.radius.md,
    paddingVertical: theme.space(2) + 2,
    paddingHorizontal: theme.space(3),
    marginBottom: 2,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  catBtnH: {
    paddingVertical: theme.space(2),
    paddingHorizontal: theme.space(3),
    backgroundColor: theme.color.card,
    borderColor: theme.color.border,
    marginRight: theme.space(2),
    marginBottom: 0,
  },
  catIcon: { fontSize: 16 },
  catLabel: { flex: 1, fontSize: 14, color: theme.color.textMuted, fontWeight: '500' },
  catCount: {
    minWidth: 24,
    height: 20,
    borderRadius: 10,
    backgroundColor: theme.color.card,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  catCountText: { fontSize: 11, fontWeight: '600', color: theme.color.textMuted },

  // ── Mobile search / categories ──
  mobileSearch: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.color.card,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.color.border,
    paddingHorizontal: theme.space(3),
    marginBottom: theme.space(3),
    gap: theme.space(2),
  },
  catRow: {
    paddingBottom: theme.space(4),
    gap: theme.space(2),
  },

  // ── Main content ──
  mainScroll: { flex: 1 },
  mainContent: { paddingTop: theme.space(5) },

  // ── Hero ──
  hero: {
    marginBottom: theme.space(6),
    paddingVertical: theme.space(6),
    borderRadius: theme.radius.xl,
    backgroundColor: theme.color.surface,
    borderWidth: 1,
    borderColor: theme.color.border,
    alignItems: 'flex-start',
    paddingHorizontal: theme.space(6),
    overflow: 'hidden',
  },
  heroGlow: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(124,58,237,0.12)',
  },
  heroEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.color.accentLight,
    letterSpacing: 2,
    marginBottom: theme.space(1),
  },
  heroTitle: {
    fontSize: 44,
    fontWeight: '800',
    color: theme.color.text,
    letterSpacing: -1,
    lineHeight: 50,
    marginBottom: theme.space(2),
  },
  heroTagline: {
    fontSize: 16,
    color: theme.color.textMuted,
    lineHeight: 24,
    marginBottom: theme.space(5),
  },
  heroPills: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space(2) },
  heroPill: {
    backgroundColor: theme.color.accentBg,
    borderRadius: theme.radius.sm + 2,
    borderWidth: 1,
    borderColor: 'rgba(124,58,237,0.3)',
    paddingVertical: 4,
    paddingHorizontal: theme.space(3),
  },
  heroPillText: { fontSize: 13, color: theme.color.accentLight, fontWeight: '600' },

  // ── Section header ──
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.space(3),
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: theme.color.text },
  sectionCount: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.color.textMuted,
    backgroundColor: theme.color.card,
    borderRadius: 12,
    paddingHorizontal: theme.space(3),
    paddingVertical: 3,
  },

  loader: { marginTop: theme.space(10) },

  // ── Quiz grid ──
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.space(3),
  },

  // ── Quiz card ──
  card: {
    backgroundColor: theme.color.card,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.color.border,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  cardHover: {
    backgroundColor: theme.color.cardHover,
    borderColor: theme.color.borderBright,
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 3,
  },
  cardStripe: { width: 4, flexShrink: 0 },
  cardBody: {
    flex: 1,
    padding: theme.space(4),
    gap: theme.space(2),
  },
  cardCatRow: { flexDirection: 'row', alignItems: 'center', gap: theme.space(1) },
  cardCatIcon: { fontSize: 13 },
  cardCatLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5, textTransform: 'uppercase' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: theme.color.text, lineHeight: 22 },
  cardDesc: { fontSize: 13, color: theme.color.textMuted, lineHeight: 19 },
  cardFoot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: theme.space(1),
  },
  cardMeta: { fontSize: 12, color: theme.color.textMuted },
  diffBadge: { borderRadius: theme.radius.sm, paddingVertical: 2, paddingHorizontal: theme.space(2) },
  diffText: { fontSize: 11, fontWeight: '700' },

  // ── Empty state ──
  empty: { alignItems: 'center', paddingVertical: theme.space(12), gap: theme.space(3) },
  emptyIcon: { fontSize: 40 },
  emptyText: { fontSize: 16, color: theme.color.textMuted, fontWeight: '500' },
  emptyReset: { fontSize: 14, color: theme.color.accentLight, fontWeight: '600' },
});
