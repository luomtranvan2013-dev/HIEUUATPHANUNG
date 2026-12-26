export interface GameQuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  points: number;
}

export const CHEMIST_QUIZ_15: GameQuizItem[] = [
  {
    id: 'gq1',
    question: 'Công thức đúng để tính hiệu suất phản ứng theo khối lượng sản phẩm là gì?',
    options: [
      'H = (m_thực tế / m_lý thuyết) × 100%',
      'H = (m_lý thuyết / m_thực tế) × 100%',
      'H = (m_thực tế × m_lý thuyết) / 100',
      'H = m_lý thuyết − m_thực tế',
    ],
    correctIndex: 0,
    explanation: 'Hiệu suất là tỉ lệ phần trăm giữa lượng sản phẩm thực tế thu được và lượng sản phẩm theo lý thuyết.',
    points: 10,
  },
  {
    id: 'gq2',
    question: 'Theo lý thuyết thu được 40 g muối, thực tế thu được 32 g muối. Hiệu suất phản ứng là:',
    options: ['75%', '80%', '85%', '125%'],
    correctIndex: 1,
    explanation: 'H = (32 / 40) × 100% = 80%.',
    points: 10,
  },
  {
    id: 'gq3',
    question: 'Nguyên nhân nào KHÔNG làm giảm hiệu suất phản ứng?',
    options: [
      'Phản ứng xảy ra không hoàn toàn',
      'Xảy ra phản ứng phụ',
      'Thất thoát sản phẩm khi thu hồi',
      'Cân bằng đúng phương trình hóa học trên giấy',
    ],
    correctIndex: 3,
    explanation: 'Cân bằng phương trình là thao tác tính toán lý thuyết, không gây hao hụt thực tế.',
    points: 10,
  },
  {
    id: 'gq4',
    question: 'Nhiệt phân 100 g CaCO₃ tinh khiết với H = 85% thu được bao nhiêu gam CaO?',
    options: ['47,6 g', '56 g', '85 g', '44,8 g'],
    correctIndex: 0,
    explanation: 'm(CaO) LT = 56 g → m(CaO) TT = 56 × 0,85 = 47,6 g.',
    points: 10,
  },
  {
    id: 'gq5',
    question: 'Phản ứng thu được 72 g sản phẩm với H = 90%. Khối lượng sản phẩm lý thuyết là:',
    options: ['64,8 g', '80 g', '82 g', '90 g'],
    correctIndex: 1,
    explanation: 'm_LT = 72 × 100 / 90 = 80 g.',
    points: 10,
  },
  {
    id: 'gq6',
    question: 'Khi tính hiệu suất theo thể tích khí, điều kiện bắt buộc là gì?',
    options: [
      'Thể tích đo ở cùng điều kiện nhiệt độ và áp suất',
      'Phải là khí không màu',
      'Phải đo bằng đơn vị mét khối',
      'Áp suất thực tế phải gấp đôi lý thuyết',
    ],
    correctIndex: 0,
    explanation: 'Ở cùng nhiệt độ và áp suất, tỉ lệ thể tích khí bằng tỉ lệ số mol.',
    points: 10,
  },
  {
    id: 'gq7',
    question: 'Một quy trình gồm 2 giai đoạn liên tiếp có hiệu suất 80% và 90%. Hiệu suất chung là:',
    options: ['85%', '72%', '170%', '70%'],
    correctIndex: 1,
    explanation: 'H_chung = 0,8 × 0,9 × 100% = 72%.',
    points: 10,
  },
  {
    id: 'gq8',
    question: 'Trong bài toán có một chất dư và một chất giới hạn, ta tính hiệu suất theo chất nào?',
    options: [
      'Chất giới hạn (hết trước theo phương trình)',
      'Chất dư nhiều hơn',
      'Chất có khối lượng mol lớn nhất',
      'Chất ở trạng thái rắn',
    ],
    correctIndex: 0,
    explanation: 'Lượng sản phẩm lý thuyết luôn được xác định bởi chất giới hạn.',
    points: 10,
  },
  {
    id: 'gq9',
    question: 'Cần điều chế 56 kg CaO từ CaCO₃ tinh khiết với H = 80%. Khối lượng CaCO₃ cần dùng là:',
    options: ['80 kg', '100 kg', '125 kg', '140 kg'],
    correctIndex: 2,
    explanation: 'm(CaCO₃) LT = 100 kg → cần dùng = 100 × 100 / 80 = 125 kg.',
    points: 10,
  },
  {
    id: 'gq10',
    question: 'Nếu số liệu thực nghiệm cho kết quả hiệu suất biểu kiến 104%, nguyên nhân hợp lý nhất là:',
    options: [
      'Sản phẩm còn ẩm, lẫn tạp chất hoặc có sai số đo',
      'Đã tạo thêm vật chất mới từ hư không',
      'Phương trình hóa học bị sai định luật bảo toàn',
      'Phản ứng luôn vượt quá 100% ở nhiệt độ cao',
    ],
    correctIndex: 0,
    explanation: 'Trong mô hình lý tưởng H ≤ 100%; vượt quá 100% thường do sản phẩm ẩm, tạp chất hoặc sai số cân đo.',
    points: 10,
  },
  {
    id: 'gq11',
    question: 'Nung 250 kg đá vôi chứa 80% CaCO₃, H = 90%. Khối lượng CaO thu được là:',
    options: ['100,8 kg', '112 kg', '126 kg', '140 kg'],
    correctIndex: 0,
    explanation: 'm(CaCO₃) = 200 kg → m(CaO) LT = 112 kg → TT = 112 × 0,9 = 100,8 kg.',
    points: 15,
  },
  {
    id: 'gq12',
    question: 'Cho 0,1 mol Fe tác dụng với 0,3 mol HCl, thu được 0,08 mol H₂. Hiệu suất phản ứng là:',
    options: ['53,3%', '80%', '66,7%', '90%'],
    correctIndex: 1,
    explanation: 'Fe là chất giới hạn → n(H₂) LT = 0,1 mol → H = 0,08/0,1 × 100% = 80%.',
    points: 15,
  },
  {
    id: 'gq13',
    question: 'Trong sản xuất công nghiệp, việc tăng hiệu suất từ 80% lên 95% giúp:',
    options: [
      'Tăng sản lượng, giảm lãng phí nguyên liệu và giảm tác động môi trường',
      'Tăng chi phí xử lý chất thải',
      'Tạo thêm nhiều sản phẩm phụ độc hại',
      'Không ảnh hưởng gì đến kinh tế nhà máy',
    ],
    correctIndex: 0,
    explanation: 'Hiệu suất cao giúp tối ưu tài nguyên, chi phí và phát triển bền vững.',
    points: 15,
  },
  {
    id: 'gq14',
    question: 'Khử 160 g Fe₂O₃ tinh khiết bằng CO dư với H = 75% thu được bao nhiêu gam Fe?',
    options: ['84 g', '112 g', '120 g', '56 g'],
    correctIndex: 0,
    explanation: 'n(Fe₂O₃) = 1 mol → m(Fe) LT = 112 g → TT = 112 × 0,75 = 84 g.',
    points: 15,
  },
  {
    id: 'gq15',
    question: 'Quy trình 3 giai đoạn có hiệu suất 90%, 80%, 95%. Hiệu suất chung là:',
    options: ['68,4%', '88,3%', '72%', '76%'],
    correctIndex: 0,
    explanation: '0,9 × 0,8 × 0,95 × 100% = 68,4%.',
    points: 15,
  },
];

export interface FactoryLevel {
  level: number;
  title: string;
  scenario: string;
  question: string;
  hint: string;
  answer: number;
  unit: string;
  wasteSavedKg: number;
  costSavedMillionVND: number;
}

export const FACTORY_LEVELS: FactoryLevel[] = [
  {
    level: 1,
    title: 'Cấp 1 · Lò nung vôi khởi động',
    scenario: 'Lò nung 100 kg CaCO₃ tinh khiết chỉ thu được 44,8 kg CaO. Hãy báo cáo hiệu suất hiện tại.',
    question: 'Hiệu suất lò nung đang ở mức bao nhiêu (%)?',
    hint: 'm(CaO) LT = 56 kg.',
    answer: 80,
    unit: '%',
    wasteSavedKg: 11.2,
    costSavedMillionVND: 2.5,
  },
  {
    level: 2,
    title: 'Cấp 2 · Dự báo sản lượng CaO',
    scenario: 'Kỹ sư đã tối ưu gió lò để nâng hiệu suất lên 90%. Với 500 kg CaCO₃ tinh khiết mỗi mẻ:',
    question: 'Mỗi mẻ thu được bao nhiêu kg CaO?',
    hint: 'm(CaO) LT = 280 kg.',
    answer: 252,
    unit: 'kg',
    wasteSavedKg: 28,
    costSavedMillionVND: 6,
  },
  {
    level: 3,
    title: 'Cấp 3 · Kiểm soát quặng đầu vào',
    scenario: 'Đơn hàng giao 168 kg Fe từ quặng chứa 80% Fe₂O₃. Xưởng khử có hiệu suất 75%.',
    question: 'Cần nhập bao nhiêu kg quặng để vừa đủ đơn hàng?',
    hint: 'm(Fe₂O₃) LT = 240 kg → chia 0,75 rồi chia 0,8.',
    answer: 400,
    unit: 'kg',
    wasteSavedKg: 80,
    costSavedMillionVND: 15,
  },
  {
    level: 4,
    title: 'Cấp 4 · Cứu dây chuyền 3 giai đoạn',
    scenario: 'Hệ thống sản xuất H₂SO₄ có 3 tháp liên tiếp đạt hiệu suất 90%, 80%, 95%.',
    question: 'Tính hiệu suất chung toàn dây chuyền (%) để lập báo cáo ISO.',
    hint: '0,9 × 0,8 × 0,95 × 100%.',
    answer: 68.4,
    unit: '%',
    wasteSavedKg: 110,
    costSavedMillionVND: 28,
  },
  {
    level: 5,
    title: 'Cấp 5 · Tối ưu kinh tế xanh',
    scenario: 'Dùng 1.000 kg CaCO₃ tinh khiết. Cải tiến thu hồi nhiệt nâng hiệu suất từ 80% lên 95%.',
    question: 'Nhà máy thu thêm được bao nhiêu kg CaO mỗi ngày?',
    hint: 'm(CaO) LT = 560 kg; ΔH = 15%.',
    answer: 84,
    unit: 'kg',
    wasteSavedKg: 150,
    costSavedMillionVND: 42,
  },
];

export interface FormulaMatchChallenge {
  id: string;
  title: string;
  targetLabel: string;
  tokens: string[];
  correctOrder: string[];
  explanation: string;
}

export const FORMULA_CHALLENGES: FormulaMatchChallenge[] = [
  {
    id: 'fm1',
    title: 'Tính hiệu suất theo khối lượng',
    targetLabel: 'H (%) =',
    tokens: ['m_TT', '÷', 'm_LT', '×', '100%'],
    correctOrder: ['m_TT', '÷', 'm_LT', '×', '100%'],
    explanation: 'H (%) = (m_TT ÷ m_LT) × 100%.',
  },
  {
    id: 'fm2',
    title: 'Tính sản phẩm thực tế',
    targetLabel: 'm_TT =',
    tokens: ['m_LT', '×', 'H', '÷', '100'],
    correctOrder: ['m_LT', '×', 'H', '÷', '100'],
    explanation: 'm_TT = m_LT × H ÷ 100.',
  },
  {
    id: 'fm3',
    title: 'Tính sản phẩm lý thuyết',
    targetLabel: 'm_LT =',
    tokens: ['m_TT', '×', '100', '÷', 'H'],
    correctOrder: ['m_TT', '×', '100', '÷', 'H'],
    explanation: 'm_LT = m_TT × 100 ÷ H.',
  },
  {
    id: 'fm4',
    title: 'Hiệu suất 2 giai đoạn liên tiếp',
    targetLabel: 'H_chung (%) =',
    tokens: ['h₁', '×', 'h₂', '×', '100%'],
    correctOrder: ['h₁', '×', 'h₂', '×', '100%'],
    explanation: 'Với h₁ = H₁/100 và h₂ = H₂/100 thì H_chung (%) = h₁ × h₂ × 100%.',
  },
];

export const WHEEL_SEGMENTS = [
  { typeId: 1, label: 'Dạng 1', color: '#0D9488' },
  { typeId: 2, label: 'Dạng 2', color: '#0284C7' },
  { typeId: 3, label: 'Dạng 3', color: '#D97706' },
  { typeId: 4, label: 'Dạng 4', color: '#059669' },
  { typeId: 5, label: 'Dạng 5', color: '#0369A1' },
  { typeId: 6, label: 'Dạng 6', color: '#B45309' },
  { typeId: 7, label: 'Dạng 7', color: '#0F766E' },
  { typeId: 8, label: 'Dạng 8', color: '#2563EB' },
];

export const RACE_QUESTIONS: GameQuizItem[] = CHEMIST_QUIZ_15.slice(0, 10);
