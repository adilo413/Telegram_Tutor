import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { verifyChannelMembership } from '@/lib/telegram'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { userId } = body

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    // First, check if the course exists and is active
    const { data: course, error: courseError } = await supabase
      .from('courses')
      .select('id, title, status')
      .eq('id', params.id)
      .single()

    if (courseError || !course) {
      return NextResponse.json(
        { 
          hasAccess: false, 
          reason: 'Course not found',
          channelInviteLink: process.env.NEXT_PUBLIC_CHANNEL_INVITE_LINK
        },
        { status: 404 }
      )
    }

    if (course.status !== 'active') {
      return NextResponse.json(
        { 
          hasAccess: false, 
          reason: 'Course is not currently available',
          channelInviteLink: process.env.NEXT_PUBLIC_CHANNEL_INVITE_LINK
        },
        { status: 403 }
      )
    }

    // Check if user is a member of the channel
    const isMember = await verifyChannelMembership(userId)

    if (!isMember) {
      return NextResponse.json(
        { 
          hasAccess: false, 
          reason: 'You must be a member of our private channel to access this course',
          channelInviteLink: process.env.NEXT_PUBLIC_CHANNEL_INVITE_LINK
        },
        { status: 403 }
      )
    }

    // Log the access attempt (optional)
    try {
      await supabase
        .from('course_access_logs')
        .insert([
          {
            course_id: params.id,
            user_id: userId,
            ip_address: request.ip || 'unknown',
            user_agent: request.headers.get('user-agent') || 'unknown'
          }
        ])
    } catch (logError) {
      // Don't fail the request if logging fails
      console.error('Failed to log access attempt:', logError)
    }

    return NextResponse.json({
      hasAccess: true,
      course: {
        id: course.id,
        title: course.title
      }
    })
  } catch (error) {
    console.error('Error checking course access:', error)
    return NextResponse.json(
      { 
        hasAccess: false, 
        reason: 'Internal server error',
        channelInviteLink: process.env.NEXT_PUBLIC_CHANNEL_INVITE_LINK
      },
      { status: 500 }
    )
  }
}