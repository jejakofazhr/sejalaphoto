import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(request: NextRequest) {
  // Secret token check to prevent unauthorized access
  const { email, password, setupToken } = await request.json();

  // Guard: must provide the correct setup token from env
  const expectedToken = process.env.ADMIN_SETUP_TOKEN;
  if (!expectedToken || setupToken !== expectedToken) {
    return NextResponse.json(
      { error: 'Unauthorized: Invalid setup token' },
      { status: 401 }
    );
  }

  // Validate inputs
  if (!email || !password) {
    return NextResponse.json(
      { error: 'Email dan password harus diisi' },
      { status: 400 }
    );
  }

  if (password.length < 6) {
    return NextResponse.json(
      { error: 'Password minimal 6 karakter' },
      { status: 400 }
    );
  }

  // Use service role key to bypass RLS and create admin user
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) {
    return NextResponse.json(
      { error: 'Server belum dikonfigurasi: SUPABASE_SERVICE_ROLE_KEY tidak ditemukan' },
      { status: 500 }
    );
  }

  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    serviceRoleKey,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );

  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true, // skip email verification
  });

  if (error) {
    // User already exists → still a success case for setup
    if (error.message.includes('already registered')) {
      return NextResponse.json(
        { message: 'Admin sudah terdaftar sebelumnya', email },
        { status: 200 }
      );
    }
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({
    message: 'Admin berhasil dibuat!',
    email: data.user?.email,
    id: data.user?.id,
  });
}
