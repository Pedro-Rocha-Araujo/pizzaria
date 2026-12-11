import { requireAdmin } from "@/actions/auth"
import SideBar from "@/components/sidebar/SideBar"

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
      {children}
    </div>
  )
}