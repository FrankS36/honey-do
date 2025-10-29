import { mockTasks, currentUser, partner, categories } from '@/lib/data';
import { getMyTasks, getPartnerTasks, getCompletedTasks, getWeeklyCompletionPercentage } from '@/lib/utils';
import Link from 'next/link';

export default function InsightsPage() {
  const myPendingTasks = getMyTasks(mockTasks);
  const partnerPendingTasks = getPartnerTasks(mockTasks, partner.id);
  const completedTasks = getCompletedTasks(mockTasks);
  const weeklyCompletion = getWeeklyCompletionPercentage(mockTasks);

  // Calculate completed tasks by user
  const myCompletedTasks = completedTasks.filter(task => task.completedBy === currentUser.id);
  const partnerCompletedTasks = completedTasks.filter(task => task.completedBy === partner.id);

  // Calculate tasks by category
  const tasksByCategory = categories.map(cat => ({
    ...cat,
    count: mockTasks.filter(task => task.category === cat.id && task.status === 'pending').length,
  }));

  // Calculate total pending and completed
  const totalPending = mockTasks.filter(task => task.status === 'pending').length;
  const totalCompleted = completedTasks.length;
  const total = mockTasks.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <div className="w-full max-w-[390px] md:max-w-2xl lg:max-w-6xl mx-auto bg-[#f8f9fa] min-h-screen md:my-8 md:rounded-[30px] md:shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white px-5 md:px-8 lg:px-12 pt-12 md:pt-8 pb-6 md:rounded-t-[30px]">
          <h1 className="text-2xl font-bold">Insights</h1>
          <p className="text-white/80 text-sm mt-1">Your household stats</p>
        </div>

        {/* Content */}
        <div className="px-5 md:px-8 lg:px-12 py-6 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Weekly Progress */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span>📈</span> Weekly Progress
            </h2>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#667eea] mb-2">{weeklyCompletion}%</div>
              <div className="text-sm text-gray-600">Tasks completed this week</div>
            </div>
            <div className="mt-4 bg-gray-100 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#667eea] to-[#764ba2] h-full rounded-full transition-all"
                style={{ width: `${weeklyCompletion}%` }}
              />
            </div>
          </div>

          {/* Task Distribution */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span>📊</span> Task Distribution
            </h2>
            <div className="space-y-4">
              {/* You */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-semibold text-gray-900">You ({currentUser.displayName})</span>
                  <span className="text-gray-600">{myPendingTasks.length} pending</span>
                </div>
                <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-[#667eea] h-full rounded-full"
                    style={{
                      width: `${totalPending > 0 ? (myPendingTasks.length / totalPending) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              {/* Partner */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-semibold text-gray-900">{partner.displayName}</span>
                  <span className="text-gray-600">{partnerPendingTasks.length} pending</span>
                </div>
                <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-[#764ba2] h-full rounded-full"
                    style={{
                      width: `${totalPending > 0 ? (partnerPendingTasks.length / totalPending) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Completion Stats */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span>✅</span> Completions
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-[#667eea]/10 to-[#764ba2]/10 rounded-xl">
                <div className="text-3xl font-bold text-[#667eea]">{myCompletedTasks.length}</div>
                <div className="text-sm text-gray-600 mt-1">You completed</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-[#764ba2]/10 to-[#667eea]/10 rounded-xl">
                <div className="text-3xl font-bold text-[#764ba2]">{partnerCompletedTasks.length}</div>
                <div className="text-sm text-gray-600 mt-1">{partner.displayName} completed</div>
              </div>
            </div>
          </div>

          {/* Categories Breakdown */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span>🗂️</span> By Category
            </h2>
            <div className="space-y-3">
              {tasksByCategory.map(cat => (
                <div key={cat.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg ${cat.color} flex items-center justify-center text-xl`}>
                      {cat.icon}
                    </div>
                    <span className="font-semibold text-gray-900">{cat.name}</span>
                  </div>
                  <span className="text-gray-600 font-semibold">{cat.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Overall Stats */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span>📋</span> Overall
            </h2>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-2xl font-bold text-gray-900">{total}</div>
                <div className="text-xs text-gray-600 mt-1">Total Tasks</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-500">{totalPending}</div>
                <div className="text-xs text-gray-600 mt-1">Pending</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-500">{totalCompleted}</div>
                <div className="text-xs text-gray-600 mt-1">Completed</div>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 max-w-[390px] md:max-w-2xl lg:max-w-6xl mx-auto w-full bg-white px-5 md:px-8 lg:px-12 py-3 pb-5 flex justify-around border-t border-gray-100 md:rounded-b-[30px]">
          <Link href="/" className="text-center flex-1 text-gray-400 hover:text-[#667eea] transition-colors">
            <div className="text-2xl mb-1">🏠</div>
            <div className="text-[11px] font-semibold">Home</div>
          </Link>
          <Link href="/tasks" className="text-center flex-1 text-gray-400 hover:text-[#667eea] transition-colors">
            <div className="text-2xl mb-1">📋</div>
            <div className="text-[11px] font-semibold">All Tasks</div>
          </Link>
          <Link href="/insights" className="text-center flex-1 text-[#667eea]">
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
