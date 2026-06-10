import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { recordsApi } from '../api';

export default function RecordViewPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [record, setRecord] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    recordsApi.getOne(Number(id)).then(setRecord).finally(() => setLoading(false));
  }, [id]);

  const handlePrint = () => window.print();

  const fmt = (d?: string) => d ? new Date(d).toLocaleDateString('uz-UZ') : '___________';
  const val = (v?: string) => v || '___________';

  if (loading) return <div className="p-8 text-gray-400">Yuklanmoqda...</div>;
  if (!record) return <div className="p-8 text-gray-400">Ko'chirma topilmadi</div>;

  const treatments: any[] = Array.isArray(record.treatment) ? record.treatment : [];

  return (
    <div>
      {/* Toolbar - hidden on print */}
      <div className="no-print sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-gray-600 transition">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <span className="text-gray-600 font-medium flex-1">Ko'chirma #{record.id}</span>
        <Link
          to={`/records/${id}/edit`}
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Tahrirlash
        </Link>
        <button
          onClick={handlePrint}
          className="px-4 py-2 bg-medical-600 text-white rounded-lg text-sm font-medium hover:bg-medical-700 transition flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Chop etish
        </button>
      </div>

      {/* Print document */}
      <div ref={printRef} className="print-doc bg-white mx-auto my-6 p-10 shadow-sm" style={{ maxWidth: '800px', fontFamily: 'Times New Roman, serif', fontSize: '13px', lineHeight: '1.6' }}>

        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="font-bold">O'ZBEKISTON RESPUBLIKASI</div>
            <div className="font-bold">SOG'LIQNI SAQLASH VAZIRLIGI</div>
          </div>
          <div className="text-right text-sm">
            <div>O'zbekiston Respublikasi</div>
            <div>Sog'liqni Saqlash Vazirligining</div>
            <div>2020 yil 31 dekabrdagi 363-sonli</div>
            <div>buyrug'i bilan tasdiqlangan</div>
            <div>027- raqamli tibbiy hujjat shakli</div>
          </div>
        </div>

        <div className="text-center my-4">
          <div className="font-bold text-base">TIBBIY MUASSASADAGI BEMORNING №</div>
          <div className="border-b-2 border-black inline-block min-w-32 font-bold text-lg px-4">{record.recordNumber || '____'}</div>
          <div className="font-bold text-base mt-1">TIBBIY BAЁННOMАСИДАН КO'CHIRMA</div>
        </div>

        <div className="text-center text-sm mb-4">
          (Ko'chirma toborilàëtgan muessassa nomi, manzili)
          <div className="border-b border-black mt-1 min-h-[20px]">{record.institution}</div>
        </div>

        {/* Patient fields */}
        <div className="space-y-2 mb-4">
          <div className="flex gap-2">
            <span className="font-bold whitespace-nowrap">1. F.I.Sh.</span>
            <span className="flex-1 border-b border-black">{record.patient?.fullName}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-bold whitespace-nowrap">2. Tug'ilgan sana, kun</span>
            <span className="flex-1 border-b border-black">{fmt(record.birthDate || record.patient?.birthDate)}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-bold whitespace-nowrap">3. Yashash joyi</span>
            <span className="flex-1 border-b border-black">{record.patient?.address || '___________'}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-bold whitespace-nowrap">4. Ish joyi, bajariladigan vazifasi</span>
            <span className="flex-1 border-b border-black">{val(record.workPlace)}</span>
          </div>
          <div className="font-bold">5. Sanalar:</div>
          <div className="ml-6 space-y-1">
            <div className="flex gap-2">
              <span>a) ambulatoriyada kasallik yo'llanadi</span>
              <span className="flex-1 border-b border-black">{val(record.ambulatoryDiagnosis)}</span>
            </div>
            <div className="flex gap-2">
              <span>b) shifoxonada: qabul qilinadi</span>
              <span className="flex-1 border-b border-black">{val(record.hospitalDiagnosis)}</span>
            </div>
            <div className="flex gap-2">
              <span>chiqariladi</span>
              <span className="flex-1 border-b border-black">{val(record.sentTo)}</span>
            </div>
          </div>
        </div>

        {/* Diagnosis */}
        <div className="mb-4">
          <div className="font-bold">6. To'liq tashxis (asosiy kasallik, asorati):</div>
          <div className="ml-4 mt-1">
            <div className="border-b border-black min-h-[20px] mb-1">{record.mainDiagnosis}</div>
            <div className="border-b border-black min-h-[20px]">{record.complications}</div>
          </div>
        </div>

        {/* Section 7 */}
        <div className="mb-4">
          <div className="font-bold">7. Qisqacha anamnez, diagnostik tekshiruv, kasallikning davomiyligini, kechishini ko'rsatadagi holati, yuborilayotgandagi chiqarilayotgandagi holati</div>
          <div className="ml-2 mt-1">
            <div className="border-b border-black min-h-[18px] mb-1">Bola</div>
            <div className="border-b border-black min-h-[18px] mb-1">{record.childInfo}</div>
            <div className="border-b border-black min-h-[18px] mb-1">Shifoxonaga murojaat qilingan: {record.hospitalAppeal}</div>
            <div className="border-b border-black min-h-[18px] mb-1">Davolanish natijalari: {record.treatmentResult}</div>
          </div>

          <div className="mt-2 text-sm">
            <span className="font-bold">Umumiy holat</span> (konikarli, majburiy, og'ir), ахвoli, диагноз ozig'i бор, Kasallik kandai boshlanagan (o'tkir, asta, sekin) va uning kelishi ogirligining sababi
          </div>
          <div className="border-b border-black min-h-[18px] mb-1">{record.generalCondition}</div>

          <div className="mt-2">
            <div className="font-bold text-sm">Holati (aktiv, passiv, majburiy), es-hushi (aniq, noaniq, xushsiz), teri va shilliq qavatlar (rangpar, qo'pughi rangli, va boshqalar) toza sistemasining deformatsiyasi (bo'rdiq), katta limfologii ravshin, daivoz akrotsionosi toza toimalari bor.</div>
            <div className="border-b border-black min-h-[20px] mt-1">{record.muscleTone}</div>
          </div>

          <div className="mt-2">
            <div className="font-bold text-sm">Muskul sistemasi (muskul kuchi va tonusi)</div>
            <div className="border-b border-black min-h-[20px] mt-1 mb-1">{record.heartSystem}</div>
            <div className="border-b border-black min-h-[20px] mb-1">{record.lungSystem}</div>
            <div className="border-b border-black min-h-[20px]">{record.abdomen}</div>
          </div>
        </div>

        {/* Lab */}
        <div className="mb-4">
          <div className="font-bold mb-2">LABORATOR TEKSHIRISH</div>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="border border-black px-2 py-1 text-left">Ko'rsatkich</th>
                <th className="border border-black px-2 py-1">ALT</th>
                <th className="border border-black px-2 py-1">AST</th>
                <th className="border border-black px-2 py-1">ANP</th>
                <th className="border border-black px-2 py-1">Boshqa</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-black px-2 py-1">Qon</td>
                <td className="border border-black px-2 py-1 text-center">{record.bloodAlt}</td>
                <td className="border border-black px-2 py-1 text-center">{record.bloodAst}</td>
                <td className="border border-black px-2 py-1 text-center">{record.bloodAnp}</td>
                <td className="border border-black px-2 py-1 text-center">{record.bloodAnother}</td>
              </tr>
              <tr>
                <td className="border border-black px-2 py-1">Siydik</td>
                <td className="border border-black px-2 py-1 text-center" colSpan={4}>{record.urine}</td>
              </tr>
            </tbody>
          </table>
          <div className="mt-2">
            <div className="font-bold text-sm">Bakteriologiya (Zimnitski, Nechaporenko, Addis Kakovskiy bo'yicha). Zaruriy bo'lsa (EXO, EKG, UZI, R grafiya).</div>
            <div className="border-b border-black min-h-[18px]">{record.bacteriology}</div>
          </div>
          {record.otherTests && (
            <div className="mt-1 border-b border-black min-h-[18px]">{record.otherTests}</div>
          )}
        </div>

        {/* Treatment */}
        <div className="mb-4">
          <div className="font-bold mb-2">QUYIDAGI MUOLAJANI OLDI.</div>
          <div className="space-y-1">
            {[
              { n: '1. Еток тartibì', v: '' },
              { n: '2. Umumiy suyuqliklar og\'iz orqali', v: '_____ ml, vena ichiga' },
              { n: '3. Antibaktеrial terapiya maksadida (225-bo\'yruqga asosan)', v: '' },
              { n: '4. Gentamisin 7,5 mg/kg ml ichiga kунига 1 marta', v: '' },
              { n: '5. Gipertermik sindromga qarshi paratsetamol tabletta 10-15 mg/kg (svecha,sirop)', v: '' },
              { n: '6. Nafas etishmovchilik belglarini yaxshilash maksadida-kislorod davriy berilsini (nafas etishmovchilik belglarini yaxshilangúncha)', v: '' },
              { n: '7. Obstruksiyani davolash uchun salbütamol ingalyatsiyada sirop 2,5-5,0. tabl 2mg ½ tab 1 tab.', v: '' },
              { n: '8. Regidratatsion va infüzion davo maksadida Ringer paktat', v: 'Natriy xlor 0,9%' },
              { n: '9. Gormonal tansiklikni ko\'laish uchun prednizon, deksametazon.', v: '' },
              { n: "10. O'z.Res. CСВ ning 07.07.2011 yili 200-sonli buyrug'iga asosan barcha muolajalar bir marta ishlatiladigan shpris 2,0gr", v: 'skarifikator 5,0' },
            ].map((item, i) => (
              <div key={i} className="flex gap-2 text-xs">
                <span className="whitespace-nowrap">{item.n}</span>
                {treatments[i] && (
                  <span className="font-medium">
                    {treatments[i].name} {treatments[i].dose} {treatments[i].route} {treatments[i].frequency}
                  </span>
                )}
                <span className="flex-1 border-b border-gray-400"></span>
                <span className="text-gray-500 whitespace-nowrap">{item.v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="mb-4">
          <div className="font-bold">Tavsiya</div>
          <div className="border-b border-black min-h-[20px] mt-1">{record.recommendations}</div>
          <div className="text-xs mt-1 text-gray-600">
            Ko'rsatilgan davolanishdan keyin bemorning ahvolidan va unga ruxsat berildi va kasallik tarixidan ko'chirma berildi.
          </div>
        </div>

        {/* Signatures */}
        <div className="mt-6 pt-4">
          <div className="grid grid-cols-3 gap-8 text-sm">
            <div>
              <div className="mb-1">Davoloch shifokori:</div>
              <div className="border-b border-black h-8"></div>
              <div className="text-xs text-center mt-1">(imzo)</div>
              <div className="border-b border-black h-6 mt-2"></div>
              <div className="text-xs text-center mt-1">(F.I.Sh.)</div>
            </div>
            <div>
              <div className="mb-1">Bo'lim mudiri:</div>
              <div className="border-b border-black h-8"></div>
              <div className="text-xs text-center mt-1">(imzo)</div>
              <div className="border-b border-black h-6 mt-2"></div>
              <div className="text-xs text-center mt-1">(F.I.Sh.)</div>
            </div>
            <div>
              <div className="mb-1">Bosh shifokori o'rinbosari:</div>
              <div className="border-b border-black h-8"></div>
              <div className="text-xs text-center mt-1">(imzo)</div>
              <div className="border-b border-black h-6 mt-2"></div>
              <div className="text-xs text-center mt-1">(F.I.Sh.)</div>
            </div>
          </div>
          <div className="text-xs text-right mt-4 text-gray-500">TM 20268 zakas №530-6 tiraж 1000</div>
        </div>
      </div>

      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-doc {
            margin: 0 !important;
            padding: 15mm !important;
            box-shadow: none !important;
            max-width: 100% !important;
          }
          body { background: white !important; }
        }
      `}</style>
    </div>
  );
}
