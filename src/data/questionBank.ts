import type { BankQuestion, ExamConfig } from '../types';
import { EXERCISE_TYPES } from './exerciseTypes';

const CURATED_QUESTIONS: BankQuestion[] = [
  // ---- DẠNG 1: MCQ + T/F + ESSAY ----
  {
    id: 'qb-d1-m1', typeId: 1, kind: 'mcq', level: 1, maxPoints: 1,
    question: 'Hiệu suất phản ứng hóa học được định nghĩa là tỉ lệ phần trăm giữa:',
    options: [
      'Lượng sản phẩm thực tế và lượng sản phẩm lý thuyết',
      'Lượng sản phẩm lý thuyết và lượng sản phẩm thực tế',
      'Khối lượng chất xúc tác và khối lượng sản phẩm',
      'Số mol chất dư và số mol chất phản ứng',
    ],
    correctIndex: 0,
    explanation: 'H (%) = (Lượng sản phẩm thực tế / Lượng sản phẩm lý thuyết) × 100%.',
  },
  {
    id: 'qb-d1-m2', typeId: 1, kind: 'mcq', level: 1, maxPoints: 1,
    question: 'Theo lý thuyết thu được 25 g sản phẩm, thực tế thu được 20 g. Hiệu suất phản ứng là:',
    options: ['75%', '80%', '85%', '125%'],
    correctIndex: 1,
    explanation: 'H = (20 / 25) × 100% = 80%.',
  },
  {
    id: 'qb-d1-tf1', typeId: 1, kind: 'truefalse', level: 1, maxPoints: 1,
    question: 'Phát biểu: Trong phản ứng thực tế lý tưởng (không lẫn tạp chất, không sai số đo), hiệu suất phản ứng luôn thỏa mãn 0% ≤ H ≤ 100%.',
    correctBool: true,
    explanation: 'Đúng. Vì lượng sản phẩm thực tế không thể vượt quá lượng sản phẩm cực đại tính theo phương trình.',
  },
  {
    id: 'qb-d1-tf2', typeId: 1, kind: 'truefalse', level: 2, maxPoints: 1,
    question: 'Phát biểu: Khi tính hiệu suất phản ứng, có thể lấy tử số đơn vị gam chia cho mẫu số đơn vị kg.',
    correctBool: false,
    explanation: 'Sai. Tử số và mẫu số bắt buộc phải cùng một đơn vị đo (cùng g, cùng kg, cùng mol hoặc cùng L ở cùng T, P).',
  },
  {
    id: 'qb-d1-e1', typeId: 1, kind: 'essay', level: 2, maxPoints: 2,
    question: 'Giải thích vì sao trong thực tế, lượng sản phẩm thu được sau phản ứng hóa học thường nhỏ hơn lượng sản phẩm tính theo phương trình hóa học? Nêu ít nhất 4 nguyên nhân.',
    rubric: [
      'Nêu được: Phản ứng xảy ra không hoàn toàn / thuận nghịch (0,5đ).',
      'Nêu được: Xảy ra phản ứng phụ tạo sản phẩm không mong muốn (0,5đ).',
      'Nêu được: Thất thoát sản phẩm trong quá trình lọc, kết tinh, bay hơi hoặc thu hồi (0,5đ).',
      'Nêu được: Điều kiện nhiệt độ, áp suất, xúc tác chưa tối ưu hoặc nguyên liệu chứa tạp chất (0,5đ).',
    ],
    explanation: 'Các nguyên nhân chính gồm phản ứng không hoàn toàn, phản ứng phụ, thất thoát khi thu hồi, điều kiện chưa phù hợp và tạp chất trong nguyên liệu.',
  },

  // ---- DẠNG 2 ----
  {
    id: 'qb-d2-m1', typeId: 2, kind: 'mcq', level: 1, maxPoints: 1,
    question: 'Công thức tính lượng sản phẩm thực tế khi biết lượng lý thuyết và hiệu suất H (%) là:',
    options: [
      'm_TT = m_LT × H / 100',
      'm_TT = m_LT × 100 / H',
      'm_TT = m_LT + H',
      'm_TT = H / m_LT',
    ],
    correctIndex: 0,
    explanation: 'Biến đổi trực tiếp từ H = (m_TT / m_LT) × 100%.',
  },
  {
    id: 'qb-d2-m2', typeId: 2, kind: 'mcq', level: 2, maxPoints: 1,
    question: 'Nhiệt phân 200 g CaCO₃ tinh khiết với hiệu suất 85%. Khối lượng CaO thu được là:',
    equationLatex: '\\mathrm{CaCO_3 \\xrightarrow{t^\\circ} CaO + CO_2\\uparrow}',
    options: ['85,0 g', '95,2 g', '112,0 g', '131,8 g'],
    correctIndex: 1,
    explanation: 'n(CaCO₃) = 2 mol → m(CaO) LT = 112 g → m(CaO) TT = 112 × 0,85 = 95,2 g.',
  },
  {
    id: 'qb-d2-tf1', typeId: 2, kind: 'truefalse', level: 1, maxPoints: 1,
    question: 'Phát biểu: Nếu một phản ứng có H = 100% thì khối lượng sản phẩm thực tế bằng khối lượng sản phẩm lý thuyết.',
    correctBool: true,
    explanation: 'Đúng. Khi H = 100%, m_TT = m_LT × 100/100 = m_LT.',
  },

  // ---- DẠNG 3 ----
  {
    id: 'qb-d3-m1', typeId: 3, kind: 'mcq', level: 1, maxPoints: 1,
    question: 'Biết m_TT và hiệu suất H (%), công thức tính khối lượng sản phẩm lý thuyết là:',
    options: [
      'm_LT = m_TT × 100 / H',
      'm_LT = m_TT × H / 100',
      'm_LT = m_TT − H',
      'm_LT = H × 100 / m_TT',
    ],
    correctIndex: 0,
    explanation: 'Vì H ≤ 100% nên m_LT = m_TT × 100 / H ≥ m_TT.',
  },
  {
    id: 'qb-d3-m2', typeId: 3, kind: 'mcq', level: 2, maxPoints: 1,
    question: 'Thực tế thu được 72 g sản phẩm với hiệu suất 90%. Khối lượng sản phẩm theo lý thuyết là:',
    options: ['64,8 g', '78,0 g', '80,0 g', '81,0 g'],
    correctIndex: 2,
    explanation: 'm_LT = 72 × 100 / 90 = 80 g.',
  },
  {
    id: 'qb-d3-tf1', typeId: 3, kind: 'truefalse', level: 2, maxPoints: 1,
    question: 'Phát biểu: Khi hiệu suất phản ứng bằng 80%, khối lượng sản phẩm lý thuyết luôn nhỏ hơn khối lượng sản phẩm thực tế.',
    correctBool: false,
    explanation: 'Sai. Khi H = 80% < 100%, m_LT = m_TT / 0,8 > m_TT.',
  },

  // ---- DẠNG 4 ----
  {
    id: 'qb-d4-m1', typeId: 4, kind: 'mcq', level: 2, maxPoints: 1,
    question: 'Cần điều chế 56 kg CaO từ CaCO₃ tinh khiết với hiệu suất 80%. Khối lượng CaCO₃ cần dùng là:',
    equationLatex: '\\mathrm{CaCO_3 \\xrightarrow{t^\\circ} CaO + CO_2\\uparrow}',
    options: ['80 kg', '100 kg', '125 kg', '150 kg'],
    correctIndex: 2,
    explanation: 'm(CaCO₃) LT = 100 kg → cần dùng = 100 × 100 / 80 = 125 kg.',
  },
  {
    id: 'qb-d4-tf1', typeId: 4, kind: 'truefalse', level: 2, maxPoints: 1,
    question: 'Phát biểu: Để thu được cùng một lượng sản phẩm, nếu hiệu suất thấp hơn 100% thì lượng chất phản ứng cần dùng phải nhiều hơn so với tính toán lý thuyết.',
    correctBool: true,
    explanation: 'Đúng. Vì m_PƯ cần dùng = m_PƯ(LT) × 100 / H.',
  },

  // ---- DẠNG 5 ----
  {
    id: 'qb-d5-m1', typeId: 5, kind: 'mcq', level: 1, maxPoints: 1,
    question: 'Ở cùng điều kiện nhiệt độ và áp suất, theo lý thuyết thu được 10 L khí H₂, thực tế thu được 8,5 L. Hiệu suất là:',
    options: ['80%', '85%', '90%', '95%'],
    correctIndex: 1,
    explanation: 'H = (8,5 / 10) × 100% = 85%.',
  },
  {
    id: 'qb-d5-m2', typeId: 5, kind: 'mcq', level: 2, maxPoints: 1,
    question: 'Điều kiện chuẩn (đkc: 25°C, 1 bar) có thể tích mol chất khí là:',
    options: ['22,4 L/mol', '24,79 L/mol', '18,0 L/mol', '28,0 L/mol'],
    correctIndex: 1,
    explanation: 'Theo chương trình GDPT 2018, ở đkc (25°C, 1 bar), V_mol ≈ 24,79 L/mol (còn đktc 0°C, 1 atm là 22,4 L/mol).',
  },

  // ---- DẠNG 6 ----
  {
    id: 'qb-d6-m1', typeId: 6, kind: 'mcq', level: 3, maxPoints: 1,
    question: 'Nung 250 kg đá vôi chứa 80% CaCO₃, hiệu suất tạo CaO là 90%. Khối lượng CaO thu được là:',
    options: ['100,8 kg', '112 kg', '126 kg', '140 kg'],
    correctIndex: 0,
    explanation: 'm(CaCO₃) = 200 kg → m(CaO) LT = 112 kg → TT = 112 × 0,9 = 100,8 kg.',
  },
  {
    id: 'qb-d6-e1', typeId: 6, kind: 'essay', level: 3, maxPoints: 2,
    question: 'Phân biệt rõ ba khái niệm: (1) Độ tinh khiết của nguyên liệu, (2) Hiệu suất phản ứng hóa học, và (3) Hiệu suất thu hồi sản phẩm.',
    rubric: [
      'Nêu đúng Độ tinh khiết: % khối lượng chất nguyên chất có trong mẫu nguyên liệu ban đầu (0,7đ).',
      'Nêu đúng Hiệu suất phản ứng: tỉ lệ % giữa lượng sản phẩm thực tế sinh ra từ phản ứng và lượng lý thuyết (0,7đ).',
      'Nêu đúng Hiệu suất thu hồi: tỉ lệ % giữa lượng sản phẩm sạch tách/lọc được cuối cùng so với lượng sản phẩm đã tạo thành trong hỗn hợp phản ứng (0,6đ).',
    ],
    explanation: 'Cả 3 đại lượng đều biểu thị bằng % nhưng phản ánh các giai đoạn khác nhau của quy trình.',
  },

  // ---- DẠNG 7 ----
  {
    id: 'qb-d7-m1', typeId: 7, kind: 'mcq', level: 3, maxPoints: 1,
    question: 'Một quy trình gồm 3 giai đoạn liên tiếp có hiệu suất lần lượt là 90%, 80%, 95%. Hiệu suất chung là:',
    options: ['68,4%', '88,3%', '72,0%', '76,0%'],
    correctIndex: 0,
    explanation: 'H_chung = 0,9 × 0,8 × 0,95 × 100% = 68,4%.',
  },
  {
    id: 'qb-d7-tf1', typeId: 7, kind: 'truefalse', level: 3, maxPoints: 1,
    question: 'Phát biểu: Hiệu suất chung của một quy trình gồm 2 giai đoạn liên tiếp có hiệu suất 80% và 80% bằng trung bình cộng là 80%.',
    correctBool: false,
    explanation: 'Sai. Phải nhân hai hiệu suất: 0,8 × 0,8 × 100% = 64%.',
  },

  // ---- DẠNG 8 ----
  {
    id: 'qb-d8-m1', typeId: 8, kind: 'mcq', level: 3, maxPoints: 1,
    question: 'Cho 5,6 g Fe phản ứng với 0,3 mol HCl. Thực tế thu được 0,08 mol H₂. Chất giới hạn và hiệu suất phản ứng là:',
    equationLatex: '\\mathrm{Fe + 2HCl \\rightarrow FeCl_2 + H_2\\uparrow}',
    options: [
      'Fe giới hạn; H = 80%',
      'HCl giới hạn; H = 53,3%',
      'Fe giới hạn; H = 90%',
      'HCl giới hạn; H = 80%',
    ],
    correctIndex: 0,
    explanation: 'n(Fe)/1 = 0,1 < n(HCl)/2 = 0,15 → Fe giới hạn → n(H₂) LT = 0,1 mol → H = 80%.',
  },
  {
    id: 'qb-d8-e1', typeId: 8, kind: 'essay', level: 4, maxPoints: 2,
    question: 'Trình bày các bước xác định hiệu suất của phản ứng có một chất dư và một chất giới hạn. Áp dụng cho bài toán: cho 0,5 mol N₂ và 1,2 mol H₂ thu được 0,2 mol NH₃.',
    rubric: [
      'Viết và cân bằng đúng PTHH: N₂ + 3H₂ ⇌ 2NH₃ (0,4đ).',
      'So sánh tỉ lệ n/hệ số: 0,5/1 = 0,5 > 1,2/3 = 0,4 → xác định H₂ giới hạn (0,6đ).',
      'Tính n(NH₃) LT theo H₂ = (2/3) × 1,2 = 0,8 mol (0,5đ).',
      'Tính H = (0,2 / 0,8) × 100% = 25% (0,5đ).',
    ],
    explanation: 'Luôn phải tìm chất giới hạn trước khi tính lượng sản phẩm lý thuyết.',
  },

  // ---- DẠNG 9 ----
  {
    id: 'qb-d9-p1', typeId: 9, kind: 'practical', level: 3, maxPoints: 1,
    question: 'Thực tiễn sản xuất: Một nhà máy vôi sử dụng 1 tấn CaCO₃ tinh khiết với hiệu suất 90%. Tính khối lượng CaO thu được (kg).',
    equationLatex: '\\mathrm{CaCO_3 \\xrightarrow{t^\\circ} CaO + CO_2\\uparrow}',
    correctNumber: 504, unit: 'kg', tolerance: 1,
    explanation: 'm(CaO) LT = 560 kg → m(CaO) TT = 560 × 0,9 = 504 kg.',
  },
  {
    id: 'qb-d9-m1', typeId: 9, kind: 'mcq', level: 2, maxPoints: 1,
    question: 'Trong công nghiệp tổng hợp ammonia (Haber–Bosch), biện pháp nào giúp nâng tổng hiệu suất chuyển hóa N₂, H₂ dù hiệu suất mỗi lượt chỉ khoảng 20–35%?',
    options: [
      'Ngưng tụ tách NH₃ và tuần hoàn lại hỗn hợp khí N₂, H₂ dư',
      'Xả bỏ toàn bộ khí dư ra không khí',
      'Tắt xúc tác sắt để tiết kiệm điện',
      'Giảm áp suất bình phản ứng xuống rất thấp',
    ],
    correctIndex: 0,
    explanation: 'Tuần hoàn khí dư sau khi tách sản phẩm NH₃ giúp tận dụng nguyên liệu và nâng tổng hiệu suất >95%.',
  },

  // ---- DẠNG 10 ----
  {
    id: 'qb-d10-p1', typeId: 10, kind: 'practical', level: 4, maxPoints: 1,
    question: 'Thực tiễn kinh tế: Nhà máy dùng 1.000 kg CaCO₃ tinh khiết. Sau cải tiến công nghệ, hiệu suất tăng từ 80% lên 95%. Lượng CaO thu được tăng thêm bao nhiêu kg?',
    correctNumber: 84, unit: 'kg', tolerance: 0.5,
    explanation: 'm(CaO) LT = 560 kg → ΔCaO = 560 × (95 - 80)/100 = 84 kg.',
  },
  {
    id: 'qb-d10-e1', typeId: 10, kind: 'essay', level: 4, maxPoints: 2,
    question: 'Nêu ý nghĩa kinh tế và môi trường của việc nâng cao hiệu suất phản ứng trong sản xuất công nghiệp hóa chất (lấy ví dụ sản xuất vôi hoặc sulfuric acid).',
    rubric: [
      'Kinh tế: tăng sản lượng sản phẩm trên cùng một lượng nguyên liệu, giảm chi phí năng lượng và nguyên liệu đầu vào (0,7đ).',
      'Môi trường: giảm lượng chất thải rắn, khí thải (CO₂, SO₂) phát tán ra môi trường (0,7đ).',
      'Ví dụ cụ thể minh họa định lượng rõ ràng (tối ưu lò nung CaCO₃ hoặc công nghệ tiếp xúc kép sản xuất H₂SO₄) (0,6đ).',
    ],
    explanation: 'Nâng cao hiệu suất là giải pháp cốt lõi gắn kết lợi ích kinh tế và Hóa học xanh.',
  },
];

// Convert all 100 verified exercises into BankQuestion items so the bank contains 125+ distinct questions!
const EXERCISE_BANK_ITEMS: BankQuestion[] = EXERCISE_TYPES.flatMap((t) =>
  t.practices.map((ex): BankQuestion => {
    const levelMap: Record<typeof ex.level, 1 | 2 | 3 | 4> = {
      basic: 1,
      intermediate: 2,
      advanced: t.id >= 7 ? 4 : 3,
    };
    return {
      id: `qb-${ex.id}`,
      typeId: ex.typeId,
      kind: 'short',
      level: levelMap[ex.level],
      question: ex.question,
      equationLatex: ex.equationLatex,
      correctNumber: ex.answer,
      unit: ex.unit,
      tolerance: ex.tolerance,
      maxPoints: 1,
      explanation: ex.solution.join(' '),
    };
  })
);

export const QUESTION_BANK: BankQuestion[] = [...CURATED_QUESTIONS, ...EXERCISE_BANK_ITEMS];

export const EXAMS: ExamConfig[] = [
  {
    id: 'exam-1',
    title: 'Đề 1 · Nhận biết',
    subtitle: 'Khái niệm, công thức cơ bản và nguyên nhân giảm hiệu suất',
    level: 1,
    durationMinutes: 15,
    questionIds: [
      'qb-d1-m1', 'qb-d1-m2', 'qb-d1-tf1', 'qb-d2-m1',
      'qb-d2-tf1', 'qb-d3-m1', 'qb-d5-m1', 'qb-t1-p1',
      'qb-t2-p2', 'qb-t3-p1',
    ],
  },
  {
    id: 'exam-2',
    title: 'Đề 2 · Thông hiểu',
    subtitle: 'Tính toán thuận/ngược, thể tích khí và giải thích bản chất',
    level: 2,
    durationMinutes: 20,
    questionIds: [
      'qb-d1-tf2', 'qb-d2-m2', 'qb-d3-m2', 'qb-d3-tf1',
      'qb-d4-m1', 'qb-d5-m2', 'qb-d9-m1', 'qb-t1-p5',
      'qb-t4-p2', 'qb-d1-e1',
    ],
  },
  {
    id: 'exam-3',
    title: 'Đề 3 · Vận dụng',
    subtitle: 'Độ tinh khiết, nhiều giai đoạn, chất giới hạn và sản xuất công nghiệp',
    level: 3,
    durationMinutes: 30,
    questionIds: [
      'qb-d6-m1', 'qb-d7-m1', 'qb-d7-tf1', 'qb-d8-m1',
      'qb-d9-p1', 'qb-t6-p1', 'qb-t7-p5', 'qb-t8-p5',
      'qb-d6-e1',
    ],
  },
  {
    id: 'exam-4',
    title: 'Đề 4 · Vận dụng cao',
    subtitle: 'Bài toán tổng hợp, kinh tế – môi trường và đánh giá tự luận',
    level: 4,
    durationMinutes: 35,
    questionIds: [
      'qb-d10-p1', 'qb-t6-p10', 'qb-t7-p10', 'qb-t8-p9',
      'qb-t9-p9', 'qb-t10-p8', 'qb-t10-p9', 'qb-d8-e1',
      'qb-d10-e1',
    ],
  },
];

export function getQuestionById(id: string): BankQuestion | undefined {
  return QUESTION_BANK.find((q) => q.id === id);
}
