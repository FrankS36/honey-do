import { currentUser, household, partner } from '@/lib/data';
import Link from 'next/link';

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <div className="w-full max-w-[390px] md:max-w-2xl lg:max-w-4xl mx-auto bg-[#f8f9fa] min-h-screen md:my-8 md:rounded-[30px] md:shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white px-5 md:px-8 lg:px-12 pt-12 md:pt-8 pb-6 md:rounded-t-[30px]">
          <h1 className="text-2xl font-bold">Settings</h1>
        </div>

        {/* Content */}
        <div className="px-5 md:px-8 lg:px-12 py-6 pb-24">
          <div className="max-w-2xl mx-auto space-y-5">
          {/* Profile Section */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span>👤</span> Profile
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Display Name</label>
                <div className="text-gray-900 font-semibold">{currentUser.displayName}</div>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Email</label>
                <div className="text-gray-900">{currentUser.email}</div>
              </div>
              <button className="w-full mt-4 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                Edit Profile
              </button>
            </div>
          </div>

          {/* Household Section */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span>🏠</span> Household
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Household Name</label>
                <div className="text-gray-900 font-semibold">{household.name}</div>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-2">Members</label>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-[#667eea] text-white flex items-center justify-center font-bold">
                      {currentUser.displayName[0]}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">{currentUser.displayName}</div>
                      <div className="text-xs text-gray-600">You</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-[#764ba2] text-white flex items-center justify-center font-bold">
                      {partner.displayName[0]}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">{partner.displayName}</div>
                      <div className="text-xs text-gray-600">Partner</div>
                    </div>
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                Manage Household
              </button>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span>🔔</span> Notifications
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Task Reminders</div>
                  <div className="text-xs text-gray-600">Get notified about upcoming deadlines</div>
                </div>
                <div className="w-12 h-6 bg-[#667eea] rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-gray-900 text-sm">New Tasks</div>
                  <div className="text-xs text-gray-600">When partner assigns you a task</div>
                </div>
                <div className="w-12 h-6 bg-[#667eea] rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Completions</div>
                  <div className="text-xs text-gray-600">When partner completes a task</div>
                </div>
                <div className="w-12 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* About Section */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span>ℹ️</span> About
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Version</span>
                <span className="font-semibold text-gray-900">1.0.0 MVP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Build</span>
                <span className="font-semibold text-gray-900">Next.js 14</span>
              </div>
              <button className="w-full mt-4 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all text-center">
                Privacy Policy
              </button>
              <button className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all text-center">
                Terms of Service
              </button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-red-100">
            <h2 className="font-bold text-red-600 mb-4 flex items-center gap-2">
              <span>⚠️</span> Danger Zone
            </h2>
            <div className="space-y-3">
              <button className="w-full px-4 py-3 bg-red-50 text-red-600 rounded-xl font-semibold hover:bg-red-100 transition-all">
                Leave Household
              </button>
              <button className="w-full px-4 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-all">
                Delete Account
              </button>
            </div>
          </div>

          {/* Logout Button */}
          <button className="w-full px-4 py-4 bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white rounded-xl font-semibold hover:shadow-lg transition-all">
            Logout
          </button>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 max-w-[390px] md:max-w-2xl lg:max-w-4xl mx-auto w-full bg-white px-5 md:px-8 lg:px-12 py-3 pb-5 flex justify-around border-t border-gray-100 md:rounded-b-[30px]">
          <Link href="/" className="text-center flex-1 text-gray-400 hover:text-[#667eea] transition-colors">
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
          <Link href="/settings" className="text-center flex-1 text-[#667eea]">
            <div className="text-2xl mb-1">⚙️</div>
            <div className="text-[11px] font-semibold">Settings</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
