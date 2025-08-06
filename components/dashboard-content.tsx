"use client"

import { Tabs, TabsContent, TabsList } from "@/components/ui/tabs"
import { HeartIcon, ChatBubbleLeftRightIcon, CalendarDaysIcon, BookOpenIcon, UserGroupIcon, SparklesIcon, PencilSquareIcon, BookmarkSquareIcon } from '@heroicons/react/24/outline'
import { cn } from "@/lib/utils"

// Modern Card Component
interface CardProps {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  gradient: string
  onClick?: () => void
}

function Card({ title, description, icon: Icon, gradient, onClick }: CardProps) {
  return (
    <div 
      className={cn(
        "group relative overflow-hidden rounded-3xl p-6 shadow-sm border-0 transition-all duration-300 cursor-pointer",
        "hover:shadow-lg hover:-translate-y-1 active:scale-[0.98]",
        gradient
      )}
      onClick={onClick}
    >
      <div className="relative z-10">
        <div className="mb-4">
          <Icon className="h-8 w-8 text-white/90" />
        </div>
        <h3 className="font-bold text-white text-lg mb-2">{title}</h3>
        <p className="text-white/80 text-sm leading-relaxed">{description}</p>
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  )
}

// Welcome Section
function WelcomeSection() {
  return (
    <div className="mb-8">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Good morning! 🌅</h1>
        <p className="text-gray-600">Ready to grow in faith today?</p>
      </div>
      
      {/* Daily Verse Card */}
      <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 border border-white/20 shadow-sm mb-6">
        <div className="text-center">
          <p className="text-gray-700 italic text-lg leading-relaxed mb-3">
            "Trust in the Lord with all your heart and lean not on your own understanding."
          </p>
          <p className="text-amber-600 font-semibold text-sm">Proverbs 3:5</p>
        </div>
      </div>
    </div>
  )
}

// Section Component for other tabs
interface SectionProps {
  value: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  gradient: string
}

function Section({ value, title, description, icon: Icon, gradient }: SectionProps) {
  return (
    <TabsContent value={value} className="mt-0">
      <div className="text-center py-16">
        <div className={cn("mx-auto flex h-20 w-20 items-center justify-center rounded-3xl mb-6", gradient)}>
          <Icon className="h-10 w-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
        <p className="text-gray-600 max-w-sm mx-auto text-lg leading-relaxed">{description}</p>
        <div className="mt-8">
          <div className="text-gray-400 text-sm">Coming soon...</div>
        </div>
      </div>
    </TabsContent>
  )
}

export function DashboardContent() {
  return (
    <Tabs defaultValue="home" className="w-full">
      <TabsList className="hidden" />

      {/* Home */}
      <TabsContent value="home" className="mt-0">
        <WelcomeSection />
        
        <div className="grid grid-cols-1 gap-4">
          <Card 
            title="Daily Devotion" 
            icon={HeartIcon} 
            gradient="bg-gradient-to-br from-rose-400 to-pink-500"
            description="Start your day with God's word and reflection" 
          />
          <Card 
            title="Prayer Circle" 
            icon={ChatBubbleLeftRightIcon} 
            gradient="bg-gradient-to-br from-blue-400 to-indigo-500"
            description="Share and pray together with the community" 
          />
          <Card 
            title="Events" 
            icon={CalendarDaysIcon} 
            gradient="bg-gradient-to-br from-emerald-400 to-teal-500"
            description="Upcoming gatherings and activities" 
          />
        </div>
      </TabsContent>

      {/* Other Sections */}
      <Section 
        value="scriptures" 
        title="Scriptures" 
        description="Explore God's word through guided study" 
        icon={BookOpenIcon}
        gradient="bg-gradient-to-br from-amber-400 to-orange-500"
      />

      <Section 
        value="connect" 
        title="Connect" 
        description="Build meaningful relationships" 
        icon={UserGroupIcon}
        gradient="bg-gradient-to-br from-purple-400 to-violet-500"
      />

      <Section 
        value="ai-mode" 
        title="AI Guide" 
        description="Receive personalized spiritual guidance" 
        icon={SparklesIcon}
        gradient="bg-gradient-to-br from-cyan-400 to-blue-500"
      />

      <Section 
        value="journal" 
        title="Journal" 
        description="Document your spiritual journey" 
        icon={PencilSquareIcon}
        gradient="bg-gradient-to-br from-green-400 to-emerald-500"
      />

      <Section 
        value="resources" 
        title="Resources" 
        description="Tools for spiritual growth" 
        icon={BookmarkSquareIcon}
        gradient="bg-gradient-to-br from-indigo-400 to-purple-500"
      />
    </Tabs>
  )
}
