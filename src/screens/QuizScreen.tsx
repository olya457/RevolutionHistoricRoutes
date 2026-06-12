import React, {useState} from 'react';
import {Image, Modal, Pressable, StyleSheet, Text, View} from 'react-native';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {images} from '../data/assets';
import {quizQuestions} from '../data/quiz';
import {colors, radii} from '../theme';

type QuizMode = 'intro' | 'question' | 'complete';

export function QuizScreen() {
  const [mode, setMode] = useState<QuizMode>('intro');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [exitVisible, setExitVisible] = useState(false);

  const question = quizQuestions[index];
  const last = index === quizQuestions.length - 1;

  function start() {
    setIndex(0);
    setSelected(null);
    setMode('question');
  }

  function continueQuiz() {
    if (!selected) {
      return;
    }

    if (last) {
      setMode('complete');
      return;
    }

    setIndex(value => value + 1);
    setSelected(null);
  }

  function confirmExit() {
    setExitVisible(false);
    setMode('intro');
    setIndex(0);
    setSelected(null);
  }

  if (mode === 'intro') {
    return (
      <Screen scroll={false} contentStyle={styles.screenContent}>
        <View style={[styles.intro, styles.contentOffset]}>
          <Image
            source={images.quizIntro}
            resizeMode="cover"
            style={styles.introImage}
          />
          <Text style={styles.introTitle}>Revolution Quiz</Text>
          <Text style={styles.introText}>
            Answer questions based on the historical articles.
          </Text>
          <PrimaryButton
            title="Start Quiz"
            onPress={start}
            style={styles.fullButton}
          />
        </View>
      </Screen>
    );
  }

  if (mode === 'complete') {
    return (
      <Screen scroll={false} contentStyle={styles.screenContent}>
        <View style={[styles.complete, styles.contentOffset]}>
          <Image
            source={images.quizComplete}
            resizeMode="cover"
            style={styles.completeImage}
          />
          <Text style={styles.introTitle}>Quiz Complete</Text>
          <Text style={styles.introText}>
            You answered most questions correctly.
          </Text>
          <PrimaryButton
            title="Restart Quiz"
            onPress={start}
            style={styles.fullButton}
          />
        </View>
      </Screen>
    );
  }

  return (
    <Screen scroll={false} contentStyle={styles.screenContent}>
      <View style={[styles.questionContent, styles.contentOffset]}>
        <View style={styles.quizTop}>
          <Text style={styles.progressText}>
            Question {index + 1} of {quizQuestions.length}
          </Text>
          <Pressable
            onPress={() => setExitVisible(true)}
            style={styles.exitButton}>
            <Text style={styles.exitText}>Exit</Text>
          </Pressable>
        </View>
        <Text style={styles.question}>{question.question}</Text>
        <View style={styles.answers}>
          {question.answers.map(answer => {
            const active = selected === answer;
            const showResult = selected !== null;
            const correct = answer === question.correctAnswer;
            const wrong = active && showResult && !correct;

            return (
              <Pressable
                key={answer}
                disabled={showResult}
                onPress={() => setSelected(answer)}
                style={[
                  styles.answer,
                  active && styles.answerActive,
                  showResult && correct && styles.answerCorrect,
                  wrong && styles.answerWrong,
                ]}>
                <Text style={styles.answerText}>{answer}</Text>
              </Pressable>
            );
          })}
        </View>
        {selected ? (
          <PrimaryButton
            title={last ? 'Finish Quiz' : 'Next Question →'}
            onPress={continueQuiz}
            style={styles.nextButton}
          />
        ) : null}
        <Modal visible={exitVisible} transparent animationType="fade">
          <View style={styles.modalRoot}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>Exit Quiz?</Text>
              <Text style={styles.modalText}>
                Your progress will not be saved.
              </Text>
              <View style={styles.modalActions}>
                <PrimaryButton
                  title="Cancel"
                  variant="soft"
                  onPress={() => setExitVisible(false)}
                  style={styles.modalButton}
                />
                <PrimaryButton
                  title="Exit"
                  onPress={confirmExit}
                  style={styles.modalButton}
                />
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screenContent: {
    flex: 1,
  },
  contentOffset: {
    transform: [{translateY: 20}],
  },
  intro: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 22,
    gap: 18,
  },
  introImage: {
    width: '86%',
    maxWidth: 302,
    alignSelf: 'center',
    aspectRatio: 1,
    borderRadius: radii.md,
    backgroundColor: colors.panel,
  },
  introTitle: {
    color: colors.text,
    fontSize: 22,
    lineHeight: 29,
    fontWeight: '800',
  },
  introText: {
    color: colors.textMuted,
    fontSize: 16,
    lineHeight: 25,
    maxWidth: 300,
  },
  fullButton: {
    marginTop: 12,
  },
  complete: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 22,
    gap: 18,
  },
  completeImage: {
    width: '86%',
    maxWidth: 302,
    alignSelf: 'center',
    aspectRatio: 1,
    borderRadius: radii.md,
    backgroundColor: colors.panel,
  },
  questionContent: {
    flex: 1,
    paddingTop: 34,
  },
  quizTop: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressText: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
  },
  exitButton: {
    minWidth: 52,
    minHeight: 34,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exitText: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
  },
  question: {
    color: colors.text,
    fontSize: 21,
    lineHeight: 28,
    fontWeight: '800',
    marginBottom: 14,
  },
  answers: {
    gap: 10,
  },
  answer: {
    minHeight: 44,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.panelSoft,
    justifyContent: 'center',
    paddingHorizontal: 15,
  },
  answerActive: {
    borderColor: colors.borderActive,
  },
  answerCorrect: {
    borderColor: colors.green,
    backgroundColor: 'rgba(55, 194, 106, 0.16)',
  },
  answerWrong: {
    borderColor: colors.red,
    backgroundColor: 'rgba(228, 84, 101, 0.18)',
  },
  answerText: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
  },
  nextButton: {
    marginTop: 14,
  },
  modalRoot: {
    flex: 1,
    backgroundColor: 'rgba(2, 4, 18, 0.78)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 38,
  },
  modalCard: {
    width: '100%',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.panelSoft,
    padding: 22,
    gap: 14,
  },
  modalTitle: {
    color: colors.text,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '800',
  },
  modalText: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
  modalButton: {
    flex: 1,
  },
});
