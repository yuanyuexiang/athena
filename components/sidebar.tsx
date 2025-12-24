'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  LayoutDashboard, 
  FolderKanban, 
  Wallet, 
  Award, 
  Users, 
  Calendar,
  BarChart3,
  Settings
} from 'lucide-react'

const menuItems = [
  { icon: LayoutDashboard, label: '工作台', href: '/' },
  { icon: FolderKanban, label: '项目管理', href: '/projects' },
  { icon: Wallet, label: '经费管理', href: '/expenses' },
  { icon: Award, label: '成果管理', href: '/achievements' },
  { icon: Users, label: '人员管理', href: '/researchers' },
  { icon: Calendar, label: '学术活动', href: '/activities' },
  { icon: BarChart3, label: '统计分析', href: '/analytics' },
  { icon: Settings, label: '系统设置', href: '/settings' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-blue-600">医院科研管理系统</h1>
        <p className="text-sm text-gray-500 mt-1">Research Management</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                isActive 
                  ? "bg-blue-50 text-blue-600 font-medium" 
                  : "text-gray-700 hover:bg-gray-50"
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-medium">
            管
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">管理员</p>
            <p className="text-xs text-gray-500">admin@hospital.com</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
