import { useEffect, useState } from 'react';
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
import { AlertTriangle, Pause, Play, RotateCcw } from 'lucide-react';
import { MathFormula } from './MathFormula';
import { formatVN } from '../utils/math';

interface LabReaction {
  id: string;
  name: string;
  reactantName: string;
  productName: string;
  byproductName?: string;
  equationLatex: string;
  molarRatio: number; // M_product / (M_reactant / coeff)
  unit: string;
  defaultMass: number;
  minMass: number;
  maxMass: number;
  defaultPurity: number;
  defaultYield: number;
  visualType: 'heat' | 'bubbles' | 'gasChamber' | 'ferment' | 'furnace';
  liquidColor: string;
  productColor: string;
  conditionNote: string;
  gasNote?: string;
}

const LAB_REACTIONS: LabReaction[] = [
  {
    id: 'caco3',
    name: 'Nhiệt phân calcium carbonate',
    reactantName: 'Đá vôi (CaCO₃)',
    productName: 'Vôi sống (CaO)',
    byproductName: 'CO₂ thoát ra',
    equationLatex: '\\mathrm{CaCO_3 \\xrightarrow{t^\\circ} CaO + CO_2\\uparrow}',
    molarRatio: 56 / 100,
    unit: 'g',
    defaultMass: 100,
    minMass: 10,
    maxMass: 500,
    defaultPurity: 90,
    defaultYield: 80,
    visualType: 'heat',
    liquidColor: '#E2E8F0',
    productColor: '#F59E0B',
    conditionNote: 'Nung nóng 900–1000°C trong lò nung.',
  },
  {
    id: 'fe-hcl',
    name: 'Kim loại tác dụng với acid',
    reactantName: 'Sắt (Fe)',
    productName: 'Muối FeCl₂',
    byproductName: 'Khí H₂ (bọt khí)',
    equationLatex: '\\mathrm{Fe + 2HCl \\rightarrow FeCl_2 + H_2\\uparrow}',
    molarRatio: 127 / 56,
    unit: 'g',
    defaultMass: 56,
    minMass: 5.6,
    maxMass: 200,
    defaultPurity: 95,
    defaultYield: 85,
    visualType: 'bubbles',
    liquidColor: '#0EA5E9',
    productColor: '#10B981',
    conditionNote: 'Dung dịch HCl dư ở nhiệt độ phòng (25°C, 1 bar).',
    gasNote: 'Khí H₂ sủi bọt liên tục khi phản ứng diễn ra.',
  },
  {
    id: 'nh3',
    name: 'Tổng hợp ammonia (Haber–Bosch)',
    reactantName: 'Khí N₂ (H₂ dư)',
    productName: 'Ammonia (NH₃)',
    equationLatex: '\\mathrm{N_2 + 3H_2 \\xrightleftharpoons{t^\\circ, P, Fe} 2NH_3}',
    molarRatio: (2 * 17) / 28,
    unit: 'kg',
    defaultMass: 28,
    minMass: 5,
    maxMass: 200,
    defaultPurity: 98,
    defaultYield: 30,
    visualType: 'gasChamber',
    liquidColor: '#0284C7',
    productColor: '#14B8A6',
    conditionNote: 'Phản ứng thuận nghịch ở ~450°C, 200 bar, xúc tác Fe.',
  },
  {
    id: 'ferment',
    name: 'Lên men glucose tạo ethanol',
    reactantName: 'Glucose (C₆H₁₂O₆)',
    productName: 'Ethanol (C₂H₅OH)',
    byproductName: 'Khí CO₂',
    equationLatex: '\\mathrm{C_6H_{12}O_6 \\xrightarrow{\\text{men}} 2C_2H_5OH + 2CO_2\\uparrow}',
    molarRatio: (2 * 46) / 180,
    unit: 'g',
    defaultMass: 180,
    minMass: 20,
    maxMass: 500,
    defaultPurity: 90,
    defaultYield: 75,
    visualType: 'ferment',
    liquidColor: '#EAB308',
    productColor: '#0D9488',
    conditionNote: 'Ủ yếm khí 30–35°C có men vi sinh.',
  },
  {
    id: 'fe2o3',
    name: 'Khử iron(III) oxide tạo sắt',
    reactantName: 'Quặng hematite (Fe₂O₃)',
    productName: 'Sắt kim loại (Fe)',
    byproductName: 'Khí CO₂',
    equationLatex: '\\mathrm{Fe_2O_3 + 3CO \\xrightarrow{t^\\circ} 2Fe + 3CO_2}',
    molarRatio: (2 * 56) / 160,
    unit: 'kg',
    defaultMass: 160,
    minMass: 20,
    maxMass: 600,
    defaultPurity: 80,
    defaultYield: 85,
    visualType: 'furnace',
    liquidColor: '#B45309',
    productColor: '#475569',
    conditionNote: 'Lò cao nhiệt độ cao (~1000–1200°C), CO dư.',
  },
];

interface VirtualLabViewProps {
  onExperimentRun: () => void;
}

export function VirtualLabView({ onExperimentRun }: VirtualLabViewProps) {
  const [selectedId, setSelectedId] = useState(LAB_REACTIONS[0].id);
  const rxn = LAB_REACTIONS.find((r) => r.id === selectedId) || LAB_REACTIONS[0];

  const [mass, setMass] = useState(rxn.defaultMass);
  const [purity, setPurity] = useState(rxn.defaultPurity);
  const [yieldPct, setYieldPct] = useState(rxn.defaultYield);
  const [running, setRunning] = useState(true);
  const [progress, setProgress] = useState(100); // 0..100 animation progress

  useEffect(() => {
    setMass(rxn.defaultMass);
    setPurity(rxn.defaultPurity);
    setYieldPct(rxn.defaultYield);
    setProgress(0);
    setRunning(true);
  }, [rxn]);

  useEffect(() => {
    if (!running || progress >= 100) return;
    const timer = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setRunning(false);
          return 100;
        }
        return Math.min(100, p + 4);
      });
    }, 90);
    return () => window.clearInterval(timer);
  }, [running, progress]);

  const handleRestart = () => {
    setProgress(0);
    setRunning(true);
    onExperimentRun();
  };

  const handleResetParams = () => {
    setMass(rxn.defaultMass);
    setPurity(rxn.defaultPurity);
    setYieldPct(rxn.defaultYield);
    setProgress(0);
    setRunning(true);
  };

  const pureMass = (mass * purity) / 100;
  const theoreticalProduct = pureMass * rxn.molarRatio;
  const actualFinalProduct = (theoreticalProduct * yieldPct) / 100;
  const currentAnimatedProduct = (actualFinalProduct * progress) / 100;
  const shortfall = theoreticalProduct - actualFinalProduct;

  const chartData = [
    { name: 'Lý thuyết', value: Number(theoreticalProduct.toFixed(2)), fill: '#0284C7' },
    { name: 'Thực tế', value: Number(currentAnimatedProduct.toFixed(2)), fill: '#0D9488' },
    { name: 'Thiếu hụt', value: Number(shortfall.toFixed(2)), fill: '#D97706' },
  ];

  const isHeating = rxn.visualType === 'heat' || rxn.visualType === 'furnace';
  const showBubbles = rxn.visualType === 'bubbles' || rxn.visualType === 'ferment';
  const liquidHeight = 38 + (progress / 100) * (yieldPct / 100) * 52;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Phòng thí nghiệm ảo
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Mô phỏng 5 phản ứng hóa học trọng tâm — thay đổi khối lượng, độ tinh khiết và hiệu suất để quan sát trực quan theo thời gian thực.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 px-3.5 py-2 rounded-xl">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          Chỉ mô phỏng giáo dục — không tự thực hiện phản ứng nguy hiểm tại nhà.
        </div>
      </div>

      {/* Reaction tabs */}
      <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-slate-200/70 dark:bg-slate-800">
        {LAB_REACTIONS.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              item.id === selectedId
                ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      {/* Two-zone sandbox layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Stage (Left / Top) */}
        <section className="xl:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 flex flex-col">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{rxn.name}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{rxn.conditionNote}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold cursor-pointer"
              >
                {running && progress < 100 ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {running && progress < 100 ? 'Tạm dừng' : 'Chạy mô phỏng'}
              </button>
              <button
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Chạy lại
              </button>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/45 border border-slate-200 dark:border-slate-700 mb-4">
            <MathFormula display latex={rxn.equationLatex} className="text-base sm:text-lg" />
          </div>

          {/* Animated SVG Apparatus */}
          <div className="relative rounded-xl border border-slate-200 dark:border-slate-700 bg-gradient-to-b from-sky-50/70 to-slate-100/80 dark:from-slate-900 dark:to-slate-950 p-4 flex items-center justify-center min-h-[260px]">
            <svg viewBox="0 0 480 250" className="w-full max-w-[460px] h-auto" role="img" aria-label={`Mô phỏng ${rxn.name}`}>
              {/* Bench surface */}
              <rect x="20" y="218" width="440" height="10" rx="4" className="fill-slate-300 dark:fill-slate-700" />

              {/* Left reactant container */}
              <g transform="translate(55, 45)">
                <rect x="8" y="45" width="90" height="118" rx="10" className="fill-white/80 dark:fill-slate-800/80 stroke-slate-400 dark:stroke-slate-500" strokeWidth="2.5" />
                <rect
                  x="14"
                  y={156 - Math.min(96, (mass / rxn.maxMass) * 86 + 14)}
                  width="78"
                  height={Math.min(96, (mass / rxn.maxMass) * 86 + 14)}
                  rx="6"
                  fill={rxn.liquidColor}
                  opacity="0.72"
                />
                {/* Impurity particles */}
                {purity < 100 &&
                  Array.from({ length: Math.min(12, Math.round((100 - purity) / 6)) }).map((_, i) => (
                    <circle
                      key={i}
                      cx={26 + ((i * 23) % 58)}
                      cy={138 - ((i * 11) % 34)}
                      r="3"
                      className="fill-slate-600/70 dark:fill-slate-300/70"
                    />
                  ))}
                <text x="53" y="34" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-bold">
                  NGUYÊN LIỆU
                </text>
                <text x="53" y="192" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-semibold">
                  {formatVN(mass, 1)} {rxn.unit} ({purity}% TK)
                </text>
              </g>

              {/* Connecting delivery tube */}
              <path
                d="M153 108 H205 V125 H225"
                fill="none"
                stroke="#0D9488"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={running && progress < 100 ? '8 6' : 'none'}
              />

              {/* Central reactor flask */}
              <g transform="translate(195, 42)">
                {/* Vapor / gas rising */}
                {(running || progress > 0) && (
                  <>
                    <circle cx="58" cy="24" r="6" className="fill-sky-400/50 animate-vapor" style={{ animationDelay: '0s' }} />
                    <circle cx="72" cy="18" r="8" className="fill-teal-300/45 animate-vapor" style={{ animationDelay: '0.7s' }} />
                    <circle cx="46" cy="28" r="5" className="fill-sky-300/45 animate-vapor" style={{ animationDelay: '1.3s' }} />
                  </>
                )}
                {/* Erlenmeyer / Reactor shape */}
                <path
                  d="M42 36 H76 V68 L108 148 Q110 158 98 158 H20 Q8 158 10 148 L42 68 Z"
                  className="fill-white/85 dark:fill-slate-800/85 stroke-slate-500 dark:stroke-slate-400"
                  strokeWidth="2.5"
                />
                {/* Reaction liquid / solid inside */}
                <path
                  d={`M${Math.max(14, 42 - liquidHeight * 0.34)} ${154 - liquidHeight} H${Math.min(104, 76 + liquidHeight * 0.34)} L102 152 Q104 155 96 155 H22 Q14 155 16 152 Z`}
                  fill={rxn.productColor}
                  opacity={0.78}
                />

                {/* Animated bubbles */}
                {showBubbles &&
                  running &&
                  Array.from({ length: 6 }).map((_, i) => (
                    <circle
                      key={i}
                      cx={36 + ((i * 15) % 48)}
                      cy={142}
                      r={2.5 + (i % 3)}
                      className="fill-white/85 animate-bubble"
                      style={{ animationDelay: `${i * 0.32}s` }}
                    />
                  ))}

                {/* Bunsen burner flame when heating */}
                {isHeating && (
                  <g transform="translate(46, 158)">
                    <rect x="4" y="14" width="16" height="6" rx="2" className="fill-slate-600" />
                    <path
                      d="M12 -2 Q22 8 12 15 Q2 8 12 -2 Z"
                      fill="#F97316"
                      className="animate-flame"
                    />
                    <path
                      d="M12 4 Q17 10 12 14 Q7 10 12 4 Z"
                      fill="#FDE047"
                      className="animate-flame"
                    />
                  </g>
                )}

                <text x="59" y="196" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-bold">
                  Tiến độ: {progress}%
                </text>
              </g>

              {/* Right product receiver */}
              <g transform="translate(335, 45)">
                <path
                  d="M-30 92 H10"
                  stroke="#0284C7"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <rect x="8" y="45" width="90" height="118" rx="10" className="fill-white/80 dark:fill-slate-800/80 stroke-teal-600" strokeWidth="2.5" />
                {/* Theoretical dashed line */}
                <line x1="12" y1="68" x2="94" y2="68" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="93" y="63" textAnchor="end" className="fill-sky-700 dark:fill-sky-300 text-[9px] font-semibold">
                  LT: {formatVN(theoreticalProduct, 1)}
                </text>
                {/* Actual product bar */}
                <rect
                  x="16"
                  y={156 - Math.max(2, (yieldPct / 100) * (progress / 100) * 86)}
                  width="74"
                  height={Math.max(2, (yieldPct / 100) * (progress / 100) * 86)}
                  rx="6"
                  fill={rxn.productColor}
                  opacity="0.88"
                />
                <text x="53" y="34" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-bold">
                  SẢN PHẨM TT
                </text>
                <text x="53" y="192" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-semibold">
                  {formatVN(currentAnimatedProduct, 2)} {rxn.unit}
                </text>
              </g>
            </svg>
          </div>

          {/* Real-time readouts */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-sky-50 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800/70">
              <p className="text-xs text-sky-800 dark:text-sky-300 font-medium">Lý thuyết (100%)</p>
              <p className="text-lg sm:text-xl font-bold font-mono tabular-nums text-sky-900 dark:text-white mt-0.5">
                {formatVN(theoreticalProduct, 2)} <span className="text-xs font-normal">{rxn.unit}</span>
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-teal-50 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800/70">
              <p className="text-xs text-teal-800 dark:text-teal-300 font-medium">Thực tế ({yieldPct}%)</p>
              <p className="text-lg sm:text-xl font-bold font-mono tabular-nums text-teal-900 dark:text-white mt-0.5">
                {formatVN(currentAnimatedProduct, 2)} <span className="text-xs font-normal">{rxn.unit}</span>
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70">
              <p className="text-xs text-amber-800 dark:text-amber-300 font-medium">Thiếu hụt</p>
              <p className="text-lg sm:text-xl font-bold font-mono tabular-nums text-amber-900 dark:text-white mt-0.5">
                {formatVN(shortfall, 2)} <span className="text-xs font-normal">{rxn.unit}</span>
              </p>
            </div>
          </div>
        </section>

        {/* Controls & Real-time Chart (Right / Bottom) */}
        <section className="xl:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Thông số thí nghiệm</h3>
              <button
                onClick={handleResetParams}
                className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
              >
                Đặt lại mặc định
              </button>
            </div>

            <div>
              <div className="flex justify-between text-sm font-medium mb-1.5">
                <label htmlFor="lab-mass" className="text-slate-700 dark:text-slate-300">
                  Khối lượng {rxn.reactantName}
                </label>
                <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                  {formatVN(mass, 1)} {rxn.unit}
                </span>
              </div>
              <input
                id="lab-mass"
                type="range"
                min={rxn.minMass}
                max={rxn.maxMass}
                step={rxn.maxMass >= 500 ? 10 : 1}
                value={mass}
                onChange={(e) => {
                  setMass(Number(e.target.value));
                  setProgress(100);
                }}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-medium mb-1.5">
                <label htmlFor="lab-purity" className="text-slate-700 dark:text-slate-300">
                  Độ tinh khiết nguyên liệu
                </label>
                <span className="font-mono font-bold text-sky-700 dark:text-sky-400 tabular-nums">{purity}%</span>
              </div>
              <input
                id="lab-purity"
                type="range"
                min={0}
                max={100}
                step={1}
                value={purity}
                onChange={(e) => {
                  setPurity(Number(e.target.value));
                  setProgress(100);
                }}
                className="w-full accent-sky-600 cursor-pointer"
              />
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Lượng chất nguyên chất: {formatVN(pureMass, 2)} {rxn.unit} · Tạp chất: {formatVN(mass - pureMass, 2)} {rxn.unit}
              </p>
            </div>

            <div>
              <div className="flex justify-between text-sm font-medium mb-1.5">
                <label htmlFor="lab-yield" className="text-slate-700 dark:text-slate-300">
                  Hiệu suất phản ứng (H)
                </label>
                <span className="font-mono font-bold text-teal-700 dark:text-teal-400 tabular-nums">{yieldPct}%</span>
              </div>
              <input
                id="lab-yield"
                type="range"
                min={0}
                max={100}
                step={1}
                value={yieldPct}
                onChange={(e) => {
                  setYieldPct(Number(e.target.value));
                  setProgress(100);
                }}
                className="w-full accent-teal-600 cursor-pointer"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/45 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Sản phẩm chính: <strong>{rxn.productName}</strong>.
              {rxn.byproductName && ` Sản phẩm phụ/khí: ${rxn.byproductName}.`}
              <br />
              Hiệu quả chuyển hóa tổng hợp (Độ tinh khiết × Hiệu suất):{' '}
              <strong className="font-mono text-teal-700 dark:text-teal-400 tabular-nums">
                {formatVN((purity * yieldPct) / 100, 1)}%
              </strong>
            </div>
          </div>

          <div className="h-[230px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-900/40 p-3">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1 px-2">
              Biểu đồ sản lượng theo thời gian thực ({rxn.unit})
            </p>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.28)" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  formatter={(value) => [`${formatVN(Number(value), 2)} ${rxn.unit}`, rxn.productName]}
                  contentStyle={{ borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '12px' }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={56}>
                  {chartData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
}
