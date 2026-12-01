import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';
import type { Quiz, QuizLevel } from '../../core/quiz';
import { resolveLevel } from '../../core/quiz';
import { useQuizGame } from '../game/useQuizGame';
import { useSpotlightGame } from '../game/useSpotlightGame';
import { getRenderer } from '../renderers/registry';
import { StatsBar } from './StatsBar';
import { theme } from '../theme';

// ── Level picker ─────────────────────────────────────────────────────────────

const LEVEL_COLORS = [theme.color.found, theme.color.warning, theme.color.danger];

function LevelPicker({
  quiz,
  onSelect,
}: {
  quiz: Quiz;
  onSelect: (levelId: string) => void;
}) {
  return (
    <View style={lpStyles.container}>
      <View style={lpStyles.top}>
        <Text style={lpStyles.title}>{quiz.title}</Text>
        {quiz.description ? (
          <Text style={lpStyles.desc}>{quiz.description}</Text>
        ) : null}
      </View>

      <ScrollView
        style={lpStyles.scroll}
        contentContainerStyle={lpStyles.scrollContent}
      >
        <Text style={lpStyles.heading}>Choose a difficulty</Text>

        {quiz.levels!.map((level: QuizLevel, i: number) => {
          const color = LEVEL_COLORS[i] ?? theme.color.accent;
          return (
            <Pressable
              key={level.id}
              style={({ pressed }) => [
                lpStyles.levelBtn,
                { borderLeftColor: color },
                pressed && lpStyles.levelBtnPressed,
              ]}
              onPress={() => onSelect(level.id)}
            >
              <View style={lpStyles.levelRow}>
                {level.emoji ? (
                  <Text style={lpStyles.levelEmoji}>{level.emoji}</Text>
                ) : null}
                <Text style={[lpStyles.levelLabel, { color }]}>{level.label}</Text>
              </View>
              {level.description ? (
                <Text style={lpStyles.levelDesc}>{level.description}</Text>
              ) : null}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const lpStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.color.bg },
  top: {
    paddingHorizontal: theme.space(4),
    paddingTop: theme.space(4),
    paddingBottom: theme.space(4),
    gap: theme.space(2),
    borderBottomWidth: 1,
    borderBottomColor: theme.color.border,
    backgroundColor: theme.color.surface,
  },
  title: { fontSize: 22, fontWeight: '800', color: theme.color.text, letterSpacing: -0.3 },
  desc: { fontSize: 14, color: theme.color.textMuted },
  scroll: { flex: 1 },
  scrollContent: {
    padding: theme.space(4),
    gap: theme.space(3),
    paddingBottom: theme.space(12),
  },
  heading: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.color.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: theme.space(1),
  },
  levelBtn: {
    backgroundColor: theme.color.card,
    borderRadius: theme.radius.md,
    borderLeftWidth: 4,
    borderLeftColor: theme.color.accent,
    paddingVertical: theme.space(4),
    paddingHorizontal: theme.space(4),
    gap: theme.space(1),
  },
  levelBtnPressed: { backgroundColor: theme.color.cardHover },
  levelRow: { flexDirection: 'row', alignItems: 'center', gap: theme.space(2) },
  levelEmoji: { fontSize: 20 },
  levelLabel: { fontSize: 18, fontWeight: '800' },
  levelDesc: { fontSize: 14, color: theme.color.textMuted, lineHeight: 20 },
});

// ── Normal game screen ────────────────────────────────────────────────────────

function GameScreen({
  quiz,
  onPlayAgain,
  onChangeLevel,
}: {
  quiz: Quiz;
  onPlayAgain: () => void;
  onChangeLevel?: () => void;
}) {
  const game = useQuizGame(quiz);
  const Board = getRenderer(quiz.board.type);

  const [value, setValue] = useState('');
  const prevFound = useRef(game.found);
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    if (game.found > prevFound.current) {
      setValue('');
      inputRef.current?.focus();
    }
    prevFound.current = game.found;
  }, [game.found]);

  const onChangeText = (text: string) => {
    if (game.state.status === 'idle') game.start();
    setValue(text);
    game.guess(text);
  };

  const over = game.state.status === 'won' || game.state.status === 'ended';
  const urgent = game.state.remainingSec <= 30 && game.state.status === 'playing';

  return (
    <View style={gsStyles.container}>
      <View style={gsStyles.top}>
        <Text style={gsStyles.title} numberOfLines={2}>{quiz.title}</Text>
        {quiz.description ? (
          <Text style={gsStyles.desc} numberOfLines={2}>{quiz.description}</Text>
        ) : null}

        <View style={gsStyles.statsWrap}>
          <StatsBar
            clock={game.clock}
            found={game.found}
            total={game.total}
            percent={game.percent}
            urgent={urgent}
          />
        </View>

        {!over ? (
          <TextInput
            ref={inputRef}
            value={value}
            onChangeText={onChangeText}
            onFocus={() => game.state.status === 'idle' && game.start()}
            placeholder="Type an answer…"
            placeholderTextColor={theme.color.textDim}
            autoCorrect={false}
            autoCapitalize="none"
            style={[gsStyles.input, urgent && gsStyles.inputUrgent]}
          />
        ) : (
          <EndBanner
            status={game.state.status as 'won' | 'ended'}
            found={game.found}
            total={game.total}
            onPlayAgain={onPlayAgain}
            onChangeLevel={onChangeLevel}
          />
        )}
      </View>

      <ScrollView
        style={gsStyles.scroll}
        contentContainerStyle={gsStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Board
          quiz={quiz}
          foundIds={game.state.foundIds}
          revealed={game.revealed}
          lastFoundId={game.state.lastFoundId}
        />

        {!over && (
          <Pressable style={gsStyles.giveUp} onPress={game.giveUp}>
            <Text style={gsStyles.giveUpText}>Give up</Text>
          </Pressable>
        )}
      </ScrollView>
    </View>
  );
}

// ── Spotlight / one-at-a-time game screen ─────────────────────────────────────

function SpotlightGameScreen({
  quiz,
  onPlayAgain,
  onChangeLevel,
}: {
  quiz: Quiz;
  onPlayAgain: () => void;
  onChangeLevel?: () => void;
}) {
  const game = useSpotlightGame(quiz);
  const Board = getRenderer(quiz.board.type);

  const [value, setValue] = useState('');
  const [flash, setFlash] = useState<'correct' | 'wrong' | null>(null);
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const prevCurrentId = useRef(game.currentId);
  useEffect(() => {
    if (game.currentId !== prevCurrentId.current) {
      setValue('');
      inputRef.current?.focus();
      prevCurrentId.current = game.currentId;
    }
  }, [game.currentId]);

  const onChangeText = (text: string) => {
    if (game.status === 'idle') game.start();
    setValue(text);
    const matched = game.guess(text);
    if (matched) {
      setFlash('correct');
      setTimeout(() => setFlash(null), 600);
    }
  };

  const handleSkip = () => {
    game.skip();
    setFlash(null);
  };

  const over = game.status === 'won' || game.status === 'ended';
  const urgent = game.remainingSec <= 30 && game.status === 'playing';

  // Find the display name of the current challenge for the prompt
  const currentAnswer = quiz.answers.find(a => a.id === game.currentId);
  const skipped = game.currentId ? game.skippedIds.has(game.currentId) : false;

  return (
    <View style={gsStyles.container}>
      <View style={gsStyles.top}>
        <Text style={gsStyles.title} numberOfLines={2}>{quiz.title}</Text>

        <View style={gsStyles.statsWrap}>
          <StatsBar
            clock={game.clock}
            found={game.found}
            total={game.total}
            percent={game.percent}
            urgent={urgent}
          />
        </View>

        {!over ? (
          <View style={spStyles.inputRow}>
            <TextInput
              ref={inputRef}
              value={value}
              onChangeText={onChangeText}
              onFocus={() => game.status === 'idle' && game.start()}
              placeholder={currentAnswer ? `Name the highlighted ${quiz.board.type === 'map' ? 'region' : 'item'}…` : 'Type an answer…'}
              placeholderTextColor={theme.color.textDim}
              autoCorrect={false}
              autoCapitalize="none"
              style={[
                gsStyles.input,
                spStyles.inputFlex,
                urgent && gsStyles.inputUrgent,
                flash === 'correct' && spStyles.inputCorrect,
              ]}
            />
            <Pressable
              style={[spStyles.skipBtn, skipped && spStyles.skipBtnSkipped]}
              onPress={handleSkip}
            >
              <Text style={spStyles.skipBtnText}>
                {skipped ? 'Next →' : 'Skip →'}
              </Text>
            </Pressable>
          </View>
        ) : (
          <EndBanner
            status={game.status as 'won' | 'ended'}
            found={game.found}
            total={game.total}
            onPlayAgain={onPlayAgain}
            onChangeLevel={onChangeLevel}
          />
        )}
      </View>

      <ScrollView
        style={gsStyles.scroll}
        contentContainerStyle={gsStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Board
          quiz={quiz}
          foundIds={game.foundIds}
          revealed={game.revealed}
          highlightedId={over ? null : game.currentId}
        />

        {!over && (
          <Pressable style={gsStyles.giveUp} onPress={game.giveUp}>
            <Text style={gsStyles.giveUpText}>Give up</Text>
          </Pressable>
        )}
      </ScrollView>
    </View>
  );
}

// ── Shared end-of-game banner ─────────────────────────────────────────────────

function EndBanner({
  status, found, total, onPlayAgain, onChangeLevel,
}: {
  status: 'won' | 'ended';
  found: number;
  total: number;
  onPlayAgain: () => void;
  onChangeLevel?: () => void;
}) {
  return (
    <View style={[
      gsStyles.banner,
      status === 'won' ? gsStyles.bannerWon : gsStyles.bannerEnded,
    ]}>
      <Text style={gsStyles.bannerIcon}>{status === 'won' ? '🏆' : '⏰'}</Text>
      <Text style={gsStyles.bannerText}>
        {status === 'won'
          ? `Perfect — all ${total} found!`
          : `Time's up · ${found} / ${total} found`}
      </Text>
      <View style={gsStyles.bannerBtns}>
        <Pressable style={gsStyles.replayBtn} onPress={onPlayAgain}>
          <Text style={gsStyles.replayBtnText}>Play again</Text>
        </Pressable>
        {onChangeLevel ? (
          <Pressable style={gsStyles.changeLevelBtn} onPress={onChangeLevel}>
            <Text style={gsStyles.changeLevelBtnText}>Change level</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

// ── Shared styles ─────────────────────────────────────────────────────────────

const gsStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.color.bg },

  top: {
    paddingHorizontal: theme.space(4),
    paddingTop: theme.space(4),
    paddingBottom: theme.space(4),
    gap: theme.space(3),
    borderBottomWidth: 1,
    borderBottomColor: theme.color.border,
    backgroundColor: theme.color.surface,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: theme.color.text,
    letterSpacing: -0.3,
  },
  desc: { fontSize: 14, color: theme.color.textMuted, marginTop: -theme.space(1) },
  statsWrap: {},

  input: {
    height: 54,
    borderRadius: theme.radius.md,
    borderWidth: 2,
    borderColor: theme.color.borderBright,
    paddingHorizontal: theme.space(4),
    fontSize: 17,
    color: theme.color.text,
    backgroundColor: theme.color.card,
    outlineStyle: 'none',
  } as object,
  inputUrgent: { borderColor: 'rgba(239,68,68,0.6)' },

  banner: {
    borderRadius: theme.radius.md,
    padding: theme.space(3),
    gap: theme.space(2),
    borderWidth: 1,
  },
  bannerWon: {
    backgroundColor: theme.color.foundBg,
    borderColor: 'rgba(16,185,129,0.3)',
  },
  bannerEnded: {
    backgroundColor: theme.color.card,
    borderColor: theme.color.border,
  },
  bannerIcon: { fontSize: 22 },
  bannerText: { fontSize: 15, fontWeight: '600', color: theme.color.text },
  bannerBtns: { flexDirection: 'row', gap: theme.space(2), flexWrap: 'wrap' },
  replayBtn: {
    paddingVertical: theme.space(2),
    paddingHorizontal: theme.space(4),
    borderRadius: theme.radius.md,
    backgroundColor: theme.color.accent,
  },
  replayBtnText: { fontSize: 14, fontWeight: '700', color: '#fff' },
  changeLevelBtn: {
    paddingVertical: theme.space(2),
    paddingHorizontal: theme.space(4),
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.color.borderBright,
  },
  changeLevelBtnText: { fontSize: 14, fontWeight: '600', color: theme.color.textMuted },

  scroll: { flex: 1 },
  scrollContent: {
    padding: theme.space(4),
    paddingBottom: theme.space(12),
    gap: theme.space(4),
  },

  giveUp: {
    alignSelf: 'flex-start',
    paddingVertical: theme.space(2),
    paddingHorizontal: theme.space(3),
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.4)',
  },
  giveUpText: { fontSize: 14, color: theme.color.danger },
});

const spStyles = StyleSheet.create({
  inputRow: { flexDirection: 'row', gap: theme.space(2), alignItems: 'center' },
  inputFlex: { flex: 1 },
  inputCorrect: { borderColor: theme.color.found },
  skipBtn: {
    height: 54,
    paddingHorizontal: theme.space(3),
    borderRadius: theme.radius.md,
    borderWidth: 2,
    borderColor: theme.color.borderBright,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.color.card,
    minWidth: 70,
  },
  skipBtnSkipped: { borderColor: theme.color.warning },
  skipBtnText: { fontSize: 14, fontWeight: '700', color: theme.color.textMuted },
});

// ── Public component ─────────────────────────────────────────────────────────

export function QuizPlayer({ quiz }: { quiz: Quiz }) {
  const hasLevels = !!quiz.levels?.length;
  const isSpotlight = quiz.board.mode === 'spotlight';

  const [selectedLevel, setSelectedLevel] = useState<string | null>(
    hasLevels ? null : '__none__',
  );
  const [activeQuiz, setActiveQuiz] = useState<Quiz>(quiz);
  const [gameKey, setGameKey] = useState(0);

  function handleSelectLevel(levelId: string) {
    setSelectedLevel(levelId);
    setActiveQuiz(resolveLevel(quiz, levelId));
    setGameKey(k => k + 1);
  }

  function handlePlayAgain() {
    if (selectedLevel && selectedLevel !== '__none__') {
      setActiveQuiz(resolveLevel(quiz, selectedLevel));
    }
    setGameKey(k => k + 1);
  }

  function handleChangeLevel() {
    setSelectedLevel(null);
  }

  if (hasLevels && selectedLevel === null) {
    return <LevelPicker quiz={quiz} onSelect={handleSelectLevel} />;
  }

  const Screen = isSpotlight ? SpotlightGameScreen : GameScreen;

  return (
    <Screen
      key={gameKey}
      quiz={activeQuiz}
      onPlayAgain={handlePlayAgain}
      onChangeLevel={hasLevels ? handleChangeLevel : undefined}
    />
  );
}
