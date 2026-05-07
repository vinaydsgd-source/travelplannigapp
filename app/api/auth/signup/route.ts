import { NextResponse } from 'next/server';
import { dataStore } from '@/data/mockData';
import type { ApiResponse, User } from '@/models/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, name } = body;

    if (!email || !password || !name) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Email, password, and name are required',
      }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = dataStore.users.find((u) => u.email === email);
    if (existingUser) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'User with this email already exists',
      }, { status: 409 });
    }

    // Create new user
    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      name,
      createdAt: new Date().toISOString(),
    };

    dataStore.users.push(newUser);

    return NextResponse.json<ApiResponse<User>>({
      success: true,
      data: newUser,
      message: 'Signup successful',
    }, { status: 201 });
  } catch {
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Internal server error',
    }, { status: 500 });
  }
}
