// Data model types for HoneyDo app

export type TaskCategory = 'household' | 'health' | 'financial' | 'family';
export type TaskStatus = 'pending' | 'completed';
export type UserId = string;
export type TaskId = string;
export type HouseholdId = string;

export interface User {
  id: UserId;
  displayName: string;
  householdId: HouseholdId;
  email: string;
}

export interface Household {
  id: HouseholdId;
  name: string;
  createdAt: Date;
}

export interface Task {
  id: TaskId;
  householdId: HouseholdId;
  title: string;
  category: TaskCategory;
  assignedTo: UserId | null; // null means joint task
  createdBy: UserId;
  completedBy?: UserId;
  status: TaskStatus;
  deadline?: Date;
  estimatedMinutes?: number;
  notes?: string;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CategoryInfo {
  id: TaskCategory;
  name: string;
  icon: string;
  color: string;
}
