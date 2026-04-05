import { getSession } from '@/lib/auth'
import { redirect } from 'next/navigation'

export const metadata = { title: 'Admin | Hult Prize' }

export default async function AdminLayout({ children }) {
  return <div style={{ minHeight: '100vh', background: '#080808' }}>{children}</div>
}
