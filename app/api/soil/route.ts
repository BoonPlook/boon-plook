import { NextRequest, NextResponse } from 'next/server';
import { fetchLddResource } from '@/src/services/soilService';
import { ApiResponse } from '@/src/types/api';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'dict'; // ค่าเริ่มต้นคือดึงพจนานุกรมข้อมูล

  // จับคู่ชื่อเส้นเทส กับตัวแปรใน .env.local
  const resourceMap: Record<string, string | undefined> = {
    dict: process.env.LDD_RES_SOIL_DICT,
    group: process.env.LDD_RES_SOIL_GROUP,
  };

  try {
    const selectedResource = resourceMap[type];
    const result = await fetchLddResource(selectedResource, 10);

    const response: ApiResponse<any> = {
      success: true,
      message: `ดึงข้อมูลเส้น [${type}] สำเร็จ`,
      data: result.records,
      meta: {
        total: result.total,
        responseTimeMs: result.responseTimeMs,
      },
    };

    return NextResponse.json(response);
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || 'เกิดข้อผิดพลาดในการเชื่อมต่อ API',
      },
      { status: 500 }
    );
  }
}