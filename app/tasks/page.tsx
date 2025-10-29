'use client';

import { mockTasks, currentUser, partner, categories } from '@/lib/data';
import { Task } from '@/lib/types';
import { getDaysOverdue, getDaysUntil, formatTimeEstimate } from '@/lib/utils';
import Link from 'next/link';
import { useState } from 'react';

export default function TasksPage() {
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [assigneeFilter, setAssigneeFilter] = useState<string>('all');

  let filteredTasks = mockTasks;

  // Filter by status
  if (filter !== 'all') {
    filteredTasks = filteredTasks.filter(task => task.status === filter);
  }

  // Filter by category
  if (categoryFilter !== 'all') {
    filteredTasks = filteredTasks.filter(task => task.category === categoryFilter);
  }

  // Filter by assignee
  if (assigneeFilter !== 'all') {
    if (assigneeFilter === 'me') {
      filteredTasks = filteredTasks.filter(task => task.assignedTo === currentUser.id);
    } else if (assigneeFilter === 'partner') {
      filteredTasks = filteredTasks.filter(task => task.assignedTo === partner.id);
    } else if (assigneeFilter === 'joint') {
      filteredTasks = filteredTasks.filter(task => task.assignedTo === null);
    }
  }

  // Sort tasks
  filteredTasks = filteredTasks.sort((a, b) => {
    // Pending tasks first
    if (a.status !== b.status) {
      return a.status === 'pending' ? -1 : 1;
    }

    // For pending tasks, sort by urgency
    if (a.status === 'pending') {
      const aOverdue = a.deadline && a.deadline < new Date();
      const bOverdue = b.deadline && b.deadline < new Date();

      if (aOverdue && !bOverdue) return -1;
      if (!aOverdue && bOverdue) return 1;

      if (a.deadline && b.deadline) {
        return a.deadline.getTime() - b.deadline.getTime();
      }

      if (a.deadline) return -1;
      if (b.deadline) return 1;
    }

    // For completed tasks, sort by completion date (newest first)
    if (a.status === 'completed' && a.completedAt && b.completedAt) {
      return b.completedAt.getTime() - a.completedAt.getTime();
    }

    return b.createdAt.getTime() - a.createdAt.getTime();
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <div className="w-full max-w-[390px] md:max-w-2xl lg:max-w-6xl mx-auto bg-[#f8f9fa] min-h-screen md:my-8 md:rounded-[30px] md:shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white px-5 md:px-8 lg:px-12 pt-12 md:pt-8 pb-6 md:rounded-t-[30px]">
          <div className="flex items-center mb-5">
            <Link href="/" className="text-2xl mr-3">
              ←
            </Link>
            <h1 className="text-2xl font-bold">All Tasks</h1>
          </div>

          {/* Filters */}
          <div className="space-y-3">
            {/* Status Filter */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  filter === 'all' ? 'bg-white text-[#667eea]' : 'bg-white/20 text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('pending')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  filter === 'pending' ? 'bg-white text-[#667eea]' : 'bg-white/20 text-white'
                }`}
              >
                Pending
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  filter === 'completed' ? 'bg-white text-[#667eea]' : 'bg-white/20 text-white'
                }`}
              >
                Completed
              </button>
            </div>

            {/* Category Filter */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-4 py-2 rounded-lg text-sm font-semibold text-gray-900 bg-white/90"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>

            {/* Assignee Filter */}
            <select
              value={assigneeFilter}
              onChange={(e) => setAssigneeFilter(e.target.value)}
              className="w-full px-4 py-2 rounded-lg text-sm font-semibold text-gray-900 bg-white/90"
            >
              <option value="all">All Assignees</option>
              <option value="me">Me</option>
              <option value="partner">Partner</option>
              <option value="joint">Joint Tasks</option>
            </select>
          </div>
        </div>

        {/* Task List */}
        <div className="px-5 md:px-8 lg:px-12 py-6 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <div className="text-4xl mb-3">📭</div>
              <div className="font-semibold">No tasks found</div>
              <div className="text-sm mt-1">Try adjusting your filters</div>
            </div>
          ) : (
            filteredTasks.map(task => {
              const categoryInfo = categories.find(c => c.id === task.category);
              const isOverdue = task.deadline && task.deadline < new Date();
              const assigneeName =
                task.assignedTo === currentUser.id
                  ? 'You'
                  : task.assignedTo === partner.id
                  ? partner.displayName
                  : 'Both';

              return (
                <Link
                  key={task.id}
                  href={`/tasks/${task.id}`}
                  className="block bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${
                        categoryInfo?.color || 'bg-gray-100'
                      }`}
                    >
                      {categoryInfo?.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div className={`font-semibold text-gray-900 ${task.status === 'completed' ? 'line-through opacity-60' : ''}`}>
                          {task.title}
                        </div>
                        {task.status === 'completed' && (
                          <div className="text-green-500 text-xl flex-shrink-0">✓</div>
                        )}
                      </div>

                      <div className="text-xs text-gray-600 space-y-1">
                        <div>👤 {assigneeName}</div>

                        {task.deadline && task.status === 'pending' && (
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

                        {task.estimatedMinutes && (
                          <div>⏱️ {formatTimeEstimate(task.estimatedMinutes)}</div>
                        )}

                        {task.status === 'completed' && task.completedAt && (
                          <div className="text-green-600">
                            ✓ Completed {new Date(task.completedAt).toLocaleDateString()}
                          </div>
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
          <Link href="/" className="text-center flex-1 text-gray-400 hover:text-[#667eea] transition-colors">
            <div className="text-2xl mb-1">🏠</div>
            <div className="text-[11px] font-semibold">Home</div>
          </Link>
          <Link href="/tasks" className="text-center flex-1 text-[#667eea]">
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
