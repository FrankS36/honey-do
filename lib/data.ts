// Mock data for development
import { User, Household, Task, CategoryInfo, UserId } from './types';

// Current user
export const currentUser: User = {
  id: 'user-1',
  displayName: 'Frank',
  householdId: 'household-1',
  email: 'frank@example.com',
};

// Partner
export const partner: User = {
  id: 'user-2',
  displayName: 'Partner',
  householdId: 'household-1',
  email: 'partner@example.com',
};

// Household
export const household: Household = {
  id: 'household-1',
  name: 'Frank & Partner\'s Home',
  createdAt: new Date('2024-10-01'),
};

// Category definitions
export const categories: CategoryInfo[] = [
  {
    id: 'household',
    name: 'Household',
    icon: '🏠',
    color: 'bg-purple-100',
  },
  {
    id: 'health',
    name: 'Health',
    icon: '🏥',
    color: 'bg-blue-100',
  },
  {
    id: 'financial',
    name: 'Financial',
    icon: '💰',
    color: 'bg-orange-100',
  },
  {
    id: 'family',
    name: 'Family',
    icon: '👨‍👩‍👦',
    color: 'bg-pink-100',
  },
];

// Mock tasks
export const mockTasks: Task[] = [
  // Pending tasks
  {
    id: 'task-1',
    householdId: 'household-1',
    title: 'Change living room light bulb',
    category: 'household',
    assignedTo: 'user-1',
    createdBy: 'user-2',
    status: 'pending',
    estimatedMinutes: 3,
    createdAt: new Date('2024-10-25'),
    updatedAt: new Date('2024-10-25'),
  },
  {
    id: 'task-2',
    householdId: 'household-1',
    title: 'Schedule dental cleaning',
    category: 'health',
    assignedTo: 'user-1',
    createdBy: 'user-1',
    status: 'pending',
    deadline: new Date('2024-09-01'), // Overdue
    estimatedMinutes: 15,
    notes: 'Call Dr. Smith\'s office',
    createdAt: new Date('2024-08-15'),
    updatedAt: new Date('2024-08-15'),
  },
  {
    id: 'task-3',
    householdId: 'household-1',
    title: 'Complete benefits enrollment',
    category: 'financial',
    assignedTo: null, // Joint task
    createdBy: 'user-2',
    status: 'pending',
    deadline: new Date('2024-11-04'), // Due in 6 days
    estimatedMinutes: 60,
    notes: 'Need to review health insurance options together',
    createdAt: new Date('2024-10-20'),
    updatedAt: new Date('2024-10-20'),
  },
  {
    id: 'task-4',
    householdId: 'household-1',
    title: 'Unclog bathroom sink',
    category: 'household',
    assignedTo: 'user-1',
    createdBy: 'user-2',
    status: 'pending',
    estimatedMinutes: 30,
    createdAt: new Date('2024-10-27'),
    updatedAt: new Date('2024-10-27'),
  },
  {
    id: 'task-5',
    householdId: 'household-1',
    title: 'Review monthly budget',
    category: 'financial',
    assignedTo: null,
    createdBy: 'user-1',
    status: 'pending',
    deadline: new Date('2024-10-31'),
    estimatedMinutes: 45,
    createdAt: new Date('2024-10-15'),
    updatedAt: new Date('2024-10-15'),
  },
  {
    id: 'task-6',
    householdId: 'household-1',
    title: 'Schedule kids checkup',
    category: 'family',
    assignedTo: 'user-2',
    createdBy: 'user-1',
    status: 'pending',
    deadline: new Date('2024-11-15'),
    estimatedMinutes: 15,
    createdAt: new Date('2024-10-20'),
    updatedAt: new Date('2024-10-20'),
  },
  {
    id: 'task-7',
    householdId: 'household-1',
    title: 'Replace AC filter',
    category: 'household',
    assignedTo: 'user-1',
    createdBy: 'user-1',
    status: 'pending',
    estimatedMinutes: 10,
    createdAt: new Date('2024-10-28'),
    updatedAt: new Date('2024-10-28'),
  },
  {
    id: 'task-8',
    householdId: 'household-1',
    title: 'Order Halloween candy',
    category: 'household',
    assignedTo: 'user-2',
    createdBy: 'user-2',
    status: 'pending',
    deadline: new Date('2024-10-30'),
    estimatedMinutes: 15,
    createdAt: new Date('2024-10-22'),
    updatedAt: new Date('2024-10-22'),
  },
  {
    id: 'task-9',
    householdId: 'household-1',
    title: 'Annual physical appointment',
    category: 'health',
    assignedTo: 'user-2',
    createdBy: 'user-1',
    status: 'pending',
    deadline: new Date('2024-11-10'),
    estimatedMinutes: 120,
    createdAt: new Date('2024-10-10'),
    updatedAt: new Date('2024-10-10'),
  },
  {
    id: 'task-10',
    householdId: 'household-1',
    title: 'Water plants',
    category: 'household',
    assignedTo: 'user-2',
    createdBy: 'user-1',
    status: 'pending',
    estimatedMinutes: 5,
    createdAt: new Date('2024-10-28'),
    updatedAt: new Date('2024-10-28'),
  },
  {
    id: 'task-11',
    householdId: 'household-1',
    title: 'Schedule family photo session',
    category: 'family',
    assignedTo: null,
    createdBy: 'user-2',
    status: 'pending',
    deadline: new Date('2024-11-20'),
    estimatedMinutes: 30,
    createdAt: new Date('2024-10-18'),
    updatedAt: new Date('2024-10-18'),
  },
  {
    id: 'task-12',
    householdId: 'household-1',
    title: 'Fix leaky faucet',
    category: 'household',
    assignedTo: 'user-1',
    createdBy: 'user-2',
    status: 'pending',
    estimatedMinutes: 60,
    notes: 'Kitchen sink - need to get washers from hardware store',
    createdAt: new Date('2024-10-26'),
    updatedAt: new Date('2024-10-26'),
  },

  // Completed tasks
  {
    id: 'task-13',
    householdId: 'household-1',
    title: 'Change AC filter',
    category: 'household',
    assignedTo: 'user-1',
    createdBy: 'user-1',
    completedBy: 'user-1',
    status: 'completed',
    estimatedMinutes: 10,
    completedAt: new Date('2024-10-27'),
    createdAt: new Date('2024-10-25'),
    updatedAt: new Date('2024-10-27'),
  },
  {
    id: 'task-14',
    householdId: 'household-1',
    title: 'Schedule kids\' checkups',
    category: 'family',
    assignedTo: 'user-2',
    createdBy: 'user-1',
    completedBy: 'user-2',
    status: 'completed',
    estimatedMinutes: 20,
    completedAt: new Date('2024-10-26'),
    createdAt: new Date('2024-10-20'),
    updatedAt: new Date('2024-10-26'),
  },
  {
    id: 'task-15',
    householdId: 'household-1',
    title: 'Pick up prescriptions',
    category: 'health',
    assignedTo: 'user-1',
    createdBy: 'user-2',
    completedBy: 'user-1',
    status: 'completed',
    estimatedMinutes: 15,
    completedAt: new Date('2024-10-25'),
    createdAt: new Date('2024-10-24'),
    updatedAt: new Date('2024-10-25'),
  },
  {
    id: 'task-16',
    householdId: 'household-1',
    title: 'Grocery shopping',
    category: 'household',
    assignedTo: 'user-2',
    createdBy: 'user-1',
    completedBy: 'user-2',
    status: 'completed',
    estimatedMinutes: 60,
    completedAt: new Date('2024-10-28'),
    createdAt: new Date('2024-10-28'),
    updatedAt: new Date('2024-10-28'),
  },
  {
    id: 'task-17',
    householdId: 'household-1',
    title: 'Pay utility bills',
    category: 'financial',
    assignedTo: 'user-1',
    createdBy: 'user-1',
    completedBy: 'user-1',
    status: 'completed',
    estimatedMinutes: 20,
    completedAt: new Date('2024-10-23'),
    createdAt: new Date('2024-10-15'),
    updatedAt: new Date('2024-10-23'),
  },
];

// Helper function to get user by ID
export function getUserById(id: UserId): User | undefined {
  return [currentUser, partner].find(u => u.id === id);
}

// Helper function to get category info
export function getCategoryInfo(categoryId: string): CategoryInfo | undefined {
  return categories.find(c => c.id === categoryId);
}
