/**
 * IUH Vật Lý Đại Cương — Sách Bài Tập Cuối Kỳ
 * CHƯƠNG V: TỪ TRƯỜNG TĨNH — 82 Câu hỏi trắc nghiệm chuẩn hóa 100% (5.1 – 5.82)
 */
window.SBT_CH5 = [
  // ===== SECTION 1: Từ trường gây bởi các dòng điện (5.1 - 5.37) =====
  {
    id: '5.1', chapter: 5, page: 70, section: 'Từ trường gây bởi các dòng điện',
    text: 'Trong hệ qui chiếu đang khảo sát, chúng ta không nhận thấy sự có mặt của từ trường ở xung quanh',
    options: {
      A: 'các dòng điện.',
      B: 'các nam châm.',
      C: 'các vật nhiễm từ.',
      D: 'các điện tích đứng yên.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Điện tích đứng yên chỉ gây ra điện trường tĩnh xung quanh nó, KHÔNG gây ra từ trường. Từ trường chỉ tồn tại xung quanh các dòng điện (điện tích chuyển động), nam châm và các vật nhiễm từ.'
  },
  {
    id: '5.2', chapter: 5, page: 70, section: 'Từ trường gây bởi các dòng điện',
    text: 'Biết $\\mu_0$ là hằng số từ. Trong không khí, vectơ cảm ứng từ và vectơ cường độ từ trường có mối quan hệ nào sau đây?',
    options: {
      A: '$\\vec{B} = \\frac{\\vec{H}}{\\mu_0}$.',
      B: '$\\vec{H} = \\frac{\\vec{B}}{\\mu_0}$.',
      C: '$\\vec{H}\\cdot\\vec{B} = \\mu_0$.',
      D: '$\\vec{H} = \\mu_0\\vec{B}$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Liên hệ giữa cảm ứng từ và cường độ từ trường trong không khí ($\\mu \\approx 1$): $\\vec{B} = \\mu_0\\vec{H} \\Leftrightarrow \\vec{H} = \\frac{\\vec{B}}{\\mu_0}$.'
  },
  {
    id: '5.3', chapter: 5, page: 70, section: 'Từ trường gây bởi các dòng điện',
    text: 'Trong hệ SI, đơn vị đo cường độ từ trường là',
    options: {
      A: 'Ampe trên mét vuông ($\\text{A/m}^2$).',
      B: 'Ampe trên mét ($\\text{A/m}$).',
      C: 'Tesla ($\\text{T}$).',
      D: 'Henry trên mét ($\\text{H/m}$).'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Cẩn thận tránh nhầm với cảm ứng từ $B$ (đơn vị Tesla): cường độ từ trường $H$ có đơn vị SI là **Ampe trên mét ($\\text{A/m}$)**.'
  },
  {
    id: '5.4', chapter: 5, page: 70, section: 'Từ trường gây bởi các dòng điện',
    context: 'Trong hình 5.1, dòng điện $I = 10\\text{ A}$ rất dài, đặt trong không khí. Xét điểm M cách dòng điện $20\\text{ cm}$. Trả lời câu 5.4 – 5.6.',
    figure: '5.1',
    text: 'Cảm ứng từ tại điểm M có độ lớn là',
    options: { A: '$16\\text{ T}$.', B: '$8,0\\text{ T}$.', C: '$1,0\\cdot 10^{-5}\\text{ T}$.', D: '$0,5\\cdot 10^{-5}\\text{ T}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Áp dụng công thức cảm ứng từ của dòng thẳng dài vô hạn ($h = 0,20\\text{ m}$):\n$$B = \\frac{\\mu_0 I}{2\\pi h} = \\frac{4\\pi\\cdot 10^{-7}\\cdot 10}{2\\pi\\cdot 0,20} = 1,0\\cdot 10^{-5}\\text{ T}$$'
  },
  {
    id: '5.5', chapter: 5, page: 70, section: 'Từ trường gây bởi các dòng điện',
    context: 'Trong hình 5.1, dòng điện $I = 10\\text{ A}$ rất dài, đặt trong không khí. Xét điểm M cách dòng điện $20\\text{ cm}$. Trả lời câu 5.4 – 5.6.',
    figure: '5.1',
    text: 'Cường độ từ trường tại điểm M là',
    options: { A: '$16\\text{ A/m}$.', B: '$8,0\\text{ A/m}$.', C: '$13\\text{ A/m}$.', D: '$25\\text{ A/m}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Cường độ từ trường tại M:\n$$H = \\frac{I}{2\\pi h} = \\frac{10}{2\\pi\\cdot 0,20} \\approx 7,96 \\approx 8,0\\text{ A/m}$$'
  },
  {
    id: '5.6', chapter: 5, page: 70, section: 'Từ trường gây bởi các dòng điện',
    context: 'Trong hình 5.1, dòng điện $I = 10\\text{ A}$ rất dài, đặt trong không khí. Trả lời câu 5.4 – 5.6.',
    figure: '5.1',
    text: 'Điểm có cảm ứng từ $B = 5,0\\cdot 10^{-5}\\text{ T}$ nằm cách dòng điện',
    options: { A: '$5,0\\text{ cm}$.', B: '$10\\text{ cm}$.', C: '$8,0\\text{ cm}$.', D: '$4,0\\text{ cm}$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Từ $B = 2\\cdot 10^{-7}\\frac{I}{h}$ suy ra:\n$$h = 2\\cdot 10^{-7}\\frac{I}{B} = 2\\cdot 10^{-7}\\frac{10}{5,0\\cdot 10^{-5}} = 0,04\\text{ m} = 4,0\\text{ cm}$$'
  },
  {
    id: '5.7', chapter: 5, page: 70, section: 'Từ trường gây bởi các dòng điện',
    text: 'Công thức nào sau đây tính độ lớn của vectơ cường độ từ trường do dòng điện thẳng dài vô hạn gây ra tại điểm M, cách dòng điện I một khoảng $h$ trong không khí?',
    options: {
      A: '$H = \\frac{\\mu_0 I}{2\\pi h}$.',
      B: '$H = \\frac{I}{2\\pi h}$.',
      C: '$H = \\frac{I}{2h}$.',
      D: '$H = \\frac{\\mu_0 I}{2h}$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Vì $B = \\frac{\\mu_0 I}{2\\pi h}$ nên cường độ từ trường $H = \\frac{B}{\\mu_0} = \\frac{I}{2\\pi h}$.'
  },
  {
    id: '5.8', chapter: 5, page: 71, section: 'Từ trường gây bởi các dòng điện',
    text: 'Công thức nào sau đây tính độ lớn của vectơ cảm ứng từ do dòng điện thẳng dài vô hạn gây ra tại điểm M, cách dòng điện I một khoảng $h$ trong không khí?',
    options: {
      A: '$B = \\frac{\\mu_0 I}{2\\pi h}$.',
      B: '$B = \\frac{I}{2\\pi h}$.',
      C: '$B = \\frac{I}{2h}$.',
      D: '$B = \\frac{\\mu_0 I}{2h}$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Cảm ứng từ do dòng điện thẳng dài vô hạn trong không khí ($\\mu = 1$): $B = \\frac{\\mu_0 I}{2\\pi h}$.'
  },
  {
    id: '5.9', chapter: 5, page: 71, section: 'Từ trường gây bởi các dòng điện',
    text: 'Công thức nào sau đây tính độ lớn của vectơ cường độ từ trường do dòng điện I chạy trong vòng dây tròn bán kính $R$ gây ra tại tâm O của vòng dây trong không khí?',
    options: {
      A: '$H = \\frac{I}{2\\pi R}$.',
      B: '$H = \\frac{I}{2R}$.',
      C: '$H = \\frac{\\mu_0 I}{2\\pi R}$.',
      D: '$H = \\frac{\\mu_0 I}{2R}$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Cảm ứng từ tại tâm vòng dây tròn là $B = \\frac{\\mu_0 I}{2R}$ ⇒ cường độ từ trường $H = \\frac{B}{\\mu_0} = \\frac{I}{2R}$.'
  },
  {
    id: '5.10', chapter: 5, page: 71, section: 'Từ trường gây bởi các dòng điện',
    text: 'Công thức nào sau đây tính độ lớn của vectơ cảm ứng từ do dòng điện I chạy trong vòng dây tròn bán kính $R$ gây ra tại tâm O của vòng dây trong không khí?',
    options: {
      A: '$B = \\frac{I}{2\\pi R}$.',
      B: '$B = \\frac{I}{2R}$.',
      C: '$B = \\frac{\\mu_0 I}{2\\pi R}$.',
      D: '$B = \\frac{\\mu_0 I}{2R}$.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Cảm ứng từ tại tâm vòng dây tròn bán kính $R$ trong không khí: $B = \\frac{\\mu_0 I}{2R}$.'
  },
  {
    id: '5.11', chapter: 5, page: 71, section: 'Từ trường gây bởi các dòng điện',
    figure: '5.2',
    text: 'Dòng điện $I$ chạy trên đoạn dây dẫn thẳng AB đặt trong không khí như hình 5.2. Công thức tính cường độ từ trường tại điểm M là',
    options: {
      A: '$H = \\frac{I}{4\\pi h}(\\cos\\theta_1 - \\cos\\theta_2)$.',
      B: '$H = \\frac{I}{2\\pi h}(\\cos\\theta_1 - \\cos\\theta_2)$.',
      C: '$H = \\frac{\\mu_0 I}{2\\pi h}(\\cos\\theta_1 - \\cos\\theta_2)$.',
      D: '$H = \\frac{\\mu_0 I}{4\\pi h}(\\cos\\theta_1 - \\cos\\theta_2)$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Từ $B = \\frac{\\mu_0 I}{4\\pi h}(\\cos\\theta_1 - \\cos\\theta_2)$ suy ra cường độ từ trường $H = \\frac{B}{\\mu_0} = \\frac{I}{4\\pi h}(\\cos\\theta_1 - \\cos\\theta_2)$.'
  },
  {
    id: '5.12', chapter: 5, page: 71, section: 'Từ trường gây bởi các dòng điện',
    context: 'Dòng điện thẳng dài, có dạng nửa đường thẳng $Ox$, đặt trong không khí như hình 5.3. Trả lời câu 5.12 – 5.13.',
    figure: '5.3',
    text: 'Công thức tính cường độ từ trường tại điểm M là',
    options: {
      A: '$H = \\frac{I}{2\\pi h}$.',
      B: '$H = \\frac{I}{4\\pi h}$.',
      C: '$H = \\frac{I}{4h}$.',
      D: '$H = \\frac{I}{2h}$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Với nửa đường thẳng $Ox$ và điểm M nằm trên đường vuông góc tại O: $\\theta_1 = 90^\\circ$ ($\\cos 90^\\circ = 0$) và $\\theta_2 = 180^\\circ$ ($\\cos 180^\\circ = -1$).\n$$H = \\frac{I}{4\\pi h}(0 - (-1)) = \\frac{I}{4\\pi h}$$'
  },
  {
    id: '5.13', chapter: 5, page: 72, section: 'Từ trường gây bởi các dòng điện',
    context: 'Dòng điện thẳng dài, có dạng nửa đường thẳng $Ox$, đặt trong không khí như hình 5.3. Trả lời câu 5.12 – 5.13.',
    figure: '5.3',
    text: 'Biết $I = 20\\text{ A}$, $h = 10\\text{ cm}$. Cảm ứng từ tại M có độ lớn là',
    options: { A: '$2,0\\cdot 10^{-5}\\text{ T}$.', B: '$2,0\\cdot 10^{-7}\\text{ T}$.', C: '$4,0\\cdot 10^{-7}\\text{ T}$.', D: '$4,0\\cdot 10^{-5}\\text{ T}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Thay số với $h = 0,10\\text{ m}$:\n$$B = \\frac{\\mu_0 I}{4\\pi h} = \\frac{4\\pi\\cdot 10^{-7}\\cdot 20}{4\\pi\\cdot 0,10} = 2,0\\cdot 10^{-5}\\text{ T}$$'
  },
  {
    id: '5.14', chapter: 5, page: 72, section: 'Từ trường gây bởi các dòng điện',
    figure: '5.4',
    text: 'Dòng điện $I$ chạy trên đoạn dây dẫn thẳng AB trong không khí như hình 5.4. Điểm M nằm trên đường thẳng AB, cách đầu B một khoảng $a$. Cảm ứng từ tại điểm M là',
    options: {
      A: '$B = 0$.',
      B: '$B = \\frac{\\mu_0 I}{2\\pi a}$.',
      C: '$B = \\frac{\\mu_0 I}{4\\pi a}$.',
      D: '$B = \\frac{I}{2\\pi a}$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Điểm M nằm trên đường thẳng kéo dài của đoạn dây thẳng AB nên với mọi phần tử $d\\vec{\\ell}$, vectơ $d\\vec{\\ell}$ cùng phương với $\\vec{r}$ ($\\sin 0^\\circ = 0$) ⇒ theo định luật Biot–Savart, $B = 0$.'
  },
  {
    id: '5.15', chapter: 5, page: 72, section: 'Từ trường gây bởi các dòng điện',
    figure: '5.5',
    text: 'Dòng điện $I = 10\\text{ A}$ chạy qua đoạn dây dẫn thẳng AB đặt trong không khí như hình 5.5. Biết $h = 10\\text{ cm}$; $\\theta_1 = 30^\\circ$ và $\\theta_2 = 60^\\circ$. Cường độ từ trường tại điểm M là',
    options: { A: '$5,8\\text{ A/m}$.', B: '$11\\text{ A/m}$.', C: '$22\\text{ A/m}$.', D: '$2,9\\text{ A/m}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Chú ý góc $\\theta_2$ trên Hình 5.5 là góc TRONG tam giác tại B ($60^\\circ$), nên góc ngoài hợp với chiều dòng điện là $180^\\circ - 60^\\circ = 120^\\circ$, dẫn đến công thức cộng $\\cos\\theta_1 + \\cos\\theta_2$:\n$$H = \\frac{I}{4\\pi h}(\\cos 30^\\circ + \\cos 60^\\circ) = \\frac{10}{4\\pi\\cdot 0,10}\\left(\\frac{\\sqrt{3}}{2} + \\frac{1}{2}\\right) \\approx 7,958 \\cdot 1,366 \\approx 10,87 \\approx 11\\text{ A/m}$$'
  },
  {
    id: '5.16', chapter: 5, page: 72, section: 'Từ trường gây bởi các dòng điện',
    figure: '5.6',
    text: 'Một đoạn dây AB có dòng điện $10\\text{ A}$; một dây dẫn khác rất dài, song song với AB và cách AB $10\\text{ cm}$, có dòng điện $20\\text{ A}$ chạy qua như hình 5.6. Xét điểm M nằm trên đường thẳng AB, cách B $5,0\\text{ cm}$. Cảm ứng từ do hai dòng điện này gây ra tại M là',
    options: { A: '$0\\text{ T}$.', B: '$6,3\\cdot 10^{-5}\\text{ T}$.', C: '$4,0\\cdot 10^{-5}\\text{ T}$.', D: '$2,0\\cdot 10^{-5}\\text{ T}$.' },
    bookKey: 'C', answer: 'C',
    solution: '• Vì M nằm trên đường kéo dài của đoạn AB nên từ trường do đoạn AB gây ra tại M bằng $0$: $B_{AB} = 0$.\n• Từ trường tại M hoàn toàn do dây dẫn thẳng rất dài $I_2 = 20\\text{ A}$ cách M một khoảng $h = 10\\text{ cm} = 0,10\\text{ m}$ gây ra:\n$$B_M = \\frac{\\mu_0 I_2}{2\\pi h} = 2\\cdot 10^{-7}\\cdot\\frac{20}{0,10} = 4,0\\cdot 10^{-5}\\text{ T}$$'
  },
  {
    id: '5.17', chapter: 5, page: 73, section: 'Từ trường gây bởi các dòng điện',
    context: 'Một dây dẫn có dòng điện $I$ chạy qua, được gấp thành hình vuông cạnh $a$, đặt trong không khí như hình 5.7. Gọi O là tâm hình vuông. Trả lời câu 5.17 – 5.18.',
    figure: '5.7',
    text: 'Cảm ứng từ tại O được tính bởi biểu thức',
    options: {
      A: '$B = \\frac{\\mu_0 I}{\\pi a}$.',
      B: '$B = \\frac{2\\mu_0 I}{\\pi a}$.',
      C: '$B = \\frac{2\\sqrt{2}\\cdot\\mu_0 I}{\\pi a}$.',
      D: '$B = \\frac{\\sqrt{2}\\cdot\\mu_0 I}{\\pi a}$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Mỗi cạnh hình vuông là đoạn dây thẳng cách tâm O khoảng $h = \\frac{a}{2}$ với góc $\\theta_1 = 45^\\circ$, $\\theta_2 = 135^\\circ$.\nTừ trường do 1 cạnh gây ra tại O:\n$$B_1 = \\frac{\\mu_0 I}{4\\pi (a/2)}(\\cos 45^\\circ - \\cos 135^\\circ) = \\frac{\\mu_0 I}{2\\pi a}\\cdot\\sqrt{2}$$\nCả 4 cạnh gây từ trường cùng chiều (đều hướng vào trong mặt phẳng) nên:\n$$B = 4 B_1 = \\frac{2\\sqrt{2}\\cdot\\mu_0 I}{\\pi a}$$'
  },
  {
    id: '5.18', chapter: 5, page: 73, section: 'Từ trường gây bởi các dòng điện',
    context: 'Một dây dẫn có dòng điện $I$ chạy qua, được gấp thành hình vuông cạnh $a$ (với $a = 10\\text{ cm}$), đặt trong không khí như hình 5.7. Gọi O là tâm hình vuông. Trả lời câu 5.17 – 5.18.',
    figure: '5.7',
    text: 'Biết $I = 10\\text{ A}$ (và cạnh $a = 10\\text{ cm}$). Cường độ từ trường tại O là',
    options: { A: '$45\\text{ A/m}$.', B: '$90\\text{ A/m}$.', C: '$127\\text{ A/m}$.', D: '$28\\text{ A/m}$.' },
    bookKey: 'B', answer: 'B',
    errata: 'Đề gốc câu 5.18 trong sách bị in thiếu dữ kiện cạnh hình vuông $a = 10\\text{ cm}$. Khi thay $a = 0,10\\text{ m}$ vào $H = \\frac{2\\sqrt{2}I}{\\pi a}$ ta thu được đúng $90,0\\text{ A/m}$ (đáp án B).',
    solution: 'Từ kết quả câu 5.17, cường độ từ trường tại tâm O là $H = \\frac{B}{\\mu_0} = \\frac{2\\sqrt{2}I}{\\pi a}$.\nVới $I = 10\\text{ A}$ và $a = 10\\text{ cm} = 0,10\\text{ m}$:\n$$H = \\frac{2\\sqrt{2}\\cdot 10}{\\pi\\cdot 0,10} \\approx 90,03 \\approx 90\\text{ A/m}$$'
  },
  {
    id: '5.19', chapter: 5, page: 73, section: 'Từ trường gây bởi các dòng điện',
    context: 'Cho dòng điện $10\\text{ A}$ chạy qua dây dẫn rất dài, đặt trong không khí, gồm hai nửa đường thẳng $Ax$ và $Ay$ vuông góc nhau như hình 5.8. Biết $AM = 5\\text{ cm}$. Trả lời câu 5.19 – 5.20.',
    figure: '5.8',
    text: 'Cảm ứng từ tại M là',
    options: { A: '$0\\text{ T}$.', B: '$6,3\\cdot 10^{-5}\\text{ T}$.', C: '$4,0\\cdot 10^{-5}\\text{ T}$.', D: '$2,0\\cdot 10^{-5}\\text{ T}$.' },
    bookKey: 'D', answer: 'D',
    solution: '• Điểm M nằm trên phương kéo dài của tia $Ax$ ⇒ $B_{Ax} = 0$.\n• Điểm M nằm trên đường vuông góc với tia $Ay$ tại đỉnh A, cách A khoảng $h = 5\\text{ cm} = 0,05\\text{ m}$:\n$$B_M = B_{Ay} = \\frac{\\mu_0 I}{4\\pi h} = \\frac{4\\pi\\cdot 10^{-7}\\cdot 10}{4\\pi\\cdot 0,05} = 2,0\\cdot 10^{-5}\\text{ T}$$'
  },
  {
    id: '5.20', chapter: 5, page: 73, section: 'Từ trường gây bởi các dòng điện',
    context: 'Cho dòng điện $10\\text{ A}$ chạy qua dây dẫn rất dài, đặt trong không khí, gồm hai nửa đường thẳng $Ax$ và $Ay$ vuông góc nhau như hình 5.8. Biết $AM = 5\\text{ cm}$. Trả lời câu 5.19 – 5.20.',
    figure: '5.8',
    text: 'Cường độ từ trường tại M là',
    options: { A: '$32\\text{ A/m}$.', B: '$16\\text{ A/m}$.', C: '$4,0\\cdot 10^{-5}\\text{ A/m}$.', D: '$2,0\\cdot 10^{-5}\\text{ A/m}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Cường độ từ trường tại M:\n$$H_M = \\frac{I}{4\\pi h} = \\frac{10}{4\\pi\\cdot 0,05} \\approx 15,92 \\approx 16\\text{ A/m}$$'
  },
  {
    id: '5.21', chapter: 5, page: 73, section: 'Từ trường gây bởi các dòng điện',
    figure: '5.9',
    text: 'Vòng dây dẫn tròn, bán kính $R = 5,0\\text{ cm}$, đặt trong không khí, có dòng điện $10\\text{ A}$ chạy qua. Cường độ từ trường tại tâm vòng dây là',
    options: { A: '$32\\text{ A/m}$.', B: '$16\\text{ A/m}$.', C: '$100\\text{ A/m}$.', D: '$50\\text{ A/m}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Cường độ từ trường tại tâm vòng dây tròn:\n$$H = \\frac{I}{2R} = \\frac{10}{2\\cdot 0,05} = 100\\text{ A/m}$$'
  },
  {
    id: '5.22', chapter: 5, page: 73, section: 'Từ trường gây bởi các dòng điện',
    text: 'Một khung dây tròn bán kính $10\\text{ cm}$, đặt trong không khí, trên đó quấn $100$ vòng dây mảnh có dòng điện $I = 5\\text{ A}$ chạy qua. Cảm ứng từ tại tâm khung dây là',
    options: { A: '$3,1\\text{ mT}$.', B: '$6,3\\text{ mT}$.', C: '$1,0\\text{ mT}$.', D: '$2,0\\text{ mT}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Cảm ứng từ tại tâm khung dây tròn $N = 100$ vòng:\n$$B = N\\frac{\\mu_0 I}{2R} = 100\\cdot\\frac{4\\pi\\cdot 10^{-7}\\cdot 5}{2\\cdot 0,10} = \\pi\\cdot 10^{-3}\\text{ T} \\approx 3,1\\text{ mT}$$'
  },
  {
    id: '5.23', chapter: 5, page: 73, section: 'Từ trường gây bởi các dòng điện',
    text: 'Nửa vòng dây tròn bán kính $10\\text{ cm}$, tâm O, đặt trong không khí, có dòng điện $20\\text{ A}$ chạy qua. Cường độ từ trường tại tâm O là',
    options: { A: '$100\\text{ A/m}$.', B: '$50\\text{ A/m}$.', C: '$32\\text{ A/m}$.', D: '$62\\text{ A/m}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Nửa vòng tròn tạo ra cường độ từ trường bằng $1/2$ cả vòng tròn:\n$$H = \\frac{1}{2}\\cdot\\frac{I}{2R} = \\frac{I}{4R} = \\frac{20}{4\\cdot 0,10} = 50\\text{ A/m}$$'
  },
  {
    id: '5.24', chapter: 5, page: 74, section: 'Từ trường gây bởi các dòng điện',
    context: 'Một dây dẫn có dòng điện $I$ được uốn thành một cung tròn bán kính $R$, chắn góc ở tâm $60^\\circ$, đặt trong không khí. Trả lời câu 5.24 – 5.25.',
    figure: '5.10',
    text: 'Cường độ từ trường tại tâm của cung tròn được tính theo công thức',
    options: {
      A: '$H = \\frac{I}{6\\pi R}$.',
      B: '$H = \\frac{I}{6R}$.',
      C: '$H = \\frac{I}{12\\pi R}$.',
      D: '$H = \\frac{I}{12R}$.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Cung tròn chắn góc $60^\\circ$ bằng $\\frac{60^\\circ}{360^\\circ} = \\frac{1}{6}$ cả vòng tròn.\n$$H = \\frac{1}{6}\\cdot\\frac{I}{2R} = \\frac{I}{12R}$$'
  },
  {
    id: '5.25', chapter: 5, page: 74, section: 'Từ trường gây bởi các dòng điện',
    context: 'Một dây dẫn có dòng điện $I$ được uốn thành một cung tròn bán kính $R$, chắn góc ở tâm $60^\\circ$, đặt trong không khí. Trả lời câu 5.24 – 5.25.',
    figure: '5.10',
    text: 'Nếu $R = 5,0\\text{ cm}$; $I = 30\\text{ A}$ thì cảm ứng từ tại tâm cung tròn là',
    options: { A: '$1,0\\text{ T}$.', B: '$6,3\\cdot 10^{-5}\\text{ T}$.', C: '$50\\text{ T}$.', D: '$2,0\\cdot 10^{-5}\\text{ T}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Từ kết quả câu 5.24:\n$$B = \\mu_0 H = \\frac{\\mu_0 I}{12R} = \\frac{4\\pi\\cdot 10^{-7}\\cdot 30}{12\\cdot 0,05} = 2\\pi\\cdot 10^{-5}\\text{ T} \\approx 6,3\\cdot 10^{-5}\\text{ T}$$'
  },
  {
    id: '5.26', chapter: 5, page: 74, section: 'Từ trường gây bởi các dòng điện',
    figure: '5.11',
    text: 'Vectơ cường độ từ trường trong lòng ống dây thẳng, dài (ống solenoid) có đặc điểm nào sau đây?',
    options: {
      A: 'Vuông góc với trục ống dây.',
      B: 'Tỉ lệ nghịch với mật độ vòng dây.',
      C: 'Thay đổi theo khoảng cách từ điểm khảo sát tới trục ống dây.',
      D: 'Không thay đổi tại mọi điểm trong lòng ống dây.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Trong lòng ống dây thẳng dài (solenoid), từ trường là **từ trường đều**: vectơ $\\vec{H}$ song song với trục ống dây, có độ lớn $H = nI$ tỉ lệ thuận với mật độ vòng dây và **không thay đổi tại mọi điểm trong lòng ống dây**.'
  },
  {
    id: '5.27', chapter: 5, page: 74, section: 'Từ trường gây bởi các dòng điện',
    figure: '5.12',
    text: 'Một ống dây hình xuyến (toroid) có dòng điện $I$ chạy qua. Kết luận nào sau đây là đúng?',
    options: {
      A: 'Cảm ứng từ trong lòng ống dây có độ lớn tỉ lệ nghịch với cường độ dòng điện.',
      B: 'Bên trong ống dây có từ trường đều.',
      C: 'Vectơ cường độ từ trường luôn có phương qua tâm của ống dây.',
      D: 'Trong lòng ống dây, cường độ từ trường tỉ lệ thuận với mật độ vòng dây quấn trên ống dây.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Trong lòng ống dây hình xuyến (toroid), các đường sức là các đường tròn đồng tâm (không phải từ trường đều vì hướng thay đổi liên tục và độ lớn $H = \\frac{NI}{2\\pi r} = nI$). Do đó $H$ tỉ lệ thuận với mật độ vòng dây $n$ và cường độ dòng điện $I$ ⇒ Chọn **D**.'
  },
  {
    id: '5.28', chapter: 5, page: 74, section: 'Từ trường gây bởi các dòng điện',
    text: 'Một ống dây solenoid dài $50\\text{ cm}$, đặt trong không khí, được quấn bởi $5000$ vòng dây. Cho dòng điện $5,0\\text{ A}$ chạy qua ống dây. Cường độ từ trường trong lòng ống dây là',
    options: { A: '$63\\text{ A/m}$.', B: '$50\\cdot 10^3\\text{ A/m}$.', C: '$500\\text{ A/m}$.', D: '$31\\text{ A/m}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Mật độ vòng dây: $n = \\frac{N}{\\ell} = \\frac{5000}{0,50} = 10^4\\text{ vòng/m}$.\n$$H = nI = 10^4 \\cdot 5,0 = 50\\cdot 10^3\\text{ A/m}$$'
  },
  {
    id: '5.29', chapter: 5, page: 75, section: 'Từ trường gây bởi các dòng điện',
    text: 'Một ống dây toroid được quấn dây với mật độ $n = 2000\\text{ vòng/mét}$, đặt trong không khí. Cho dòng điện $I = 10\\text{ A}$ chạy qua ống dây. Cảm ứng từ trong lòng ống dây là',
    options: { A: '$25\\text{ mT}$.', B: '$0,63\\text{ T}$.', C: '$0,25\\text{ T}$.', D: '$63\\text{ mT}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Cảm ứng từ trong lòng ống dây toroid:\n$$B = \\mu_0 n I = 4\\pi\\cdot 10^{-7}\\cdot 2000\\cdot 10 \\approx 0,0251\\text{ T} \\approx 25\\text{ mT}$$'
  },
  {
    id: '5.30', chapter: 5, page: 75, section: 'Từ trường gây bởi các dòng điện',
    figure: '5.13',
    text: 'Cho dòng điện $I = 10\\text{ A}$ chạy qua dây dẫn thẳng dài, đoạn giữa được uốn thành vòng tròn bán kính $2,0\\text{ cm}$, đặt trong không khí như hình 5.13. Cường độ từ trường tại tâm vòng tròn là',
    options: { A: '$170\\text{ A/m}$.', B: '$250\\text{ A/m}$.', C: '$330\\text{ A/m}$.', D: '$33\\text{ A/m}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Tại tâm vòng tròn (cách dây thẳng một đoạn $R = 0,02\\text{ m}$):\n• Dây thẳng chạy sang phải gây $\\vec{H}_1$ hướng RA ($\\odot$) với $H_1 = \\frac{I}{2\\pi R} = \\frac{10}{2\\pi\\cdot 0,02} \\approx 79,6\\text{ A/m}$.\n• Vòng tròn trên Hình 5.13 có dòng chạy cùng chiều kim đồng hồ gây $\\vec{H}_2$ hướng VÀO ($\\otimes$) với $H_2 = \\frac{I}{2R} = \\frac{10}{2\\cdot 0,02} = 250\\text{ A/m}$.\nVì $\\vec{H}_1 \\uparrow\\downarrow \\vec{H}_2$:\n$$H = |H_2 - H_1| = 250 - 79,6 = 170,4 \\approx 170\\text{ A/m}$$'
  },
  {
    id: '5.31', chapter: 5, page: 75, section: 'Từ trường gây bởi các dòng điện',
    figure: '5.14',
    text: 'Cho dòng điện $I = 10\\text{ A}$ chạy qua dây dẫn thẳng dài, đoạn giữa được uốn thành vòng tròn bán kính $2,0\\text{ cm}$, đặt trong không khí như hình 5.14. Cảm ứng từ tại tâm của vòng tròn là',
    options: { A: '$4,1\\cdot 10^{-4}\\text{ T}$.', B: '$3,1\\cdot 10^{-4}\\text{ T}$.', C: '$2,1\\cdot 10^{-4}\\text{ T}$.', D: '$1,0\\cdot 10^{-4}\\text{ T}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Khác với Hình 5.13, trên Hình 5.14 dòng trong vòng tròn chạy ngược chiều kim đồng hồ nên cả dây thẳng và vòng tròn đều gây từ trường hướng RA ($\\odot$, cùng chiều):\n$$H = H_2 + H_1 = 250 + 79,6 = 329,6\\text{ A/m}$$\n$$B = \\mu_0 H = 4\\pi\\cdot 10^{-7}\\cdot 329,6 \\approx 4,14\\cdot 10^{-4} \\approx 4,1\\cdot 10^{-4}\\text{ T}$$'
  },
  {
    id: '5.32', chapter: 5, page: 75, section: 'Từ trường gây bởi các dòng điện',
    figure: '5.15',
    text: 'Cho dòng điện $I = 10\\text{ A}$ chạy qua dây dẫn thẳng dài đặt trong không khí; đoạn giữa được uốn thành cung tròn bán kính $5,0\\text{ cm}$ như hình 5.15. Cảm ứng từ tại O là',
    options: { A: '$1,0\\cdot 10^{-5}\\text{ T}$.', B: '$4,0\\cdot 10^{-5}\\text{ T}$.', C: '$1,3\\cdot 10^{-4}\\text{ T}$.', D: '$3,1\\cdot 10^{-5}\\text{ T}$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Hai nhánh dây thẳng đứng và nằm ngang đều có đường kéo dài đi qua tâm O nên không gây từ trường tại O ($B_{\\text{thẳng}} = 0$).\nChỉ có cung $1/4$ đường tròn bán kính $R = 0,05\\text{ m}$ gây từ trường tại O:\n$$B = \\frac{1}{4}\\cdot\\frac{\\mu_0 I}{2R} = \\frac{4\\pi\\cdot 10^{-7}\\cdot 10}{8\\cdot 0,05} = \\pi\\cdot 10^{-5} \\approx 3,1\\cdot 10^{-5}\\text{ T}$$'
  },
  {
    id: '5.33', chapter: 5, page: 75, section: 'Từ trường gây bởi các dòng điện',
    starred: true, figure: '5.16',
    text: '*Một dây dẫn rất dài đặt trong không khí, được gấp thành hai nửa đường thẳng $Ox$ và $Oy$ vuông góc nhau, như hình 5.16. Cho dòng điện $10\\text{ A}$ chạy qua dây dẫn. Xét điểm M trên đường phân giác của góc O, cách O một đoạn $OM = 14\\text{ cm}$. Cảm ứng từ tại M là',
    options: { A: '$11\\cdot 10^{-5}\\text{ T}$.', B: '$3,4\\cdot 10^{-5}\\text{ T}$.', C: '$2,4\\cdot 10^{-5}\\text{ T}$.', D: '$6,8\\cdot 10^{-5}\\text{ T}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Khoảng cách từ M đến mỗi tia: $h = OM\\sin 45^\\circ = 0,14\\cdot\\frac{\\sqrt{2}}{2} \\approx 0,0990\\text{ m}$.\nÁp dụng quy tắc nắm bàn tay phải, cả tia $xO$ và $Oy$ đều gây cảm ứng từ hướng VÀO ($\\otimes$) tại M và có độ lớn bằng nhau (với $\\theta_1 = 0^\\circ$, $\\theta_2 = 135^\\circ$ cho $xO$):\n$$B_1 = B_2 = \\frac{\\mu_0 I}{4\\pi h}(\\cos 0^\\circ - \\cos 135^\\circ) = \\frac{10^{-7}\\cdot 10}{0,0990}\\left(1 + \\frac{\\sqrt{2}}{2}\\right) \\approx 1,724\\cdot 10^{-5}\\text{ T}$$\n$$B_M = B_1 + B_2 \\approx 3,45\\cdot 10^{-5} \\approx 3,4\\cdot 10^{-5}\\text{ T}$$'
  },
  {
    id: '5.34', chapter: 5, page: 76, section: 'Từ trường gây bởi các dòng điện',
    starred: true, figure: '5.17',
    text: '*Một dòng điện có cường độ $I$ chạy trên một đoạn dây dẫn rất dài, phần giữa có dạng một cung tròn bán kính $R$ như hình 5.17. Hệ thống đặt trong không khí. Cường độ từ trường tại O được tính theo biểu thức:',
    options: {
      A: '$H = \\frac{I\\alpha}{2\\pi R}$.',
      B: '$H = \\frac{I\\alpha}{4\\pi R}$.',
      C: '$H = \\frac{I(2\\pi - \\alpha)}{4\\pi R}$.',
      D: '$H = \\frac{I(\\pi - \\alpha)}{4\\pi R}$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Hai nhánh dây thẳng có đường kéo dài đi qua O nên không gây từ trường tại O.\nPhần cung tròn khuyết một góc $\\alpha$ nên góc chắn ở tâm của cung có dòng điện là $\\varphi = 2\\pi - \\alpha$.\n$$H = \\frac{\\varphi}{2\\pi}\\cdot\\frac{I}{2R} = \\frac{I(2\\pi - \\alpha)}{4\\pi R}$$'
  },
  {
    id: '5.35', chapter: 5, page: 76, section: 'Từ trường gây bởi các dòng điện',
    context: 'Có 4 dòng điện thẳng dài vô hạn, song song, cùng chiều nhau, sao cho mặt cắt ngang các dòng điện này tạo thành 4 đỉnh của một hình vuông cạnh $a$, như hình 5.18. Biết rằng $I_1 = I_2 = I_3 = I_4 = I$ và hệ thống đặt trong không khí. Trả lời câu 5.35 – 5.36.',
    figure: '5.18',
    text: 'Cường độ từ trường tại O được tính bởi biểu thức:',
    options: {
      A: '$H = \\frac{I\\sqrt{2}}{a}$.',
      B: '$H = 0$.',
      C: '$H = \\frac{2I}{\\pi R}$.',
      D: '$H = \\frac{2I\\sqrt{2}}{a}$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Tại tâm O của hình vuông, các cặp dòng điện ở hai đỉnh đối xứng nhau ($I_1$ với $I_3$, $I_2$ với $I_4$) có cùng cường độ và cùng chiều ($\\otimes$) nên gây ra từng cặp vectơ cường độ từ trường ngược chiều và bằng nhau ⇒ triệt tiêu từng đôi một ⇒ $H = 0$.'
  },
  {
    id: '5.36', chapter: 5, page: 77, section: 'Từ trường gây bởi các dòng điện',
    context: 'Có 4 dòng điện thẳng dài vô hạn, song song, cùng chiều nhau, sao cho mặt cắt ngang các dòng điện này tạo thành 4 đỉnh của một hình vuông cạnh $a$, như hình 5.18. Biết rằng $I_1 = I_2 = I_3 = I_4 = I$ và hệ thống đặt trong không khí. Trả lời câu 5.35 – 5.36.',
    figure: '5.18',
    text: 'Nếu $I = 10\\text{ A}$ và $a = 10\\text{ cm}$ thì cảm ứng từ tại O là',
    options: { A: '$1,6\\cdot 10^{-4}\\text{ T}$.', B: '$0\\text{ T}$.', C: '$4\\cdot 10^{-5}\\text{ T}$.', D: '$2\\cdot 10^{-5}\\text{ T}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Từ kết quả câu 5.35, do đối xứng hoàn toàn nên $H = 0 \\Rightarrow B = 0\\text{ T}$ với mọi giá trị $I$ và $a$.'
  },
  {
    id: '5.37', chapter: 5, page: 77, section: 'Từ trường gây bởi các dòng điện',
    figure: '5.19',
    text: 'Có 4 dòng điện thẳng dài vô hạn, song song, sao cho mặt cắt ngang các dòng điện này tạo thành 4 đỉnh của một hình vuông cạnh $a$, như hình 5.19. Biết rằng $I_1 = I_2 = I_3 = I_4 = I$ và hệ thống đặt trong không khí. Nếu $I = 20\\text{ A}$ và $a = 5\\text{ cm}$ thì cảm ứng từ tại O là',
    options: { A: '$1,6\\cdot 10^{-4}\\text{ T}$.', B: '$0\\text{ T}$.', C: '$4\\cdot 10^{-5}\\text{ T}$.', D: '$8\\cdot 10^{-5}\\text{ T}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Trên Hình 5.19, hai đỉnh đối xứng $I_1, I_3$ cùng hướng VÀO ($\\otimes$) nên $\\vec{B}_1 + \\vec{B}_3 = \\vec{0}$; hai đỉnh đối xứng $I_2, I_4$ cùng hướng RA ($\\odot$) nên $\\vec{B}_2 + \\vec{B}_4 = \\vec{0}$.\nTổng cảm ứng từ tại tâm O vẫn bằng $\\vec{B} = \\vec{0}$ ($0\\text{ T}$)!'
  },

  // ===== SECTION 2: Đường sức từ. Từ thông. Định lý Gauss (5.38 - 5.53) =====
  {
    id: '5.38', chapter: 5, page: 77, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    text: 'Chọn phát biểu đúng.',
    options: {
      A: 'Đường sức từ của một thanh nam châm thẳng có chiều đi vào cực Bắc và đi ra cực Nam của nam châm.',
      B: 'Lực do thanh nam châm hút sắt có bản chất khác với lực do hai dòng điện hút nhau.',
      C: 'Kim la bàn luôn chỉ theo phương Bắc – Nam vì ở cực Bắc có mỏ sắt – từ rất lớn.',
      D: 'Không gian xung quanh một điện tích đang chuyển động có cả điện trường và từ trường cùng tồn tại.'
    },
    bookKey: 'D', answer: 'D',
    solution: '• A sai: bên ngoài nam châm đường sức từ đi ra cực Bắc (N), đi vào cực Nam (S).\n• B sai: đều có chung bản chất tương tác từ (dòng điện phân tử).\n• C sai: do từ trường Trái Đất.\n• **D đúng**: điện tích chuyển động vừa mang điện tích (tạo điện trường) vừa tạo thành dòng điện (tạo từ trường).'
  },
  {
    id: '5.39', chapter: 5, page: 77, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    text: 'Từ thông $\\Phi_m$ gởi qua mặt $(S)$ cho biết',
    options: {
      A: 'từ trường tại $(S)$ mạnh hay yếu.',
      B: 'số đường sức từ gởi qua mặt $(S)$ nhiều hay ít.',
      C: 'trong mặt $(S)$ đó có nam châm hay không.',
      D: 'sự phân bố từ trường tại mặt $(S)$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Theo định nghĩa ý nghĩa vật lý của từ thông, $\\Phi_m$ đặc trưng cho số lượng đường sức từ xuyên qua diện tích mặt $(S)$ nhiều hay ít.'
  },
  {
    id: '5.40', chapter: 5, page: 77, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    text: 'Chọn nhận định đúng.',
    options: {
      A: '$1\\text{ Wb} = 1\\text{ T}\\cdot 1\\text{ m}^2$.',
      B: '$1\\text{ Wb} = 1\\text{ T}/1\\text{ m}^2$.',
      C: '$1\\text{ Wb} = 1\\text{ T}\\cdot 1\\text{ m}$.',
      D: '$1\\text{ Wb} = 1\\text{ T}/1\\text{ m}$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Từ công thức $\\Phi_m = B\\cdot S\\cdot\\cos\\alpha$ ⇒ $1\\text{ Wb} = 1\\text{ T}\\cdot 1\\text{ m}^2$.'
  },
  {
    id: '5.41', chapter: 5, page: 78, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    text: 'Biểu thức nào sau đây diễn đạt định lý Gauss đối với từ trường?',
    options: {
      A: '$\\oint_{(S)} \\vec{B}\\,d\\vec{S} = 0$.',
      B: '$\\oint_{(S)} \\vec{E}\\,d\\vec{S} = 0$.',
      C: '$\\oint_{(S)} \\vec{B}\\,d\\vec{S} = \\sum_i q_i$.',
      D: '$\\oint_{(C)} \\vec{H}\\,d\\vec{\\ell} = \\sum_k I_k$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Định lý Gauss đối với từ trường khẳng định từ thông qua mọi mặt kín $(S)$ luôn bằng $0$: $\\oint_{(S)} \\vec{B}\\,d\\vec{S} = 0$. (Phương án D là định lý Ampere.)'
  },
  {
    id: '5.42', chapter: 5, page: 78, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    text: 'Chọn phát biểu **sai**.',
    options: {
      A: 'Trong tự nhiên, không tồn tại các “từ tích”.',
      B: 'Các đường cảm ứng từ phải là các đường khép kín.',
      C: 'Từ trường là một trường xoáy.',
      D: 'Từ thông qua mặt kín bằng tổng điện tích chứa trong mặt kín đó.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Từ thông qua mọi mặt kín luôn bằng $0$ (định lý Gauss cho từ trường). Tổng điện tích chứa trong mặt kín là thông lượng cảm ứng điện $\\Phi_D$, KHÔNG phải từ thông ⇒ **D sai**.'
  },
  {
    id: '5.43', chapter: 5, page: 78, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    text: 'Khung dây kín đặt vuông góc với các đường sức của một từ trường đều. Trong trường hợp nào sau đây, từ thông qua khung dây **không** thay đổi?',
    options: {
      A: 'Cho khung dây chuyển động tịnh tiến với tốc độ tăng dần.',
      B: 'Cho khung dây quay quanh một đường kính của nó.',
      C: 'Khung dây đứng yên nhưng bị bóp méo.',
      D: 'Cho khung dây vừa chuyển động tịnh tiến, vừa bị bóp méo.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Từ thông $\\Phi_m = B\\cdot S\\cdot\\cos\\alpha$. Khi khung dây chuyển động tịnh tiến trong từ trường ĐỀU, cả $B$, diện tích $S$ và góc $\\alpha$ đều giữ nguyên (dù tốc độ nhanh hay chậm) ⇒ $\\Phi_m$ không đổi.'
  },
  {
    id: '5.44', chapter: 5, page: 78, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    figure: '5.20',
    text: 'Một vòng dây kín có diện tích $S$ được đặt trong từ trường đều như hình 5.20. Chọn phát biểu **sai**.',
    options: {
      A: 'Từ thông qua vòng dây có giá trị cực đại.',
      B: 'Góc $\\alpha$ trong công thức $\\Phi_m = B\\cdot S\\cdot\\cos\\alpha$ có giá trị bằng $0^\\circ$.',
      C: 'Góc $\\alpha$ trong công thức $\\Phi_m = B\\cdot S\\cdot\\cos\\alpha$ có giá trị bằng $90^\\circ$.',
      D: 'Từ thông qua vòng dây có giá trị không thay đổi theo thời gian.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Trên Hình 5.20, các đường cảm ứng từ $\\vec{B}$ xuyên VUÔNG GÓC với mặt phẳng vòng dây ⇒ $\\vec{B}$ song song với vectơ pháp tuyến $\\vec{n}$, tức góc $\\alpha = (\\vec{B}, \\vec{n}) = 0^\\circ$ (nên $\\Phi_m = BS$ cực đại). Do đó phát biểu **C** ($\\alpha = 90^\\circ$) là **sai**.'
  },
  {
    id: '5.45', chapter: 5, page: 78, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    text: 'Một khung dây hình chữ nhật, kích thước $3\\text{ cm} \\times 5\\text{ cm}$, gồm $50$ vòng dây quấn quanh. Khung dây được đặt song song với đường cảm ứng từ của một từ trường đều $0,8\\text{ T}$. Tính độ lớn của từ thông xuyên qua khung dây.',
    options: { A: '$0\\text{ Wb}$.', B: '$0,06\\text{ Wb}$.', C: '$0,12\\text{ Wb}$.', D: '$1,2\\cdot 10^{-3}\\text{ Wb}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Khung dây đặt SONG SONG với các đường cảm ứng từ ⇒ không có đường sức nào xuyên qua mặt khung ($\\alpha = 90^\\circ$, $\\cos 90^\\circ = 0$) ⇒ $\\Phi_m = 0\\text{ Wb}$.'
  },
  {
    id: '5.46', chapter: 5, page: 79, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    figure: '5.21',
    text: 'Một mặt phẳng $S$ được đặt cố định trong từ trường đều sao cho các đường sức từ vuông góc với mặt phẳng như hình 5.21. Chọn phát biểu đúng.',
    options: {
      A: 'Từ thông qua mặt phẳng $S$ bằng không.',
      B: 'Từ thông qua mặt phẳng $S$ cực đại.',
      C: 'Không có từ thông qua mặt phẳng $S$.',
      D: 'Từ thông qua mặt phẳng $S$ có giá trị thay đổi theo thời gian.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Khi đường sức từ vuông góc mặt phẳng $S$, góc giữa $\\vec{B}$ và pháp tuyến $\\vec{n}$ là $\\alpha = 0^\\circ \\Rightarrow \\cos\\alpha = 1 \\Rightarrow \\Phi_m = BS$ đạt giá trị **cực đại**.'
  },
  {
    id: '5.47', chapter: 5, page: 79, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    figure: '5.22',
    text: 'Một ống dây solenoid gồm $N$ vòng dây có bán kính $r$ và chiều dài $\\ell$ có dòng điện $I$ chạy qua. Biểu thức xác định từ thông qua bề mặt của một vùng hình đĩa có bán kính $R$ được đặt vuông góc và có tâm trên trục của ống dây như hình 5.22 là',
    options: {
      A: '$\\Phi_m = 0$.',
      B: '$\\Phi_m = \\mu\\mu_0\\frac{N}{\\ell}I\\pi r^2$.',
      C: '$\\Phi_m = \\mu\\mu_0\\frac{N}{\\ell}I\\pi R^2$.',
      D: '$\\Phi_m = \\mu\\mu_0\\frac{N}{\\ell}I\\pi (R - r)^2$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Từ trường của ống solenoid dài chỉ tồn tại BÊN TRONG lòng ống (tiết diện $S = \\pi r^2$) và bằng $0$ ở bên ngoài ống. Do đó phần đĩa nằm ngoài bán kính $r$ không có đường sức từ đi qua:\n$$\\Phi_m = B\\cdot \\pi r^2 = \\mu\\mu_0\\frac{N}{\\ell}I\\pi r^2$$'
  },
  {
    id: '5.48', chapter: 5, page: 79, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    context: 'Xét bán cầu kín trong hình 5.23. Bán cầu nằm trong một từ trường đều tạo với phương thẳng đứng một góc $\\alpha$. Trả lời câu 5.48 – 5.50.',
    figure: '5.23',
    text: 'Từ thông qua cả bán cầu kín được xác định theo biểu thức:',
    options: {
      A: '$\\Phi_m = 0$.',
      B: '$\\Phi_m = -B S_1\\cos\\alpha$.',
      C: '$\\Phi_m = B S_2\\cos\\alpha$.',
      D: '$\\Phi_m = B(S_1 + S_2)$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Theo định lý Gauss cho từ trường, từ thông gửi qua BẤT KỲ mặt kín nào (kể cả bán cầu kín gồm đáy phẳng $S_1$ và chỏm cầu $S_2$) luôn bằng $0$: $\\Phi_m = 0$.'
  },
  {
    id: '5.49', chapter: 5, page: 80, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    context: 'Xét bán cầu kín trong hình 5.23. Bán cầu nằm trong một từ trường đều tạo với phương thẳng đứng một góc $\\alpha$. Trả lời câu 5.48 – 5.50.',
    figure: '5.23',
    text: 'Từ thông qua mặt cong $S_2$ được xác định theo biểu thức:',
    options: {
      A: '$\\Phi_m = 0$.',
      B: '$\\Phi_m = B S_1\\cos\\alpha$.',
      C: '$\\Phi_m = B S_2\\cos\\alpha$.',
      D: '$\\Phi_m = B(S_1 + S_2)$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Từ $\\Phi_{S_1} + \\Phi_{S_2} = 0$ (câu 5.48), số đường sức đi vào mặt phẳng $S_1$ bằng số đường sức đi ra mặt cong $S_2$ (với $\\vec{B}$ chiếu xuống mặt phẳng $S_1$ góc $\\alpha$ so với pháp tuyến hướng vào trong):\n$$\\Phi_{S_2} = -\\Phi_{S_1} = B S_1\\cos\\alpha$$'
  },
  {
    id: '5.50', chapter: 5, page: 80, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    context: 'Xét bán cầu kín trong hình 5.23. Bán cầu nằm trong một từ trường đều tạo với phương thẳng đứng một góc $\\alpha$. Trả lời câu 5.48 – 5.50.',
    figure: '5.23',
    text: 'Nếu bán kính mặt bán cầu là $R$ thì từ thông qua mặt phẳng $S_1$ được xác định theo biểu thức:',
    options: {
      A: '$\\Phi_m = 0$.',
      B: '$\\Phi_m = -B\\pi R^2\\cos\\alpha$.',
      C: '$\\Phi_m = B\\pi R^2\\cos\\alpha$.',
      D: '$\\Phi_m = B\\pi R^2$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Mặt phẳng miệng bán cầu $S_1$ là hình tròn có diện tích $S_1 = \\pi R^2$. Đường sức từ đi vào bán cầu qua $S_1$ (hợp góc $180^\\circ - \\alpha$ với pháp tuyến ngoài hướng lên trên) nên:\n$$\\Phi_{S_1} = B\\cdot \\pi R^2\\cdot\\cos(180^\\circ - \\alpha) = -B\\pi R^2\\cos\\alpha$$'
  },
  {
    id: '5.51', chapter: 5, page: 80, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    text: 'Đặt một mặt cầu có diện tích $S = 50\\text{ cm}^2$ trong từ trường đều có cảm ứng từ $B = 0,2\\text{ T}$. Tính từ thông gởi qua mặt cầu đó.',
    options: { A: '$4,0\\cdot 10^{-3}\\text{ Wb}$.', B: '$0\\text{ Wb}$.', C: '$13\\cdot 10^{-3}\\text{ Wb}$.', D: '$5,4\\cdot 10^{-3}\\text{ Wb}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Mặt cầu là một mặt KÍN ⇒ theo định lý Gauss cho từ trường, từ thông gửi qua mặt cầu luôn bằng $0\\text{ Wb}$ (đừng rơi vào bẫy nhân $B \\cdot S$!).'
  },
  {
    id: '5.52', chapter: 5, page: 80, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    text: 'Trong từ trường đều có cường độ $H = 1000\\text{ A/m}$, xét một diện tích phẳng $S = 50\\text{ cm}^2$, sao cho các đường sức từ tạo với bề mặt $S$ một góc $\\alpha$. Nếu $\\alpha = 30^\\circ$ thì từ thông gởi qua diện tích $S$ là',
    options: { A: '$2,50\\text{ Wb}$.', B: '$4,33\\text{ Wb}$.', C: '$3,14\\cdot 10^{-6}\\text{ Wb}$.', D: '$5,44\\cdot 10^{-6}\\text{ Wb}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Cẩn thận 2 bẫy trong cùng một câu:\n1. Đề cho $H = 1000\\text{ A/m}$ ⇒ $B = \\mu_0 H = 4\\pi\\cdot 10^{-7}\\cdot 1000 = 4\\pi\\cdot 10^{-4}\\text{ T}$.\n2. Đường sức tạo với BỀ MẶT góc $30^\\circ$ ⇒ tạo với pháp tuyến góc $90^\\circ - 30^\\circ = 60^\\circ$ ($\\cos 60^\\circ = \\sin 30^\\circ = 0,5$).\nĐổi $S = 50\\text{ cm}^2 = 50\\cdot 10^{-4}\\text{ m}^2$:\n$$\\Phi_m = B\\cdot S\\cdot\\sin 30^\\circ = (4\\pi\\cdot 10^{-4})(50\\cdot 10^{-4})(0,5) = \\pi\\cdot 10^{-6} \\approx 3,14\\cdot 10^{-6}\\text{ Wb}$$'
  },
  {
    id: '5.53', chapter: 5, page: 80, section: 'Đường sức từ. Từ thông. Định lý Gauss',
    starred: true, figure: '5.24',
    text: '*Khung dây hình chữ nhật, có chiều dài $b$, chiều rộng $a$, đặt đồng phẳng với một dây dẫn thẳng dài vô hạn, có dòng điện $I$ chạy qua như hình 5.24. Hệ thống đặt trong không khí. Tính từ thông gởi qua diện tích khung dây theo $a, b, x, I$.',
    options: {
      A: '$\\Phi_m = \\frac{\\mu_0 b I}{2\\pi}\\ln\\left(\\frac{x + a}{x}\\right)$.',
      B: '$\\Phi_m = \\frac{\\mu_0 a I}{2\\pi}\\ln\\left(\\frac{x + b}{x}\\right)$.',
      C: '$\\Phi_m = \\frac{\\mu_0 a b I}{2\\pi(x + a/2)}$.',
      D: '$\\Phi_m = \\frac{\\mu_0 a b I}{2\\pi x}$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Từ trường do dây thẳng dài gây ra không đều theo khoảng cách $r$ ($B(r) = \\frac{\\mu_0 I}{2\\pi r}$). Chia khung thành các dải song song với dây, rộng $dr$, dài $b$ ($dS = b\\,dr$), $r$ chạy từ $x$ đến $x + a$:\n$$\\Phi_m = \\int_x^{x+a} \\frac{\\mu_0 I}{2\\pi r}\\cdot b\\,dr = \\frac{\\mu_0 b I}{2\\pi}\\ln\\left(\\frac{x + a}{x}\\right)$$'
  },

  // ===== SECTION 3: Lực từ. Mômen lực từ (5.54 - 5.62) =====
  {
    id: '5.54', chapter: 5, page: 81, section: 'Lực từ. Mômen lực từ',
    figure: '5.25',
    text: 'Có 3 dây dẫn thẳng song song, vuông góc với mặt phẳng hình vẽ, có dòng điện $I_1, I_2, I_3$ chạy qua như hình 5.25. Dòng $I_1$ và $I_2$ được giữ chặt. Dòng $I_3$ có xu hướng:',
    options: {
      A: 'chuyển động lên trên.',
      B: 'chuyển động xuống dưới.',
      C: 'chuyển động sang phải.',
      D: 'chuyển động sang trái.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Áp dụng quy tắc “cùng chiều hút nhau, ngược chiều đẩy nhau” trên Hình 5.25:\n• $I_1 (\\odot)$ và $I_3 (\\odot)$ cùng chiều ⇒ $I_1$ HÚT $I_3$ theo phương $I_3 I_1$ (hướng xuống dưới – sang trái).\n• $I_2 (\\otimes)$ và $I_3 (\\odot)$ ngược chiều ⇒ $I_2$ ĐẨY $I_3$ theo phương $I_2 I_3$ (hướng lên trên – sang trái).\nTổng hợp hai lực đối xứng: thành phần thẳng đứng triệt tiêu, hợp lực hướng thẳng **sang trái** ⇒ Chọn **D**.'
  },
  {
    id: '5.55', chapter: 5, page: 81, section: 'Lực từ. Mômen lực từ',
    figure: '5.26',
    text: 'Có 3 dây dẫn thẳng song song, vuông góc với mặt phẳng hình vẽ, có dòng điện $I_1, I_2, I_3$ chạy qua như hình 5.26. Dòng $I_1$ và $I_2$ được giữ chặt. Dòng $I_3$ có xu hướng:',
    options: {
      A: 'chuyển động lên trên.',
      B: 'chuyển động xuống dưới.',
      C: 'chuyển động sang phải.',
      D: 'chuyển động sang trái.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Trên Hình 5.26, cả ba dòng $I_1, I_2, I_3$ đều hướng vào trong ($\\otimes$, cùng chiều) nên cả $I_1$ và $I_2$ đều HÚT $I_3$ về phía cạnh đáy ⇒ hợp lực hướng thẳng **xuống dưới** ⇒ Chọn **B**.'
  },
  {
    id: '5.56', chapter: 5, page: 81, section: 'Lực từ. Mômen lực từ',
    figure: '5.27',
    text: 'Đoạn dây dẫn có dòng điện $I$ đặt trong từ trường đều có các đường cảm ứng vuông góc với mặt phẳng hình vẽ. Cho biết chiều của dòng $I$ và chiều của lực từ mô tả như hình 5.27. Hình nào mô tả **SAI** chiều của vectơ cảm ứng từ?',
    options: { A: 'Hình c).', B: 'Hình a).', C: 'Hình d).', D: 'Hình b).' },
    bookKey: 'A', answer: 'A',
    solution: 'Áp dụng quy tắc bàn tay trái ($\\vec{F} = I\\vec{\\ell} \\times \\vec{B}$):\n• Hình a): $I \\downarrow, \\vec{B} (\\otimes) \\Rightarrow \\vec{F} \\rightarrow$ (Đúng).\n• Hình b): $I \\rightarrow, \\vec{B} (\\odot) \\Rightarrow \\vec{F} \\downarrow$ (Đúng).\n• **Hình c)**: $I \\nwarrow, \\vec{B} (\\odot) \\Rightarrow \\vec{F}$ phải hướng lên trên – sang phải ($\\nearrow$), nhưng hình vẽ hướng xuống – sang trái ($\\swarrow$) ⇒ **SAI**!\n• Hình d): $I \\swarrow, \\vec{B} (\\otimes) \\Rightarrow \\vec{F} \\searrow$ (Đúng).'
  },
  {
    id: '5.57', chapter: 5, page: 82, section: 'Lực từ. Mômen lực từ',
    figure: '5.28',
    text: 'Từ trường của dòng điện tròn $I_1$ tác dụng lực từ lên một đoạn dòng điện $I_2$ đủ nhỏ, đặt trên trục và vuông góc với trục của vòng dây tròn như hình 5.28. Xác định hình đúng.',
    options: { A: 'Hình b.', B: 'Hình c.', C: 'Hình a.', D: 'Hình d.' },
    bookKey: 'B', answer: 'B',
    solution: 'Xác định chiều $\\vec{B}_1$ trên trục vòng dây $I_1$ (nắm tay phải), rồi dùng bàn tay trái tìm $\\vec{F} = I_2\\vec{\\ell} \\times \\vec{B}_1$:\n• Hình a: $I_1$ cùng chiều kim đồng hồ (nhìn từ trên) ⇒ $\\vec{B}_1 \\downarrow$; $I_2 (\\otimes) \\Rightarrow \\vec{F} \\leftarrow$ (hình vẽ $\\rightarrow$, sai).\n• Hình b: $I_1$ ngược chiều kim đồng hồ ⇒ $\\vec{B}_1 \\uparrow$; $I_2 (\\odot) \\Rightarrow \\vec{F} \\leftarrow$ (hình vẽ $\\rightarrow$, sai).\n• **Hình c**: $I_1$ ngược chiều kim đồng hồ ⇒ $\\vec{B}_1 \\uparrow$; $I_2 (\\odot) \\Rightarrow \\vec{F} \\leftarrow$ (khớp hình vẽ ⇒ **Đúng**!).\n• Hình d: $I_1$ ngược chiều kim đồng hồ ⇒ $\\vec{B}_1 \\uparrow$; $I_2 (\\otimes) \\Rightarrow \\vec{F} \\rightarrow$ (hình vẽ $\\leftarrow$, sai).'
  },
  {
    id: '5.58', chapter: 5, page: 82, section: 'Lực từ. Mômen lực từ',
    figure: '5.29',
    text: 'Một khung dây mang dòng điện $I$ đặt trong từ trường đều, mặt phẳng khung dây song song với các đường cảm ứng từ như hình 5.29. Kết luận nào sau đây là đúng về lực từ tác dụng lên các cạnh của khung dây?',
    options: {
      A: 'Lực từ tác dụng lên tất cả các cạnh của khung dây đều bằng không.',
      B: 'Lực từ tạo ra mômen làm khung dây quay.',
      C: 'Lực từ nằm trong mặt phẳng khung dây, vuông góc với các cạnh và có tác dụng kéo dãn khung.',
      D: 'Lực từ nằm trong mặt phẳng khung dây, vuông góc với các cạnh và có tác dụng nén khung.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Trên Hình 5.29, hai cạnh BC và AD song song với $\\vec{B}$ nên chịu lực từ bằng $0$. Hai cạnh AB và CD có dòng điện ngược chiều nhau và vuông góc (hoặc cắt) $\\vec{B}$ nên chịu một ngẫu lực vuông góc mặt phẳng khung dây (một cạnh bị đẩy ra ngoài, một cạnh bị đẩy vào trong) ⇒ tạo ra mômen làm **khung dây quay**.'
  },
  {
    id: '5.59', chapter: 5, page: 82, section: 'Lực từ. Mômen lực từ',
    figure: '5.30',
    text: 'Một khung dây mang dòng điện $I$ đặt trong từ trường đều, mặt phẳng khung dây vuông góc với các đường cảm ứng từ như hình 5.30. Kết luận nào sau đây **không đúng** về lực từ tác dụng lên các cạnh của khung dây?',
    options: {
      A: 'Mỗi cạnh của khung dây đều bị lực từ tác dụng.',
      B: 'Lực từ tạo ra mômen làm khung dây quay quanh trục $\\Delta\'$.',
      C: 'Lực từ không có tác dụng làm cho khung dây quay.',
      D: 'Lực từ nằm trong mặt phẳng khung dây, vuông góc với các cạnh và có tác dụng nén khung.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Trên Hình 5.30, $\\vec{B}$ hướng vào trong ($\\otimes$), dòng điện chạy ngược chiều kim đồng hồ ($A \\to B \\to C \\to D \\to A$). Theo bàn tay trái, lực từ tác dụng lên cả 4 cạnh đều nằm TRONG mặt phẳng khung dây và hướng VÀO TRONG tâm khung (có tác dụng nén khung, cân bằng nhau từng đôi một) ⇒ KHÔNG tạo mômen quay ⇒ phát biểu **B không đúng**.'
  },
  {
    id: '5.60', chapter: 5, page: 83, section: 'Lực từ. Mômen lực từ',
    context: 'Một động cơ điện đơn giản gồm khung dây hình chữ nhật, kích thước $20 \\times 40\\text{ cm}$, đặt trong từ trường đều có cảm ứng từ $B = 500\\text{ mT}$, sao cho trục quay của khung dây vuông góc với đường sức từ trường và mặt phẳng khung dây hợp với đường sức từ một góc $\\alpha$. Khung dây có $100$ vòng dây, mỗi vòng dây có dòng điện $I = 2\\text{ A}$ chạy qua (hình 5.31). Trả lời câu 5.60 – 5.62.',
    figure: '5.31',
    text: 'Nếu $\\alpha = 0$ thì mômen lực từ tác dụng lên khung dây là',
    options: { A: '$14\\text{ Nm}$.', B: '$8,0\\text{ Nm}$.', C: '$4,0\\text{ Nm}$.', D: '$0\\text{ Nm}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Chú ý đề bài định nghĩa $\\alpha$ là góc giữa MẶT PHẲNG KHUNG DÂY và đường sức từ ⇒ góc giữa pháp tuyến $\\vec{n}$ và $\\vec{B}$ là $90^\\circ - \\alpha$, do đó $M = N B I S \\cos\\alpha$.\nVới $S = 0,20 \\times 0,40 = 0,08\\text{ m}^2$, $B = 0,5\\text{ T}$, $N = 100$, $I = 2\\text{ A}$, $\\alpha = 0^\\circ$:\n$$M = 100\\cdot 0,5\\cdot 2\\cdot 0,08\\cdot\\cos 0^\\circ = 8,0\\text{ Nm}$$'
  },
  {
    id: '5.61', chapter: 5, page: 83, section: 'Lực từ. Mômen lực từ',
    context: 'Một động cơ điện đơn giản gồm khung dây hình chữ nhật, kích thước $20 \\times 40\\text{ cm}$, đặt trong từ trường đều có cảm ứng từ $B = 500\\text{ mT}$, sao cho trục quay của khung dây vuông góc với đường sức từ trường và mặt phẳng khung dây hợp với đường sức từ một góc $\\alpha$. Khung dây có $100$ vòng dây, mỗi vòng dây có dòng điện $I = 2\\text{ A}$ chạy qua (hình 5.31). Trả lời câu 5.60 – 5.62.',
    figure: '5.31',
    text: 'Nếu $\\alpha = 30^\\circ$ thì mômen lực từ tác dụng lên khung dây là',
    options: { A: '$6,9\\text{ Nm}$.', B: '$8,0\\text{ Nm}$.', C: '$4,0\\text{ Nm}$.', D: '$5,7\\text{ Nm}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Áp dụng $M = N B I S \\cos\\alpha$ với $\\alpha = 30^\\circ$:\n$$M = 8,0\\cdot\\cos 30^\\circ = 8,0\\cdot\\frac{\\sqrt{3}}{2} \\approx 6,93 \\approx 6,9\\text{ Nm}$$'
  },
  {
    id: '5.62', chapter: 5, page: 83, section: 'Lực từ. Mômen lực từ',
    context: 'Một động cơ điện đơn giản gồm khung dây hình chữ nhật, kích thước $20 \\times 40\\text{ cm}$, đặt trong từ trường đều có cảm ứng từ $B = 500\\text{ mT}$, sao cho trục quay của khung dây vuông góc với đường sức từ trường và mặt phẳng khung dây hợp với đường sức từ một góc $\\alpha$. Khung dây có $100$ vòng dây, mỗi vòng dây có dòng điện $I = 2\\text{ A}$ chạy qua (hình 5.31). Trả lời câu 5.60 – 5.62.',
    figure: '5.31',
    text: 'Nếu $\\alpha = 90^\\circ$ thì mômen lực từ tác dụng lên khung dây là',
    options: { A: '$6,9\\text{ Nm}$.', B: '$8,0\\text{ Nm}$.', C: '$4,0\\text{ Nm}$.', D: '$0\\text{ Nm}$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Khi $\\alpha = 90^\\circ$ (mặt phẳng khung vuông góc đường sức từ): $M = 8,0\\cdot\\cos 90^\\circ = 0\\text{ Nm}$.'
  },

  // ===== SECTION 4: Điện tích chuyển động trong từ trường (5.63 - 5.82) =====
  {
    id: '5.63', chapter: 5, page: 83, section: 'Điện tích chuyển động trong từ trường',
    text: 'Một electron bay vào trong từ trường đều, bỏ qua ảnh hưởng của trọng lực, phát biểu nào sau đây là đúng?',
    options: {
      A: 'Quỹ đạo của electron là đường tròn.',
      B: 'Quỹ đạo của electron là đường xoắn ốc.',
      C: 'Động năng của electron tăng dần.',
      D: 'Tốc độ của electron không đổi.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Đề không nói rõ góc bắn nên quỹ đạo có thể thẳng ($\\alpha=0^\\circ$), tròn ($\\alpha=90^\\circ$) hoặc xoắn lò xo ($0^\\circ < \\alpha < 90^\\circ$). Tuy nhiên trong MỌI trường hợp, lực Lorentz luôn vuông góc $\\vec{v}$ nên không sinh công ⇒ **tốc độ của electron không đổi** (D luôn đúng!).'
  },
  {
    id: '5.64', chapter: 5, page: 84, section: 'Điện tích chuyển động trong từ trường',
    text: 'Bắn một hạt điện tích $q > 0$ vào từ trường đều theo phương vuông góc với các đường sức từ. Nếu nhìn theo hướng của đường sức từ, ta sẽ thấy điện tích $q$ chuyển động',
    options: {
      A: 'cùng chiều kim đồng hồ.',
      B: 'ngược chiều kim đồng hồ.',
      C: 'cùng chiều kim đồng hồ, nếu vận tốc đầu hướng sang phải.',
      D: 'ngược chiều kim đồng hồ, nếu vận tốc đầu hướng sang phải.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Nhìn theo hướng đường sức từ nghĩa là $\\vec{B}$ đi VÀO mặt giấy ($\\otimes$). Giả sử $\\vec{v}$ hướng sang phải: với $q > 0$, $\\vec{F} = q(\\vec{v}\\times\\vec{B})$ hướng LÊN TRÊN ⇒ hạt bẻ cong lên trên, tức quay **ngược chiều kim đồng hồ** (đúng với MỌI hướng vận tốc đầu vuông góc $\\vec{B}$!).'
  },
  {
    id: '5.65', chapter: 5, page: 84, section: 'Điện tích chuyển động trong từ trường',
    text: 'Bắn một hạt điện tích $q < 0$ vào từ trường đều theo phương vuông góc với các đường sức từ. Nếu nhìn theo hướng của đường sức từ, ta sẽ thấy điện tích $q$ quay',
    options: {
      A: 'cùng chiều kim đồng hồ.',
      B: 'ngược chiều kim đồng hồ.',
      C: 'cùng chiều kim đồng hồ, nếu vận tốc đầu hướng sang phải.',
      D: 'ngược chiều kim đồng hồ, nếu vận tốc đầu hướng sang phải.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Ngược lại với câu 5.64: khi $\\vec{B}$ đi vào ($\\otimes$) và $q < 0$, lực Lorentz ngược chiều với trường hợp $q > 0$ nên hạt luôn quay **cùng chiều kim đồng hồ** (không phụ thuộc hướng vận tốc đầu).'
  },
  {
    id: '5.66', chapter: 5, page: 84, section: 'Điện tích chuyển động trong từ trường',
    text: 'Một electron bay vào từ trường đều, theo hướng hợp với đường sức từ một góc $\\alpha$. Bỏ qua ảnh hưởng của trọng lực. Quỹ đạo của nó sẽ là đường:',
    options: {
      A: 'tròn, nếu $\\alpha = 0^\\circ$.',
      B: 'xoắn lò xo, nếu $\\alpha = 30^\\circ$.',
      C: 'xoắn ốc, nếu $\\alpha = 60^\\circ$.',
      D: 'parabol, nếu $\\alpha = 45^\\circ$.'
    },
    bookKey: 'B', answer: 'B',
    errata: 'Bảng đáp án trang 90 cuối SBT in nhầm số thứ tự câu 5.66 thành “6.66 B”.',
    solution: '• Nếu $\\alpha = 0^\\circ$: chuyển động thẳng đều (A sai).\n• Nếu $0^\\circ < \\alpha < 90^\\circ$ (như $\\alpha = 30^\\circ$): chuyển động tròn đều trong mặt phẳng vuông góc $\\vec{B}$ kết hợp tịnh tiến đều dọc theo $\\vec{B}$ ⇒ quỹ đạo là đường **xoắn lò xo** (bán kính không đổi — phân biệt với “xoắn ốc” có bán kính thay đổi!). Vậy chọn **B**.'
  },
  {
    id: '5.67', chapter: 5, page: 84, section: 'Điện tích chuyển động trong từ trường',
    text: 'Một hạt điện tích $q$ được bắn vào từ trường đều. Phát biểu nào sau đây là đúng?',
    options: {
      A: 'Vectơ vận tốc của $q$ không đổi.',
      B: 'Động năng của $q$ không đổi.',
      C: 'Vectơ vận tốc của $q$ không đổi chỉ khi $q$ được bắn vuông góc với đường sức từ.',
      D: 'Động năng của $q$ không đổi chỉ khi $q$ được bắn vuông góc với đường sức từ.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Lực Lorentz luôn vuông góc với vectơ vận tốc $\\vec{v}$ nên công suất tức thời $P = \\vec{F}\\cdot\\vec{v} = 0$ ⇒ **động năng của $q$ luôn không đổi** với mọi góc bắn.'
  },
  {
    id: '5.68', chapter: 5, page: 84, section: 'Điện tích chuyển động trong từ trường',
    text: 'Bắn một điện tích $q$ vào từ trường không đều. Phát biểu nào sau đây là **sai**?',
    options: {
      A: 'Tốc độ chuyển động của $q$ không đổi.',
      B: 'Động năng của $q$ không đổi.',
      C: 'Lực Lorentz tác dụng lên $q$ có độ lớn không đổi.',
      D: 'Động lượng của $q$ có độ lớn không đổi.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Ngay cả trong từ trường KHÔNG ĐỀU, lực Lorentz vẫn luôn vuông góc $\\vec{v}$ nên không sinh công ⇒ tốc độ $v$, động năng $\\frac{1}{2}mv^2$ và độ lớn động lượng $mv$ đều KHÔNG ĐỔI (A, B, D đều đúng).\nTuy nhiên vì $B$ thay đổi theo vị trí nên độ lớn $F = |q|vB\\sin\\alpha$ thay đổi ⇒ **C sai**.'
  },
  {
    id: '5.69', chapter: 5, page: 85, section: 'Điện tích chuyển động trong từ trường',
    figure: '5.32',
    text: 'Bắn điện tích $q$ vào từ trường đều với vận tốc $\\vec{v}$ theo hướng vuông góc với đường sức từ như mô tả trong hình 5.32. Hình nào mô tả đúng chiều của lực Lorentz tác dụng lên điện tích $q$?',
    options: { A: 'Hình d).', B: 'Hình b).', C: 'Hình a).', D: 'Hình c).' },
    bookKey: 'D', answer: 'D',
    solution: 'Tính $\\vec{F} = q(\\vec{v}\\times\\vec{B})$ cho từng hình trong Hình 5.32:\n• a) $+q, \\vec{v}\\rightarrow, \\vec{B}\\uparrow \\Rightarrow \\vec{F}$ đi RA (hình ghi đi vào, sai).\n• b) $-q, \\vec{v}\\leftarrow, \\vec{B}\\uparrow \\Rightarrow \\vec{v}\\times\\vec{B}$ đi vào, nhân $(-q) \\Rightarrow \\vec{F}$ đi RA (hình ghi đi vào, sai).\n• **c)** $-q, \\vec{v}\\leftarrow, \\vec{B}\\downarrow \\Rightarrow \\vec{v}\\times\\vec{B}$ đi ra, nhân $(-q) \\Rightarrow \\vec{F}$ **đi VÀO** (khớp hình vẽ ⇒ **Đúng**!).\n• d) $-q, \\vec{v}\\uparrow, \\vec{B}\\rightarrow \\Rightarrow \\vec{v}\\times\\vec{B}$ đi vào, nhân $(-q) \\Rightarrow \\vec{F}$ đi RA (sai).'
  },
  {
    id: '5.70', chapter: 5, page: 85, section: 'Điện tích chuyển động trong từ trường',
    figure: '5.33',
    text: 'Bắn điện tích $q$ vào từ trường đều với vận tốc $\\vec{v}$ theo hướng vuông góc với đường sức từ như mô tả trong hình 5.33. Hình nào mô tả đúng chiều của lực Lorentz tác dụng lên điện tích $q$?',
    options: { A: 'Hình a).', B: 'Hình b).', C: 'Hình c).', D: 'Hình d).' },
    bookKey: 'A', answer: 'A',
    solution: 'Tính $\\vec{F} = q(\\vec{v}\\times\\vec{B})$ cho Hình 5.33:\n• **a)** $-q, \\vec{v}\\rightarrow, \\vec{B}\\uparrow \\Rightarrow \\vec{v}\\times\\vec{B}$ đi ra, nhân $(-q) \\Rightarrow \\vec{F}$ **đi VÀO** (khớp hình vẽ ⇒ **Đúng**!).\n• b) $+q, \\vec{v}\\leftarrow, \\vec{B}\\uparrow \\Rightarrow \\vec{F}$ đi vào (hình ghi đi ra, sai).\n• c) $-q, \\vec{v}\\leftarrow, \\vec{B}\\downarrow \\Rightarrow \\vec{F}$ đi vào (hình ghi đi ra, sai).\n• d) $+q, \\vec{v}\\uparrow, \\vec{B}\\leftarrow \\Rightarrow \\vec{F}$ đi ra (hình ghi đi vào, sai).'
  },
  {
    id: '5.71', chapter: 5, page: 85, section: 'Điện tích chuyển động trong từ trường',
    text: 'Một electron bay vào từ trường đều theo hướng vuông góc với các đường sức từ. Biết cường độ từ trường là $10\\text{ A/m}$ và vận tốc của electron là $4\\cdot 10^3\\text{ m/s}$. Lực Lorentz tác dụng lên electron là',
    options: {
      A: '$8,0\\cdot 10^{-21}\\text{ N}$.',
      B: '$4,0\\cdot 10^{-21}\\text{ N}$.',
      C: '$6,9\\cdot 10^{-21}\\text{ N}$.',
      D: '$3,2\\cdot 10^{-15}\\text{ N}$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Cảm ứng từ trong không khí: $B = \\mu_0 H = 4\\pi\\cdot 10^{-7}\\cdot 10 = 4\\pi\\cdot 10^{-6}\\text{ T}$.\nLực Lorentz tác dụng lên electron ($|q| = 1,6\\cdot 10^{-19}\\text{ C}$, $\\sin 90^\\circ = 1$):\n$$F = |q|vB = (1,6\\cdot 10^{-19})(4\\cdot 10^3)(4\\pi\\cdot 10^{-6}) \\approx 8,04\\cdot 10^{-21} \\approx 8,0\\cdot 10^{-21}\\text{ N}$$'
  },
  {
    id: '5.72', chapter: 5, page: 86, section: 'Điện tích chuyển động trong từ trường',
    text: 'Một electron trong đèn hình tivi chuyển động với vận tốc $v = 7,2\\cdot 10^6\\text{ m/s}$ trong từ trường đều có $B = 83\\text{ mT}$. Hãy xác định trị số lực từ mạnh nhất mà từ trường có thể tác dụng lên electron.',
    options: {
      A: '$7,65\\cdot 10^{-14}\\text{ N}$.',
      B: '$9,56\\cdot 10^{-14}\\text{ N}$.',
      C: '$8,54\\cdot 10^{-14}\\text{ N}$.',
      D: '$12,26\\cdot 10^{-14}\\text{ N}$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Lực từ đạt cực đại khi $\\vec{v} \\perp \\vec{B}$ ($\\sin\\alpha = 1$):\n$$F_{\\max} = |e|vB = (1,6\\cdot 10^{-19})(7,2\\cdot 10^6)(83\\cdot 10^{-3}) \\approx 9,56\\cdot 10^{-14}\\text{ N}$$'
  },
  {
    id: '5.73', chapter: 5, page: 86, section: 'Điện tích chuyển động trong từ trường',
    text: 'Bắn đồng thời một hạt proton và một hạt electron vào từ trường đều, theo hướng vuông góc với các đường sức từ với cùng một vectơ vận tốc đầu. Bỏ qua ảnh hưởng của trọng lực. Phát biểu nào sau đây là **sai**?',
    options: {
      A: 'Quỹ đạo của chúng là những đường tròn nằm trong mặt phẳng vuông góc với các đường sức từ.',
      B: 'Bán kính quỹ đạo của proton lớn hơn của electron.',
      C: 'Chu kỳ chuyển động của proton và electron bằng nhau.',
      D: 'Tốc độ của chúng luôn bằng nhau.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Chu kỳ quay $T = \\frac{2\\pi m}{|q|B}$ tỉ lệ thuận với khối lượng $m$. Vì $|q_p| = |q_e|$ nhưng $m_p \\approx 1836\\,m_e \\gg m_e$ nên $T_p \\gg T_e$ (và $R_p \\gg R_e$). Do đó phát biểu **C sai**.'
  },
  {
    id: '5.74', chapter: 5, page: 86, section: 'Điện tích chuyển động trong từ trường',
    text: 'Bắn đồng thời 2 hạt proton vào từ trường đều, theo hướng vuông góc với các đường sức từ, với các tốc độ đầu khác nhau. Bỏ qua ảnh hưởng của trọng lực. Phát biểu nào sau đây là đúng?',
    options: {
      A: 'Chúng có cùng bán kính quỹ đạo tròn.',
      B: 'Hạt có tốc độ đầu lớn hơn thì quay được nhiều vòng hơn.',
      C: 'Chu kỳ chuyển động của chúng bằng nhau.',
      D: 'Động năng của chúng bằng nhau.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Chu kỳ quay $T = \\frac{2\\pi m}{|q|B}$ hoàn toàn KHÔNG phụ thuộc vào vận tốc đầu $v$. Hai hạt đều là proton (cùng $m, q$) trong cùng từ trường $B$ ⇒ **chu kỳ chuyển động của chúng bằng nhau**.'
  },
  {
    id: '5.75', chapter: 5, page: 86, section: 'Điện tích chuyển động trong từ trường',
    text: 'Bắn một chùm hạt proton và electron vào trong từ trường đều với cùng một vận tốc đầu, theo phương vuông góc với các đường sức từ. Phát biểu nào sau đây là đúng?',
    options: {
      A: 'Các electron quay ngược chiều với các proton.',
      B: 'Các electron có cùng chu kì quay với các proton.',
      C: 'Bán kính quỹ đạo của các proton nhỏ hơn của các electron.',
      D: 'Gia tốc tiếp tuyến của các proton và các electron đều khác không.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Proton ($q > 0$) và electron ($q < 0$) mang điện tích trái dấu nên lực Lorentz hướng tâm ngược chiều nhau ⇒ **các electron quay ngược chiều với các proton** (A đúng; B sai vì $m_p \\ne m_e$; C sai vì $R_p > R_e$; D sai vì chuyển động tròn đều có $a_t = 0$).'
  },
  {
    id: '5.76', chapter: 5, page: 87, section: 'Điện tích chuyển động trong từ trường',
    figure: '5.34',
    text: 'Bắn điện tích $q$ vào trong từ trường đều theo hướng vuông góc với đường sức. Quỹ đạo của nó là đường tròn như mô tả trong hình 5.34. Hình đúng là',
    options: { A: 'Hình d).', B: 'Hình c).', C: 'Hình b).', D: 'Hình a).' },
    bookKey: 'B', answer: 'B',
    solution: 'Lực Lorentz $\\vec{F} = q(\\vec{v}\\times\\vec{B})$ phải là lực hướng tâm (hướng về TÂM của đường tròn nét đứt):\n• a) $+q, \\vec{v}\\downarrow, \\vec{B}$ vào $\\Rightarrow \\vec{F}\\rightarrow$ (hướng ra ngoài tâm, sai).\n• b) $-q, \\vec{v}\\rightarrow, \\vec{B}$ ra $\\Rightarrow \\vec{F}\\uparrow$ (hướng ra ngoài tâm, sai).\n• **c)** $-q, \\vec{v}\\leftarrow, \\vec{B}$ ra $\\Rightarrow \\vec{v}\\times\\vec{B}\\uparrow$, nhân $(-q) \\Rightarrow \\vec{F}\\downarrow$ (hướng đúng vào TÂM đường tròn ⇒ **Đúng**!).\n• d) $+q, \\vec{v}\\rightarrow, \\vec{B}$ vào $\\Rightarrow \\vec{F}\\uparrow$ (hướng ra ngoài tâm, sai).'
  },
  {
    id: '5.77', chapter: 5, page: 87, section: 'Điện tích chuyển động trong từ trường',
    figure: '5.35',
    text: 'Bắn một chùm hạt mang điện có điện tích cùng độ lớn vào trong từ trường đều với cùng một vận tốc đầu, chúng vạch ra các quỹ đạo (1), (2), (3) như trong hình 5.35. Nhận xét nào sau đây là đúng về điện tích, khối lượng của các hạt?',
    options: {
      A: 'Hạt (1) có điện tích dương, hạt (2) và (3) có điện tích âm, khối lượng của hạt (2) lớn hơn hạt (3).',
      B: 'Hạt (1) có điện tích dương, hạt (2) và (3) có điện tích âm, khối lượng của hạt (3) lớn hơn hạt (2).',
      C: 'Hạt (1) có điện tích âm, hạt (2) và (3) có điện tích dương, khối lượng của hạt (2) lớn hơn hạt (3).',
      D: 'Hạt (1) có điện tích âm, hạt (2) và (3) có điện tích dương, khối lượng của hạt (3) lớn hơn hạt (2).'
    },
    bookKey: 'C', answer: 'C',
    solution: '• Chùm hạt bay sang phải ($\\vec{v}\\rightarrow$) vào từ trường $\\vec{B}$ hướng RA ($\\odot$). Ta có $\\vec{v}\\times\\vec{B}$ hướng XUỐNG DƯỚI ⇒ hạt tích điện DƯƠNG bị lệch xuống dưới (quỹ đạo (2) và (3)), còn hạt tích điện ÂM bị lệch lên trên (quỹ đạo (1)).\n• Bán kính quỹ đạo $R = \\frac{mv}{|q|B} \\propto m$. Quỹ đạo (2) ít cong hơn (bán kính lớn hơn) quỹ đạo (3) ⇒ $m_2 > m_3$.\nVậy chọn **C**.'
  },
  {
    id: '5.78', chapter: 5, page: 87, section: 'Điện tích chuyển động trong từ trường',
    context: 'Một electron ($m = 9,1\\cdot 10^{-31}\\text{ kg}$) bay vào từ trường đều $B = 10^{-5}\\text{ T}$, với vận tốc $1,6\\cdot 10^6\\text{ m/s}$ theo hướng vuông góc với đường sức từ. Trả lời câu 5.78 – 5.79.',
    text: 'Bán kính quỹ đạo của electron là',
    options: { A: '$91\\text{ cm}$.', B: '$91\\text{ m}$.', C: '$2,9\\text{ m}$.', D: '$29\\text{ cm}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Áp dụng công thức bán kính quỹ đạo tròn:\n$$R = \\frac{mv}{|e|B} = \\frac{9,1\\cdot 10^{-31}\\cdot 1,6\\cdot 10^6}{1,6\\cdot 10^{-19}\\cdot 10^{-5}} = 0,91\\text{ m} = 91\\text{ cm}$$'
  },
  {
    id: '5.79', chapter: 5, page: 88, section: 'Điện tích chuyển động trong từ trường',
    context: 'Một electron ($m = 9,1\\cdot 10^{-31}\\text{ kg}$) bay vào từ trường đều $B = 10^{-5}\\text{ T}$, với vận tốc $1,6\\cdot 10^6\\text{ m/s}$ theo hướng vuông góc với đường sức từ. Trả lời câu 5.78 – 5.79.',
    text: 'Chu kỳ quay của electron là',
    options: { A: '$6,6\\text{ }\\mu\\text{s}$.', B: '$7,1\\text{ }\\mu\\text{s}$.', C: '$3,6\\text{ }\\mu\\text{s}$.', D: '$91\\text{ }\\mu\\text{s}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Chu kỳ quay của electron:\n$$T = \\frac{2\\pi m}{|e|B} = \\frac{2\\pi\\cdot 9,1\\cdot 10^{-31}}{1,6\\cdot 10^{-19}\\cdot 10^{-5}} \\approx 3,57\\cdot 10^{-6}\\text{ s} \\approx 3,6\\text{ }\\mu\\text{s}$$'
  },
  {
    id: '5.80', chapter: 5, page: 88, section: 'Điện tích chuyển động trong từ trường',
    context: 'Một proton ($m = 1,67\\cdot 10^{-27}\\text{ kg}$) bay vào từ trường đều $B = 10^{-4}\\text{ T}$, theo hướng vuông góc với đường sức từ. Trả lời câu 5.80 – 5.81.',
    text: 'Chu kỳ quay của proton là',
    options: { A: '$3,6\\cdot 10^{-7}\\text{ s}$.', B: '$6,6\\cdot 10^{-4}\\text{ s}$.', C: '$3,3\\cdot 10^{-4}\\text{ s}$.', D: '$1,8\\cdot 10^{-7}\\text{ s}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Chu kỳ quay của proton ($|q| = 1,6\\cdot 10^{-19}\\text{ C}$):\n$$T = \\frac{2\\pi m}{|q|B} = \\frac{2\\pi\\cdot 1,67\\cdot 10^{-27}}{1,6\\cdot 10^{-19}\\cdot 10^{-4}} \\approx 6,56\\cdot 10^{-4} \\approx 6,6\\cdot 10^{-4}\\text{ s}$$'
  },
  {
    id: '5.81', chapter: 5, page: 88, section: 'Điện tích chuyển động trong từ trường',
    context: 'Một proton ($m = 1,67\\cdot 10^{-27}\\text{ kg}$) bay vào từ trường đều $B = 10^{-4}\\text{ T}$, theo hướng vuông góc với đường sức từ. Trả lời câu 5.80 – 5.81.',
    text: 'Số vòng quay của proton trong một giây là',
    options: { A: '$655\\text{ vòng}$.', B: '$1530\\text{ vòng}$.', C: '$486\\text{ vòng}$.', D: '$4800\\text{ vòng}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Số vòng quay trong 1 giây chính là tần số $f = \\frac{1}{T}$:\n$$f = \\frac{1}{6,558\\cdot 10^{-4}} \\approx 1525 \\approx 1530\\text{ vòng/giây}$$'
  },
  {
    id: '5.82', chapter: 5, page: 88, section: 'Điện tích chuyển động trong từ trường',
    figure: '5.36',
    text: 'Thanh kim loại chuyển động với vận tốc $\\vec{v}$ theo hướng vuông góc với đường sức từ như mô tả trong hình 5.36. Hai đầu thanh kim loại xuất hiện các điện tích trái dấu. Hình nào đúng?',
    options: { A: 'Hình a).', B: 'Hình b).', C: 'Hình c).', D: 'Hình d).' },
    bookKey: 'B', answer: 'B',
    solution: 'Các electron tự do ($q < 0$) trong thanh chịu lực Lorentz $\\vec{F}_e = (-e)(\\vec{v}\\times\\vec{B})$ sẽ dồn về đầu nhiễm điện âm $(-)$, đầu còn lại nhiễm điện dương $(+)$ (cùng hướng $\\vec{v}\\times\\vec{B}$):\n• a) $\\vec{v}\\rightarrow, \\vec{B}$ ra $\\Rightarrow \\vec{v}\\times\\vec{B}\\downarrow$ (đầu dưới $+$, đầu trên $-$ ⇒ hình a sai).\n• **b)** $\\vec{v}\\rightarrow, \\vec{B}$ ra $\\Rightarrow$ đầu dưới $+$, đầu trên $-$ (**khớp hình b ⇒ Đúng**!).\n• c) $\\vec{v}\\downarrow, \\vec{B}$ vào $\\Rightarrow \\vec{v}\\times\\vec{B}\\rightarrow$ (đầu phải $+$, đầu trái $-$ ⇒ hình c sai).\n• d) $\\vec{v}\\leftarrow, \\vec{B}$ vào $\\Rightarrow \\vec{v}\\times\\vec{B}\\downarrow$ (đầu dưới $+$, đầu trên $-$ ⇒ hình d sai).'
  }
];
