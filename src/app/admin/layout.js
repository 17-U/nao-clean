'use client'

import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function AdminLayout({ children }) {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    }
  }, [status, router])

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </div>
    )
  }

  if (!session) return null

  return (
    <div>
      <div className="bg-blue-700 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">⭐</span>
          <span className="font-bold">NAO M Cleaning — Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="/" className="text-blue-200 text-sm hover:text-white transition">
            ← Back to site
          </a>
          <button
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
            className="bg-blue-800 text-white text-sm px-3 py-1 rounded-lg hover:bg-blue-900 transition"
          >
            Logout
          </button>
        </div>
      </div>
      {children}
    </div>
  )
}