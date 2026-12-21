import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { SettingsProvider } from './context/SettingsContext'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Services } from './pages/Services'
import { ServiceDetail } from './pages/ServiceDetail'
import { Blog } from './pages/Blog'
import { BlogPost } from './pages/BlogPost'
import { Contact } from './pages/Contact'
import { AdminLogin } from './pages/admin/AdminLogin'
import { AdminForgotPassword } from './pages/admin/AdminForgotPassword'
import { AdminResetPassword } from './pages/admin/AdminResetPassword'
import { AdminRegister } from './pages/admin/AdminRegister'
import { AdminDashboard } from './pages/admin/AdminDashboard'
import { AdminPickupRequests } from './pages/admin/AdminPickupRequests'
import { AdminPickupRequestDetail } from './pages/admin/AdminPickupRequestDetail'
import { AdminServices } from './pages/admin/AdminServices'
import { AdminServiceForm } from './pages/admin/AdminServiceForm'
import { AdminPosts } from './pages/admin/AdminPosts'
import { AdminPostForm } from './pages/admin/AdminPostForm'
import { AdminCategories } from './pages/admin/AdminCategories'
import { AdminNotifications } from './pages/admin/AdminNotifications'
import { AdminAdmins } from './pages/admin/AdminAdmins'
import { AdminSettings } from './pages/admin/AdminSettings'
import { AdminAccount } from './pages/admin/AdminAccount'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function PublicLayoutRoute({ children }: { children: React.ReactNode }) {
  return <Layout>{children}</Layout>
}

function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<PublicLayoutRoute><Home /></PublicLayoutRoute>} />
            <Route path="/about" element={<PublicLayoutRoute><About /></PublicLayoutRoute>} />
            <Route path="/services" element={<PublicLayoutRoute><Services /></PublicLayoutRoute>} />
            <Route path="/services/:slug" element={<PublicLayoutRoute><ServiceDetail /></PublicLayoutRoute>} />
            <Route path="/blog" element={<PublicLayoutRoute><Blog /></PublicLayoutRoute>} />
            <Route path="/blog/category/:slug" element={<PublicLayoutRoute><Blog /></PublicLayoutRoute>} />
            <Route path="/blog/:slug" element={<PublicLayoutRoute><BlogPost /></PublicLayoutRoute>} />
            <Route path="/contact" element={<PublicLayoutRoute><Contact /></PublicLayoutRoute>} />

            {/* Admin Auth Routes */}
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/forgot-password" element={<AdminForgotPassword />} />
            <Route path="/admin/reset-password" element={<AdminResetPassword />} />
            <Route path="/admin/register" element={<AdminRegister />} />

            {/* Admin Portal Routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/pickup-requests" element={<AdminPickupRequests />} />
            <Route path="/admin/pickup-requests/:id" element={<AdminPickupRequestDetail />} />
            <Route path="/admin/services" element={<AdminServices />} />
            <Route path="/admin/services/new" element={<AdminServiceForm />} />
            <Route path="/admin/services/:id" element={<AdminServiceForm />} />
            <Route path="/admin/posts" element={<AdminPosts />} />
            <Route path="/admin/posts/new" element={<AdminPostForm />} />
            <Route path="/admin/posts/:id" element={<AdminPostForm />} />
            <Route path="/admin/categories" element={<AdminCategories />} />
            <Route path="/admin/notifications" element={<AdminNotifications />} />
            <Route path="/admin/admins" element={<AdminAdmins />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
            <Route path="/admin/account" element={<AdminAccount />} />
          </Routes>
        </BrowserRouter>
      </SettingsProvider>
    </AuthProvider>
  )
}

export default App
