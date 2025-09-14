// Telegram WebApp integration
export interface TelegramUser {
  id: number
  first_name: string
  last_name?: string
  username?: string
  language_code?: string
  is_premium?: boolean
}

export interface TelegramWebApp {
  initData: string
  initDataUnsafe: {
    user?: TelegramUser
    chat?: any
    start_param?: string
  }
  version: string
  platform: string
  colorScheme: 'light' | 'dark'
  themeParams: any
  isExpanded: boolean
  viewportHeight: number
  viewportStableHeight: number
  headerColor: string
  backgroundColor: string
  isClosingConfirmationEnabled: boolean
  ready(): void
  expand(): void
  close(): void
  MainButton: {
    text: string
    color: string
    textColor: string
    isVisible: boolean
    isActive: boolean
    isProgressVisible: boolean
    setText(text: string): void
    onClick(callback: () => void): void
    show(): void
    hide(): void
    enable(): void
    disable(): void
    showProgress(leaveActive?: boolean): void
    hideProgress(): void
  }
  BackButton: {
    isVisible: boolean
    onClick(callback: () => void): void
    show(): void
    hide(): void
  }
  HapticFeedback: {
    impactOccurred(style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'): void
    notificationOccurred(type: 'error' | 'success' | 'warning'): void
    selectionChanged(): void
  }
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp
    }
  }
}

export function getTelegramWebApp(): TelegramWebApp | null {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
    return window.Telegram.WebApp
  }
  return null
}

export function getTelegramUser(): TelegramUser | null {
  const webApp = getTelegramWebApp()
  return webApp?.initDataUnsafe?.user || null
}

export function isTelegramWebApp(): boolean {
  return getTelegramWebApp() !== null
}

// Bot API functions
export async function sendCourseToChannel(courseId: string, courseTitle: string): Promise<boolean> {
  try {
    const botToken = process.env.BOT_TOKEN
    const channelId = process.env.CHANNEL_CHAT_ID
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

    if (!botToken || !channelId || !siteUrl) {
      throw new Error('Missing required environment variables')
    }

    const courseUrl = `${siteUrl}/courses/${courseId}`
    const message = `📚 **New Course Available!**\n\n**${courseTitle}**\n\n👆 Click the button below to access the course`

    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: channelId,
        text: message,
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: '📖 Open Course',
                url: courseUrl
              }
            ]
          ]
        }
      })
    })

    return response.ok
  } catch (error) {
    console.error('Error sending course to channel:', error)
    return false
  }
}

export async function verifyChannelMembership(userId: string): Promise<boolean> {
  try {
    const botToken = process.env.BOT_TOKEN
    const channelId = process.env.CHANNEL_CHAT_ID

    if (!botToken || !channelId) {
      return false
    }

    const response = await fetch(`https://api.telegram.org/bot${botToken}/getChatMember`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: channelId,
        user_id: userId
      })
    })

    if (!response.ok) {
      return false
    }

    const data = await response.json()
    const status = data.result?.status

    return status === 'member' || status === 'administrator' || status === 'creator'
  } catch (error) {
    console.error('Error verifying channel membership:', error)
    return false
  }
}
