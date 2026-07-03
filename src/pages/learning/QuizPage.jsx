import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { quizQuestions } from '../../data/learningData.js';

const initialQuizState = {
  currentIndex: 0,
  score: 0,
  answers: [],
  completed: false
};

export default function QuizPage() {
  const [quiz, setQuiz] = useState(initialQuizState);
  const [selectedOption, setSelectedOption] = useState('');
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = quizQuestions[quiz.currentIndex];
  const isMultipleChoice = currentQuestion.type === 'multiple-choice';

  function handleAnswer(answer) {
    if (quiz.completed) return;
    const isCorrect = answer === currentQuestion.answer;
    setQuiz((prev) => ({
      ...prev,
      score: prev.score + (isCorrect ? 1 : 0),
      answers: [...prev.answers, { question: currentQuestion.question, answer, correct: isCorrect }]
    }));
    setSelectedOption('');
    const nextIndex = quiz.currentIndex + 1;
    if (nextIndex >= quizQuestions.length) {
      setQuiz((prev) => ({ ...prev, completed: true }));
      setShowResults(true);
    } else {
      setQuiz((prev) => ({ ...prev, currentIndex: nextIndex }));
    }
  }

  function handleSubmitBlank(event) {
    event.preventDefault();
    handleAnswer(selectedOption.trim());
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8">
        <section className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Quiz module</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Test your vocabulary and grammar mastery.</h1>
            </div>
            <div className="rounded-3xl bg-slate-950/90 px-4 py-3 text-sm text-slate-300">Question {quiz.currentIndex + 1}/{quizQuestions.length}</div>
          </div>

          <div className="mt-8 rounded-[2rem] border border-slate-800/80 bg-slate-950/90 p-8">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">{currentQuestion.type.replace(/-/g, ' ')}</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">{currentQuestion.question}</h2>

            <div className="mt-8 space-y-4">
              {isMultipleChoice ? (
                currentQuestion.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleAnswer(option)}
                    className="w-full rounded-3xl border border-slate-700/80 bg-slate-900/90 px-5 py-4 text-left text-slate-100 transition hover:border-cyan-400/50"
                  >
                    {option}
                  </button>
                ))
              ) : (
                <form onSubmit={handleSubmitBlank} className="space-y-4">
                  <input
                    type="text"
                    value={selectedOption}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    placeholder="Type your answer..."
                    className="w-full rounded-3xl border border-slate-700/80 bg-slate-950/90 px-5 py-4 text-slate-100 outline-none focus:border-cyan-400"
                  />
                  <button
                    type="submit"
                    className="rounded-3xl bg-cyan-500/15 px-6 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
                  >
                    Submit answer
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {showResults && (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] border border-cyan-500/20 bg-cyan-500/10 p-8 shadow-soft"
          >
            <div className="flex flex-col gap-4 text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Quiz complete</p>
              <h2 className="text-4xl font-semibold text-white">Well done!</h2>
              <p className="text-slate-300">Score: {quiz.score}/{quizQuestions.length}</p>
              <p className="text-slate-300">Accuracy: {Math.round((quiz.score / quizQuestions.length) * 100)}%</p>
              <div className="mt-6 inline-flex items-center justify-center rounded-full bg-slate-950/90 px-5 py-3 text-slate-100">Confetti unlocked 🎉</div>
            </div>
          </motion.section>
        )}
      </div>
    </main>
  );
}
