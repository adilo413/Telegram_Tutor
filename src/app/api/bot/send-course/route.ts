import { NextRequest, NextResponse } from 'next/server'
import { getTokenFromRequest, verifyJwt } from '@/lib/auth'
import { sendCourseToChannel } from '@/lib/telegram'

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const token = getTokenFromRequest(request)
    const payload = verifyJwt(token)
    
    if (!payload) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { courseId, courseTitle } = body

    if (!courseId || !courseTitle) {
      return NextResponse.json(
        { error: 'Course ID and title are required' },
        { status: 400 }
      )
    }

    // Send the course to the channel
    const success = await sendCourseToChannel(courseId, courseTitle)

    if (!success) {
      return NextResponse.json(
        { error: 'Failed to send course to channel' },
        { status: 500 }
      )
    }

    return NextResponse.json({ 
      success: true,
      message: 'Course sent to channel successfully' 
    })
  } catch (error) {
    console.error('Error sending course to channel:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}