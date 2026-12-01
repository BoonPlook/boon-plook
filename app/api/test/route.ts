import { NextRequest, NextResponse } from 'next/server';
import { processTestAction } from '@/services/testService';
import { TestPayload } from '@/types/api';

// ทดสอบเปิดดูผ่าน Browser (GET)
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    message: 'API พร้อมใช้งานแล้ว',
  });
}

// ทดสอบส่งข้อมูลเข้ามาประมวลผล (POST)
export async function POST(req: NextRequest) {
  try {
    const body: TestPayload = await req.json();

    if (!body.action) {
      return NextResponse.json(
        { status: 'error', message: 'กรุณาส่งค่า action มาด้วย' },
        { status: 400 }
      );
    }

    const result = await processTestAction(body);
    return NextResponse.json({ status: 'success', result });
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'ข้อมูล JSON ไม่ถูกต้อง' },
      { status: 400 }
    );
  }
}