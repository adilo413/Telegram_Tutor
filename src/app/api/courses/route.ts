import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { getTokenFromRequest, verifyJwt } from '@/lib/auth'

// GET /api/courses - Fetch all courses
export async function GET(request: NextRequest) {
  try {
    const { data: courses, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching courses:', error)
      return NextResponse.json(
        { error: 'Failed to fetch courses' },
        { status: 500 }
      )
    }

    return NextResponse.json(courses || [])
  } catch (error) {
    console.error('Error in GET /api/courses:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/courses - Create a new course (Admin only)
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
    const { title, content, subject } = body

    if (!title || !content || !subject) {
      return NextResponse.json(
        { error: 'Title, content, and subject are required' },
        { status: 400 }
      )
    }

    // Generate a unique token for the course
    const courseToken = Math.random().toString(36).substring(2, 15) + 
                       Math.random().toString(36).substring(2, 15)

    const { data: course, error } = await supabase
      .from('courses')
      .insert([
        {
          title,
          content,
          subject,
          token: courseToken,
          author_id: payload.sub,
          author_name: payload.username,
          status: 'active',
          images: []
        }
      ])
      .select()
      .single()

    if (error) {
      console.error('Error creating course:', error)
      return NextResponse.json(
        { error: 'Failed to create course' },
        { status: 500 }
      )
    }

    return NextResponse.json(course, { status: 201 })
  } catch (error) {
    console.error('Error in POST /api/courses:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}