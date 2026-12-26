import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, FlaskConical, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { PageBanner } from './PageBanner';
import { MathFormula } from './MathFormula';
import type { NavSection } from '../types';
import { formatVN } from '../utils/math';

interface KnowledgeViewProps {
  onNavigate: (section: NavSection, extraTab?: string) => void;
  focusFormulas?: boolean;
}

const CAUSES = [
  {
    title: 'Phản ứng xảy ra không hoàn toàn',
    desc: 'Đặc biệt phổ biến ở phản ứng thuận nghịch (như tổng hợp NH₃ hoặc phản ứng este hóa), khi đạt cân bằng vẫn còn một phần chất phản ứng chưa chuyển hóa.',
  },
  {
    title: 'Xảy ra phản ứng phụ',
    desc: 'Chất phản ứng tham gia đồng thời các phản ứng song song tạo sản phẩm không mong muốn, làm giảm lượng sản phẩm chính.',
  },
  {
    title: 'Thất thoát khi thu hồi',
    desc: 'Sản phẩm bị bay hơi, bám dính trên thành ống nghiệm/bình lọc, mất mát khi kết tinh, sấy khô hoặc chiết tách.',
  },
  {
    title: 'Điều kiện phản ứng chưa tối ưu',
    desc: 'Nhiệt độ, áp suất, thời gian phản ứng, diện tích tiếp xúc hoặc chất xúc tác chưa phù hợp làm giảm khả năng chuyển hóa.',
  },
  {
    title: 'Nguyên liệu chứa tạp chất',
    desc: 'Đá vôi chứa đất sét, quặng chứa đá sỏi… khiến khối lượng chất nguyên chất thực tế tham gia phản ứng nhỏ hơn khối lượng cân ban đầu.',
  },
];

export function KnowledgeView({ onNavigate }: KnowledgeViewProps) {
  const [simYield, setSimYield] = useState(80);
  const theoreticalCaO = 56;
  const actualCaO = (theoreticalCaO * simYield) / 100;
  const lostCaO = theoreticalCaO - actualCaO;

  const chartData = [
    { name: 'Lý thuyết (100%)', value: theoreticalCaO, fill: '#0284C7' },
    { name: `Thực tế (${simYield}%)`, value: Number(actualCaO.toFixed(2)), fill: '#0D9488' },
    { name: 'Thiếu hụt', value: Number(lostCaO.toFixed(2)), fill: '#D97706' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <PageBanner
        image="intro"
        kicker="Chuyên đề lý thuyết trọng tâm"
        title="Khám phá kiến thức về hiệu suất phản ứng"
        subtitle="Hiểu rõ bản chất, nắm chắc công thức biến đổi, phân biệt các khái niệm dễ nhầm lẫn và trực quan hóa bằng biểu đồ so sánh."
      />

      {/* 5.1 Khái niệm */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              01. Khái niệm hiệu suất phản ứng
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
              <strong>Hiệu suất phản ứng</strong> (kí hiệu: <span className="font-mono font-semibold text-teal-700 dark:text-teal-400">H</span>) là tỉ lệ phần trăm giữa lượng sản phẩm thực tế thu được và lượng sản phẩm tính theo lý thuyết (dựa vào phương trình hóa học khi giả sử phản ứng xảy ra hoàn toàn 100%).
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800/70">
                <p className="font-semibold text-sky-900 dark:text-sky-200 mb-1">Lượng lý thuyết (LT)</p>
                <p className="text-slate-700 dark:text-slate-300">
                  Tính toán trực tiếp từ phương trình hóa học đã cân bằng trong điều kiện lý tưởng (<span className="font-mono">H = 100%</span>).
                </p>
              </div>
              <div className="p-4 rounded-xl bg-teal-50 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800/70">
                <p className="font-semibold text-teal-900 dark:text-teal-200 mb-1">Lượng thực tế (TT)</p>
                <p className="text-slate-700 dark:text-slate-300">
                  Lượng sản phẩm thật sự thu nhận được sau khi tiến hành thí nghiệm hoặc sản xuất công nghiệp.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <svg viewBox="0 0 360 210" className="w-full max-w-md h-auto" aria-label="Sơ đồ minh họa hiệu suất phản ứng">
              <rect x="8" y="16" width="126" height="178" rx="14" className="fill-sky-50 dark:fill-sky-950/40 stroke-sky-300 dark:stroke-sky-700" strokeWidth="1.5" />
              <text x="71" y="42" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[12px] font-bold">LÝ THUYẾT</text>
              <rect x="34" y="60" width="74" height="106" rx="8" className="fill-sky-500/20 stroke-sky-500" strokeWidth="1.5" />
              <rect x="34" y="60" width="74" height="106" rx="8" className="fill-sky-500/70" />
              <text x="71" y="182" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-semibold">100% (56 g CaO)</text>

              <path d="M148 105 L206 105" stroke="#0D9488" strokeWidth="2.5" strokeDasharray="5 4" />
              <polygon points="204,99 216,105 204,111" fill="#0D9488" />
              <text x="180" y="92" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-bold">H = {simYield}%</text>

              <rect x="224" y="16" width="128" height="178" rx="14" className="fill-teal-50 dark:fill-teal-950/40 stroke-teal-300 dark:stroke-teal-700" strokeWidth="1.5" />
              <text x="288" y="42" textAnchor="middle" className="fill-teal-800 dark:fill-teal-200 text-[12px] font-bold">THỰC TẾ</text>
              <rect x="251" y="60" width="74" height="106" rx="8" className="fill-amber-100/80 dark:fill-amber-950/40 stroke-teal-600" strokeWidth="1.5" />
              <rect
                x="251"
                y={60 + 106 * (1 - simYield / 100)}
                width="74"
                height={106 * (simYield / 100)}
                rx="6"
                className="fill-teal-600"
              />
              {lostCaO > 0.5 && (
                <text x="288" y={76} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-semibold">
                  Hao hụt
                </text>
              )}
              <text x="288" y="182" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-semibold">
                {formatVN(actualCaO, 1)} g CaO
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* 5.2 Công thức tính */}
      <section id="formulas" className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          02. Công thức tính và các công thức biến đổi
        </h2>

        <div className="mt-5 p-6 rounded-xl bg-gradient-to-br from-teal-50 to-sky-50 dark:from-teal-950/40 dark:to-sky-950/40 border border-teal-200 dark:border-teal-800/70">
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-300 text-center mb-2">
            Công thức gốc
          </p>
          <MathFormula
            display
            latex="H(\%) = \frac{\text{Lượng sản phẩm thực tế}}{\text{Lượng sản phẩm lý thuyết}} \times 100\%"
            className="text-lg sm:text-xl text-slate-900 dark:text-white"
          />
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40">
            <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Tính lượng sản phẩm thực tế
            </p>
            <MathFormula
              display
              latex="m_{\text{TT}} = m_{\text{LT}} \times \frac{H}{100}"
              className="text-base sm:text-lg"
            />
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              Áp dụng khi đã biết hiệu suất H và tính được lượng lý thuyết từ PTHH.
            </p>
          </div>
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40">
            <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Tính lượng sản phẩm lý thuyết
            </p>
            <MathFormula
              display
              latex="m_{\text{LT}} = m_{\text{TT}} \times \frac{100}{H}"
              className="text-base sm:text-lg"
            />
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              Cũng áp dụng tương tự để tính lượng chất phản ứng cần dùng: <span className="font-mono">m_cần = m_LT × 100 / H</span>.
            </p>
          </div>
        </div>

        <div className="mt-4 p-4 rounded-xl border border-sky-200 dark:border-sky-800/70 bg-sky-50/60 dark:bg-sky-950/30 flex items-start gap-3">
          <Info className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
          <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong>Lưu ý về đơn vị:</strong> Có thể tính hiệu suất theo khối lượng (<span className="font-mono">g, kg, tấn</span>), số mol (<span className="font-mono">mol, kmol</span>), hoặc thể tích khí (<span className="font-mono">mL, L</span>) miễn là tử số và mẫu số cùng đơn vị; đối với thể tích khí phải so sánh ở <strong>cùng điều kiện nhiệt độ và áp suất</strong> (đkc: 25°C, 1 bar ≈ 24,79 L/mol; đktc: 0°C, 1 atm ≈ 22,4 L/mol).
          </div>
        </div>
      </section>

      {/* 5.3 Nguyên nhân làm giảm hiệu suất + Bảng phân biệt */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            03. Nguyên nhân làm giảm hiệu suất
          </h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CAUSES.map((c, idx) => (
              <div
                key={c.title}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/35"
              >
                <p className="text-xs font-mono text-amber-600 dark:text-amber-400 font-semibold mb-1">
                  Nguyên nhân {idx + 1}
                </p>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{c.title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            Phân biệt 3 khái niệm dễ nhầm lẫn
          </h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200">
                <tr>
                  <th className="py-3 px-4 font-semibold">Khái niệm</th>
                  <th className="py-3 px-4 font-semibold">Bản chất đo lường</th>
                  <th className="py-3 px-4 font-semibold">Ví dụ minh họa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-teal-700 dark:text-teal-400 whitespace-nowrap">Hiệu suất phản ứng</td>
                  <td className="py-3.5 px-4">Tỉ lệ % sản phẩm thực tế sinh ra so với lượng lý thuyết tính từ chất nguyên chất.</td>
                  <td className="py-3.5 px-4">100 g CaCO₃ tinh khiết tạo 44,8 g CaO (thay vì 56 g) → H = 80%.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-sky-700 dark:text-sky-400 whitespace-nowrap">Độ tinh khiết nguyên liệu</td>
                  <td className="py-3.5 px-4">Tỉ lệ % khối lượng chất nguyên chất có mặt trong mẫu nguyên liệu ban đầu.</td>
                  <td className="py-3.5 px-4">Đá vôi chứa 80% CaCO₃ và 20% tạp chất trơ (SiO₂, đất sét…).</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-amber-700 dark:text-amber-400 whitespace-nowrap">Hiệu suất thu hồi</td>
                  <td className="py-3.5 px-4">Tỉ lệ % sản phẩm sạch tách/lọc được cuối cùng so với lượng sản phẩm đã tạo thành trong hỗn hợp.</td>
                  <td className="py-3.5 px-4">Phản ứng sinh 10 g kết tủa nhưng khi lọc rửa chỉ thu được 9,2 g → 92%.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5.4 Ví dụ minh họa + Biểu đồ Recharts tương tác */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              04. Ví dụ minh họa trực quan: Nhiệt phân CaCO₃
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Nhiệt phân 100 gam CaCO₃ tinh khiết — kéo thanh trượt để quan sát sự thay đổi lượng CaO thực tế và thiếu hụt.
            </p>
          </div>
          <button
            onClick={() => onNavigate('exercises')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Luyện 10 dạng bài tập
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <MathFormula
                display
                latex="\mathrm{CaCO_3 \xrightarrow{t^\circ} CaO + CO_2\uparrow}"
                className="text-base sm:text-lg"
              />
              <div className="mt-3 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                <p>Theo lý thuyết: <strong className="tabular-nums">56 gam CaO</strong> (1 mol).</p>
                <p>Thực tế (mặc định bài mẫu): <strong className="tabular-nums">44,8 gam CaO</strong> → <strong className="text-teal-700 dark:text-teal-400">H = 80%</strong>.</p>
              </div>
              <MathFormula
                display
                latex={`H = \\frac{${formatVN(actualCaO, 1)}}{56} \\times 100\\% = ${simYield}\\%`}
                className="mt-3 text-base"
              />
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between text-sm font-semibold mb-2">
                <label htmlFor="demo-yield-slider" className="text-slate-800 dark:text-slate-200">
                  Điều chỉnh hiệu suất thử nghiệm
                </label>
                <span className="font-mono text-teal-700 dark:text-teal-400 tabular-nums">{simYield}%</span>
              </div>
              <input
                id="demo-yield-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                value={simYield}
                onChange={(e) => setSimYield(Number(e.target.value))}
                className="w-full accent-teal-600 cursor-pointer"
              />
              <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <button
                  onClick={() => setSimYield(80)}
                  className="text-teal-700 dark:text-teal-400 hover:underline font-medium cursor-pointer"
                >
                  Đặt lại 80% (ví dụ gốc)
                </button>
                <span className="tabular-nums inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                  Thu được: {formatVN(actualCaO, 2)} g · Hụt: {formatVN(lostCaO, 2)} g
                </span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('lab')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-sky-300 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/40 hover:bg-sky-100 dark:hover:bg-sky-900/50 text-sky-900 dark:text-sky-200 text-sm font-semibold transition-colors cursor-pointer"
            >
              <FlaskConical className="w-4 h-4" />
              Mở mô phỏng đầy đủ trong Phòng thí nghiệm ảo
            </button>
          </div>

          <div className="lg:col-span-7 h-[280px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 12, right: 16, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.28)" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis unit=" g" domain={[0, 65]} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip
                  formatter={(value) => [`${formatVN(Number(value), 2)} gam`, 'Khối lượng CaO']}
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    fontSize: '13px',
                  }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={72}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
