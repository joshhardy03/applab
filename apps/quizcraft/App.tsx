import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import type { Quiz } from './core/quiz';
import { HomeScreen } from './src/screens/HomeScreen';
import { QuizPlayer } from './src/components/QuizPlayer';
import { theme } from './src/theme';

export default function App() {
  const [quiz, setQuiz] = useState<Quiz | null>(null);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" backgroundColor={theme.color.bg} />

        {quiz ? (
          <>
            <View style={styles.nav}>
              <Pressable onPress={() => setQuiz(null)} hitSlop={16} style={styles.backBtn}>
                <Text style={styles.backArrow}>←</Text>
                <Text style={styles.backText}>Quizzes</Text>
              </Pressable>
            </View>
            <QuizPlayer key={quiz.id} quiz={quiz} />
          </>
        ) : (
          <HomeScreen onSelect={setQuiz} />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.color.bg },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.space(4),
    paddingVertical: theme.space(3),
    borderBottomWidth: 1,
    borderBottomColor: theme.color.border,
    backgroundColor: theme.color.surface,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: theme.space(2) },
  backArrow: { fontSize: 20, color: theme.color.accentLight, lineHeight: 24 },
  backText: { fontSize: 15, fontWeight: '600', color: theme.color.accentLight },
});
