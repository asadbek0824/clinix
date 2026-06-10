import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { patientsApi } from '../api';

export default function PatientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    patientsApi.getOne(Number(id)).then(setPatient).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-8 text-gray-400">Yuklanmoqda...</div>;
  if (!patient) return <div className="p-8 text-gray-400">Bemor topilmadi</div>;

  return (
    <div className="p-8">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-gray-600 transition">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">{patient.fullName}</h1>
          <p className="text-gray-500 mt-1">{patient.records?.length || 0} ta ko'chirma mavjud</p>
        </div>
        <Link
          to={`/patients/${id}/records/new`}
          className="bg-medical-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-medical-700 transition flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Yangi ko'chirma
        </Link>
      </div>

      {/* Patient info card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">Bemor ma'lumotlari</h2>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">F.I.Sh.</div>
            <div className="font-medium text-gray-900">{patient.fullName}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Tug'ilgan sana</div>
            <div className="font-medium text-gray-900">
              {patient.birthDate ? new Date(patient.birthDate).toLocaleDateString('uz-UZ') : '—'}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Telefon</div>
            <div className="font-medium text-gray-900">{patient.phone || '—'}</div>
          </div>
          <div className="col-span-2">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Manzil</div>
            <div className="font-medium text-gray-900">{patient.address || '—'}</div>
          </div>
        </div>
      </div>

      {/* Records history */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-4">Ko'chirmalar tarixi</h2>
        {patient.records?.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center text-gray-400">
            Hali ko'chirma yozilmagan
          </div>
        ) : (
          <div className="space-y-3">
            {patient.records?.map((record: any) => (
              <Link
                key={record.id}
                to={`/records/${record.id}`}
                className="block bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:border-medical-200 transition"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-medical-50 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-medical-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">
                        {record.mainDiagnosis || record.ambulatoryDiagnosis || 'Ko\'chirma #' + record.id}
                      </div>
                      <div className="text-sm text-gray-500">
                        Shifokor: {record.doctor?.fullName} · {new Date(record.createdAt).toLocaleDateString('uz-UZ')}
                      </div>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
