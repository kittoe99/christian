import { DashboardContent } from "@/components/dashboard-content"
import { BottomTabNavigation } from "@/components/bottom-tab-navigation"
import { MobileHeader } from "@/components/mobile-header"

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <MobileHeader />
      <main className="pb-20 px-4 pt-6">
        <DashboardContent />
      </main>
      <BottomTabNavigation />
    </div>
  )
}
