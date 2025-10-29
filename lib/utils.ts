// Utility functions for HoneyDo app

import { Task, UserId } from './types';
import { currentUser } from './data';

// Get tasks for current user
export function getMyTasks(tasks: Task[]): Task[] {
  return tasks.filter(
    task => task.status === 'pending' && task.assignedTo === currentUser.id
  );
}

// Get tasks for partner
export function getPartnerTasks(tasks: Task[], partnerId: UserId): Task[] {
  return tasks.filter(
    task => task.status === 'pending' && task.assignedTo === partnerId
  );
}

// Get joint tasks (no assignee)
export function getJointTasks(tasks: Task[]): Task[] {
  return tasks.filter(task => task.status === 'pending' && task.assignedTo === null);
}

// Get completed tasks
export function getCompletedTasks(tasks: Task[]): Task[] {
  return tasks
    .filter(task => task.status === 'completed')
    .sort((a, b) => {
      const dateA = a.completedAt?.getTime() || 0;
      const dateB = b.completedAt?.getTime() || 0;
      return dateB - dateA;
    });
}

// Get urgent tasks (overdue or due soon)
export function getUrgentTasks(tasks: Task[]): Task[] {
  const now = new Date();
  const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  return tasks
    .filter(task => {
      if (task.status !== 'pending') return false;
      if (!task.deadline) return false;
      return task.deadline <= sevenDaysFromNow;
    })
    .sort((a, b) => {
      const dateA = a.deadline?.getTime() || Infinity;
      const dateB = b.deadline?.getTime() || Infinity;
      return dateA - dateB;
    });
}

// Get overdue tasks
export function getOverdueTasks(tasks: Task[]): Task[] {
  const now = new Date();
  return tasks.filter(
    task => task.status === 'pending' && task.deadline && task.deadline < now
  );
}

// Get quick win task (shortest estimated time, assigned to current user)
export function getQuickWinTask(tasks: Task[]): Task | null {
  const myPendingTasks = tasks.filter(
    task => task.status === 'pending' && task.assignedTo === currentUser.id
  );

  if (myPendingTasks.length === 0) return null;

  // Sort by estimated time (shortest first), then by age
  return myPendingTasks.sort((a, b) => {
    const timeA = a.estimatedMinutes || 999;
    const timeB = b.estimatedMinutes || 999;
    if (timeA !== timeB) return timeA - timeB;
    return a.createdAt.getTime() - b.createdAt.getTime();
  })[0];
}

// Get tasks by category
export function getTasksByCategory(tasks: Task[], category: string): Task[] {
  return tasks.filter(task => task.category === category && task.status === 'pending');
}

// Calculate days overdue
export function getDaysOverdue(deadline: Date): number {
  const now = new Date();
  const diff = now.getTime() - deadline.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

// Calculate days until deadline
export function getDaysUntil(deadline: Date): number {
  const now = new Date();
  const diff = deadline.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

// Calculate days since task was created
export function getDaysSince(date: Date): number {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

// Format time estimate
export function formatTimeEstimate(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min${minutes !== 1 ? 's' : ''}`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) {
    return `${hours} hour${hours !== 1 ? 's' : ''}`;
  }
  return `${hours}h ${mins}m`;
}

// Calculate completion percentage for the week
export function getWeeklyCompletionPercentage(tasks: Task[]): number {
  const now = new Date();
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const recentTasks = tasks.filter(task => task.createdAt >= oneWeekAgo);
  if (recentTasks.length === 0) return 0;

  const completed = recentTasks.filter(task => task.status === 'completed').length;
  return Math.round((completed / recentTasks.length) * 100);
}

// Count urgent tasks by category
export function getUrgentCountByCategory(tasks: Task[], category: string): number {
  const urgentTasks = getUrgentTasks(tasks);
  return urgentTasks.filter(task => task.category === category).length;
}

// Tailwind CSS class helper
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
