import { Line, Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend);

export default function ProgressPage() {
  const xpGrowth = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'XP growth',
        borderColor: '#38bdf8',
        backgroundColor: 'rgba(56, 189, 248, 0.18)',
        data: [120, 210, 310, 420],
        tension: 0.35,
        fill: true
      }
    ]
  };

  const accuracyChart = {
    labels: ['Correct', 'Incorrect'],
    datasets: [
      {
        data: [82, 18],
        backgroundColor: ['#22c55e', '#0f172a'],
        borderWidth: 0
      }
    ]
  };

  const lessonChart = {
    labels: ['Vocabulary', 'Grammar', 'Conversation', 'Pronunciation'],
    datasets: [
      {
        label: 'Lessons completed',
        data: [18, 12, 10, 8],
        backgroundColor: ['#38bdf8', '#7c3aed', '#ea580c', '#22c55e']
      }
    ]
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8">
        <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Analytics</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">Track your learning progress.</h1>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Weekly XP chart</p>
            <div className="mt-6 h-72">
              <Line data={xpGrowth} options={{ responsive: true, plugins: { legend: { display: false } } }} />
            </div>
          </div>
          <div className="grid gap-6">
            <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Accuracy</p>
              <div className="mt-6 h-60">
                <Pie data={accuracyChart} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Lesson completion</p>
              <div className="mt-6 h-60">
                <Bar data={lessonChart} options={{ responsive: true, plugins: { legend: { display: false } } }} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            { label: 'Lessons completed', value: '48' },
            { label: 'Daily learning time', value: '32m' },
            { label: 'Quiz history', value: '14 attempts' }
          ].map((item) => (
            <div key={item.label} className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{item.label}</p>
              <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
