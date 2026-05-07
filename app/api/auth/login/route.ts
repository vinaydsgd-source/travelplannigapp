import { NextResponse } from 'next/server';
import { dataStore } from '@/data/mockData';
import type { ApiResponse, User } from '@/models/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Mock authentication - in production, verify with proper auth
    if (!email || !password) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Email and password are required',
      }, { status: 400 });
    }

    // Find user or create a mock session
    let user = dataStore.users.find((u) => u.email === email);
    
    if (!user) {
      // For demo purposes, accept any email with password "demo123"
      if (password !== 'demo123') {
        return NextResponse.json<ApiResponse<null>>({
          success: false,
          error: 'Invalid credentials. Use password: demo123',
        }, { status: 401 });
      }
      
      // Create a new user for this session
      user = {
        id: `user-${Date.now()}`,
        email,
        name: email.split('@')[0],
        createdAt: new Date().toISOString(),
      };
      dataStore.users.push(user);
    }

    return NextResponse.json<ApiResponse<User>>({
      success: true,
      data: user,
      message: 'Login successful',
    });
  } catch {
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Internal server error',
    }, { status: 500 });
  }
}
