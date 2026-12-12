import { requireAdmin } from "@/actions/auth"
import SideBar from "@/components/sidebar/SideBar"
import MobileSideBar from "@/components/sidebar/MobileSideBar"

export default async function DashboardLayout({
  children
}: {
  children: React.ReactNode
}){
  const user = await requireAdmin()
  return (
    <div className="min-h-dvh flex bg-background w-full">
      <SideBar 
        name={user.name}
      />
      <div className="flex flex-col w-full">
        <MobileSideBar 
        />
        <main>
          <div className="px-2 py-2 lg:py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}