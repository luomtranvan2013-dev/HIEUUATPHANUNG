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
import { AlertTriangle, Calculator, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { MathFormula } from './MathFormula';
import { formatVN, parseFlexibleNumber } from '../utils/math';

type CalcMode =
  | 'yield'
  | 'actual'
  | 'theoretical'
  | 'reactant'
  | 'multistage'
  | 'purity';

const MODE_OPTIONS: { id: CalcMode; label: string }[] = [
  { id: 'yield', label: 'Tính hiệu suất (H%)' },
  { id: 'actual', label: 'Sản phẩm thực tế' },
  { id: 'theoretical', label: 'Sản phẩm lý thuyết' },
  { id: 'reactant', label: 'Nguyên liệu cần dùng' },
  { id: 'multistage', label: 'Nhiều giai đoạn' },
  { id: 'purity', label: 'Kết hợp độ tinh khiết' },
];

const UNITS = ['g', 'kg', 'tấn', 'mol', 'mL', 'L'];

export function SmartCalculator() {
  const [mode, setMode] = useState<CalcMode>('yield');
  const [unit, setUnit] = useState('g');
  const [valA, setValA] = useState('44,8');
  const [valB, setValB] = useState('56');
  const [valC, setValC] = useState('90');
  const [stages, setStages] = useState<string[]>(['90', '80', '95']);

  const handleModeChange = (next: CalcMode) => {
    setMode(next);
    if (next === 'yield') {
      setValA('44,8');
      setValB('56');
    } else if (next === 'actual') {
      setValA('56');
      setValB('85');
    } else if (next === 'theoretical') {
      setValA('72');
      setValB('90');
    } else if (next === 'reactant') {
      setValA('100');
      setValB('80');
    } else if (next === 'purity') {
      setValA('250');
      setValB('80');
      setValC('90');
      setUnit('kg');
    }
  };

  let errorMsg = '';
  let warningMsg = '';
  let formulaLatex = '';
  let steps: string[] = [];
  let resultLabel = '';
  let resultValue = '';
  let interpretation = '';
  let chartData: { name: string; value: number; fill: string }[] = [];
  let chartUnit = unit;

  const numA = parseFlexibleNumber(valA);
  const numB = parseFlexibleNumber(valB);
  const numC = parseFlexibleNumber(valC);

  if (mode === 'yield') {
    formulaLatex = 'H(\\%) = \\frac{\\text{Thực tế}}{\\text{Lý thuyết}} \\times 100\\%';
    if (numA === null || numB === null) {
      errorMsg = 'Vui lòng nhập đầy đủ số hợp lệ (hỗ trợ cả dấu phẩy và dấu chấm thập phân).';
    } else if (numA < 0 || numB < 0) {
      errorMsg = 'Không cho phép nhập giá trị âm.';
    } else if (numB === 0) {
      errorMsg = 'Lượng sản phẩm lý thuyết phải lớn hơn 0 (không thể chia cho 0).';
    } else {
      const H = (numA / numB) * 100;
      resultLabel = 'Hiệu suất phản ứng';
      resultValue = `${formatVN(H, 2)}%`;
      steps = [
        `Xác định lượng thực tế = ${formatVN(numA, 3)} ${unit}; lượng lý thuyết = ${formatVN(numB, 3)} ${unit}.`,
        `H (%) = (${formatVN(numA, 3)} / ${formatVN(numB, 3)}) × 100% = ${formatVN(H, 2)}%.`,
      ];
      if (H > 100) {
        warningMsg =
          'Cảnh báo: Hiệu suất biểu kiến vượt quá 100%. Trong mô hình bài tập lý tưởng H ≤ 100%. Kết quả thực nghiệm >100% thường do sản phẩm còn ẩm, lẫn tạp chất, chưa loại hết dung môi hoặc sai số cân/đo thể tích.';
        interpretation = 'Cần kiểm tra lại độ khô, độ tinh khiết của sản phẩm hoặc thao tác đo đạc.';
      } else {
        const loss = numB - numA;
        interpretation = `Phản ứng đạt ${formatVN(H, 2)}% hiệu quả so với lý thuyết; lượng hao hụt là ${formatVN(loss, 3)} ${unit} (${formatVN(100 - H, 2)}%).`;
      }
      chartData = [
        { name: 'Lý thuyết', value: numB, fill: '#0284C7' },
        { name: 'Thực tế', value: numA, fill: H > 100 ? '#DC2626' : '#0D9488' },
        { name: 'Chênh lệch', value: Math.max(0, numB - numA), fill: '#D97706' },
      ];
    }
  } else if (mode === 'actual') {
    formulaLatex = 'm_{\\text{TT}} = m_{\\text{LT}} \\times \\frac{H}{100}';
    if (numA === null || numB === null) {
      errorMsg = 'Vui lòng nhập đầy đủ số hợp lệ.';
    } else if (numA < 0 || numB < 0) {
      errorMsg = 'Không cho phép nhập giá trị âm.';
    } else if (numB > 100) {
      errorMsg = 'Trong mô hình lý tưởng, hiệu suất H không vượt quá 100%.';
    } else {
      const tt = (numA * numB) / 100;
      const loss = numA - tt;
      resultLabel = 'Lượng sản phẩm thực tế';
      resultValue = `${formatVN(tt, 3)} ${unit}`;
      steps = [
        `m_TT = ${formatVN(numA, 3)} × (${formatVN(numB, 2)} / 100) = ${formatVN(tt, 3)} ${unit}.`,
        `Lượng thiếu hụt = ${formatVN(numA, 3)} − ${formatVN(tt, 3)} = ${formatVN(loss, 3)} ${unit}.`,
      ];
      interpretation = `Với hiệu suất ${formatVN(numB, 2)}%, thực tế sẽ thu được ${formatVN(tt, 3)} ${unit} sản phẩm.`;
      chartData = [
        { name: 'Lý thuyết', value: numA, fill: '#0284C7' },
        { name: 'Thực tế', value: tt, fill: '#0D9488' },
        { name: 'Thiếu hụt', value: loss, fill: '#D97706' },
      ];
    }
  } else if (mode === 'theoretical') {
    formulaLatex = 'm_{\\text{LT}} = m_{\\text{TT}} \\times \\frac{100}{H}';
    if (numA === null || numB === null) {
      errorMsg = 'Vui lòng nhập đầy đủ số hợp lệ.';
    } else if (numA < 0 || numB < 0) {
      errorMsg = 'Không cho phép nhập giá trị âm.';
    } else if (numB === 0) {
      errorMsg = 'Hiệu suất H phải lớn hơn 0 (không thể chia cho 0).';
    } else if (numB > 100) {
      errorMsg = 'Hiệu suất H không vượt quá 100% trong mô hình lý tưởng.';
    } else {
      const lt = (numA * 100) / numB;
      resultLabel = 'Lượng sản phẩm lý thuyết';
      resultValue = `${formatVN(lt, 3)} ${unit}`;
      steps = [
        `m_LT = ${formatVN(numA, 3)} × (100 / ${formatVN(numB, 2)}) = ${formatVN(lt, 3)} ${unit}.`,
      ];
      interpretation = `Nếu phản ứng đạt 100%, lượng sản phẩm tối đa lẽ ra phải là ${formatVN(lt, 3)} ${unit}.`;
      chartData = [
        { name: 'Lý thuyết', value: lt, fill: '#0284C7' },
        { name: 'Thực tế', value: numA, fill: '#0D9488' },
        { name: 'Thiếu hụt', value: Math.max(0, lt - numA), fill: '#D97706' },
      ];
    }
  } else if (mode === 'reactant') {
    formulaLatex = 'm_{\\text{cần dùng}} = m_{\\text{LT}} \\times \\frac{100}{H}';
    if (numA === null || numB === null) {
      errorMsg = 'Vui lòng nhập đầy đủ số hợp lệ.';
    } else if (numA < 0 || numB < 0) {
      errorMsg = 'Không cho phép nhập giá trị âm.';
    } else if (numB === 0) {
      errorMsg = 'Hiệu suất H phải lớn hơn 0.';
    } else if (numB > 100) {
      errorMsg = 'Hiệu suất H không vượt quá 100% trong mô hình lý tưởng.';
    } else {
      const req = (numA * 100) / numB;
      const extra = req - numA;
      resultLabel = 'Lượng nguyên liệu cần dùng';
      resultValue = `${formatVN(req, 3)} ${unit}`;
      steps = [
        `m_cần dùng = ${formatVN(numA, 3)} × (100 / ${formatVN(numB, 2)}) = ${formatVN(req, 3)} ${unit}.`,
        `Phần nguyên liệu phải lấy thêm do H < 100%: ${formatVN(extra, 3)} ${unit}.`,
      ];
      interpretation = `Do hiệu suất chỉ đạt ${formatVN(numB, 2)}%, bạn phải chuẩn bị thêm ${formatVN(extra, 3)} ${unit} so với tính toán lý thuyết.`;
      chartData = [
        { name: 'Theo lý thuyết', value: numA, fill: '#0284C7' },
        { name: 'Cần lấy thực tế', value: req, fill: '#0D9488' },
        { name: 'Lấy bù hao hụt', value: extra, fill: '#D97706' },
      ];
    }
  } else if (mode === 'multistage') {
    formulaLatex = 'H_{\\text{chung}}(\\%) = \\left(\\prod_{i=1}^n \\frac{H_i}{100}\\right) \\times 100\\%';
    chartUnit = '%';
    const parsedStages = stages.map((s) => parseFlexibleNumber(s));
    if (parsedStages.some((x) => x === null)) {
      errorMsg = 'Vui lòng nhập hiệu suất hợp lệ cho tất cả các giai đoạn.';
    } else if (parsedStages.some((x) => (x as number) < 0 || (x as number) > 100)) {
      errorMsg = 'Hiệu suất mỗi giai đoạn phải nằm trong khoảng 0% đến 100%.';
    } else {
      const nums = parsedStages as number[];
      const product = nums.reduce((acc, v) => acc * (v / 100), 1);
      const totalH = product * 100;
      resultLabel = 'Hiệu suất chung toàn quy trình';
      resultValue = `${formatVN(totalH, 2)}%`;
      steps = [
        `Đổi sang thập phân: ${nums.map((v, i) => `h${i + 1} = ${formatVN(v / 100, 4)}`).join(', ')}.`,
        `H_chung = (${nums.map((v) => formatVN(v / 100, 4)).join(' × ')}) × 100% = ${formatVN(totalH, 2)}%.`,
      ];
      interpretation = `Dù mỗi giai đoạn đều khá cao, hiệu suất chung qua ${nums.length} giai đoạn giảm xuống còn ${formatVN(totalH, 2)}% do hao hụt tích lũy.`;
      chartData = [
        ...nums.map((v, idx) => ({
          name: `Giai đoạn ${idx + 1}`,
          value: v,
          fill: '#0284C7',
        })),
        { name: 'Chung', value: Number(totalH.toFixed(2)), fill: '#0D9488' },
      ];
    }
  } else if (mode === 'purity') {
    formulaLatex = 'm_{\\text{chất hiệu quả}} = m_{\\text{mẫu}} \\times \\frac{\\%\\text{TK}}{100} \\times \\frac{H}{100}';
    if (numA === null || numB === null || numC === null) {
      errorMsg = 'Vui lòng nhập đầy đủ khối lượng mẫu, độ tinh khiết và hiệu suất.';
    } else if (numA < 0 || numB < 0 || numC < 0) {
      errorMsg = 'Không cho phép nhập giá trị âm.';
    } else if (numB > 100 || numC > 100) {
      errorMsg = 'Độ tinh khiết và hiệu suất không được vượt quá 100%.';
    } else {
      const pure = (numA * numB) / 100;
      const effective = (pure * numC) / 100;
      const totalRate = (numB * numC) / 100;
      resultLabel = 'Khối lượng phản ứng chuyển hóa thực tế';
      resultValue = `${formatVN(effective, 3)} ${unit}`;
      steps = [
        `Bước 1 (lọc tạp chất): m_nguyên chất = ${formatVN(numA, 3)} × ${formatVN(numB, 2)}/100 = ${formatVN(pure, 3)} ${unit}.`,
        `Bước 2 (tính hiệu suất): m_chuyển hóa = ${formatVN(pure, 3)} × ${formatVN(numC, 2)}/100 = ${formatVN(effective, 3)} ${unit}.`,
        `Tỉ lệ quy đổi gộp (TK × H) = ${formatVN(totalRate, 2)}%.`,
      ];
      interpretation = `Từ ${formatVN(numA, 3)} ${unit} nguyên liệu ban đầu, chỉ có ${formatVN(effective, 3)} ${unit} (${formatVN(totalRate, 2)}%) tham gia tạo sản phẩm mong muốn (phần còn lại là tạp chất và hao hụt phản ứng).`;
      chartData = [
        { name: 'Mẫu ban đầu', value: numA, fill: '#64748b' },
        { name: 'Nguyên chất', value: pure, fill: '#0284C7' },
        { name: 'Chuyển hóa TT', value: effective, fill: '#0D9488' },
      ];
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Calculator className="w-6 h-6 text-teal-600 dark:text-teal-400" />
              Máy tính hiệu suất thông minh
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Chọn chế độ tính toán, nhập số (hỗ trợ dấu phẩy và dấu chấm thập phân) và xem từng bước giải chi tiết.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="calc-unit" className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Đơn vị:
            </label>
            <select
              id="calc-unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              disabled={mode === 'multistage'}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium text-slate-900 dark:text-slate-100 disabled:opacity-50"
            >
              {UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
            <button
              onClick={() => handleModeChange(mode)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              title="Đặt lại giá trị mẫu"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Mẫu
            </button>
          </div>
        </div>

        {/* Mode selector */}
        <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 mb-6">
          {MODE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => handleModeChange(opt.id)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === opt.id
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Inputs */}
          <div className="lg:col-span-5 space-y-4">
            {mode !== 'multistage' ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    {mode === 'yield' && `Lượng sản phẩm thực tế (${unit})`}
                    {mode === 'actual' && `Lượng sản phẩm lý thuyết (${unit})`}
                    {mode === 'theoretical' && `Lượng sản phẩm thực tế (${unit})`}
                    {mode === 'reactant' && `Lượng chất phản ứng lý thuyết (${unit})`}
                    {mode === 'purity' && `Khối lượng mẫu nguyên liệu (${unit})`}
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={valA}
                    onChange={(e) => setValA(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="Ví dụ: 44,8"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    {mode === 'yield' && `Lượng sản phẩm lý thuyết (${unit})`}
                    {(mode === 'actual' || mode === 'theoretical' || mode === 'reactant') && 'Hiệu suất phản ứng H (%)'}
                    {mode === 'purity' && 'Độ tinh khiết của mẫu (%)'}
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={valB}
                    onChange={(e) => setValB(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="Ví dụ: 80"
                  />
                </div>
                {mode === 'purity' && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Hiệu suất phản ứng H (%)
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={valC}
                      onChange={(e) => setValC(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-500"
                      placeholder="Ví dụ: 90"
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-3">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Hiệu suất từng giai đoạn liên tiếp (%):
                </p>
                {stages.map((s, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 w-24 shrink-0">
                      Giai đoạn {idx + 1}
                    </span>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={s}
                      onChange={(e) => {
                        const copy = [...stages];
                        copy[idx] = e.target.value;
                        setStages(copy);
                      }}
                      className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <span className="text-sm text-slate-500">%</span>
                    {stages.length > 2 && (
                      <button
                        onClick={() => setStages(stages.filter((_, i) => i !== idx))}
                        className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                        aria-label={`Xóa giai đoạn ${idx + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
                {stages.length < 5 && (
                  <button
                    onClick={() => setStages([...stages, '90'])}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-slate-400 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-teal-500 hover:text-teal-700 dark:hover:text-teal-400 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm giai đoạn
                  </button>
                )}
              </div>
            )}

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Công thức áp dụng</p>
              <MathFormula display latex={formulaLatex} className="text-base" />
            </div>
          </div>

          {/* Output + Chart */}
          <div className="lg:col-span-7 space-y-4">
            {errorMsg ? (
              <div className="p-4 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 text-sm flex items-start gap-2.5">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            ) : (
              <>
                <div className="p-5 rounded-xl bg-gradient-to-br from-teal-600 to-sky-700 text-white flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-teal-100">{resultLabel}</p>
                    <p className="text-3xl sm:text-4xl font-extrabold font-mono tabular-nums mt-0.5">
                      {resultValue}
                    </p>
                  </div>
                  <div className="text-xs sm:text-sm text-sky-50 max-w-sm leading-relaxed">
                    {interpretation}
                  </div>
                </div>

                {warningMsg && (
                  <div className="p-4 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-100 text-sm flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                    <span>{warningMsg}</span>
                  </div>
                )}

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  <p className="font-semibold text-slate-900 dark:text-white mb-1">Các bước thay số:</p>
                  {steps.map((st, idx) => (
                    <p key={idx} className="font-mono text-xs sm:text-sm leading-relaxed">
                      {idx + 1}. {st}
                    </p>
                  ))}
                </div>

                <div className="h-[220px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-3">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.28)" />
                      <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} />
                      <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
                      <Tooltip
                        formatter={(value) => [`${formatVN(Number(value), 3)} ${chartUnit}`, 'Giá trị']}
                        contentStyle={{ borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                      />
                      <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={64}>
                        {chartData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
