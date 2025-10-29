import { mockTasks, categories } from '@/lib/data';
import { getTasksByCategory, getDaysOverdue, getDaysUntil } from '@/lib/utils';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const categoryInfo = categories.find(c => c.id === params.slug);

  if (!categoryInfo) {
    notFound();
  }

  const tasks = getTasksByCategory(mockTasks, params.slug);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <div className="w-full max-w-[390px] md:max-w-2xl lg:max-w-6xl mx-auto bg-[#f8f9fa] min-h-screen md:my-8 md:rounded-[30px] md:shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white px-5 md:px-8 lg:px-12 pt-12 md:pt-8 pb-6 md:rounded-t-[30px]">
          <div className="flex items-center mb-4">
            <Link href="/" className="text-2xl mr-3">
              ←
            </Link>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <span className="text-3xl">{categoryInfo.icon}</span>
              {categoryInfo.name}
            </h1>
          </div>
          <p className="text-white/80 text-sm">{tasks.length} pending task{tasks.length !== 1 ? 's' : ''}</p>
        </div>

        {/* Task List */}
        <div className="px-5 md:px-8 lg:px-12 py-6 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {tasks.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <div className="text-4xl mb-3">✨</div>
              <div className="font-semibold">All caught up!</div>
              <div className="text-sm mt-1">No pending tasks in this category</div>
            </div>
          ) : (
            tasks.map(task => {
              const isOverdue = task.deadline && task.deadline < new Date();

              return (
                <Link
                  key={task.id}
                  href={`/tasks/${task.id}`}
                  className="block bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 mb-2">{task.title}</div>

                      <div className="text-xs text-gray-600 space-y-1">
                        {task.deadline && (
                          <div className={isOverdue ? 'text-[#ff6b6b] font-semibold' : ''}>
                            ⏰{' '}
                            {isOverdue
                              ? `Overdue by ${getDaysOverdue(task.deadline)} days`
                              : `Due in ${getDaysUntil(task.deadline)} days`}
                            {isOverdue && (
                              <span className="ml-2 bg-[#ff6b6b] text-white text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">
                                Urgent
                              </span>
                            )}
                          </div>
                        )}

                        {task.notes && (
                          <div className="text-gray-500 mt-2 line-clamp-2">{task.notes}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })
          )}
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
