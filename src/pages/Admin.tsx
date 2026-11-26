import { useState } from 'react'
import pb from '@/lib/pocketbase/client'
import AdminLogin from '@/components/admin/AdminLogin'
import AdminDashboard from '@/components/admin/AdminDashboard'

// Página privada /admin. A autorização real está no servidor (/backend/v1/ads-stats);
// aqui só se decide qual tela mostrar. Sem cadastro: apenas login.
export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(() => pb.authStore.isValid)

  return (
    <div className="min-h-dvh bg-background text-foreground">
      {loggedIn ? (
        <AdminDashboard onLogout={() => setLoggedIn(false)} />
      ) : (
        <AdminLogin onLogin={() => setLoggedIn(true)} />
      )}
    </div>
  )
}
