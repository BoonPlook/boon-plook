const BASE_URL = process.env.LDD_API_BASE_URL;

export async function fetchLddResource(resourceId: string | undefined, limit = 10) {
  if (!BASE_URL || !resourceId) {
    throw new Error('ไม่พบค่า LDD_API_BASE_URL หรือ Resource ID ในไฟล์ .env.local');
  }

  const startTime = Date.now();
  const url = `${BASE_URL}/datastore_search?resource_id=${resourceId}&limit=${limit}`;

  const res = await fetch(url, {
    method: 'GET',
    cache: 'no-store', // ปิด cache เพื่อดูผลลัพธ์สดทุกครั้งที่กดเทส
  });

  const responseTimeMs = Date.now() - startTime;

  if (!res.ok) {
    throw new Error(`API ตอบกลับผิดพลาด (HTTP ${res.status})`);
  }

  const json = await res.json();

  return {
    records: json.result?.records || [],
    total: json.result?.total || 0,
    responseTimeMs,
  };
}