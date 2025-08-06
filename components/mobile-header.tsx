"use client"

import { PlusIcon, BellIcon, UserIcon } from '@heroicons/react/24/outline'

export function MobileHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-amber-200 px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-sm">
            <PlusIcon className="h-5 w-5 text-white rotate-45" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">Faith Journey</h1>
            <p className="text-xs text-amber-600 font-medium">Walk with purpose</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-amber-50 transition-colors">
            <BellIcon className="h-5 w-5 text-gray-600" />
          </button>
          <button className="p-2 rounded-full hover:bg-amber-50 transition-colors">
            <UserIcon className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </div>
    </header>
  )
}
