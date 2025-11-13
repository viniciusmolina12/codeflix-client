// the route is /api/auth/login
import { LoginValidation } from '@/app/lib/validations/LoginValidation';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = LoginValidation.parse(await request.json());
    return new NextResponse('It works');
  } catch (err: any) {
    // Return error message as response json
    return new NextResponse(err.message, { status: 400 });
  }
}