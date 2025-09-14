'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getTelegramWebApp, getTelegramUser, isTelegramWebApp } from '@/lib/telegram'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BookOpen, Shield, Users, Zap } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [telegramUser, setTelegramUser] = useState<any>(null)

  useEffect(() => {
    const initTelegram = () => {
      if (isTelegramWebApp()) {
        const webApp = getTelegramWebApp()
        const user = getTelegramUser()
        
        if (webApp) {
          webApp.ready()
          webApp.expand()
          setTelegramUser(user)
        }
      } else {
        // For browser access during development
        if (process.env.NODE_ENV === 'development') {
          // Redirect to admin login for browser users
          router.push('/admin/login')
          return
        }
      }
      setIsLoading(false)
    }

    initTelegram()
  }, [router])

  const handleAdminAccess = () => {
    // For browser access or development, always go to login
    if (!isTelegramWebApp() || process.env.NODE_ENV === 'development') {
      router.push('/admin/login')
      return
    }
    
    // Check if user is admin (only in Telegram)
    const adminUserIds = process.env.NEXT_PUBLIC_ADMIN_USER_ID?.split(',') || []
    if (telegramUser && adminUserIds.includes(telegramUser.id.toString())) {
      router.push('/admin')
    } else {
      router.push('/admin/login')
    }
  }

  const handleViewCourses = () => {
    router.push('/courses')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Course Learning Platform
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Access premium educational content securely through our Telegram Mini App
          </p>
          {telegramUser && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg inline-block">
              <p className="text-blue-800">
                Welcome, <span className="font-semibold">{telegramUser.first_name}</span>!
              </p>
            </div>
          )}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-3 mx-auto">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle className="text-xl">Secure Content</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                All courses are protected with advanced security measures to prevent unauthorized access and copying.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mb-3 mx-auto">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle className="text-xl">Channel Members Only</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Exclusive access for verified channel members. Join our private channel to unlock premium content.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mb-3 mx-auto">
                <Zap className="w-6 h-6 text-orange-600" />
              </div>
              <CardTitle className="text-xl">Instant Access</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Get immediate access to new courses as soon as they're published to the channel.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            onClick={handleViewCourses}
            className="w-full sm:w-auto px-8 py-3 text-lg"
          >
            <BookOpen className="w-5 h-5 mr-2" />
            Browse Courses
          </Button>
          
          <Button 
            variant="outline"
            onClick={handleAdminAccess}
            className="w-full sm:w-auto px-8 py-3 text-lg"
          >
            Admin Panel
          </Button>
        </div>

        {/* Development Notice */}
        {process.env.NODE_ENV === 'development' && !isTelegramWebApp() && (
          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800 text-center">
              <strong>Development Mode:</strong> You're accessing this via web browser. 
              In production, this app is designed to work within Telegram.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}