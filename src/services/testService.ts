import { TestPayload } from '@/types/api';

export async function processTestAction(payload: TestPayload) {
  // เขียน Logic ประมวลผลข้อมูลตรงนี้ (อนาคตเอา LINE มาเรียกใช้ฟังก์ชันนี้ได้เลย)
  return {
    user: payload.userId || 'guest',
    action: payload.action.toUpperCase(),
    receivedData: payload.data || null,
    processedAt: new Date().toISOString(),
  };
}