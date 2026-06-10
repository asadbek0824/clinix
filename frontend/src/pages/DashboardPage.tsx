import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { patientsApi, recordsApi } from '../api';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ patients: 0, records: 0, today: 0 });

  useEffect(() => {
    Promise.all([patientsApi.getAll(), recordsApi.getAll()]).then(([patients, records]) => {
      const today = records.filter((r: any) => {
        const d = new Date(r.createdAt);
        const now = new Date();
        return d.toDateString() === now.toDateString();
      }).length;
      setStats({ patients: patients.length, records: records.length, today });
    }).catch(() => {});
  }, []);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Xush kelibsiz, {user?.fullName}</h1>
        <p className="text-gray-500 mt-1">Tibbiy Ko'chirma Tizimi — bugungi holat</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats.patients}</div>
          <div className="text-sm text-gray-500 mt-1">Jami bemorlar</div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats.records}</div>
          <div className="text-sm text-gray-500 mt-1">Jami ko'chirmalar</div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats.today}</div>
          <div className="text-sm text-gray-500 mt-1">Bugun yozilgan</div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-6">
        <Link
          to="/patients/new"
          className="bg-medical-600 text-white rounded-2xl p-6 hover:bg-medical-700 transition group"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-lg">Yangi bemor</div>
              <div className="text-white/70 text-sm">Yangi bemor qo'shish</div>
            </div>
          </div>
        </Link>

        <Link
          to="/patients"
          className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-medical-200 transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-medical-50 rounded-xl flex items-center justify-center group-hover:bg-medical-100 transition">
              <svg className="w-7 h-7 text-medical-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-lg text-gray-900">Bemor qidirish</div>
              <div className="text-gray-500 text-sm">Mavjud bemorni izlash</div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
