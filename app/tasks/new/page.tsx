'use client';

import { categories, currentUser, partner } from '@/lib/data';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function NewTaskPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('household');
  const [assignedTo, setAssignedTo] = useState(currentUser.id);
  const [deadline, setDeadline] = useState('');
  const [estimatedMinutes, setEstimatedMinutes] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // In a real app, this would save to the database
    // For now, we'll just show an alert and redirect
    alert(`Task created: ${title}`);
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <div className="w-full max-w-[390px] md:max-w-2xl lg:max-w-4xl mx-auto bg-[#f8f9fa] min-h-screen md:my-8 md:rounded-[30px] md:shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white px-5 md:px-8 lg:px-12 pt-12 md:pt-8 pb-6 md:rounded-t-[30px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link href="/" className="text-2xl mr-3">
                ←
              </Link>
              <h1 className="text-2xl font-bold">New Task</h1>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="px-5 md:px-8 lg:px-12 py-6 pb-24">
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-4">
            {/* Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Task Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                maxLength={200}
                placeholder="What needs to be done?"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#667eea] focus:ring-2 focus:ring-[#667eea]/20 outline-none transition-all"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Category <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`px-4 py-3 rounded-xl border-2 transition-all ${
                      category === cat.id
                        ? 'border-[#667eea] bg-[#667eea]/10'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="text-2xl mb-1">{cat.icon}</div>
                    <div className="text-xs font-semibold text-gray-900">{cat.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Assigned To */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Assign To
              </label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#667eea] focus:ring-2 focus:ring-[#667eea]/20 outline-none transition-all bg-white"
              >
                <option value={currentUser.id}>Me ({currentUser.displayName})</option>
                <option value={partner.id}>{partner.displayName}</option>
                <option value="">Both (Joint Task)</option>
              </select>
            </div>

            {/* Deadline */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Deadline (Optional)
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#667eea] focus:ring-2 focus:ring-[#667eea]/20 outline-none transition-all"
              />
            </div>

            {/* Estimated Time */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Estimated Time (Optional)
              </label>
              <select
                value={estimatedMinutes}
                onChange={(e) => setEstimatedMinutes(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#667eea] focus:ring-2 focus:ring-[#667eea]/20 outline-none transition-all bg-white"
              >
                <option value="">Select estimated time...</option>
                <option value="5">5 minutes</option>
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="120">2 hours</option>
                <option value="240">4 hours</option>
                <option value="480">8+ hours</option>
              </select>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Notes (Optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                maxLength={1000}
                rows={4}
                placeholder="Add any additional details..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#667eea] focus:ring-2 focus:ring-[#667eea]/20 outline-none transition-all resize-none"
              />
              <div className="text-xs text-gray-500 mt-1">{notes.length}/1000</div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!title.trim()}
              className="w-full bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white py-4 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
            >
              Create Task
            </button>

            <Link
              href="/"
              className="block w-full text-center bg-gray-200 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-300 transition-all"
            >
              Cancel
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}
