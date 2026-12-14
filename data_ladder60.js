/**
 * IUH Vật Lý Đại Cương — Đề Thi 60 Câu Phân Tầng Từ Dễ Đến Khó (LT.01–LT.60)
 * Tổng hợp chuẩn form từ 40 câu trọng tâm 3 video & 5 đề CKTH1–CKTH5 chính thức.
 * 4 Mức độ (15 câu/mức · 20 Ch.III + 20 Ch.IV + 20 Ch.V) · Kiểm chứng Python 100%.
 */
window.SBT_LADDER60_TIERS = [
  {
    "tier": 1,
    "name": "Mức 1 · Cơ bản",
    "range": "Câu 1–15",
    "desc": "Nhận biết khái niệm & thay công thức trực tiếp",
    "color": "tier1"
  },
  {
    "tier": 2,
    "name": "Mức 2 · Trung bình",
    "range": "Câu 16–30",
    "desc": "Thông hiểu & tính toán 1–2 bước chuẩn đề CKTH",
    "color": "tier2"
  },
  {
    "tier": 3,
    "name": "Mức 3 · Khá – Giỏi",
    "range": "Câu 31–45",
    "desc": "Vận dụng hình vẽ, mạch phức hợp & bẫy thường gặp",
    "color": "tier3"
  },
  {
    "tier": 4,
    "name": "Mức 4 · Rất khó (9–10đ)",
    "range": "Câu 46–60",
    "desc": "Vận dụng cao, bài toán ngược & tổng hợp nâng cao IUH",
    "color": "tier4"
  }
];
window.SBT_LADDER60 = [
  {
    "id": "LT.01",
    "ladderNum": 1,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 3,
    "section": "Phân bố điện tích liên tục",
    "sourceForm": "Form CKTH2.01",
    "text": "Một đoạn dây thẳng tích điện đều với tổng điện tích $18\\text{ nC}$ và mật độ điện tích dài $60\\text{ nC/m}$. Chiều dài của đoạn dây này bằng",
    "options": {
      "A": "$30\\text{ cm}$.",
      "B": "$3,0\\text{ m}$.",
      "C": "$45\\text{ cm}$.",
      "D": "$18\\text{ cm}$."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "Chiều dài đoạn dây thẳng tích điện đều:\n$$\\ell = \\frac{Q}{\\lambda} = \\frac{18\\text{ nC}}{60\\text{ nC/m}} = 0,30\\text{ m} = 30\\text{ cm}$$"
  },
  {
    "id": "LT.02",
    "ladderNum": 2,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 3,
    "section": "Phân bố điện tích liên tục",
    "sourceForm": "Form CKTH3.05",
    "text": "Một tấm phẳng hình chữ nhật kích thước $8\\text{ cm} \\times 9\\text{ cm}$, tích điện đều với tổng điện tích $3,6\\,\\mu\\text{C}$. Mật độ điện tích mặt của tấm phẳng là",
    "options": {
      "A": "$2,5\\cdot 10^{-4}\\text{ C/m}^2$.",
      "B": "$5,0\\cdot 10^{-4}\\text{ C/m}^2$.",
      "C": "$7,2\\cdot 10^{-4}\\text{ C/m}^2$.",
      "D": "$4,0\\cdot 10^{-4}\\text{ C/m}^2$."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "Diện tích tấm phẳng: $S = 0,08\\cdot 0,09 = 7,2\\cdot 10^{-3}\\text{ m}^2$.\nMật độ điện tích mặt:\n$$\\sigma = \\frac{Q}{S} = \\frac{3,6\\cdot 10^{-6}}{7,2\\cdot 10^{-3}} = 5,0\\cdot 10^{-4}\\text{ C/m}^2$$"
  },
  {
    "id": "LT.03",
    "ladderNum": 3,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 3,
    "section": "Định lý Gauss & Điện thông",
    "sourceForm": "Form CKTH1.25 · Video Ch.3",
    "text": "Trên bề mặt Trái Đất tồn tại điện trường đều hướng thẳng đứng từ trên xuống với cường độ $15\\cdot 10^3\\text{ V/m}$. Một tấm bảng phẳng nằm ngang kích thước $4\\text{ m} \\times 2,5\\text{ m}$. Độ lớn điện thông gửi qua tấm bảng là",
    "options": {
      "A": "$300\\text{ kV}\\cdot\\text{m}$.",
      "B": "$100\\text{ kV}\\cdot\\text{m}$.",
      "C": "$60\\text{ kV}\\cdot\\text{m}$.",
      "D": "$150\\text{ kV}\\cdot\\text{m}$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "Điện trường vuông góc với mặt phẳng ngang ($\\alpha = 0°$, $\\cos 0° = 1$), diện tích $S = 4\\cdot 2,5 = 10\\text{ m}^2$:\n$$\\Phi_E = E\\cdot S = 15\\cdot 10^3 \\cdot 10 = 150\\text{ kV}\\cdot\\text{m}$$"
  },
  {
    "id": "LT.04",
    "ladderNum": 4,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 3,
    "section": "Điện thế & Hiệu điện thế",
    "sourceForm": "Form CKTH1.17 · Video Ch.3",
    "text": "Chọn gốc điện thế ở vô cùng. Một vòng dây tròn bán kính $5\\text{ cm}$ đặt trong không khí, tích điện đều $Q = -45\\text{ nC}$. Điện thế tại tâm vòng dây bằng",
    "options": {
      "A": "$+8,1\\text{ kV}$.",
      "B": "$-4,5\\text{ kV}$.",
      "C": "$-8,1\\text{ kV}$.",
      "D": "$0\\text{ V}$."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Mọi phần tử trên vòng dây đều cách tâm một đoạn $R = 5\\text{ cm} = 0,05\\text{ m}$:\n$$V_O = \\frac{kQ}{R} = \\frac{9\\cdot 10^9\\cdot (-45\\cdot 10^{-9})}{0,05} = -8100\\text{ V} = -8,1\\text{ kV}$$"
  },
  {
    "id": "LT.05",
    "ladderNum": 5,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 3,
    "section": "Định lý Gauss & Điện thông",
    "sourceForm": "Form CKTH3.22 · Video Ch.3",
    "text": "Một mặt cầu kín $(S)$ bao quanh một điện tích điểm $q$ trong không khí. Nếu giữ nguyên $q$ và tăng bán kính mặt cầu lên $3$ lần thì điện thông gửi qua $(S)$ sẽ",
    "options": {
      "A": "tăng $3$ lần.",
      "B": "không thay đổi.",
      "C": "giảm $9$ lần.",
      "D": "tăng $9$ lần."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "Theo định lý Gauss: $\\Phi_E = \\frac{q}{\\varepsilon_0}$ chỉ phụ thuộc điện tích nằm trong mặt kín, **không phụ thuộc** kích thước hay bán kính mặt cầu ⇒ điện thông **không thay đổi**."
  },
  {
    "id": "LT.06",
    "ladderNum": 6,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 4,
    "section": "Dòng điện, Công & Công suất điện",
    "sourceForm": "Form CKTH1.07",
    "text": "Một ắc-quy đã sạc đầy có dung lượng $24\\text{ Ah}$, phóng điện qua tải với cường độ dòng điện không đổi $I = 1,2\\text{ A}$. Sau bao lâu thì ắc-quy cạn điện?",
    "options": {
      "A": "$12\\text{ giờ}$.",
      "B": "$28,8\\text{ giờ}$.",
      "C": "$24\\text{ giờ}$.",
      "D": "$20\\text{ giờ}$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "Thời gian phóng điện với dòng không đổi:\n$$t = \\frac{Q}{I} = \\frac{24\\text{ Ah}}{1,2\\text{ A}} = 20\\text{ giờ}$$"
  },
  {
    "id": "LT.07",
    "ladderNum": 7,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 4,
    "section": "Dòng điện, Công & Công suất điện",
    "sourceForm": "Form CKTH4.25 · CKTH5.15",
    "text": "Một pin dự phòng dung lượng $7200\\text{ mAh}$ cạn hoàn toàn được sạc đầy sau đúng $3\\text{ giờ}$. Cường độ dòng điện nạp trung bình là",
    "options": {
      "A": "$2,4\\text{ A}$.",
      "B": "$1,8\\text{ A}$.",
      "C": "$3,6\\text{ A}$.",
      "D": "$7,2\\text{ A}$."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "Đổi $Q = 7200\\text{ mAh} = 7,2\\text{ Ah}$. Dòng nạp trung bình:\n$$I = \\frac{Q}{t} = \\frac{7,2\\text{ Ah}}{3\\text{ h}} = 2,4\\text{ A}$$"
  },
  {
    "id": "LT.08",
    "ladderNum": 8,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 4,
    "section": "Định luật Ohm toàn mạch",
    "sourceForm": "Form CKTH3.16 · Video Ch.4",
    "text": "Một nguồn điện có suất điện động $E = 24\\text{ V}$ có thể cung cấp dòng điện lớn nhất (khi ngắn mạch) là $I_{\\max} = 6\\text{ A}$. Điện trở trong của nguồn bằng",
    "options": {
      "A": "$2,0\\,\\Omega$.",
      "B": "$6,0\\,\\Omega$.",
      "C": "$4,0\\,\\Omega$.",
      "D": "$0,25\\,\\Omega$."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Khi ngắn mạch ($R_{\\text{ngoài}} = 0$): $I_{\\max} = \\frac{E}{r} \\Rightarrow r = \\frac{24}{6} = 4,0\\,\\Omega$."
  },
  {
    "id": "LT.09",
    "ladderNum": 9,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 4,
    "section": "Dòng điện, Công & Công suất điện",
    "sourceForm": "Form CKTH2.06 · CKTH5.14",
    "text": "Một hộ gia đình sử dụng mạng điện $220\\text{ V}$ với dòng điện trung bình $5\\text{ A}$, mỗi ngày dùng $8\\text{ giờ}$. Điện năng tiêu thụ trong $30\\text{ ngày}$ là",
    "options": {
      "A": "$88,0\\text{ kWh}$.",
      "B": "$176,0\\text{ kWh}$.",
      "C": "$330,0\\text{ kWh}$.",
      "D": "$264,0\\text{ kWh}$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "Công suất trung bình: $P = UI = 220\\cdot 5 = 1100\\text{ W} = 1,1\\text{ kW}$.\nĐiện năng trong 30 ngày:\n$$A = P\\cdot t = 1,1\\cdot 8\\cdot 30 = 264,0\\text{ kWh}$$"
  },
  {
    "id": "LT.10",
    "ladderNum": 10,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 4,
    "section": "Dòng điện, Công & Công suất điện",
    "sourceForm": "Form CKTH1.21",
    "text": "Trong gia đình có bóng đèn ($220\\text{ V} - 110\\text{ W}$) và ấm siêu tốc ($220\\text{ V} - 880\\text{ W}$) cùng hoạt động bình thường. So sánh cường độ dòng $I_1$ qua đèn và $I_2$ qua ấm:",
    "options": {
      "A": "$I_2 = 4I_1$.",
      "B": "$I_2 = 8I_1$.",
      "C": "$I_1 = 8I_2$.",
      "D": "$I_2 = 2I_1$."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "Cùng hiệu điện thế định mức $U = 220\\text{ V}$ nên $I = \\frac{P}{U}$ tỉ lệ thuận với công suất:\n$$\\frac{I_2}{I_1} = \\frac{P_2}{P_1} = \\frac{880}{110} = 8 \\Rightarrow I_2 = 8I_1$$"
  },
  {
    "id": "LT.11",
    "ladderNum": 11,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 5,
    "section": "Từ trường của dòng điện thẳng",
    "sourceForm": "Form CKTH1.10 · Video Ch.5",
    "text": "Một dòng điện thẳng rất dài cường độ $I = 10\\text{ A}$ đặt trong không khí. Điểm có cường độ từ trường $H = 8,0\\text{ A/m}$ nằm cách dây dẫn một đoạn",
    "options": {
      "A": "$20\\text{ cm}$.",
      "B": "$10\\text{ cm}$.",
      "C": "$40\\text{ cm}$.",
      "D": "$8,0\\text{ cm}$."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "Cường độ từ trường của dòng thẳng dài vô hạn:\n$$H = \\frac{I}{2\\pi r} \\Rightarrow r = \\frac{10}{2\\pi\\cdot 8,0} \\approx 0,199\\text{ m} \\approx 20\\text{ cm}$$"
  },
  {
    "id": "LT.12",
    "ladderNum": 12,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 5,
    "section": "Từ thông & Định lý Gauss cho từ trường",
    "sourceForm": "Form CKTH3.12 · Video Ch.5",
    "text": "Một khung dây phẳng gồm $300\\text{ vòng}$, diện tích mỗi vòng $400\\text{ cm}^2$, đặt **song song** với các đường sức của từ trường đều $B = 1,5\\text{ T}$. Từ thông xuyên qua khung dây bằng",
    "options": {
      "A": "$18\\text{ Wb}$.",
      "B": "$9,0\\text{ Wb}$.",
      "C": "$0\\text{ Wb}$.",
      "D": "$1,8\\text{ Wb}$."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Khung dây đặt song song với đường sức từ ⇒ pháp tuyến $\\vec{n} \\perp \\vec{B}$ ($\\alpha = 90°$, $\\cos 90° = 0$):\n$$\\Phi_m = NBS\\cos 90° = 0\\text{ Wb}$$"
  },
  {
    "id": "LT.13",
    "ladderNum": 13,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 5,
    "section": "Lực Lorentz",
    "sourceForm": "Form CKTH5.19",
    "text": "Một electron bay vuông góc với các đường sức của từ trường đều trong không khí có cường độ $H = 20\\text{ A/m}$ với vận tốc $v = 5\\cdot 10^3\\text{ m/s}$. Độ lớn lực Lorentz tác dụng lên electron là",
    "options": {
      "A": "$10\\cdot 10^{-21}\\text{ N}$.",
      "B": "$20\\cdot 10^{-21}\\text{ N}$.",
      "C": "$40\\cdot 10^{-21}\\text{ N}$.",
      "D": "$4,0\\cdot 10^{-21}\\text{ N}$."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "Cảm ứng từ trong không khí: $B = \\mu_0 H = 4\\pi\\cdot 10^{-7}\\cdot 20 \\approx 2,513\\cdot 10^{-5}\\text{ T}$.\nĐộ lớn lực Lorentz:\n$$F_L = |e|vB = 1,6\\cdot 10^{-19}\\cdot 5\\cdot 10^3\\cdot 2,513\\cdot 10^{-5} \\approx 20,1\\cdot 10^{-21}\\text{ N} \\approx 20\\cdot 10^{-21}\\text{ N}$$"
  },
  {
    "id": "LT.14",
    "ladderNum": 14,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 5,
    "section": "Bản chất từ trường & Ống dây Toroid",
    "sourceForm": "Form CKTH1.22 · CKTH2.22",
    "text": "Một ống dây hình xuyến (toroid) đang đặt trong không khí với dòng điện $I$ không đổi. Nếu đưa vào trong ống dây một lõi sắt từ có độ từ thẩm $\\mu$ thì cảm ứng từ $B$ trong lòng ống dây",
    "options": {
      "A": "giảm đi $\\mu$ lần.",
      "B": "không thay đổi.",
      "C": "tăng lên $\\mu^2$ lần.",
      "D": "tăng lên $\\mu$ lần."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "Cảm ứng từ trong lòng ống dây hình xuyến: $B = \\mu\\mu_0 n I = \\mu B_0$. Khi đưa lõi độ từ thẩm $\\mu$ vào, $B$ **tăng lên $\\mu$ lần** (còn cường độ từ trường $H = nI$ không đổi)."
  },
  {
    "id": "LT.15",
    "ladderNum": 15,
    "tier": 1,
    "tierLabel": "Mức 1 · Cơ bản",
    "chapter": 5,
    "section": "Lực Lorentz & Chuyển động hạt mang điện",
    "sourceForm": "Form CKTH1.03 · CKTH5.24",
    "text": "Bắn đồng thời hai hạt proton vào từ trường đều theo phương vuông góc với đường sức từ với hai tốc độ đầu khác nhau ($v_1 = 2v_2$). Bỏ qua trọng lực. Phát biểu nào sau đây **đúng**?",
    "options": {
      "A": "Hai hạt có chu kỳ chuyển động bằng nhau.",
      "B": "Hai hạt có cùng bán kính quỹ đạo tròn.",
      "C": "Hạt có tốc độ lớn hơn quay được nhiều vòng hơn trong cùng thời gian.",
      "D": "Động năng của hai hạt bằng nhau."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "Chu kỳ chuyển động tròn đều trong từ trường đều $T = \\frac{2\\pi m}{|q|B}$ **không phụ thuộc tốc độ đầu $v$**. Hai hạt cùng là proton nên chu kỳ chuyển động của chúng **bằng nhau**."
  },
  {
    "id": "LT.16",
    "ladderNum": 16,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 3,
    "section": "Phân bố điện tích liên tục",
    "sourceForm": "Form CKTH1.08",
    "text": "Một bán khuyên mảnh bán kính $R = 15\\text{ cm}$ tích điện đều với tổng điện tích $Q = 45\\text{ nC}$ như hình vẽ. Mật độ điện tích dài của bán khuyên bằng",
    "options": {
      "A": "$300\\text{ nC/m}$.",
      "B": "$47,7\\text{ nC/m}$.",
      "C": "$95,5\\text{ nC/m}$.",
      "D": "$191\\text{ nC/m}$."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Chiều dài nửa vòng tròn bán kính $R = 0,15\\text{ m}$ là $\\ell = \\pi R$.\nMật độ điện tích dài:\n$$\\lambda = \\frac{Q}{\\pi R} = \\frac{45\\text{ nC}}{\\pi\\cdot 0,15\\text{ m}} \\approx 95,5\\text{ nC/m}$$",
    "figure": "LT.01"
  },
  {
    "id": "LT.17",
    "ladderNum": 17,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 3,
    "section": "Điện trường của dây thẳng dài vô hạn",
    "sourceForm": "Form CKTH3.04 · CKTH5.17",
    "text": "Một sợi dây thẳng rất dài đặt trong không khí, tích điện đều với mật độ điện dài $\\lambda = -8\\text{ nC/m}$. Độ lớn cường độ điện trường tại điểm $M$ cách dây $16\\text{ cm}$ là",
    "options": {
      "A": "$450\\text{ V/m}$.",
      "B": "$540\\text{ V/m}$.",
      "C": "$1800\\text{ V/m}$.",
      "D": "$900\\text{ V/m}$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "Cường độ điện trường của dây thẳng dài vô hạn cách dây $r = 16\\text{ cm} = 0,16\\text{ m}$:\n$$E = \\frac{2k|\\lambda|}{r} = \\frac{2\\cdot 9\\cdot 10^9\\cdot 8\\cdot 10^{-9}}{0,16} = 900\\text{ V/m}$$"
  },
  {
    "id": "LT.18",
    "ladderNum": 18,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 3,
    "section": "Điện thế & Hiệu điện thế",
    "sourceForm": "Form CKTH2.25 · Video Ch.3",
    "text": "Một vòng dây tròn bán kính $R = 6\\text{ cm}$ đặt trong không khí, tích điện đều $Q = 4,5\\text{ nC}$. Chọn gốc điện thế ở vô cùng, điện thế tại điểm $M$ nằm trên trục vòng dây và cách tâm $O$ một đoạn $x = 8\\text{ cm}$ bằng",
    "options": {
      "A": "$405\\text{ V}$.",
      "B": "$506\\text{ V}$.",
      "C": "$675\\text{ V}$.",
      "D": "$270\\text{ V}$."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "Khoảng cách từ mọi điểm trên vòng dây tới $M$: $r = \\sqrt{R^2 + x^2} = \\sqrt{6^2 + 8^2} = 10\\text{ cm} = 0,10\\text{ m}$.\nĐiện thế tại $M$:\n$$V_M = \\frac{kQ}{r} = \\frac{9\\cdot 10^9\\cdot 4,5\\cdot 10^{-9}}{0,10} = 405\\text{ V}$$",
    "figure": "LT.02"
  },
  {
    "id": "LT.19",
    "ladderNum": 19,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 3,
    "section": "Điện trường của mặt phẳng vô hạn",
    "sourceForm": "Form CKTH2.24 · Video Ch.3",
    "text": "Một tấm kim loại phẳng rộng hình chữ nhật kích thước $5\\text{ m} \\times 16\\text{ m}$ tích điện đều $Q = 48\\,\\mu\\text{C}$. Coi tấm phẳng rộng vô hạn, độ lớn cảm ứng điện $D$ tại điểm $M$ cách tấm $4\\text{ cm}$ bằng",
    "options": {
      "A": "$0,6\\,\\mu\\text{C/m}^2$.",
      "B": "$0,3\\,\\mu\\text{C/m}^2$.",
      "C": "$1,2\\,\\mu\\text{C/m}^2$.",
      "D": "$0,15\\,\\mu\\text{C/m}^2$."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "Diện tích tấm: $S = 5\\cdot 16 = 80\\text{ m}^2 \\Rightarrow \\sigma = \\frac{48}{80} = 0,6\\,\\mu\\text{C/m}^2$.\nCảm ứng điện hai bên mặt phẳng rộng vô hạn:\n$$D = \\frac{\\sigma}{2} = \\frac{0,6}{2} = 0,3\\,\\mu\\text{C/m}^2$$"
  },
  {
    "id": "LT.20",
    "ladderNum": 20,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 3,
    "section": "Điện thế của quả cầu tích điện",
    "sourceForm": "Form CKTH1.09 · Video Ch.3",
    "text": "Một quả cầu đặc bán kính $R = 12\\text{ cm}$ tích điện đều đặt trong không khí. Chọn gốc điện thế ở vô cùng, điện thế tại điểm cách tâm $O$ một đoạn $3R$ là $1,5\\text{ V}$. Tổng điện tích của quả cầu bằng",
    "options": {
      "A": "$0,04\\text{ nC}$.",
      "B": "$0,02\\text{ nC}$.",
      "C": "$0,18\\text{ nC}$.",
      "D": "$0,06\\text{ nC}$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "Điểm xét ở ngoài quả cầu với $r = 3R = 36\\text{ cm} = 0,36\\text{ m}$:\n$$V = \\frac{kQ}{r} \\Rightarrow Q = \\frac{V\\cdot r}{k} = \\frac{1,5\\cdot 0,36}{9\\cdot 10^9} = 6\\cdot 10^{-11}\\text{ C} = 0,06\\text{ nC}$$"
  },
  {
    "id": "LT.21",
    "ladderNum": 21,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 4,
    "section": "Mật độ dòng điện & Dây chì",
    "sourceForm": "Form CKTH2.04 · Video Ch.4",
    "text": "Cầu chì sẽ đứt khi mật độ dòng điện đạt $J = 400\\text{ A/cm}^2$. Để bảo vệ động cơ có dòng giới hạn $I = 50,24\\text{ A}$, bán kính dây chì cần chọn là",
    "options": {
      "A": "$1,0\\text{ mm}$.",
      "B": "$4,0\\text{ mm}$.",
      "C": "$2,0\\text{ mm}$.",
      "D": "$1,6\\text{ mm}$."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Tiết diện dây chì cần dùng:\n$$S = \\frac{I}{J} = \\frac{50,24}{400} = 0,1256\\text{ cm}^2 = 12,56\\text{ mm}^2$$\nBán kính dây chì:\n$$r = \\sqrt{\\frac{S}{\\pi}} = \\sqrt{\\frac{12,56}{3,14}} = 2,0\\text{ mm}$$"
  },
  {
    "id": "LT.22",
    "ladderNum": 22,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 4,
    "section": "Điện trở & Định luật Ohm",
    "sourceForm": "Form CKTH3.18",
    "text": "Một cuộn dây kim loại dài $\\ell = 628\\text{ m}$ có điện trở suất $\\rho = 2,5\\cdot 10^{-8}\\,\\Omega\\cdot\\text{m}$ và bán kính tiết diện $r = 1,0\\text{ mm}$. Điện trở của cuộn dây bằng",
    "options": {
      "A": "$2,5\\,\\Omega$.",
      "B": "$5,0\\,\\Omega$.",
      "C": "$10\\,\\Omega$.",
      "D": "$1,25\\,\\Omega$."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "Tiết diện dây: $S = \\pi r^2 = 3,14\\cdot (10^{-3})^2 = 3,14\\cdot 10^{-6}\\text{ m}^2$.\nĐiện trở của cuộn dây:\n$$R = \\rho\\frac{\\ell}{S} = \\frac{2,5\\cdot 10^{-8}\\cdot 628}{3,14\\cdot 10^{-6}} = 5,0\\,\\Omega$$"
  },
  {
    "id": "LT.23",
    "ladderNum": 23,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 4,
    "section": "Định luật Ohm toàn mạch & Công suất",
    "sourceForm": "Form CKTH1.12 · CKTH5.07",
    "text": "Mắc một bóng đèn ghi ($12\\text{ V} - 12\\text{ W}$) vào hai cực của ắc-quy ($18\\text{ V} - 4\\,\\Omega$) thì bóng đèn sẽ",
    "options": {
      "A": "sáng quá mức bình thường.",
      "B": "sáng mờ hơn bình thường.",
      "C": "sáng bình thường.",
      "D": "không sáng."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "Điện trở và dòng định mức của đèn: $R_\\text{đ} = \\frac{12^2}{12} = 12\\,\\Omega$, $I_{\\text{đm}} = \\frac{12}{12} = 1,0\\text{ A}$.\nDòng thực tế qua đèn khi mắc vào ắc-quy:\n$$I = \\frac{E}{R_\\text{đ} + r} = \\frac{18}{12 + 4} = 1,125\\text{ A} > I_{\\text{đm}} = 1,0\\text{ A}$$\nVậy đèn **sáng quá mức bình thường**."
  },
  {
    "id": "LT.24",
    "ladderNum": 24,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 4,
    "section": "Định luật Ohm cho đoạn mạch chứa nguồn",
    "sourceForm": "Form CKTH2.09 · Video Ch.4",
    "text": "Xét đoạn mạch chứa nguồn như hình vẽ. Biết $E = 15\\text{ V}$, $r = 1,5\\,\\Omega$, dòng điện $I = 2,0\\text{ A}$ có chiều hướng từ $B$ sang $A$. Hiệu điện thế $U_{AB} = V_A - V_B$ bằng",
    "options": {
      "A": "$18\\text{ V}$.",
      "B": "$15\\text{ V}$.",
      "C": "$12\\text{ V}$.",
      "D": "$-12\\text{ V}$."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Cực dương ($+$) nằm về phía $A$ và dòng điện $I$ đi **ra khỏi cực dương** (từ $B$ sang $A$) ⇒ nguồn đang **phát điện**:\n$$U_{AB} = E - Ir = 15 - 2,0\\cdot 1,5 = 12\\text{ V}$$",
    "figure": "LT.03"
  },
  {
    "id": "LT.25",
    "ladderNum": 25,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 4,
    "section": "Định luật Kirchhoff 1",
    "sourceForm": "Form CKTH1.05 · CKTH5.08",
    "text": "Cho một phần mạch điện như hình vẽ với $I_1 = 3\\text{ A}$, $I_2 = 5\\text{ A}$, $I_4 = 9\\text{ A}$. Vận dụng định luật Kirchhoff 1 tại các nút, độ lớn và chiều của dòng $I_5$ là",
    "options": {
      "A": "$I_5 = 2\\text{ A}$, chiều vào $a$.",
      "B": "$I_5 = 7\\text{ A}$, chiều vào $a$.",
      "C": "$I_5 = 11\\text{ A}$, chiều ra từ $a$.",
      "D": "$I_5 = 7\\text{ A}$, chiều ra từ $a$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "• Tại nút $b$: $I_1 = 3\\text{ A}$ vào $b$, $I_2 = 5\\text{ A}$ ra khỏi $b$ ⇒ $I_3 = 5 - 3 = 2\\text{ A}$ đi **từ $a$ sang $b$**.\n• Tại nút $a$: $I_4 = 9\\text{ A}$ vào $a$, $I_3 = 2\\text{ A}$ ra khỏi $a$ ⇒ $I_5 = 9 - 2 = 7\\text{ A}$, chiều **ra từ $a$**.",
    "figure": "LT.04"
  },
  {
    "id": "LT.26",
    "ladderNum": 26,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 5,
    "section": "Từ trường của dòng điện tròn",
    "sourceForm": "Form CKTH3.13 · CKTH5.20",
    "text": "Một dây dẫn mảnh uốn thành cung tròn bán kính $R = 5\\text{ cm}$, góc ở tâm $120°$, có dòng điện $I = 12\\text{ A}$ chạy qua. Cường độ từ trường $H$ tại tâm $O$ của cung tròn là",
    "options": {
      "A": "$120\\text{ A/m}$.",
      "B": "$40\\text{ A/m}$.",
      "C": "$60\\text{ A/m}$.",
      "D": "$20\\text{ A/m}$."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "Cung $120°$ bằng $\\frac{120°}{360°} = \\frac{1}{3}$ vòng tròn bán kính $R = 0,05\\text{ m}$:\n$$H = \\frac{1}{3}\\cdot\\frac{I}{2R} = \\frac{1}{3}\\cdot\\frac{12}{2\\cdot 0,05} = 40\\text{ A/m}$$",
    "figure": "LT.05"
  },
  {
    "id": "LT.27",
    "ladderNum": 27,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 5,
    "section": "Từ trường của ống dây Solenoid",
    "sourceForm": "Form CKTH4.16 · Video Ch.5",
    "text": "Một ống dây thẳng (solenoid) đặt trong không khí dài $30\\text{ cm}$, quấn đều $1500\\text{ vòng}$ dây và cho dòng điện $I = 4,0\\text{ A}$ chạy qua. Cảm ứng từ trong lòng ống dây bằng",
    "options": {
      "A": "$25\\text{ mT}$.",
      "B": "$50\\text{ mT}$.",
      "C": "$12,6\\text{ mT}$.",
      "D": "$75\\text{ mT}$."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "Cảm ứng từ trong lòng solenoid dài $\\ell = 0,30\\text{ m}$:\n$$B = \\mu_0\\frac{N}{\\ell}I = 4\\pi\\cdot 10^{-7}\\cdot\\frac{1500}{0,30}\\cdot 4,0 \\approx 0,0251\\text{ T} \\approx 25\\text{ mT}$$"
  },
  {
    "id": "LT.28",
    "ladderNum": 28,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 5,
    "section": "Từ trường của dòng điện tròn",
    "sourceForm": "Form CKTH2.05",
    "text": "Tính cảm ứng từ do nửa vòng dây tròn bán kính $R = 4\\text{ cm}$ đặt trong không khí, có dòng điện $I = 16\\text{ A}$ chạy qua, gây ra tại tâm của vòng dây:",
    "options": {
      "A": "$6,3\\cdot 10^{-5}\\text{ T}$.",
      "B": "$3,1\\cdot 10^{-5}\\text{ T}$.",
      "C": "$25,1\\cdot 10^{-5}\\text{ T}$.",
      "D": "$12,6\\cdot 10^{-5}\\text{ T}$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "Cảm ứng từ tại tâm nửa vòng dây tròn ($R = 0,04\\text{ m}$):\n$$B = \\frac{1}{2}\\cdot\\frac{\\mu_0 I}{2R} = \\frac{4\\pi\\cdot 10^{-7}\\cdot 16}{4\\cdot 0,04} = 4\\pi\\cdot 10^{-5} \\approx 12,6\\cdot 10^{-5}\\text{ T}$$"
  },
  {
    "id": "LT.29",
    "ladderNum": 29,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 5,
    "section": "Mômen lực từ tác dụng lên khung dây",
    "sourceForm": "Form CKTH4.15 · CKTH5.04",
    "text": "Một khung dây chữ nhật kích thước $50\\text{ cm} \\times 20\\text{ cm}$ gồm $150\\text{ vòng}$, mang dòng $I = 4\\text{ A}$ đặt trong từ trường đều $B = 20\\text{ mT}$. Tại thời điểm **mặt phẳng khung dây** tạo với đường sức từ góc $60°$, mômen lực từ tác dụng lên khung bằng",
    "options": {
      "A": "$1,2\\text{ N}\\cdot\\text{m}$.",
      "B": "$1,04\\text{ N}\\cdot\\text{m}$.",
      "C": "$0,6\\text{ N}\\cdot\\text{m}$.",
      "D": "$0,3\\text{ N}\\cdot\\text{m}$."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Diện tích khung: $S = 0,50\\cdot 0,20 = 0,10\\text{ m}^2$.\nMặt phẳng khung tạo với $\\vec{B}$ góc $60°$ ⇒ vector pháp tuyến $\\vec{n}$ hợp với $\\vec{B}$ góc $\\theta = 90° - 60° = 30°$:\n$$M = NIBS\\sin 30° = 150\\cdot 4\\cdot (20\\cdot 10^{-3})\\cdot 0,10\\cdot 0,5 = 0,6\\text{ N}\\cdot\\text{m}$$",
    "figure": "LT.06"
  },
  {
    "id": "LT.30",
    "ladderNum": 30,
    "tier": 2,
    "tierLabel": "Mức 2 · Trung bình",
    "chapter": 5,
    "section": "Lực Lorentz & Bán kính quỹ đạo",
    "sourceForm": "Form CKTH3.23 · Video Ch.5",
    "text": "Một electron ($m = 9,1\\cdot 10^{-31}\\text{ kg}$) bay vuông góc vào từ trường đều trong không khí có $H = 15,92\\text{ A/m}$, vạch ra quỹ đạo tròn bán kính $R = 45,5\\text{ cm}$. Tốc độ của electron là",
    "options": {
      "A": "$8,0\\cdot 10^5\\text{ m/s}$.",
      "B": "$16\\cdot 10^5\\text{ m/s}$.",
      "C": "$32\\cdot 10^5\\text{ m/s}$.",
      "D": "$4,0\\cdot 10^5\\text{ m/s}$."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "Cảm ứng từ: $B = \\mu_0 H = 4\\pi\\cdot 10^{-7}\\cdot 15,92 \\approx 2,0\\cdot 10^{-5}\\text{ T}$.\nTừ $R = \\frac{mv}{eB}$:\n$$v = \\frac{eBR}{m} = \\frac{1,6\\cdot 10^{-19}\\cdot 2,0\\cdot 10^{-5}\\cdot 0,455}{9,1\\cdot 10^{-31}} = 16\\cdot 10^5\\text{ m/s}$$"
  },
  {
    "id": "LT.31",
    "ladderNum": 31,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 3,
    "section": "Phân bố điện tích khối",
    "sourceForm": "Form CKTH1.16",
    "text": "Một điện tích $Q = 16,76\\cdot 10^{-2}\\,\\mu\\text{C}$ phân bố đều trong thể tích một quả cầu đặc bán kính $R = 2,0\\text{ cm}$. Mật độ điện tích khối $\\rho$ của quả cầu bằng",
    "options": {
      "A": "$2,5\\cdot 10^{-3}\\text{ C/m}^3$.",
      "B": "$5,0\\cdot 10^{-3}\\text{ C/m}^3$.",
      "C": "$1,67\\cdot 10^{-3}\\text{ C/m}^3$.",
      "D": "$15,0\\cdot 10^{-3}\\text{ C/m}^3$."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "Đổi $Q = 16,76\\cdot 10^{-8}\\text{ C}$ và $R = 0,02\\text{ m}$. Thể tích quả cầu:\n$$V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi (0,02)^3 \\approx 3,351\\cdot 10^{-5}\\text{ m}^3$$\nMật độ điện tích khối:\n$$\\rho = \\frac{Q}{V} = \\frac{16,76\\cdot 10^{-8}}{3,351\\cdot 10^{-5}} \\approx 5,0\\cdot 10^{-3}\\text{ C/m}^3$$"
  },
  {
    "id": "LT.32",
    "ladderNum": 32,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 3,
    "section": "Điện trường trong chất điện môi",
    "sourceForm": "Form CKTH2.10 · CKTH4.17",
    "text": "Hình vẽ mô tả các đường truyền từ không khí xuyên qua một tấm điện môi đồng chất có hằng số điện môi $\\varepsilon$ (6 đường ngoài không khí, 2 đường bên trong tấm). Phát biểu nào sau đây **đúng**?",
    "options": {
      "A": "Đây là hệ đường sức điện trường và $\\varepsilon = 2$.",
      "B": "Đây là hệ đường cảm ứng điện và $\\varepsilon = 3$.",
      "C": "Đây là hệ đường sức điện trường và $\\varepsilon = 3$.",
      "D": "Đây là hệ đường cảm ứng điện và $\\varepsilon = 6$."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Các đường cảm ứng điện $\\vec{D}$ liên tục qua mặt phân cách điện môi (không bị giảm số đường), còn mật độ đường sức điện trường $\\vec{E}$ giảm đi $\\varepsilon$ lần trong điện môi.\nỞ hình có 6 đường ngoài không khí và chỉ còn 2 đường trong tấm ⇒ đây là **đường sức điện trường** với $\\varepsilon = \\frac{6}{2} = 3$.",
    "figure": "LT.07"
  },
  {
    "id": "LT.33",
    "ladderNum": 33,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 3,
    "section": "Đường sức điện trường",
    "sourceForm": "Form CKTH2.20 · CKTH3.08 · Video Ch.3",
    "text": "Hình vẽ biểu diễn đường sức điện trường của hệ hai điện tích điểm $q_1$ và $q_2$ (8 đường đi vào $q_1$, 24 đường đi ra từ $q_2$). Tỉ số $\\frac{q_2}{q_1}$ bằng",
    "options": {
      "A": "$-3$.",
      "B": "$-\\frac{1}{3}$.",
      "C": "$+3$.",
      "D": "$-4$."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "Số đường sức tỉ lệ với độ lớn điện tích; đường sức đi vào điện tích âm ($q_1 < 0$) và đi ra từ điện tích dương ($q_2 > 0$):\n$$\\frac{q_2}{q_1} = -\\frac{24}{8} = -3$$",
    "figure": "LT.08"
  },
  {
    "id": "LT.34",
    "ladderNum": 34,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 3,
    "section": "Điện trường trong chất điện môi",
    "sourceForm": "Form CKTH4.06 · Video Ch.3",
    "text": "Một mặt phẳng vô hạn tích điện đều mật độ $\\sigma = 53,1\\cdot 10^{-10}\\text{ C/m}^2$ được nhúng hoàn toàn trong dầu điện môi có hằng số $\\varepsilon = 2$. Lấy $\\varepsilon_0 = 8,85\\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$. Cường độ điện trường tại điểm cách mặt phẳng $25\\text{ cm}$ là",
    "options": {
      "A": "$300\\text{ V/m}$.",
      "B": "$75\\text{ V/m}$.",
      "C": "$600\\text{ V/m}$.",
      "D": "$150\\text{ V/m}$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "Cường độ điện trường của mặt phẳng vô hạn trong môi trường điện môi $\\varepsilon$ (không phụ thuộc khoảng cách):\n$$E = \\frac{\\sigma}{2\\varepsilon\\varepsilon_0} = \\frac{53,1\\cdot 10^{-10}}{2\\cdot 2\\cdot 8,85\\cdot 10^{-12}} = 150\\text{ V/m}$$"
  },
  {
    "id": "LT.35",
    "ladderNum": 35,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 3,
    "section": "Điện thế & Mặt đẳng thế",
    "sourceForm": "Form CKTH1.11 · CKTH3.07",
    "text": "Một tấm kim loại phẳng $(P)$ rất rộng tích điện đều **dương ($Q > 0$)** như hình vẽ, trong đó $A$ và $B$ cách $(P)$ cùng khoảng $d_1$, còn $C$ cách $(P)$ khoảng $d_2 > d_1$. So sánh cường độ điện trường và điện thế tại $A, B, C$:",
    "options": {
      "A": "$E_A = E_B > E_C$ và $V_A = V_B > V_C$.",
      "B": "$E_A = E_B = E_C$ và $V_A = V_B < V_C$.",
      "C": "$E_A = E_B = E_C$ và $V_A = V_B > V_C$.",
      "D": "$E_A = E_B = E_C$ và $V_A = V_B = V_C$."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "• Tấm phẳng rộng vô hạn tạo điện trường đều nên $E_A = E_B = E_C$.\n• Vì $Q > 0$, đường sức điện trường $\\vec{E}$ hướng **ra xa tấm $(P)$** (từ trên xuống dưới). Đi theo chiều đường sức điện thế giảm ⇒ $A, B$ nằm trên cùng mặt đẳng thế gần $(P)$ hơn $C$ nên **$V_A = V_B > V_C$**.",
    "figure": "LT.09"
  },
  {
    "id": "LT.36",
    "ladderNum": 36,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 4,
    "section": "Ghép điện trở & Mạch cầu",
    "sourceForm": "Form CKTH1.06 · CKTH4.23",
    "text": "Mỗi điện trở trong sơ đồ 5 điện trở (hình chữ nhật $ABCD$ có đường chéo $AC$) đều bằng $R = 24\\,\\Omega$. Khi dòng điện đi vào tại $A$ và ra tại $B$, điện trở tương đương $R_{AB}$ bằng",
    "options": {
      "A": "$12\\,\\Omega$.",
      "B": "$15\\,\\Omega$.",
      "C": "$24\\,\\Omega$.",
      "D": "$18\\,\\Omega$."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "• Nhánh $A-D-C$ nối tiếp: $R_{ADC} = 24 + 24 = 48\\,\\Omega$, song song với $AC = 24\\,\\Omega$ ⇒ $R_{AC} = \\frac{48\\cdot 24}{72} = 16\\,\\Omega$.\n• Nối tiếp với $CB = 24\\,\\Omega$: $R_{ACB} = 16 + 24 = 40\\,\\Omega$.\n• Song song với cạnh $AB = 24\\,\\Omega$:\n$$R_{AB} = \\frac{40\\cdot 24}{40 + 24} = 15\\,\\Omega \\quad \\left(= \\frac{5R}{8}\\right)$$",
    "figure": "LT.10"
  },
  {
    "id": "LT.37",
    "ladderNum": 37,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 4,
    "section": "Định luật Kirchhoff & Mạch điện",
    "sourceForm": "Form CKTH1.15 · CKTH2.14 · Video Ch.4",
    "text": "Cho mạch điện như hình vẽ với ampe kế lý tưởng ($R_A = 0$), $E_1 = 9\\text{ V}$, $E_2 = 18\\text{ V}$, $r_1 = r_2 = 2\\,\\Omega$, $R_1 = R_2 = 7\\,\\Omega$. Số chỉ của ampe kế là",
    "options": {
      "A": "$3,0\\text{ A}$.",
      "B": "$2,0\\text{ A}$.",
      "C": "$1,0\\text{ A}$.",
      "D": "$1,5\\text{ A}$."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "Vì $R_A = 0$ nối tắt $A$ và $C$ ($V_A = V_C$), mạch tách làm hai vòng độc lập và cả hai nguồn đều đẩy dòng qua ampe kế theo chiều từ $A \\to C$:\n$$I_1 = \\frac{E_1}{R_1 + r_1} = \\frac{9}{7 + 2} = 1,0\\text{ A}, \\quad I_2 = \\frac{E_2}{R_2 + r_2} = \\frac{18}{7 + 2} = 2,0\\text{ A}$$\nSố chỉ ampe kế: $I_A = I_1 + I_2 = 3,0\\text{ A}$.",
    "figure": "LT.11"
  },
  {
    "id": "LT.38",
    "ladderNum": 38,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 4,
    "section": "Định luật Kirchhoff & Mạch điện",
    "sourceForm": "Form CKTH3.11 · CKTH4.21 · Video Ch.4",
    "text": "Cho mạch điện như hình vẽ với vôn kế lý tưởng ($R_V = \\infty$), $E_1 = 30\\text{ V}$, $E_2 = 12\\text{ V}$, $r_1 = r_2 = 1\\,\\Omega$, $R_1 = R_2 = 8\\,\\Omega$. Số chỉ của vôn kế là",
    "options": {
      "A": "$18\\text{ V}$.",
      "B": "$15\\text{ V}$.",
      "C": "$24\\text{ V}$.",
      "D": "$21\\text{ V}$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "Vôn kế $R_V = \\infty$ không cho dòng qua nhánh giữa $MN$; hai nguồn mắc xung đối trên vòng ngoài với $E_1 > E_2$:\n$$I = \\frac{E_1 - E_2}{R_1 + R_2 + r_1 + r_2} = \\frac{30 - 12}{8 + 8 + 1 + 1} = 1,0\\text{ A}$$\nSố chỉ vôn kế đo $U_{MN}$:\n$$U_V = E_1 - I(R_1 + r_1) = 30 - 1,0\\cdot(8 + 1) = 21\\text{ V}$$",
    "figure": "LT.12"
  },
  {
    "id": "LT.39",
    "ladderNum": 39,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 4,
    "section": "Công suất nguồn phát & máy thu",
    "sourceForm": "Form CKTH3.24 · CKTH4.12",
    "text": "Trong đoạn mạch hình vẽ, dòng điện $I = 3\\text{ A}$ đi vào cực dương của nguồn $E = 16\\text{ V}$, $r = 2\\,\\Omega$ (mắc nối tiếp điện trở $R = 10\\,\\Omega$). Kết luận nào **đúng** về nguồn điện?",
    "options": {
      "A": "Nguồn đang thu tổng công suất $48\\text{ W}$ (tỏa nhiệt $18\\text{ W}$).",
      "B": "Nguồn đang phát công suất $48\\text{ W}$ (tỏa nhiệt $18\\text{ W}$).",
      "C": "Nguồn đang thu tổng công suất $66\\text{ W}$ (trong đó tỏa nhiệt $18\\text{ W}$).",
      "D": "Nguồn đang phát công suất $66\\text{ W}$ (tỏa nhiệt $36\\text{ W}$)."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Dòng $I$ đi vào cực dương ($+$) nên nguồn đóng vai trò **máy thu**:\n• Công suất tỏa nhiệt trên $r$: $P_{\\text{nhiệt}} = rI^2 = 2\\cdot 3^2 = 18\\text{ W}$.\n• Tổng công suất nguồn tiêu thụ: $P_{\\text{thu}} = (E + Ir)I = (16 + 3\\cdot 2)\\cdot 3 = 66\\text{ W}$.",
    "figure": "LT.13"
  },
  {
    "id": "LT.40",
    "ladderNum": 40,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 4,
    "section": "Định luật Kirchhoff 1 & 2",
    "sourceForm": "Form CKTH2.23 · CKTH4.14 · CKTH5.25",
    "text": "Cho mạch điện hai vòng kín như hình vẽ (các mũi tên dòng $I_1, I_2$ cùng hướng sang trái vào nút $M$, $I_3$ hướng sang trái vào $E_3$, vòng (1) và (2) ngược chiều kim đồng hồ). Cặp phương trình Kirchhoff đúng cho **nút $M$** và **vòng (2)** là",
    "options": {
      "A": "$I_1 + I_2 = I_3$ và $-E_2 - E_3 + I_3(R + r_3) + I_2 r_2 = 0$.",
      "B": "$I_1 + I_2 = I_3$ và $-E_2 - E_3 + I_3(R + r_3) - I_2 r_2 = 0$.",
      "C": "$I_1 + I_2 + I_3 = 0$ và $-E_2 - E_3 + I_3(R + r_3) + I_2 r_2 = 0$.",
      "D": "$I_1 + I_3 = I_2$ và $E_2 + E_3 + I_3(R + r_3) + I_2 r_2 = 0$."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "• **Tại nút $M$:** $I_1, I_2$ đi vào nút $M$ còn $I_3$ đi ra từ nút $M$ (qua $R$ lên $E_3$) ⇒ $I_1 + I_2 = I_3$.\n• **Vòng (2) ngược chiều kim đồng hồ:** qua $E_3, r_3$ sang trái ($+I_3 r_3, -E_3$), qua $E_2, r_2$ sang trái **cùng chiều $I_2$** ($+I_2 r_2, -E_2$), qua $R$ sang phải ($+I_3 R$) ⇒ $-E_2 - E_3 + I_3(R + r_3) + I_2 r_2 = 0$.",
    "figure": "LT.14"
  },
  {
    "id": "LT.41",
    "ladderNum": 41,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 5,
    "section": "Từ trường đoạn dây dẫn thẳng",
    "sourceForm": "Form CKTH3.25 · Video Ch.5",
    "text": "Dòng điện $I = 10\\text{ A}$ chạy qua đoạn dây thẳng $AB$ đặt trong không khí như hình vẽ. Điểm $M$ cách dây một đoạn $h = 5\\text{ cm}$, với hai góc $\\theta_1 = \\theta_2 = 60°$. Cảm ứng từ $B$ tại $M$ bằng",
    "options": {
      "A": "$1,0\\cdot 10^{-5}\\text{ T}$.",
      "B": "$4,0\\cdot 10^{-5}\\text{ T}$.",
      "C": "$3,5\\cdot 10^{-5}\\text{ T}$.",
      "D": "$2,0\\cdot 10^{-5}\\text{ T}$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "Công thức Biot–Savart cho đoạn dòng thẳng $AB$ ($h = 0,05\\text{ m}$):\n$$B = \\frac{\\mu_0 I}{4\\pi h}(\\cos\\theta_1 + \\cos\\theta_2) = \\frac{10^{-7}\\cdot 10}{0,05}(\\cos 60° + \\cos 60°) = 2,0\\cdot 10^{-5}\\text{ T}$$",
    "figure": "LT.15"
  },
  {
    "id": "LT.42",
    "ladderNum": 42,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 5,
    "section": "Nguyên lý chồng chất từ trường",
    "sourceForm": "Form CKTH4.07 · CKTH5.23",
    "text": "Cho đoạn dây $AB$ mang dòng $6\\text{ A}$ và một dây dẫn thẳng rất dài đặt song song, cách $AB$ khoảng $d = 6\\text{ cm}$, mang dòng $I = 15\\text{ A}$ như hình vẽ. Cường độ từ trường tại điểm $M$ nằm trên đường kéo dài của $AB$ và cách $B$ một đoạn $25\\text{ cm}$ bằng",
    "options": {
      "A": "$20\\text{ A/m}$.",
      "B": "$40\\text{ A/m}$.",
      "C": "$16\\text{ A/m}$.",
      "D": "$64\\text{ A/m}$."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "Điểm $M$ nằm trên đường thẳng chứa $AB$ nên $H_{AB} = 0$. Chỉ còn dây thẳng rất dài ($I = 15\\text{ A}, d = 0,06\\text{ m}$) gây từ trường tại $M$:\n$$H = \\frac{I}{2\\pi d} = \\frac{15}{2\\pi\\cdot 0,06} \\approx 39,8\\text{ A/m} \\approx 40\\text{ A/m}$$",
    "figure": "LT.16"
  },
  {
    "id": "LT.43",
    "ladderNum": 43,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 5,
    "section": "Từ trường dòng điện gấp khúc",
    "sourceForm": "Form CKTH1.02 · CKTH1.20",
    "text": "Một dây dẫn rất dài đặt trong không khí mang dòng $I = 16\\text{ A}$ được uốn gồm hai tia thẳng kéo dài đi qua $O$ và một cung tròn $90°$ bán kính $R = 8\\text{ cm}$ như hình vẽ. Xác định độ lớn và chiều của vector cường độ từ trường $\\vec{H}_O$ tại $O$:",
    "options": {
      "A": "$H_O = 50\\text{ A/m}$, vuông góc mặt phẳng hình vẽ hướng vào.",
      "B": "$H_O = 25\\text{ A/m}$, vuông góc mặt phẳng hình vẽ hướng ra.",
      "C": "$H_O = 25\\text{ A/m}$, vuông góc mặt phẳng hình vẽ hướng vào.",
      "D": "$H_O = 100\\text{ A/m}$, vuông góc mặt phẳng hình vẽ hướng ra."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Hai tia thẳng kéo dài qua $O$ không gây từ trường tại $O$. Cung tròn $90° = \\frac{1}{4}$ vòng tròn chạy theo **chiều kim đồng hồ** ⇒ quy tắc nắm bàn tay phải cho $\\vec{H}_O$ **hướng vào** mặt phẳng hình vẽ, độ lớn:\n$$H_O = \\frac{I}{8R} = \\frac{16}{8\\cdot 0,08} = 25\\text{ A/m}$$",
    "figure": "LT.17"
  },
  {
    "id": "LT.44",
    "ladderNum": 44,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 5,
    "section": "Lực Lorentz & Hiệu ứng Hall",
    "sourceForm": "Form CKTH1.14 · CKTH4.08",
    "text": "Một thanh kim loại thẳng đặt nằm ngang chuyển động thẳng đứng **đi lên** ($\\vec{v} \\uparrow$) trong từ trường đều $\\vec{B}$ hướng **vào trong** mặt phẳng hình vẽ ($\\otimes$). Sau khi cân bằng tĩnh điện, hai đầu thanh tích điện như thế nào?",
    "options": {
      "A": "Đầu bên trái tích điện dương ($+$), đầu bên phải tích điện âm ($-$).",
      "B": "Đầu bên trái tích điện âm ($-$), đầu bên phải tích điện dương ($+$).",
      "C": "Cả hai đầu đều trung hòa điện.",
      "D": "Đầu bên trái và bên phải cùng tích điện âm ($-$)."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "Với $\\vec{v}$ hướng lên và $\\vec{B}$ hướng vào ($\\otimes$), tích có hướng $\\vec{v}\\times\\vec{B}$ hướng **sang trái**.\nElectron tự do mang điện âm ($q = -e < 0$) chịu lực Lorentz $\\vec{F}_L = -e(\\vec{v}\\times\\vec{B})$ hướng **sang phải** nên dồn về đầu phải (tích điện $-$), để lại đầu **bên trái tích điện dương ($+$)**.",
    "figure": "LT.18"
  },
  {
    "id": "LT.45",
    "ladderNum": 45,
    "tier": 3,
    "tierLabel": "Mức 3 · Khá – Giỏi",
    "chapter": 5,
    "section": "Lực từ tương tác giữa 3 dòng điện",
    "sourceForm": "Form CKTH1.01 · CKTH5.10 · Video Ch.5",
    "text": "Ba dây dẫn thẳng rất dài song song đặt tại ba đỉnh tam giác đều như hình vẽ: $I_1$ ($\\otimes$, đỉnh trên), $I_2$ ($\\odot$, dưới phải) và $I_3$ ($\\odot$, dưới trái) có cùng cường độ $I$. Giữ cố định $I_2, I_3$, dây $I_1$ có xu hướng dịch chuyển theo hướng nào?",
    "options": {
      "A": "Hướng nằm ngang sang trái.",
      "B": "Hướng thẳng đứng xuống dưới.",
      "C": "Hướng nằm ngang sang phải.",
      "D": "Hướng thẳng đứng lên trên."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "Dòng $I_1 (\\otimes)$ **ngược chiều** với cả $I_2 (\\odot)$ và $I_3 (\\odot)$ nên bị cả hai dây dưới **đẩy ra xa** dọc theo hai cạnh tam giác đều.\nHai lực đẩy đối xứng nên thành phần ngang triệt tiêu nhau, hợp lực hướng **thẳng đứng lên trên**.",
    "figure": "LT.19"
  },
  {
    "id": "LT.46",
    "ladderNum": 46,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 3,
    "section": "Định lý Gauss & Vật dẫn cân bằng tĩnh điện",
    "sourceForm": "Nâng cao từ CKTH5.11 · Video Ch.3",
    "text": "Quả cầu đặc tâm $O$ bán kính $6\\text{ cm}$ tích điện đều $+Q > 0$. Đồng tâm với nó là vỏ cầu kim loại rỗng (bán kính trong $10\\text{ cm}$, ngoài $14\\text{ cm}$) **mang tổng điện tích $-2Q$**. Xét 4 mặt cầu đồng tâm đi qua $A(3\\text{ cm}), B(8\\text{ cm}), C(12\\text{ cm}), D(16\\text{ cm})$. Sắp xếp **giá trị đại số** điện thông $\\Phi_A, \\Phi_B, \\Phi_C, \\Phi_D$ giảm dần:",
    "options": {
      "A": "$\\Phi_A > \\Phi_B > \\Phi_C > \\Phi_D$.",
      "B": "$\\Phi_B = \\Phi_D > \\Phi_A > \\Phi_C$.",
      "C": "$\\Phi_B > \\Phi_A > \\Phi_D > \\Phi_C$.",
      "D": "$\\Phi_B > \\Phi_A > \\Phi_C > \\Phi_D$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "Áp dụng định lý Gauss $\\Phi = \\frac{q_{\\text{in}}}{\\varepsilon_0}$:\n• $r_A = 3\\text{ cm} < 6\\text{ cm}$: $q_{\\text{in}} = +Q\\left(\\frac{3}{6}\\right)^3 = +0,125\\,Q \\Rightarrow \\Phi_A = +0,125\\frac{Q}{\\varepsilon_0}$.\n• $r_B = 8\\text{ cm}$: $q_{\\text{in}} = +Q \\Rightarrow \\Phi_B = +\\frac{Q}{\\varepsilon_0}$.\n• $r_C = 12\\text{ cm}$ (trong phần kim loại vỏ cầu): $E = 0 \\Rightarrow q_{\\text{in}} = +Q + (-Q) = 0 \\Rightarrow \\Phi_C = 0$.\n• $r_D = 16\\text{ cm} > 14\\text{ cm}$: $q_{\\text{in}} = +Q + (-2Q) = -Q \\Rightarrow \\Phi_D = -\\frac{Q}{\\varepsilon_0} < 0$.\nSắp xếp theo giá trị đại số giảm dần: **$\\Phi_B > \\Phi_A > \\Phi_C > \\Phi_D$**.",
    "figure": "LT.20"
  },
  {
    "id": "LT.47",
    "ladderNum": 47,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 3,
    "section": "Định lý Gauss (Bài toán ngược)",
    "sourceForm": "Nâng cao từ CKTH1.04 · Video Ch.3",
    "text": "Trong không khí có 4 điện tích điểm $+4Q, -7Q, q_x$ và $-Q$ cùng hai mặt kín $(S_1), (S_2)$ như hình vẽ. Biết điện thông qua mặt $(S_1)$ (chứa $+4Q, -7Q, q_x$) **bằng $0$**. Điện thông gửi qua mặt $(S_2)$ (chứa $q_x$ và $-Q$) bằng",
    "options": {
      "A": "$\\frac{2Q}{\\varepsilon_0}$.",
      "B": "$\\frac{3Q}{\\varepsilon_0}$.",
      "C": "$-\\frac{2Q}{\\varepsilon_0}$.",
      "D": "$\\frac{4Q}{\\varepsilon_0}$."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "• Từ $\\Phi_{S_1} = 0 \\Rightarrow (+4Q) + (-7Q) + q_x = 0 \\Rightarrow q_x = +3Q$.\n• Điện thông qua mặt $(S_2)$ chứa $q_x = +3Q$ và $-Q$:\n$$\\Phi_{S_2} = \\frac{q_x + (-Q)}{\\varepsilon_0} = \\frac{3Q - Q}{\\varepsilon_0} = \\frac{2Q}{\\varepsilon_0}$$",
    "figure": "LT.21"
  },
  {
    "id": "LT.48",
    "ladderNum": 48,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 3,
    "section": "Nguyên lý chồng chất điện trường",
    "sourceForm": "Nâng cao từ Video Ch.3",
    "text": "Hai điện tích điểm $q_1 = +4\\,\\mu\\text{C}$ và $q_2 = +16\\,\\mu\\text{C}$ đặt cố định tại $A$ và $B$ cách nhau $12\\text{ cm}$ trong không khí. Điểm $M$ có cường độ điện trường tổng hợp bằng không ($\\vec{E}_M = \\vec{0}$) nằm tại đâu?",
    "options": {
      "A": "Ngoài đoạn $AB$, cách $A$ một đoạn $4\\text{ cm}$.",
      "B": "Trong đoạn $AB$, cách $A$ một đoạn $3\\text{ cm}$.",
      "C": "Trong đoạn $AB$, cách $A$ một đoạn $4\\text{ cm}$.",
      "D": "Trong đoạn $AB$, cách $A$ một đoạn $8\\text{ cm}$."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Vì $q_1, q_2$ cùng dấu nên điểm triệt tiêu $M$ nằm **trong đoạn $AB$** (cách $A$ đoạn $x$, cách $B$ đoạn $12 - x$):\n$$\\frac{q_1}{x^2} = \\frac{q_2}{(12 - x)^2} \\Rightarrow \\frac{x}{12 - x} = \\sqrt{\\frac{4}{16}} = \\frac{1}{2} \\Rightarrow x = 4\\text{ cm}$$",
    "figure": "LT.22"
  },
  {
    "id": "LT.49",
    "ladderNum": 49,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 3,
    "section": "Tụ điện phẳng & Chất điện môi",
    "sourceForm": "Nâng cao từ CKTH4.22 · Video Ch.3",
    "text": "Một tụ điện phẳng không khí được tích điện đến hiệu điện thế $U_0 = 120\\text{ V}$ rồi **ngắt khỏi nguồn**. Sau đó lấp đầy khoảng không gian giữa hai bản tụ bằng tấm điện môi có $\\varepsilon = 3$. Hiệu điện thế $U$ và cảm ứng điện $D$ giữa hai bản tụ lúc này thay đổi thế nào?",
    "options": {
      "A": "$U = 40\\text{ V}$; cảm ứng điện $D$ giảm $3$ lần.",
      "B": "$U = 40\\text{ V}$; cảm ứng điện $D$ không đổi.",
      "C": "$U = 360\\text{ V}$; cảm ứng điện $D$ tăng $3$ lần.",
      "D": "$U = 120\\text{ V}$; cảm ứng điện $D$ tăng $3$ lần."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "Do tụ đã **ngắt khỏi nguồn** nên điện tích $Q$ (và mật độ $\\sigma = Q/S$) được bảo toàn:\n• Cảm ứng điện $D = \\sigma$ **không đổi**.\n• Điện dung tăng $3$ lần ($C = \\varepsilon C_0$) nên hiệu điện thế giảm $3$ lần: $U = \\frac{U_0}{\\varepsilon} = \\frac{120}{3} = 40\\text{ V}$."
  },
  {
    "id": "LT.50",
    "ladderNum": 50,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 3,
    "section": "Công của lực điện trường",
    "sourceForm": "Nâng cao từ CKTH1.17 & CKTH2.25",
    "text": "Một vòng dây tròn bán kính $R = 8\\text{ cm}$ đặt trong không khí, tích điện đều $Q = +20\\text{ nC}$. Công của lực điện trường khi dịch chuyển một điện tích thử $q_0 = +2\\text{ nC}$ từ tâm $O$ vòng dây đến điểm $M$ trên trục vòng dây cách $O$ đoạn $6\\text{ cm}$ bằng",
    "options": {
      "A": "$0,45\\,\\mu\\text{J}$.",
      "B": "$-0,90\\,\\mu\\text{J}$.",
      "C": "$1,80\\,\\mu\\text{J}$.",
      "D": "$0,90\\,\\mu\\text{J}$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "• Điện thế tại tâm $O$: $V_O = \\frac{kQ}{R} = \\frac{9\\cdot 10^9\\cdot 20\\cdot 10^{-9}}{0,08} = 2250\\text{ V}$.\n• Tại $M$ ($r = \\sqrt{8^2 + 6^2} = 10\\text{ cm} = 0,10\\text{ m}$): $V_M = \\frac{kQ}{r} = 1800\\text{ V}$.\n• Công lực điện:\n$$A_{OM} = q_0(V_O - V_M) = 2\\cdot 10^{-9}\\cdot (2250 - 1800) = 0,90\\cdot 10^{-6}\\text{ J} = 0,90\\,\\mu\\text{J}$$"
  },
  {
    "id": "LT.51",
    "ladderNum": 51,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 4,
    "section": "Cực trị công suất mạch ngoài",
    "sourceForm": "Nâng cao từ Video Ch.4",
    "text": "Một nguồn điện có suất điện động $E = 24\\text{ V}$, điện trở trong $r = 3\\,\\Omega$ mắc với một biến trở $R$. Điều chỉnh $R$ để công suất tiêu thụ trên biến trở đạt cực đại. Giá trị công suất cực đại $P_{\\max}$ là",
    "options": {
      "A": "$48\\text{ W}$ (khi $R = 3\\,\\Omega$).",
      "B": "$96\\text{ W}$ (khi $R = 3\\,\\Omega$).",
      "C": "$24\\text{ W}$ (khi $R = 6\\,\\Omega$).",
      "D": "$192\\text{ W}$ (khi $R = 0\\,\\Omega$)."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "Công suất mạch ngoài $P = I^2 R = \\frac{E^2 R}{(R + r)^2} \\le \\frac{E^2}{4r}$, đạt cực đại khi $R = r = 3\\,\\Omega$:\n$$P_{\\max} = \\frac{E^2}{4r} = \\frac{24^2}{4\\cdot 3} = 48\\text{ W}$$"
  },
  {
    "id": "LT.52",
    "ladderNum": 52,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 4,
    "section": "Hiệu suất nạp ắc-quy (Máy thu)",
    "sourceForm": "Nâng cao từ CKTH2.12 · CKTH3.24",
    "text": "Dùng một bộ sạc có hiệu điện thế không đổi $U = 16\\text{ V}$ để nạp điện cho ắc-quy ($E = 12\\text{ V}, r = 2\\,\\Omega$). Bỏ qua điện trở dây nối. Hiệu suất nạp điện (tỉ số giữa công suất chuyển hóa thành hóa năng và tổng công suất tiêu thụ) bằng",
    "options": {
      "A": "$80\\%$.",
      "B": "$25\\%$.",
      "C": "$75\\%$.",
      "D": "$66,7\\%$."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Dòng điện nạp: $I = \\frac{U - E}{r} = \\frac{16 - 12}{2} = 2\\text{ A}$.\n• Công suất có ích (chuyển thành hóa năng): $P_{\\text{ích}} = E I = 12\\cdot 2 = 24\\text{ W}$.\n• Tổng công suất tiêu thụ: $P_{\\text{toàn}} = U I = 16\\cdot 2 = 32\\text{ W}$.\nHiệu suất nạp: $H = \\frac{P_{\\text{ích}}}{P_{\\text{toàn}}} = \\frac{E}{U} = \\frac{12}{16} = 75\\%$."
  },
  {
    "id": "LT.53",
    "ladderNum": 53,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 4,
    "section": "Giải hệ mạch điện hai vòng kín",
    "sourceForm": "Nâng cao từ CKTH3.17 · Video Ch.4",
    "text": "Cho mạch điện gồm 3 nhánh song song nối giữa hai nút $A$ và $B$ như hình vẽ: nhánh 1 có $E_1 = 18\\text{ V}, r_1 = 2\\,\\Omega$ (cực $+$ nối $A$); nhánh 2 có $E_2 = 12\\text{ V}, r_2 = 2\\,\\Omega$ (cực $+$ nối $A$); nhánh 3 là điện trở $R = 4\\,\\Omega$. Hiệu điện thế $U_{AB}$ và dòng điện $I_R$ qua $R$ lần lượt bằng",
    "options": {
      "A": "$U_{AB} = 15\\text{ V}$; $I_R = 3,75\\text{ A}$.",
      "B": "$U_{AB} = 12\\text{ V}$; $I_R = 3,0\\text{ A}$.",
      "C": "$U_{AB} = 10\\text{ V}$; $I_R = 2,5\\text{ A}$.",
      "D": "$U_{AB} = 6\\text{ V}$; $I_R = 1,5\\text{ A}$."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "Áp dụng định lý nút điện thế (Millman / Kirchhoff 1 tại nút $A$):\n$$\\frac{E_1 - U_{AB}}{r_1} + \\frac{E_2 - U_{AB}}{r_2} = \\frac{U_{AB}}{R} \\Rightarrow \\frac{18 - U_{AB}}{2} + \\frac{12 - U_{AB}}{2} = \\frac{U_{AB}}{4}$$\nGiải ra: $15 - U_{AB} = 0,25\\,U_{AB} \\Rightarrow U_{AB} = 12\\text{ V}$ và $I_R = \\frac{12}{4} = 3,0\\text{ A}$ (lúc này $I_2 = 0\\text{ A}$!).",
    "figure": "LT.23"
  },
  {
    "id": "LT.54",
    "ladderNum": 54,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 4,
    "section": "Ghép điện trở không đối xứng",
    "sourceForm": "Nâng cao từ CKTH1.06 · CKTH2.11",
    "text": "Cho mạch 5 điện trở dạng hình chữ nhật $ABCD$ có đường chéo $AC$ như hình vẽ với $R_{AD} = R_{DC} = R_{CB} = 12\\,\\Omega$ và $R_{AC} = R_{AB} = 24\\,\\Omega$. Khi dòng đi vào $A$ và ra $B$, điện trở tương đương $R_{AB}^{\\text{tđ}}$ bằng",
    "options": {
      "A": "$10\\,\\Omega$.",
      "B": "$16\\,\\Omega$.",
      "C": "$15\\,\\Omega$.",
      "D": "$12\\,\\Omega$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "• $R_{ADC} = 12 + 12 = 24\\,\\Omega$, song song với $R_{AC} = 24\\,\\Omega$ ⇒ $R_{AC}^{\\text{tđ}} = 12\\,\\Omega$.\n• Nối tiếp với $R_{CB} = 12\\,\\Omega$ ⇒ $R_{ACB} = 12 + 12 = 24\\,\\Omega$.\n• Song song với cạnh $R_{AB} = 24\\,\\Omega$:\n$$R_{AB}^{\\text{tđ}} = 24 \\parallel 24 = 12\\,\\Omega$$",
    "figure": "LT.24"
  },
  {
    "id": "LT.55",
    "ladderNum": 55,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 4,
    "section": "Mắc nối tiếp bóng đèn khác định mức",
    "sourceForm": "Nâng cao từ CKTH1.12 · Video Ch.4",
    "text": "Mắc **nối tiếp** hai bóng đèn Đ₁ ($12\\text{ V} - 6\\text{ W}$) và Đ₂ ($12\\text{ V} - 12\\text{ W}$) vào nguồn điện có hiệu điện thế không đổi $U = 24\\text{ V}$. Khi đó độ sáng hai đèn thế nào?",
    "options": {
      "A": "Đèn Đ₁ sáng quá mức (dễ cháy), đèn Đ₂ sáng mờ hơn bình thường.",
      "B": "Cả hai đèn đều sáng bình thường vì $12 + 12 = 24\\text{ V}$.",
      "C": "Đèn Đ₁ sáng mờ, đèn Đ₂ sáng quá mức (dễ cháy).",
      "D": "Cả hai đèn đều sáng mờ hơn bình thường."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "• $R_1 = \\frac{12^2}{6} = 24\\,\\Omega$, $R_2 = \\frac{12^2}{12} = 12\\,\\Omega$.\n• Khi mắc nối tiếp vào $U = 24\\text{ V}$: $I = \\frac{24}{24 + 12} = \\frac{2}{3}\\text{ A}$.\n• Hiệu điện thế thực tế: $U_1 = I R_1 = 16\\text{ V} > 12\\text{ V}$ (**Đ₁ sáng quá mức, dễ cháy**), $U_2 = I R_2 = 8\\text{ V} < 12\\text{ V}$ (**Đ₂ sáng mờ**)."
  },
  {
    "id": "LT.56",
    "ladderNum": 56,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 5,
    "section": "Chồng chất từ trường vuông góc",
    "sourceForm": "Nâng cao từ Video Ch.5",
    "text": "Hai vòng dây tròn đồng tâm cùng bán kính $R = 10\\text{ cm}$ đặt trong không khí sao cho **mặt phẳng hai vòng dây vuông góc với nhau**. Dòng điện chạy trong hai vòng lần lượt là $I_1 = 6\\text{ A}$ và $I_2 = 8\\text{ A}$. Cường độ từ trường tổng hợp tại tâm chung $O$ bằng",
    "options": {
      "A": "$10\\text{ A/m}$.",
      "B": "$70\\text{ A/m}$.",
      "C": "$50\\text{ A/m}$.",
      "D": "$100\\text{ A/m}$."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Mỗi vòng gây ra tại tâm $O$ cường độ từ trường vuông góc mặt phẳng vòng:\n$$H_1 = \\frac{I_1}{2R} = \\frac{6}{0,2} = 30\\text{ A/m}, \\quad H_2 = \\frac{I_2}{2R} = \\frac{8}{0,2} = 40\\text{ A/m}$$\nVì hai mặt phẳng vuông góc nên $\\vec{H}_1 \\perp \\vec{H}_2$:\n$$H_O = \\sqrt{H_1^2 + H_2^2} = \\sqrt{30^2 + 40^2} = 50\\text{ A/m}$$",
    "figure": "LT.25"
  },
  {
    "id": "LT.57",
    "ladderNum": 57,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 5,
    "section": "Chồng chất từ trường 4 dây dẫn",
    "sourceForm": "Nâng cao từ CKTH2.18",
    "text": "Bốn dòng điện thẳng dài vô hạn song song, cùng cường độ $I = 6,28\\text{ A}$, cắt mặt phẳng hình vẽ tại 4 đỉnh hình vuông cạnh $a = 20\\text{ cm}$: hai dây bên trái ($I_1, I_2$) đi **ra** ($\\odot$), hai dây bên phải ($I_3, I_4$) đi **vào** ($\\otimes$). Cường độ từ trường tổng hợp tại tâm $O$ của hình vuông bằng",
    "options": {
      "A": "$0\\text{ A/m}$.",
      "B": "$20\\text{ A/m}$.",
      "C": "$10\\text{ A/m}$.",
      "D": "$28,3\\text{ A/m}$."
    },
    "answer": "B",
    "bookKey": "B",
    "solution": "Khoảng cách từ mỗi dây đến tâm $O$ là $r = \\frac{a}{\\sqrt{2}}$. Mỗi dây gây độ lớn $H_0 = \\frac{I}{2\\pi r} = \\frac{I\\sqrt{2}}{2\\pi a}$.\n• Cặp đối diện $(I_1 \\odot, I_3 \\otimes)$ ngược chiều nên **cộng cùng chiều** theo đường chéo $BD$: $H_{13} = 2H_0$.\n• Cặp đối diện $(I_2 \\odot, I_4 \\otimes)$ ngược chiều nên **cộng cùng chiều** theo đường chéo $AC$: $H_{24} = 2H_0$.\nVì hai đường chéo vuông góc nhau:\n$$H_O = \\sqrt{(2H_0)^2 + (2H_0)^2} = 2\\sqrt{2}\\,H_0 = \\frac{2I}{\\pi a} = \\frac{2\\cdot 6,28}{3,14\\cdot 0,20} = 20\\text{ A/m}$$",
    "figure": "LT.26"
  },
  {
    "id": "LT.58",
    "ladderNum": 58,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 5,
    "section": "Bộ lọc vận tốc (Điện trường + Từ trường)",
    "sourceForm": "Nâng cao từ CKTH2.15 · Video Ch.5",
    "text": "Một chùm hạt mang điện bay vào vùng không gian có điện trường đều $E = 4,0\\text{ kV/m}$ và từ trường đều $B = 20\\text{ mT}$ vuông góc với nhau và vuông góc với vận tốc $\\vec{v}$ sao cho lực điện cân bằng lực Lorentz (hạt bay thẳng không lệch). Tốc độ $v$ của chùm hạt bằng",
    "options": {
      "A": "$2,0\\cdot 10^2\\text{ m/s}$.",
      "B": "$8,0\\cdot 10^4\\text{ m/s}$.",
      "C": "$5,0\\cdot 10^5\\text{ m/s}$.",
      "D": "$2,0\\cdot 10^5\\text{ m/s}$."
    },
    "answer": "D",
    "bookKey": "D",
    "solution": "Điều kiện hạt bay thẳng không bị lệch là độ lớn lực điện bằng lực Lorentz ($|q|E = |q|vB$, không phụ thuộc điện tích hay khối lượng hạt):\n$$v = \\frac{E}{B} = \\frac{4000}{20\\cdot 10^{-3}} = 2,0\\cdot 10^5\\text{ m/s}$$",
    "figure": "LT.27"
  },
  {
    "id": "LT.59",
    "ladderNum": 59,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 5,
    "section": "Lực Lorentz & So sánh quỹ đạo hạt",
    "sourceForm": "Nâng cao từ CKTH2.17 · CKTH4.03",
    "text": "Một hạt proton ($m_p, +e$) và một hạt alpha ($m_\\alpha = 4m_p, +2e$) đứng yên được tăng tốc qua **cùng một hiệu điện thế $U$**, sau đó cùng bay vuông góc vào một từ trường đều $\\vec{B}$. Tỉ số bán kính quỹ đạo tròn $\\frac{R_\\alpha}{R_p}$ bằng",
    "options": {
      "A": "$4$.",
      "B": "$2$.",
      "C": "$\\sqrt{2}$.",
      "D": "$1$."
    },
    "answer": "C",
    "bookKey": "C",
    "solution": "Động năng sau khi tăng tốc qua hiệu điện thế $U$: $\\frac{1}{2}mv^2 = qU \\Rightarrow v = \\sqrt{\\frac{2qU}{m}}$.\nThay vào bán kính quỹ đạo tròn $R = \\frac{mv}{qB}$:\n$$R = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}} \\Rightarrow \\frac{R_\\alpha}{R_p} = \\sqrt{\\frac{m_\\alpha}{m_p}\\cdot\\frac{q_p}{q_\\alpha}} = \\sqrt{\\frac{4}{1}\\cdot\\frac{1}{2}} = \\sqrt{2}$$"
  },
  {
    "id": "LT.60",
    "ladderNum": 60,
    "tier": 4,
    "tierLabel": "Mức 4 · Rất khó (9–10đ)",
    "chapter": 5,
    "section": "Từ thông qua đĩa đặt nghiêng ngoài Solenoid",
    "sourceForm": "Nâng cao từ CKTH1.23 · CKTH2.21",
    "text": "Một ống dây solenoid dài có lõi sắt từ $\\mu = 100$, mật độ $n = 500\\text{ vòng/m}$, bán kính lõi $r = 4\\text{ cm}$, mang dòng $I = 5,0\\text{ A}$. Một đĩa phẳng bán kính $R = 10\\text{ cm}$ đặt sao cho tâm đĩa nằm trên trục ống dây và **pháp tuyến đĩa nghiêng góc $60°$** so với trục ống dây (đĩa vẫn bao trọn tiết diện cắt ngang của lõi). Từ thông gửi qua đĩa bằng",
    "options": {
      "A": "$1,58\\text{ mWb}$.",
      "B": "$0,79\\text{ mWb}$.",
      "C": "$9,87\\text{ mWb}$.",
      "D": "$4,93\\text{ mWb}$."
    },
    "answer": "A",
    "bookKey": "A",
    "solution": "• Cảm ứng từ trong lõi solenoid: $B = \\mu\\mu_0 n I = 100\\cdot 4\\pi\\cdot 10^{-7}\\cdot 500\\cdot 5,0 = 0,1\\pi \\approx 0,3142\\text{ T}$ (bên ngoài lõi $B \\approx 0$).\n• **Bẫy nâng cao:** Dù đĩa nghiêng góc $60°$, thiết diện cắt lõi là hình elip có bán trục lớn $\\frac{r}{\\cos 60°} = 8\\text{ cm} < R = 10\\text{ cm}$ (nằm gọn trong đĩa) và diện tích $S_{\\text{elip}} = \\frac{\\pi r^2}{\\cos 60°}$. Do đó hệ số $\\cos 60°$ tự triệt tiêu:\n$$\\Phi_m = B\\cdot S_{\\text{elip}}\\cdot\\cos 60° = B\\cdot\\pi r^2 = 0,3142\\cdot\\pi\\cdot(0,04)^2 \\approx 1,58\\cdot 10^{-3}\\text{ Wb} = 1,58\\text{ mWb}$$",
    "figure": "LT.28"
  }
];
window.SBT_LADDER60_MAP = Object.fromEntries(window.SBT_LADDER60.map(q => [q.id, q]));
