'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getCurrentUser, logout } from '@/app/lib/auth'

export default function Navbar() {
  const [userEmail, setUserEmail] = useState<string | null>(null)

  useEffect(() => {
    const user = getCurrentUser()
    if (user) {
      setUserEmail(user.email)
    }
  }, [])

  const onLogout = () => {
    logout()
    window.location.href = '/login'
  }

  return (
    <nav className="sticky top-0 bg-white border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-semibold text-[#0B1F3A]">
              ORDER AI
            </Link>
          </div>
          
          <div className="flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-[#64748B] hover:text-[#0B1F3A] font-normal text-sm transition-colors duration-200"
            >
              Dashboard
            </Link>
            <Link 
              href="/orders" 
              className="text-[#64748B] hover:text-[#0B1F3A] font-normal text-sm transition-colors duration-200"
            >
              Orders
            </Link>
            
            <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-200">
              {userEmail ? (
                <>
                  <span className="text-[#0B1F3A] text-sm font-medium">{userEmail}</span>
                  <button
                    onClick={onLogout}
                    className="text-[#64748B] hover:text-[#0B1F3A] font-normal text-sm transition-colors duration-200"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    href="/login" 
                    className="text-[#64748B] hover:text-[#0B1F3A] font-normal text-sm transition-colors duration-200"
                  >
                    Sign In
                  </Link>
                  <Link 
                    href="/signup" 
                    className="inline-flex items-center bg-[#0B1F3A] hover:opacity-90 text-white font-normal py-2 px-4 rounded-lg transition-all duration-200 text-sm"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

