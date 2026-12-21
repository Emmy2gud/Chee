import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, Navigate, useNavigate } from 'react-router-dom'
import {
  Bell,
  Briefcase,
  ExternalLink,
  FileText,
  FolderTree,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Package,
  Settings,
  UserCheck,
  Users,
  X,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { adminNotificationsApi } from '../../lib/endpoints'

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/pickup-requests', label: 'Pickup Requests', icon: Package },
  { to: '/admin/services', label: 'Services', icon: Briefcase },
  { to: '/admin/posts', label: 'Blog Posts', icon: FileText },
  { to: '/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/admin/notifications', label: 'Notifications', icon: Bell, showBadge: true },
  { to: '/admin/admins', label: 'Admins', icon: Users },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
  { to: '/admin/account', label: 'My Account', icon: UserCheck },
]

export function AdminLayout({
  title,
  actions,
  children,
}: {
  title: string
  actions?: ReactNode
  children: ReactNode
}) {
  const { admin, loading, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    if (!isAuthenticated) return
    let active = true
    adminNotificationsApi
      .list(1)
      .then((res) => {
        if (active && typeof res?.unread_count === 'number') {
          setUnreadCount(res.unread_count)
        }
      })
      .catch(() => {
        // Ignore badge fetch errors
      })
    return () => {
      active = false
    }
  }, [isAuthenticated, title])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fbf9f5] flex items-center justify-center">
        <div className="flex items-center gap-2.5 text-[#4e5460] text-sm">
          <Loader2 size={18} className="animate-spin text-[#775a19]" />
          Loading admin workspace...
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }

  async function handleLogout() {
    await logout()
    navigate('/admin/login', { replace: true })
  }

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-md text-[13.5px] font-medium transition-colors ${
      isActive
        ? 'bg-[#232d40] text-[#f8f6f2] border-l-2 border-[#b59449]'
        : 'text-[#a6adba] hover:text-white hover:bg-white/5'
    }`

  return (
    <div className="min-h-screen bg-[#fbf9f5] flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[240px] shrink-0 bg-[#1b2333] text-[#f8f6f2] flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="overflow-y-auto">
          <div className="h-[68px] px-5 flex items-center justify-between border-b border-white/10">
            <Link to="/admin/dashboard" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-[6px] bg-[#232d40] text-[#b59449] inline-flex items-center justify-center font-serif text-[16px] font-bold">
                C
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-serif text-[15px] font-bold tracking-[0.04em] text-white">
                  CHEE
                </span>
                <span className="text-[9.5px] tracking-[0.12em] uppercase text-[#b59449]">
                  Admin Portal
                </span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-[#a6adba] hover:text-white p-1"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="p-3 space-y-1" aria-label="Admin Navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={navLinkClass}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </span>
                  {item.showBadge && unreadCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-[#b59449] text-[#1b2333] text-[10.5px] font-bold leading-none">
                      {unreadCount}
                    </span>
                  )}
                </NavLink>
              )
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="px-1">
            <div className="text-[12.5px] font-semibold text-white truncate">{admin?.name}</div>
            <div className="text-[11px] text-[#a6adba] truncate">{admin?.email}</div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-[12.5px] font-medium text-[#a6adba] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <LogOut size={15} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-[68px] bg-white/95 backdrop-blur-md border-b border-[#e8e4dc] px-5 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-md border border-[#e8e4dc] text-[#1b2333]"
              aria-label="Open sidebar"
            >
              <Menu size={18} />
            </button>
            <h1 className="font-serif text-[20px] lg:text-[22px] font-semibold text-[#1b2333] truncate">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {actions}
            <Link
              to="/admin/notifications"
              className="relative p-2 rounded-md border border-[#e8e4dc] text-[#4e5460] hover:text-[#775a19] hover:border-[#775a19]/40 transition-colors"
              aria-label="Notifications"
            >
              <Bell size={16} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#775a19] text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </Link>
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#e8e4dc] text-[12.5px] font-medium text-[#1b2333] hover:border-[#775a19] hover:text-[#775a19] transition-colors"
            >
              View Site
              <ExternalLink size={13} />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-5 lg:p-8 max-w-[1280px] w-full mx-auto">{children}</main>
      </div>
    </div>
  )
}

