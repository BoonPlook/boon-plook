'use client';

import { useState } from 'react';

// รายการเส้น API ทั้งหมดที่ต้องการเทส (เพิ่มเส้นใหม่ของทั้งคุณและเพื่อนตรงนี้ได้เลย)
const API_ENDPOINTS = [
  { id: 'soil-dict', name: '1. พจนานุกรมกลุ่มชุดดิน (LDD)', url: '/api/soil?type=dict', owner: 'คุณ' },
  { id: 'soil-group', name: '2. ข้อมูลกลุ่มชุดดิน (LDD)', url: '/api/soil?type=group', owner: 'คุณ' },
  { id: 'water-test', name: '3. ข้อมูลน้ำ (รอเพื่อนต่อเส้น)', url: '/api/water', owner: 'เพื่อน' },
];

export default function ApiTesterPage() {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [status, setStatus] = useState<number | null>(null);
  const [activeEndpoint, setActiveEndpoint] = useState<string>('');

  const handleTestApi = async (endpoint: typeof API_ENDPOINTS[0]) => {
    setLoadingId(endpoint.id);
    setActiveEndpoint(endpoint.url);
    setResult(null);
    setStatus(null);

    try {
      const res = await fetch(endpoint.url);
      setStatus(res.status);
      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setStatus(500);
      setResult({ success: false, message: err.message });
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        <header>
          <h1 className="text-2xl font-bold text-slate-800">Boon-Plook API Tester</h1>
          <p className="text-slate-500 text-sm">กดปุ่มด้านล่างเพื่อทดสอบการเชื่อมต่อและตรวจสอบโครงสร้าง JSON ของแต่ละเส้น</p>
        </header>

        {/* รายการปุ่มกดเทส */}
        <div className="grid gap-3">
          {API_ENDPOINTS.map((ep) => (
            <div key={ep.id} className="flex items-center justify-between bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-800">{ep.name}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    ผู้ดูแล: {ep.owner}
                  </span>
                </div>
                <code className="text-xs text-blue-600">{ep.url}</code>
              </div>

              <button
                onClick={() => handleTestApi(ep)}
                disabled={loadingId === ep.id}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white text-sm font-medium rounded-md transition"
              >
                {loadingId === ep.id ? 'กำลังยิง API...' : 'ยิงเทส (GET)'}
              </button>
            </div>
          ))}
        </div>

        {/* กล่องแสดงผลลัพธ์ JSON */}
        {activeEndpoint && (
          <div className="bg-slate-900 text-slate-100 rounded-lg p-5 shadow-md">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3 mb-3">
              <span className="text-sm font-mono text-slate-300">Endpoint: {activeEndpoint}</span>
              {status && (
                <span className={`text-xs font-bold px-2.5 py-1 rounded ${status === 200 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                  Status: {status}
                </span>
              )}
            </div>
            <pre className="text-xs font-mono overflow-x-auto max-h-96 leading-relaxed text-emerald-300">
              {loadingId ? 'กำลังรอการตอบกลับจากเซิร์ฟเวอร์...' : JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}