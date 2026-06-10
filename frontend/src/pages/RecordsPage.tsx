import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { recordsApi } from '../api';

export default function RecordsPage() {
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    recordsApi.getAll().then(setRecords).finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ko'chirmalar</h1>
          <p className="text-gray-500 mt-1">{records.length} ta ko'chirma</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Bemor</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tashxis</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Shifokor</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Sana</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr><td colSpan={5} className="text-center py-12 text-gray-400">Yuklanmoqda...</td></tr>
            ) : records.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-12 text-gray-400">Ko'chirma topilmadi</td></tr>
            ) : (
              records.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50 cursor-pointer transition" onClick={() => navigate(`/records/${r.id}`)}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-medical-100 text-medical-600 rounded-full flex items-center justify-center text-sm font-semibold">
                        {r.patient?.fullName?.[0]?.toUpperCase()}
                      </div>
                      <span className="font-medium text-gray-900">{r.patient?.fullName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm max-w-xs truncate">
                    {r.mainDiagnosis || r.ambulatoryDiagnosis || '—'}
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm">{r.doctor?.fullName}</td>
                  <td className="px-6 py-4 text-gray-500 text-sm">{new Date(r.createdAt).toLocaleDateString('uz-UZ')}</td>
                  <td className="px-6 py-4">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
