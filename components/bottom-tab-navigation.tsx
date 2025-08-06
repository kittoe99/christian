"use client"

import * as React from 'react'
import { useState } from 'react'
import { HomeIcon as HomeSolid, BookOpenIcon as BookOpenSolid, UserGroupIcon as UserGroupSolid, SparklesIcon as SparklesSolid, PencilSquareIcon as PencilSquareSolid, BookmarkSquareIcon as BookmarkSolid, EllipsisHorizontalCircleIcon as MoreSolid } from '@heroicons/react/24/solid'
import { HomeIcon, BookOpenIcon, UserGroupIcon, SparklesIcon, PencilSquareIcon, BookmarkSquareIcon, EllipsisHorizontalCircleIcon } from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

type Item = { title: string; id: string; iconOutline: (props: React.SVGProps<SVGSVGElement>) => JSX.Element; iconSolid: (props: React.SVGProps<SVGSVGElement>) => JSX.Element }

// Primary icons always visible
const primaryItems: Item[] = [
  { title: "Home", id: "home", iconOutline: HomeIcon, iconSolid: HomeSolid },
  { title: "Scriptures", id: "scriptures", iconOutline: BookOpenIcon, iconSolid: BookOpenSolid },
  { title: "Connect", id: "connect", iconOutline: UserGroupIcon, iconSolid: UserGroupSolid },
]

// Additional items shown in expanded mode
const extraItems: Item[] = [
  { title: "AI Guide", id: "ai-mode", iconOutline: SparklesIcon, iconSolid: SparklesSolid },
  { title: "Journal", id: "journal", iconOutline: PencilSquareIcon, iconSolid: PencilSquareSolid },
  { title: "Resources", id: "resources", iconOutline: BookmarkSquareIcon, iconSolid: BookmarkSolid },
]



export function BottomTabNavigation() {
  const [activeTab, setActiveTab] = useState("home")
  const [expanded, setExpanded] = useState(false)
  const [touchStartY, setTouchStartY] = useState<number | null>(null)

  return (
    <div
      className="fixed bottom-0 left-0 right-0 lg:hidden bg-amber-50/80 backdrop-blur-sm border-t border-amber-300 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] px-3 pt-2 pb-4 safe-area-pb"
      onTouchStart={(e) => setTouchStartY(e.touches[0].clientY)}
      onTouchEnd={(e) => {
        if (touchStartY !== null) {
          const deltaY = touchStartY - e.changedTouches[0].clientY
          if (!expanded && deltaY > 40) setExpanded(true) // swipe up to open
          if (expanded && deltaY < -40) setExpanded(false) // swipe down to close
        }
        setTouchStartY(null)
      }}
    >
      <div className="flex items-center justify-around">
        {primaryItems.map((item) => {
          const IconComp = activeTab === item.id ? item.iconSolid : item.iconOutline;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "group flex flex-col items-center justify-center min-w-0 flex-1 py-2 px-1 rounded-xl transition-all duration-150",
                activeTab === item.id
                  ? "text-amber-900"
                  : "text-slate-500 hover:text-amber-700 hover:bg-amber-50"
              )}
            >
              <IconComp
                className={cn(
                  "h-6 w-6 mb-0.5 transition-transform",
                  activeTab === item.id ? "text-amber-900" : "text-slate-500 group-hover:text-amber-700"
                )}
              />
              <span
                className={cn(
                  "text-[0.7rem] font-medium truncate",
                  activeTab === item.id ? "text-amber-800" : "text-gray-600"
                )}
              >
                {item.title}
              </span>
            </button>
          );
        })}
      {/* Expand Button */}
        <button
          onClick={() => setExpanded((v) => !v)}
          className={cn(
            "group flex flex-col items-center justify-center min-w-0 flex-1 py-2 px-1 rounded-xl transition-all duration-150",
            expanded ? "text-amber-900" : "text-slate-500 hover:text-amber-700 hover:bg-amber-50"
          )}
        >
          <MoreSolid className="h-6 w-6 mb-0.5" />
          <span className="text-[0.7rem] font-medium">More</span>
        </button>
      </div>

      {/* Expanded Sheet */}
       {expanded && (
         <div className="absolute bottom-full left-3 right-3 mb-3 rounded-2xl bg-white/90 backdrop-blur-md shadow-lg border border-amber-300 p-4 grid grid-cols-3 gap-3">
          {extraItems.map((item) => {
            const IconComp = activeTab === item.id ? item.iconSolid : item.iconOutline;
            return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id)
                setExpanded(false)
              }}
              className={cn(
                 "flex flex-col items-center justify-center rounded-xl py-4 transition-colors",
                activeTab === item.id ? "text-amber-900" : "text-slate-500 hover:text-amber-700 hover:bg-amber-50"
              )}
            >
              <IconComp className="h-7 w-7 mb-1" />
              <span className="text-xs font-medium">{item.title}</span>
            </button>
          ); })}
        </div>
      )}
    </div>
  )
}
