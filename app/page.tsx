import { mockTasks, currentUser, partner, categories } from '@/lib/data';
import {
  getMyTasks,
  getPartnerTasks,
  getQuickWinTask,
  getUrgentTasks,
  getTasksByCategory,
  getCompletedTasks,
  getWeeklyCompletionPercentage,
  getDaysOverdue,
  getDaysUntil,
  getDaysSince,
  formatTimeEstimate,
  getUrgentCountByCategory,
} from '@/lib/utils';
import Link from 'next/link';

export default function Home() {
  const myTasks = getMyTasks(mockTasks);
  const partnerTasks = getPartnerTasks(mockTasks, partner.id);
  const quickWin = getQuickWinTask(mockTasks);
  const urgentTasks = getUrgentTasks(mockTasks).slice(0, 3);
  const recentWins = getCompletedTasks(mockTasks).slice(0, 3);
  const weeklyCompletion = getWeeklyCompletionPercentage(mockTasks);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <div className="w-full max-w-[390px] md:max-w-2xl lg:max-w-6xl mx-auto bg-[#f8f9fa] md:rounded-[30px] md:shadow-2xl min-h-screen overflow-hidden md:my-8">
        {/* Status Bar - only on mobile */}
        <div className="bg-white px-5 py-2 flex justify-between text-xs text-gray-800 md:hidden">
          <span>9:41</span>
          <span>📶 📡 🔋</span>
        </div>

        {/* Header */}
        <div className="bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white px-5 md:px-8 lg:px-12 pt-5 md:pt-8 pb-8 md:rounded-t-[30px]">
          <div className="flex justify-between items-center mb-5">
            <h1 className="text-2xl font-bold">Good Morning, {currentUser.displayName}</h1>
            <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center font-bold">
              {currentUser.displayName[0]}
            </div>
          </div>

          {/* Partnership Score */}
          <div className="bg-white/20 rounded-2xl px-4 py-3 flex justify-between items-center">
            <div className="text-center flex-1">
              <div className="text-[11px] opacity-90 mb-1">Your Tasks</div>
              <div className="text-lg font-bold">{myTasks.length}</div>
            </div>
            <div className="w-px h-8 bg-white/30 mx-2"></div>
            <div className="text-center flex-1">
              <div className="text-[11px] opacity-90 mb-1">Partner&apos;s Tasks</div>
              <div className="text-lg font-bold">{partnerTasks.length}</div>
            </div>
            <div className="w-px h-8 bg-white/30 mx-2"></div>
            <div className="text-center flex-1">
              <div className="text-[11px] opacity-90 mb-1">This Week</div>
              <div className="text-lg font-bold">{weeklyCompletion}%</div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-[#f8f9fa] rounded-t-3xl -mt-4 px-5 md:px-8 lg:px-12 pt-6 pb-24 min-h-[600px]">
          {/* Quick Win */}
          {quickWin && (
            <div className="bg-gradient-to-br from-[#ff6b6b] to-[#ee5a6f] text-white rounded-2xl p-5 mb-5 shadow-lg shadow-red-500/30">
              <h2 className="text-base mb-2 flex items-center font-semibold">
                <span className="mr-2 text-xl">⚡</span>
                Your Quick Win
              </h2>
              <div className="text-lg font-semibold mb-2">{quickWin.title}</div>
              <div className="text-sm opacity-90 mb-3">
                ⏱️ {quickWin.estimatedMinutes ? formatTimeEstimate(quickWin.estimatedMinutes) : 'No estimate'} •
                Been waiting {getDaysSince(quickWin.createdAt)} day{getDaysSince(quickWin.createdAt) !== 1 ? 's' : ''}
              </div>
              <button className="bg-white/30 hover:bg-white/40 border-none text-white px-5 py-2.5 rounded-xl font-semibold transition-all hover:scale-105">
                ✓ Mark Done
              </button>
            </div>
          )}

          {/* Urgent Items */}
          {urgentTasks.length > 0 && (
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <div className="text-lg font-bold text-gray-900">Needs Attention</div>
                <Link href="/tasks" className="text-sm text-[#667eea] font-semibold">
                  See all ({urgentTasks.length})
                </Link>
              </div>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                {urgentTasks.map((task, index) => {
                  const categoryInfo = categories.find(c => c.id === task.category);
                  const isOverdue = task.deadline && task.deadline < new Date();
                  const daysInfo = task.deadline
                    ? isOverdue
                      ? `Overdue by ${getDaysOverdue(task.deadline)} week${getDaysOverdue(task.deadline) > 7 ? 's' : ' days'}`
                      : `Due in ${getDaysUntil(task.deadline)} days`
                    : `Added ${getDaysSince(task.createdAt)} days ago`;

                  return (
                    <div
                      key={task.id}
                      className={`p-4 flex items-center justify-between ${
                        index !== urgentTasks.length - 1 ? 'border-b border-gray-100' : ''
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mr-3 ${
                          categoryInfo?.color || 'bg-gray-100'
                        }`}
                      >
                        {categoryInfo?.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 text-sm mb-1">
                          {task.title}
                        </div>
                        <div className="text-xs text-[#ff6b6b] font-semibold">⏰ {daysInfo}</div>
                        <div className="text-[11px] text-gray-600 mt-0.5">
                          👤 {task.assignedTo === currentUser.id ? 'Assigned to you' : task.assignedTo === partner.id ? `Assigned to ${partner.displayName}` : 'Joint task'}
                          {isOverdue && (
                            <span className="ml-2 bg-[#ff6b6b] text-white text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">
                              Urgent
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Categories */}
          <div className="mb-6">
            <div className="text-lg font-bold text-gray-900 mb-3">Categories</div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3 md:gap-4">
              {categories.map(category => {
                const taskCount = getTasksByCategory(mockTasks, category.id).length;
                const urgentCount = getUrgentCountByCategory(mockTasks, category.id);

                return (
                  <Link
                    key={category.id}
                    href={`/category/${category.id}`}
                    className="bg-white rounded-2xl p-5 text-center shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
                  >
                    <div className="text-3xl mb-2">{category.icon}</div>
                    <div className="font-semibold text-gray-900 text-sm mb-1">
                      {category.name}
                    </div>
                    <div className="text-xs text-gray-600">
                      {taskCount} task{taskCount !== 1 ? 's' : ''}
                    </div>
                    {urgentCount > 0 && (
                      <div className="bg-[#ff6b6b] text-white text-[10px] px-2 py-0.5 rounded-lg inline-block mt-1 font-semibold">
                        {urgentCount} urgent
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Recent Wins */}
          {recentWins.length > 0 && (
            <div className="mb-6">
              <div className="text-lg font-bold text-gray-900 mb-3">Recent Wins 🎉</div>
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                {recentWins.map((task, index) => {
                  const completedByUser = task.completedBy === currentUser.id ? currentUser : partner;
                  return (
                    <div
                      key={task.id}
                      className={`flex items-center py-2.5 ${
                        index !== recentWins.length - 1 ? 'border-b border-gray-100' : ''
                      }`}
                    >
                      <div className="text-green-500 text-xl mr-3">✓</div>
                      <div className="flex-1 text-sm text-gray-600">
                        <span className="font-semibold text-gray-900">
                          {completedByUser.displayName}
                        </span>{' '}
                        {task.title.toLowerCase()}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* FAB Buttons */}
        <div className="fixed bottom-24 md:bottom-28 right-0 left-0 max-w-[390px] md:max-w-2xl lg:max-w-6xl mx-auto px-5 md:px-8 lg:px-12 pointer-events-none">
          <div className="flex gap-3 justify-end pointer-events-auto">
            <button
              className="w-14 h-14 rounded-full bg-white text-[#667eea] shadow-lg hover:scale-110 transition-transform flex items-center justify-center text-2xl"
              title="Voice add"
            >
              🎤
            </button>
            <button
              className="w-14 h-14 rounded-full bg-white text-[#667eea] shadow-lg hover:scale-110 transition-transform flex items-center justify-center text-2xl"
              title="Photo add"
            >
              📸
            </button>
            <Link
              href="/tasks/new"
              className="w-16 h-16 rounded-full bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white shadow-lg hover:scale-110 transition-transform flex items-center justify-center text-3xl font-bold"
              title="Add task"
            >
              +
            </Link>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 max-w-[390px] md:max-w-2xl lg:max-w-6xl mx-auto w-full bg-white px-5 md:px-8 lg:px-12 py-3 pb-5 flex justify-around border-t border-gray-100 md:rounded-b-[30px]">
          <Link href="/" className="text-center flex-1 text-[#667eea]">
            <div className="text-2xl mb-1">🏠</div>
            <div className="text-[11px] font-semibold">Home</div>
          </Link>
          <Link href="/tasks" className="text-center flex-1 text-gray-400 hover:text-[#667eea] transition-colors">
            <div className="text-2xl mb-1">📋</div>
            <div className="text-[11px] font-semibold">All Tasks</div>
          </Link>
          <Link href="/insights" className="text-center flex-1 text-gray-400 hover:text-[#667eea] transition-colors">
            <div className="text-2xl mb-1">📊</div>
            <div className="text-[11px] font-semibold">Insights</div>
          </Link>
          <Link href="/settings" className="text-center flex-1 text-gray-400 hover:text-[#667eea] transition-colors">
            <div className="text-2xl mb-1">⚙️</div>
            <div className="text-[11px] font-semibold">Settings</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
