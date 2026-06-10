import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { patientsApi, recordsApi } from '../api';


interface Treatment {
  name: string;
  dose: string;
  route: string;
  frequency: string;
}

const defaultForm = {
  institution: '',
  recordNumber: '',
  birthDate: '',
  workPlace: '',
  ambulatoryDiagnosis: '',
  hospitalDiagnosis: '',
  sentTo: '',
  mainDiagnosis: '',
  complications: '',
  anamnesis: '',
  childInfo: '',
  hospitalAppeal: '',
  treatmentResult: '',
  generalCondition: '',
  muscleTone: '',
  heartSystem: '',
  lungSystem: '',
  abdomen: '',
  bloodAlt: '',
  bloodAst: '',
  bloodAnp: '',
  bloodAnother: '',
  urine: '',
  bacteriology: '',
  otherTests: '',
  recommendations: '',
};

export default function RecordFormPage() {
  const { patientId, recordId } = useParams<{ patientId: string; recordId: string }>();
  const navigate = useNavigate();
  
  const [patient, setPatient] = useState<any>(null);
  const [form, setForm] = useState(defaultForm);
  const [treatments, setTreatments] = useState<Treatment[]>([
    { name: '', dose: '', route: '', frequency: '' },
  ]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const isEdit = !!recordId;

  useEffect(() => {
    if (patientId) {
      patientsApi.getOne(Number(patientId)).then((p) => {
        setPatient(p);
        if (p.birthDate) setForm((f) => ({ ...f, birthDate: p.birthDate?.slice(0, 10) || '' }));
      });
    }
    if (recordId) {
      setLoading(true);
      recordsApi.getOne(Number(recordId)).then((r) => {
        setForm({
          institution: r.institution || '',
          recordNumber: r.recordNumber || '',
          birthDate: r.birthDate?.slice(0, 10) || '',
          workPlace: r.workPlace || '',
          ambulatoryDiagnosis: r.ambulatoryDiagnosis || '',
          hospitalDiagnosis: r.hospitalDiagnosis || '',
          sentTo: r.sentTo || '',
          mainDiagnosis: r.mainDiagnosis || '',
          complications: r.complications || '',
          anamnesis: r.anamnesis || '',
          childInfo: r.childInfo || '',
          hospitalAppeal: r.hospitalAppeal || '',
          treatmentResult: r.treatmentResult || '',
          generalCondition: r.generalCondition || '',
          muscleTone: r.muscleTone || '',
          heartSystem: r.heartSystem || '',
          lungSystem: r.lungSystem || '',
          abdomen: r.abdomen || '',
          bloodAlt: r.bloodAlt || '',
          bloodAst: r.bloodAst || '',
          bloodAnp: r.bloodAnp || '',
          bloodAnother: r.bloodAnother || '',
          urine: r.urine || '',
          bacteriology: r.bacteriology || '',
          otherTests: r.otherTests || '',
          recommendations: r.recommendations || '',
        });
        if (r.treatment && Array.isArray(r.treatment)) setTreatments(r.treatment);
        if (!patientId) setPatient(r.patient);
      }).finally(() => setLoading(false));
    }
  }, [patientId, recordId]);

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const pId = patientId ? Number(patientId) : patient?.id;
      const payload = { ...form, patientId: pId, treatment: treatments };
      let saved;
      if (isEdit) {
        saved = await recordsApi.update(Number(recordId), payload);
      } else {
        saved = await recordsApi.create(payload);
      }
      navigate(`/records/${saved.id}`);
    } catch {
      alert("Xatolik yuz berdi");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-gray-400">Yuklanmoqda...</div>;

  const addTreatment = () => setTreatments([...treatments, { name: '', dose: '', route: '', frequency: '' }]);
  const removeTreatment = (i: number) => setTreatments(treatments.filter((_, idx) => idx !== i));
  const updateTreatment = (i: number, key: keyof Treatment, val: string) => {
    setTreatments(treatments.map((t, idx) => idx === i ? { ...t, [key]: val } : t));
  };

  return (
    <div className="p-6 max-w-4xl">
      <div className="flex items-center gap-4 mb-6 no-print">
        <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-gray-600 transition">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-900">
          {isEdit ? "Ko'chirmani tahrirlash" : "Yangi ko'chirma"}
          {patient && <span className="text-gray-500 font-normal ml-2">— {patient.fullName}</span>}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Header block */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="bg-medical-900 text-white px-6 py-3">
            <h2 className="font-semibold text-sm tracking-wide uppercase">O'zbekiston Respublikasi — Tibbiy Ko'chirma</h2>
          </div>
          <div className="p-6 grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Muassasa nomi</label>
              <input value={form.institution} onChange={set('institution')} className="input-field" placeholder="Shifoxona nomi" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Ko'chirma raqami №</label>
              <input value={form.recordNumber} onChange={set('recordNumber')} className="input-field" placeholder="№" />
            </div>
          </div>
        </div>

        {/* Section 1-5: Patient info */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">Bemor ma'lumotlari</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2">
                <label className="form-label">1. F.I.Sh.</label>
                <input
                  value={patient?.fullName || ''}
                  readOnly
                  className="input-field bg-gray-50"
                  placeholder="Familiya Ism Sharif"
                />
              </div>
              <div>
                <label className="form-label">2. Tug'ilgan sana, yili</label>
                <input type="date" value={form.birthDate} onChange={set('birthDate')} className="input-field" />
              </div>
            </div>
            <div>
              <label className="form-label">3. Yashash joyi</label>
              <input value={patient?.address || ''} readOnly className="input-field bg-gray-50" placeholder="Manzil" />
            </div>
            <div>
              <label className="form-label">4. Ish joyi, bajariladigan vazifasi</label>
              <input value={form.workPlace} onChange={set('workPlace')} className="input-field" placeholder="Ish joyi va lavozimi" />
            </div>
            <div>
              <label className="form-label">5. Sanalar:</label>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">a) ambulatoriyada kasallik yo'llanadi</label>
                  <input value={form.ambulatoryDiagnosis} onChange={set('ambulatoryDiagnosis')} className="input-field" placeholder="sana / muassasa" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">b) shifoxonada: qabul qilinadi / chiqariladi</label>
                  <input value={form.hospitalDiagnosis} onChange={set('hospitalDiagnosis')} className="input-field" placeholder="sana" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 6: Full diagnosis */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">6. To'liq tashxis (asosiy kasallik, asorati)</h3>
          <div className="space-y-3">
            <div>
              <label className="form-label">Asosiy tashxis</label>
              <textarea value={form.mainDiagnosis} onChange={set('mainDiagnosis')} className="input-field min-h-[70px]" placeholder="Asosiy kasallik tashxisi..." />
            </div>
            <div>
              <label className="form-label">Asoratlar va qo'shimcha kasalliklar</label>
              <textarea value={form.complications} onChange={set('complications')} className="input-field min-h-[60px]" placeholder="Asoratlar..." />
            </div>
            <div>
              <label className="form-label">Yuborilgan muassasa</label>
              <input value={form.sentTo} onChange={set('sentTo')} className="input-field" placeholder="Qaysi muassasaga yuborildi" />
            </div>
          </div>
        </div>

        {/* Section 7: Anamnesis & physical exam */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">7. Qisqacha anamnez, diagnostik tekshiruv, kasallikning davomiyligini ko'rsatadagi holat</h3>
          <div className="space-y-3">
            <div>
              <label className="form-label">Anamnez</label>
              <textarea value={form.anamnesis} onChange={set('anamnesis')} className="input-field min-h-[80px]"
                placeholder="Shikoyat (aktiv, passiv, majburiy), es-hushi (normal, xushsiz), teri va shilliq qavatlar (rangpar, qo'pughi rangli, va boshqalar)..." />
            </div>
            <div>
              <label className="form-label">Bola (bolalar uchun)</label>
              <textarea value={form.childInfo} onChange={set('childInfo')} className="input-field min-h-[60px]"
                placeholder="Tug'ma, irsiy kasalliklar, rivojlanish holati..." />
            </div>
            <div>
              <label className="form-label">Shifoxonaga murojaat natijalari</label>
              <textarea value={form.hospitalAppeal} onChange={set('hospitalAppeal')} className="input-field min-h-[60px]"
                placeholder="Shifoxonada qilingan tekshiruvlar va natijalari..." />
            </div>
            <div>
              <label className="form-label">Davolanish natijalari</label>
              <input value={form.treatmentResult} onChange={set('treatmentResult')} className="input-field"
                placeholder="Yaxshilandi / O'zgarmadi / Yomonlashdi" />
            </div>
          </div>

          {/* Physical exam */}
          <div className="mt-5 pt-4 border-t border-gray-100">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Umumiy holat (ko'rik natijalari)</h4>
            <div className="space-y-3">
              <div>
                <label className="form-label">Umumiy holat</label>
                <input value={form.generalCondition} onChange={set('generalCondition')} className="input-field"
                  placeholder="Qoniqarli / O'rta og'ir / Og'ir" />
              </div>
              <div>
                <label className="form-label">Muskul sistemasi (muskul kuchi va tonusi)</label>
                <textarea value={form.muscleTone} onChange={set('muscleTone')} className="input-field min-h-[60px]"
                  placeholder="(qo'ruvida burishgan, qattatlashgan, bo'shashgan) muskul kuchi va tonusi, periferik limfa tugunlari..." />
              </div>
              <div>
                <label className="form-label">Yurak-qon tomir sistemasi</label>
                <textarea value={form.heartSystem} onChange={set('heartSystem')} className="input-field min-h-[60px]"
                  placeholder="Yurak tonlari, pulsatsiya, ritm, normál taranglikda, deformatsiyasi, periferik limfa tugunlari... Yurak koni omiri sistemasi-yurak faoliyati (dinamik, yodinamic, tachyardia)..." />
              </div>
              <div>
                <label className="form-label">O'pka nafas olish sistemasi</label>
                <textarea value={form.lungSystem} onChange={set('lungSystem')} className="input-field min-h-[60px]"
                  placeholder="Nafas olish soni, nafas qafasining ko'rinishi, ekspurator, ikkita tamomidagi ishtiroqida kürak kafasini ringar paqtat, Perkussiya tovushi (stridor), Auskultatsioda nafas tovushi, Yo'tali (nam, quruq)..." />
              </div>
              <div>
                <label className="form-label">Qorin - hazm qilish sistemasi</label>
                <textarea value={form.abdomen} onChange={set('abdomen')} className="input-field min-h-[60px]"
                  placeholder="Qorin palpatsiyasi (yumshoq, katriq, kerilgan, normal holat), jigar konsistentsiyasi, ich kelishi, axlat shakillangan patologiist..." />
              </div>
            </div>
          </div>
        </div>

        {/* Lab tests */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">Laborator tekshirish</h3>
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-4 py-2 font-medium text-gray-600 border-b border-gray-200">Ko'rsatkich</th>
                    <th className="text-left px-4 py-2 font-medium text-gray-600 border-b border-gray-200">Natija</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: 'Qon tahlili — ALT', key: 'bloodAlt' },
                    { label: 'Qon tahlili — AST', key: 'bloodAst' },
                    { label: 'Qon tahlili — ANP', key: 'bloodAnp' },
                    { label: "Qon tahlili — boshqa ko'rsatkichlar", key: 'bloodAnother' },
                    { label: "Siydik tahlili", key: 'urine' },
                  ].map(({ label, key }) => (
                    <tr key={key} className="border-b border-gray-100 last:border-0">
                      <td className="px-4 py-2 text-gray-600 font-medium w-48">{label}</td>
                      <td className="px-2 py-1">
                        <input
                          value={(form as any)[key]}
                          onChange={set(key)}
                          className="w-full border-0 border-b border-gray-200 px-2 py-1 focus:outline-none focus:border-medical-500 bg-transparent"
                          placeholder="natija..."
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <label className="form-label">Bakteriologiya (Zimnitski, Nechaporenko, Addis Kakovski bo'yicha) va IFB usuli bo'yicha virus tekshiruv (OIV, TORCH, VGA, VGB, VGS). Zaruriy bo'lsa (EXO, EKG, UZI, R grafiya)</label>
              <textarea value={form.bacteriology} onChange={set('bacteriology')} className="input-field min-h-[70px]"
                placeholder="Serologik tahlillar, gemokulyatura, yo'g'on tomchi, steriliyot..." />
            </div>
            <div>
              <label className="form-label">Boshqa tekshiruvlar</label>
              <textarea value={form.otherTests} onChange={set('otherTests')} className="input-field min-h-[60px]" placeholder="..." />
            </div>
          </div>
        </div>

        {/* Treatment */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
            <h3 className="font-semibold text-gray-800">Quyidagi muolajani oldi</h3>
            <button type="button" onClick={addTreatment}
              className="text-sm text-medical-600 hover:text-medical-700 font-medium flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Qo'shish
            </button>
          </div>

          <div className="space-y-3">
            {treatments.map((t, i) => (
              <div key={i} className="grid grid-cols-12 gap-2 items-start">
                <div className="col-span-1 pt-2.5 text-gray-500 text-sm font-medium">{i + 1}.</div>
                <div className="col-span-4">
                  {i === 0 && <div className="text-xs text-gray-500 mb-1">Dori nomi / Muolaja</div>}
                  <input value={t.name} onChange={(e) => updateTreatment(i, 'name', e.target.value)}
                    className="input-field" placeholder="Dori nomi..." />
                </div>
                <div className="col-span-2">
                  {i === 0 && <div className="text-xs text-gray-500 mb-1">Dozasi</div>}
                  <input value={t.dose} onChange={(e) => updateTreatment(i, 'dose', e.target.value)}
                    className="input-field" placeholder="mg/ml..." />
                </div>
                <div className="col-span-3">
                  {i === 0 && <div className="text-xs text-gray-500 mb-1">Yo'li (og'iz, vena, mushak)</div>}
                  <input value={t.route} onChange={(e) => updateTreatment(i, 'route', e.target.value)}
                    className="input-field" placeholder="og'iz / vena..." />
                </div>
                <div className="col-span-2">
                  {i === 0 && <div className="text-xs text-gray-500 mb-1">Davomiy</div>}
                  <div className="flex gap-1">
                    <input value={t.frequency} onChange={(e) => updateTreatment(i, 'frequency', e.target.value)}
                      className="input-field" placeholder="kun..." />
                    {treatments.length > 1 && (
                      <button type="button" onClick={() => removeTreatment(i)}
                        className="text-red-400 hover:text-red-600 transition shrink-0">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">Tavsiya</h3>
          <textarea value={form.recommendations} onChange={set('recommendations')} className="input-field min-h-[80px]"
            placeholder="Ko'rsatilgan davolanishdan keyin bemorning ahvolidan va unga ruxsat berildi va kasallik tarixidan ko'chirma berildi..." />
        </div>

        {/* Save buttons */}
        <div className="flex gap-3 pb-8 no-print">
          <button type="button" onClick={() => navigate(-1)}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition">
            Bekor qilish
          </button>
          <button type="submit" disabled={saving}
            className="flex-1 bg-medical-600 text-white py-3 rounded-lg font-semibold hover:bg-medical-700 transition disabled:opacity-50">
            {saving ? 'Saqlanmoqda...' : isEdit ? 'Saqlash' : "Ko'chirmani saqlash"}
          </button>
        </div>
      </form>

      <style>{`
        .input-field {
          display: block;
          width: 100%;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          padding: 0.5rem 0.75rem;
          font-size: 0.875rem;
          transition: border-color 0.15s;
          resize: vertical;
        }
        .input-field:focus {
          outline: none;
          border-color: #1a6fb5;
          box-shadow: 0 0 0 3px rgba(26,111,181,0.1);
        }
        .form-label {
          display: block;
          font-size: 0.75rem;
          font-weight: 600;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.25rem;
        }
      `}</style>
    </div>
  );
}
