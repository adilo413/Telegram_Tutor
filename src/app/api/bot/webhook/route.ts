import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const update = await request.json()
    
    // Handle different types of updates
    if (update.message) {
      const message = update.message
      const chatId = message.chat.id
      const text = message.text
      const userId = message.from.id

      // Handle /start command
      if (text === '/start') {
        await sendTelegramMessage(chatId, 
          `🎓 Welcome to the Course Learning Platform!\n\n` +
          `Access premium educational content securely through our mini app.\n\n` +
          `Click the button below to get started:`,
          {
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text: '📚 Open Course App',
                    web_app: {
                      url: process.env.NEXT_PUBLIC_SITE_URL || 'https://your-app.vercel.app'
                    }
                  }
                ]
              ]
            }
          }
        )
      }
      
      // Handle other commands
      else if (text === '/help') {
        await sendTelegramMessage(chatId,
          `🤖 Course Learning Bot Commands:\n\n` +
          `/start - Open the course app\n` +
          `/help - Show this help message\n` +
          `/status - Check your access status\n\n` +
          `For full functionality, use the mini app interface.`
        )
      }
      
      else if (text === '/status') {
        // Check if user has access to the channel
        const hasAccess = await verifyChannelMembership(userId.toString())
        await sendTelegramMessage(chatId,
          hasAccess 
            ? `✅ You have access to premium courses!\n\nClick /start to open the app.`
            : `❌ You need to join our private channel to access courses.\n\nJoin here: ${process.env.NEXT_PUBLIC_CHANNEL_INVITE_LINK}`
        )
      }
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}

async function sendTelegramMessage(chatId: number, text: string, options: any = {}) {
  const botToken = process.env.BOT_TOKEN
  if (!botToken) {
    console.error('BOT_TOKEN not configured')
    return
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        ...options
      })
    })

    if (!response.ok) {
      console.error('Failed to send Telegram message:', await response.text())
    }
  } catch (error) {
    console.error('Error sending Telegram message:', error)
  }
}

async function verifyChannelMembership(userId: string): Promise<boolean> {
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