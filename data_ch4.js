/**
 * IUH Vật Lý Đại Cương — Sách Bài Tập Cuối Kỳ
 * CHƯƠNG IV: DÒNG ĐIỆN KHÔNG ĐỔI — 77 Câu hỏi trắc nghiệm chuẩn hóa 100% (4.1 – 4.77)
 */
window.SBT_CH4 = [
  // ===== SECTION 1: Dòng điện. Điện trở. Định luật Ohm (4.1 - 4.29) =====
  {
    id: '4.1', chapter: 4, page: 57, section: 'Dòng điện. Điện trở. Định luật Ohm',
    text: 'Một pin điện thoại có dung lượng $4000\\text{ mAh}$. Nếu được nạp với dòng $0,5\\text{ A}$ thì phải nạp bao lâu? Cho rằng ban đầu pin hết sạch điện.',
    options: { A: '$4\\text{ giờ}$.', B: '$5\\text{ giờ}$.', C: '$8\\text{ giờ}$.', D: '$2\\text{ giờ}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Đổi $4000\\text{ mAh} = 4\\text{ Ah}$. Thời gian nạp pin:\n$$t = \\frac{q}{I} = \\frac{4\\text{ Ah}}{0,5\\text{ A}} = 8\\text{ giờ}$$'
  },
  {
    id: '4.2', chapter: 4, page: 57, section: 'Dòng điện. Điện trở. Định luật Ohm',
    text: 'Một acqui có dung lượng $12\\text{ Ah}$. Giả sử ban đầu acqui đã “no” điện, cho acqui phóng điện qua một biến trở với dòng điện không đổi $I = 0,5\\text{ A}$. Hỏi sau bao lâu acqui sẽ hết điện?',
    options: { A: '$12\\text{ giờ}$.', B: '$6\\text{ giờ}$.', C: '$24\\text{ giờ}$.', D: '$8\\text{ giờ}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Thời gian phóng điện hết dung lượng:\n$$t = \\frac{q}{I} = \\frac{12\\text{ Ah}}{0,5\\text{ A}} = 24\\text{ giờ}$$'
  },
  {
    id: '4.3', chapter: 4, page: 57, section: 'Dòng điện. Điện trở. Định luật Ohm',
    text: 'Một cầu chì có dây chì tiết diện ngang $2\\text{ mm}^2$ sẽ bị đứt khi dòng điện qua nó có cường độ là bao nhiêu, nếu mật độ dòng điện giới hạn của chì là $450\\text{ A/cm}^2$?',
    options: { A: '$5\\text{ A}$.', B: '$9\\text{ A}$.', C: '$10\\text{ A}$.', D: '$12\\text{ A}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Đổi tiết diện: $S = 2\\text{ mm}^2 = 0,02\\text{ cm}^2$.\nCường độ dòng điện giới hạn:\n$$I = J\\cdot S = 450\\cdot 0,02 = 9\\text{ A}$$'
  },
  {
    id: '4.4', chapter: 4, page: 57, section: 'Dòng điện. Điện trở. Định luật Ohm',
    text: 'Cầu chì sẽ bị đứt ngay khi mật độ dòng điện qua dây chì là $450\\text{ A/cm}^2$. Một động cơ điện có dòng điện giới hạn với cường độ là $9\\text{ A}$ thì phải dùng dây chì có đường kính bao nhiêu để bảo vệ động cơ?',
    options: { A: '$2,3\\text{ mm}$.', B: '$2,0\\text{ mm}$.', C: '$1,6\\text{ mm}$.', D: '$1,0\\text{ mm}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Tiết diện dây chì cần dùng: $S = \\frac{I}{J} = \\frac{9}{450} = 0,02\\text{ cm}^2 = 2\\text{ mm}^2$.\nMà $S = \\frac{\\pi d^2}{4}$ ⇒ đường kính dây chì:\n$$d = \\sqrt{\\frac{4S}{\\pi}} = \\sqrt{\\frac{8}{\\pi}} \\approx 1,596 \\approx 1,6\\text{ mm}$$'
  },
  {
    id: '4.5', chapter: 4, page: 57, section: 'Dòng điện. Điện trở. Định luật Ohm',
    text: 'Con chim đậu trên một dây điện mà không bị điện giật, bởi vì',
    options: {
      A: 'Chân chim có lớp vảy cách điện nên dòng điện không đi qua nó.',
      B: 'Điện trở cơ thể chim rất lớn hơn điện trở của đoạn dây giữa hai chân nó, nên dòng điện qua nó rất nhỏ.',
      C: 'Điện trở cơ thể chim xấp xỉ điện trở của đoạn dây giữa hai chân nó nên dòng điện qua nó rất nhỏ.',
      D: 'Điện trở cơ thể chim rất nhỏ hơn điện trở của đoạn dây giữa hai chân nó nên dòng điện qua nó rất nhỏ.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Cơ thể chim mắc song song với đoạn dây dẫn ngắn giữa hai chân chim. Vì điện trở cơ thể chim rất lớn so với điện trở đoạn dây dẫn đồng/nhôm rất ngắn đó ($R_{\\text{chim}} \\gg R_{\\text{dây}}$), hiệu điện thế giữa hai chân chim cực nhỏ nên dòng điện qua cơ thể chim không đáng kể.'
  },
  {
    id: '4.6', chapter: 4, page: 57, section: 'Dòng điện. Điện trở. Định luật Ohm',
    text: 'Người ta có thể bị điện giật nếu có dòng điện trên $40\\text{ mA}$ chạy qua cơ thể. Điện trở của cơ thể người vào khoảng $1,0\\text{ k}\\Omega$. Anh thợ điện với hai bàn tay đầy mồ hôi có thể làm việc an toàn với hiệu điện thế tối đa là',
    options: { A: '$50\\text{ V}$.', B: '$80\\text{ V}$.', C: '$40\\text{ V}$.', D: '$20\\text{ V}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Áp dụng định luật Ohm:\n$$U_{\\max} = I_{\\max}\\cdot R = (40\\cdot 10^{-3}\\text{ A})\\cdot (1,0\\cdot 10^3\\text{ }\\Omega) = 40\\text{ V}$$'
  },
  {
    id: '4.7', chapter: 4, page: 58, section: 'Dòng điện. Điện trở. Định luật Ohm',
    text: 'So sánh cường độ dòng điện $I_1$ qua bếp điện có điện trở $R_1 = 25\\text{ }\\Omega$ với dòng $I_2$ qua bóng đèn có điện trở $R_2 = 400\\text{ }\\Omega$ khi chúng đang hoạt động bình thường trong gia đình bạn.',
    options: { A: '$I_1 = 16I_2$.', B: '$I_2 = 16I_1$.', C: '$I_1 = I_2$.', D: '$I_1 = 8I_2$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Các thiết bị điện gia đình mắc song song vào cùng hiệu điện thế $U = 220\\text{ V}$.\nDo đó $I_1 R_1 = I_2 R_2 \\Rightarrow \\frac{I_1}{I_2} = \\frac{R_2}{R_1} = \\frac{400}{25} = 16 \\Rightarrow I_1 = 16I_2$.'
  },
  {
    id: '4.8', chapter: 4, page: 58, section: 'Dòng điện. Điện trở. Định luật Ohm',
    text: 'Cuộn dây kim loại dài $314\\text{ m}$ có điện trở suất $\\rho = 1,6\\cdot 10^{-8}\\text{ }\\Omega\\text{m}$, đường kính tiết diện $d = 2,0\\text{ mm}$. Điện trở của cuộn dây kim loại là',
    options: { A: '$1,6\\cdot 10^{-2}\\text{ }\\Omega$.', B: '$4,0\\cdot 10^{-3}\\text{ }\\Omega$.', C: '$8,0\\cdot 10^{-3}\\text{ }\\Omega$.', D: '$1,6\\text{ }\\Omega$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Bán kính tiết diện: $r = 1,0\\text{ mm} = 10^{-3}\\text{ m}$ ⇒ $S = \\pi r^2 = 3,14\\cdot 10^{-6}\\text{ m}^2$.\n$$R = \\rho\\frac{\\ell}{S} = 1,6\\cdot 10^{-8}\\cdot\\frac{314}{3,14\\cdot 10^{-6}} = 1,6\\text{ }\\Omega$$'
  },
  {
    id: '4.9', chapter: 4, page: 58, section: 'Dòng điện. Điện trở. Định luật Ohm',
    text: 'Hai dây dẫn cùng loại có điện trở lần lượt là $10\\text{ }\\Omega$ và $15\\text{ }\\Omega$. Hiệu số chiều dài của chúng là $20\\text{ m}$; tiết diện ngang của dây thứ nhất gấp đôi tiết diện ngang của dây thứ hai. Chiều dài các dây là',
    options: {
      A: '$\\ell_1 = 60\\text{ m};\\; \\ell_2 = 80\\text{ m}$.',
      B: '$\\ell_1 = 80\\text{ m};\\; \\ell_2 = 60\\text{ m}$.',
      C: '$\\ell_1 = 40\\text{ m};\\; \\ell_2 = 60\\text{ m}$.',
      D: '$\\ell_1 = 60\\text{ m};\\; \\ell_2 = 40\\text{ m}$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Hai dây cùng chất liệu ($\\rho_1 = \\rho_2$), có $S_1 = 2S_2$:\n$$\\frac{R_1}{R_2} = \\frac{\\ell_1}{S_1}\\cdot\\frac{S_2}{\\ell_2} = \\frac{\\ell_1}{2\\ell_2} = \\frac{10}{15} = \\frac{2}{3} \\Rightarrow \\frac{\\ell_1}{\\ell_2} = \\frac{4}{3}$$\nKết hợp $\\ell_1 - \\ell_2 = 20\\text{ m}$ ⇒ $\\ell_1 = 80\\text{ m}$, $\\ell_2 = 60\\text{ m}$.'
  },
  {
    id: '4.10', chapter: 4, page: 58, section: 'Dòng điện. Điện trở. Định luật Ohm',
    text: 'Hai điện trở $R_1 = 20\\text{ }\\Omega$, $R_2 = 30\\text{ }\\Omega$ ghép nối tiếp vào nguồn điện có hiệu điện thế $U = 24\\text{ V}$. Hiệu điện thế $U_1, U_2$ ở hai đầu $R_1, R_2$ là',
    options: {
      A: '$U_1 = U_2 = 12\\text{ V}$.',
      B: '$U_1 = 9,6\\text{ V};\\; U_2 = 14,4\\text{ V}$.',
      C: '$U_1 = 14,4\\text{ V};\\; U_2 = 9,6\\text{ V}$.',
      D: '$U_1 = U_2 = 24\\text{ V}$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Cường độ dòng điện mạch nối tiếp: $I = \\frac{U}{R_1 + R_2} = \\frac{24}{20 + 30} = 0,48\\text{ A}$.\n• $U_1 = I R_1 = 0,48\\cdot 20 = 9,6\\text{ V}$.\n• $U_2 = I R_2 = 0,48\\cdot 30 = 14,4\\text{ V}$.'
  },
  {
    id: '4.11', chapter: 4, page: 58, section: 'Dòng điện. Điện trở. Định luật Ohm',
    context: 'Mỗi điện trở trong sơ đồ hình 4.1 bằng $80\\text{ }\\Omega$. Trả lời các câu 4.11 – 4.14.',
    figure: '4.1',
    text: 'Điện trở tương đương của mạch khi dòng điện đi vào B và ra C là',
    options: { A: '$20\\text{ }\\Omega$.', B: '$80\\text{ }\\Omega$.', C: '$50\\text{ }\\Omega$.', D: '$40\\text{ }\\Omega$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Khi dòng vào B và ra C, mạch gồm 3 nhánh mắc song song giữa B và C: $(R_1 \\text{ nt } R_3) \\parallel R_5 \\parallel (R_2 \\text{ nt } R_4)$.\n$$\\frac{1}{R_{BC}} = \\frac{1}{2R} + \\frac{1}{R} + \\frac{1}{2R} = \\frac{2}{R} \\Rightarrow R_{BC} = \\frac{R}{2} = \\frac{80}{2} = 40\\text{ }\\Omega$$'
  },
  {
    id: '4.12', chapter: 4, page: 58, section: 'Dòng điện. Điện trở. Định luật Ohm',
    context: 'Mỗi điện trở trong sơ đồ hình 4.1 bằng $80\\text{ }\\Omega$. Trả lời các câu 4.11 – 4.14.',
    figure: '4.1',
    text: 'Điện trở tương đương của mạch khi dòng điện đi vào A và ra D là',
    options: { A: '$20\\text{ }\\Omega$.', B: '$40\\text{ }\\Omega$.', C: '$80\\text{ }\\Omega$.', D: '$50\\text{ }\\Omega$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Khi dòng vào A và ra D, mạch là cầu Wheatstone cân bằng ($R_1 R_4 = R_2 R_3$) nên không có dòng qua $R_5$ (bỏ $R_5$).\nMạch còn $(R_1 \\text{ nt } R_2) \\parallel (R_3 \\text{ nt } R_4)$ ⇒ $R_{AD} = (2R) \\parallel (2R) = R = 80\\text{ }\\Omega$.'
  },
  {
    id: '4.13', chapter: 4, page: 58, section: 'Dòng điện. Điện trở. Định luật Ohm',
    context: 'Mỗi điện trở trong sơ đồ hình 4.1 bằng $80\\text{ }\\Omega$. Trả lời các câu 4.11 – 4.14.',
    figure: '4.1',
    text: 'Điện trở tương đương của mạch khi dòng điện đi vào A và ra B là',
    options: { A: '$20\\text{ }\\Omega$.', B: '$40\\text{ }\\Omega$.', C: '$80\\text{ }\\Omega$.', D: '$50\\text{ }\\Omega$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Khi dòng vào A và ra B, phân tích cấu trúc mạch: $R_1 \\parallel \\Big(R_3 \\text{ nt } \\big[R_5 \\parallel (R_2 \\text{ nt } R_4)\\big]\\Big)$.\n• $R_{24} = 2R = 160\\text{ }\\Omega$.\n• $R_{5,24} = \\frac{80 \\cdot 160}{80 + 160} = \\frac{160}{3}\\text{ }\\Omega$.\n• $R_{\\text{nhánh dưới}} = 80 + \\frac{160}{3} = \\frac{400}{3}\\text{ }\\Omega$.\n• $R_{AB} = \\frac{80 \\cdot (400/3)}{80 + 400/3} = \\frac{5}{8}R = 50\\text{ }\\Omega$.'
  },
  {
    id: '4.14', chapter: 4, page: 58, section: 'Dòng điện. Điện trở. Định luật Ohm',
    context: 'Mỗi điện trở trong sơ đồ hình 4.1 bằng $80\\text{ }\\Omega$. Trả lời các câu 4.11 – 4.14.',
    figure: '4.1',
    text: 'Khi đặt vào A, B điện áp $12\\text{ V}$ thì dòng điện qua $R_1$ là',
    options: { A: '$0\\text{ A}$.', B: '$0,3\\text{ A}$.', C: '$0,75\\text{ A}$.', D: '$0,15\\text{ A}$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Điện trở $R_1$ mắc trực tiếp giữa hai điểm A và B nên $U_{R_1} = U_{AB} = 12\\text{ V}$.\n$$I_1 = \\frac{U_{AB}}{R_1} = \\frac{12}{80} = 0,15\\text{ A}$$'
  },
  {
    id: '4.15', chapter: 4, page: 59, section: 'Dòng điện. Điện trở. Định luật Ohm',
    context: 'Mỗi điện trở trong sơ đồ hình 4.2 đều bằng $240\\text{ }\\Omega$. Trả lời các câu 4.15 – 4.19.',
    figure: '4.2',
    text: 'Điện trở tương đương của mạch khi dòng điện đi vào A và ra C là',
    options: { A: '$120\\text{ }\\Omega$.', B: '$240\\text{ }\\Omega$.', C: '$80\\text{ }\\Omega$.', D: '$150\\text{ }\\Omega$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Giữa A và C có 3 nhánh song song: $(R_1 \\text{ nt } R_2) \\parallel R_5 \\parallel (R_4 \\text{ nt } R_3)$.\n$$R_{AC} = \\frac{R}{2} = \\frac{240}{2} = 120\\text{ }\\Omega$$'
  },
  {
    id: '4.16', chapter: 4, page: 59, section: 'Dòng điện. Điện trở. Định luật Ohm',
    context: 'Mỗi điện trở trong sơ đồ hình 4.2 đều bằng $240\\text{ }\\Omega$. Trả lời các câu 4.15 – 4.19.',
    figure: '4.2',
    text: 'Điện trở tương đương của mạch khi dòng điện đi vào A và ra B là',
    options: { A: '$120\\text{ }\\Omega$.', B: '$240\\text{ }\\Omega$.', C: '$80\\text{ }\\Omega$.', D: '$150\\text{ }\\Omega$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Cấu trúc mạch tương tự câu 4.13: $R_4 \\parallel \\Big(R_3 \\text{ nt } \\big[R_5 \\parallel (R_1 \\text{ nt } R_2)\\big]\\Big)$.\n$$R_{AB} = \\frac{5}{8}R = \\frac{5}{8}\\cdot 240 = 150\\text{ }\\Omega$$'
  },
  {
    id: '4.17', chapter: 4, page: 59, section: 'Dòng điện. Điện trở. Định luật Ohm',
    context: 'Mỗi điện trở trong sơ đồ hình 4.2 đều bằng $240\\text{ }\\Omega$. Trả lời các câu 4.15 – 4.19.',
    figure: '4.2',
    text: 'Điện trở tương đương của mạch khi dòng điện đi vào B và ra D là',
    options: { A: '$120\\text{ }\\Omega$.', B: '$240\\text{ }\\Omega$.', C: '$150\\text{ }\\Omega$.', D: '$80\\text{ }\\Omega$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Mạch cầu cân bằng giữa B và D ($V_A = V_C$), bỏ điện trở chéo $R_5$ ⇒ $(R_1 \\text{ nt } R_4) \\parallel (R_2 \\text{ nt } R_3) = (2R)\\parallel(2R) = R = 240\\text{ }\\Omega$.'
  },
  {
    id: '4.18', chapter: 4, page: 59, section: 'Dòng điện. Điện trở. Định luật Ohm',
    context: 'Mỗi điện trở trong sơ đồ hình 4.2 đều bằng $240\\text{ }\\Omega$. Trả lời các câu 4.15 – 4.19.',
    figure: '4.2',
    text: 'Khi đặt vào B, D điện áp $24\\text{ V}$ thì dòng điện qua $R_5$ là',
    options: { A: '$0\\text{ A}$.', B: '$0,16\\text{ A}$.', C: '$0,1\\text{ A}$.', D: '$0,05\\text{ A}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Vì cầu cân bằng nên $V_A = V_C \\Rightarrow U_{AC} = 0 \\Rightarrow I_5 = 0\\text{ A}$.'
  },
  {
    id: '4.19', chapter: 4, page: 59, section: 'Dòng điện. Điện trở. Định luật Ohm',
    context: 'Mỗi điện trở trong sơ đồ hình 4.2 đều bằng $240\\text{ }\\Omega$. Trả lời các câu 4.15 – 4.19.',
    figure: '4.2',
    text: 'Khi đặt vào A, C điện áp $24\\text{ V}$ thì dòng điện qua $R_5$ là',
    options: { A: '$0\\text{ A}$.', B: '$0,16\\text{ A}$.', C: '$0,1\\text{ A}$.', D: '$0,05\\text{ A}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Điện trở $R_5$ mắc trực tiếp giữa A và C nên $I_5 = \\frac{U_{AC}}{R_5} = \\frac{24}{240} = 0,1\\text{ A}$.'
  },
  {
    id: '4.20', chapter: 4, page: 59, section: 'Dòng điện. Điện trở. Định luật Ohm',
    starred: true,
    context: '*Mỗi điện trở trong sơ đồ hình 4.3 đều bằng $30\\text{ }\\Omega$. Trả lời các câu 4.20 – 4.22.',
    figure: '4.3',
    text: 'Điện trở tương đương của mạch khi dòng điện đi vào A ra C là',
    options: { A: '$16\\text{ }\\Omega$.', B: '$14\\text{ }\\Omega$.', C: '$20\\text{ }\\Omega$.', D: '$15\\text{ }\\Omega$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Do tính đối xứng qua đường chéo BD, ba nút B, O, D đẳng thế ($V_B = V_O = V_D$). Do đó hai điện trở OB và OD không có dòng đi qua (có thể bỏ).\nMạch trở thành 3 điện trở (AB, AO, AD) song song nối tiếp với 3 điện trở (CB, CO, CD) song song:\n$$R_{AC} = \\frac{R}{3} + \\frac{R}{3} = \\frac{2R}{3} = \\frac{2\\cdot 30}{3} = 20\\text{ }\\Omega$$'
  },
  {
    id: '4.21', chapter: 4, page: 59, section: 'Dòng điện. Điện trở. Định luật Ohm',
    starred: true,
    context: '*Mỗi điện trở trong sơ đồ hình 4.3 đều bằng $30\\text{ }\\Omega$. Trả lời các câu 4.20 – 4.22.',
    figure: '4.3',
    text: 'Điện trở tương đương của mạch khi dòng điện đi vào A ra B là',
    options: { A: '$15\\text{ }\\Omega$.', B: '$14\\text{ }\\Omega$.', C: '$20\\text{ }\\Omega$.', D: '$16\\text{ }\\Omega$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Đặt $V_A = 1$, $V_B = 0$. Do đối xứng qua đường trung trực của AB: $V_O = 0,5$ và $V_C = 1 - V_D$.\nPhương trình nút tại D ($V_D = x$): $(x - 1) + (x - 0,5) + (x - (1 - x)) = 0 \\Rightarrow 4x = 2,5 \\Rightarrow x = \\frac{5}{8}$.\nTổng dòng đi ra từ A:\n$$I = \\frac{1 - 0}{R} + \\frac{1 - 0,5}{R} + \\frac{1 - 5/8}{R} = \\frac{15}{8R} \\Rightarrow R_{AB} = \\frac{8}{15}R = \\frac{8}{15}\\cdot 30 = 16\\text{ }\\Omega$$'
  },
  {
    id: '4.22', chapter: 4, page: 59, section: 'Dòng điện. Điện trở. Định luật Ohm',
    starred: true,
    context: '*Mỗi điện trở trong sơ đồ hình 4.3 đều bằng $30\\text{ }\\Omega$. Trả lời các câu 4.20 – 4.22.',
    figure: '4.3',
    text: 'Điện trở tương đương của mạch khi dòng điện đi vào A ra O là',
    options: { A: '$15\\text{ }\\Omega$.', B: '$14\\text{ }\\Omega$.', C: '$20\\text{ }\\Omega$.', D: '$16\\text{ }\\Omega$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Đặt $V_A = 1$, $V_O = 0$. Do đối xứng qua đường chéo AC, $V_B = V_D = y$, đặt $V_C = z$.\n• Nút C: $(z - 0) + 2(z - y) = 0 \\Rightarrow z = \\frac{2}{3}y$.\n• Nút B: $(y - 1) + (y - 0) + (y - z) = 0 \\Rightarrow 3y - \\frac{2}{3}y = 1 \\Rightarrow y = \\frac{3}{7}$.\nTổng dòng đi ra từ A:\n$$I = \\frac{1 - 0}{R} + 2\\frac{1 - 3/7}{R} = \\frac{15}{7R} \\Rightarrow R_{AO} = \\frac{7}{15}R = \\frac{7}{15}\\cdot 30 = 14\\text{ }\\Omega$$'
  },
  {
    id: '4.23', chapter: 4, page: 60, section: 'Dòng điện. Điện trở. Định luật Ohm',
    figure: '4.4',
    text: 'Dòng điện $I = 1,0\\text{ A}$ đang nạp cho một ắc quy có $E = 1,3\\text{ V}$ như hình 4.4. Tính điện trở trong của ắc quy. Biết hiệu điện thế hai đầu đoạn mạch $U_{12} = 2,0\\text{ V}$.',
    options: { A: '$r = 1,0\\text{ }\\Omega$.', B: '$r = 1,2\\text{ }\\Omega$.', C: '$r = 0,7\\text{ }\\Omega$.', D: '$r = 0,9\\text{ }\\Omega$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Áp dụng định luật Ohm tổng quát đi từ 1 đến 2 (gặp cực dương $+$ trước ⇒ $+E$, đi cùng chiều dòng $I$ ⇒ $+Ir$):\n$$U_{12} = E + Ir \\Rightarrow r = \\frac{U_{12} - E}{I} = \\frac{2,0 - 1,3}{1,0} = 0,7\\text{ }\\Omega$$'
  },
  {
    id: '4.24', chapter: 4, page: 60, section: 'Dòng điện. Điện trở. Định luật Ohm',
    figure: '4.5',
    text: 'Cho đoạn mạch như hình 4.5. Công thức nào sau đây tính hiệu điện thế giữa hai đầu đoạn mạch?',
    options: {
      A: '$U_{AB} = E - I\\cdot(R + r)$.',
      B: '$U_{AB} = E + I\\cdot(R + r)$.',
      C: '$U_{AB} = E - I\\cdot R$.',
      D: '$U_{AB} = E - I\\cdot r$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Trên Hình 4.5, đi từ A sang B ta gặp cực dương (vạch dài) của nguồn trước ⇒ $+E$, và đi NGƯỢC chiều mũi tên dòng điện $I$ ⇒ $-I(R + r)$.\nVậy $U_{AB} = E - I\\cdot(R + r)$.'
  },
  {
    id: '4.25', chapter: 4, page: 60, section: 'Dòng điện. Điện trở. Định luật Ohm',
    figure: '4.6',
    text: 'Hiệu điện thế $U_{PQ}$ giữa hai đầu đoạn mạch PQ trong hình 4.6 có giá trị bằng',
    options: { A: '$57\\text{ V}$.', B: '$-57\\text{ V}$.', C: '$60\\text{ V}$.', D: '$-60\\text{ V}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Áp dụng định luật Ohm tổng quát đi từ P sang Q (ngược chiều dòng $I = 3\\text{ A}$ hướng sang trái):\n• Tổng đại số suất điện động (gặp $+$ trước lấy $+$, gặp $-$ trước lấy $-$):\n$$\\sum E = (+2) + (-3) + (+6) + (-5) = 0\\text{ V}$$\n• Tổng điện trở toàn đoạn mạch:\n$$\\sum R = 1 + 5 + 2 + 1 + 8 + 2 = 19\\text{ }\\Omega$$\n• Vì đi từ P sang Q ngược chiều dòng $I = 3\\text{ A}$:\n$$U_{PQ} = \\sum E - I\\sum R = 0 - 3\\cdot 19 = -57\\text{ V}$$'
  },
  {
    id: '4.26', chapter: 4, page: 60, section: 'Dòng điện. Điện trở. Định luật Ohm',
    context: 'Cho mạch điện như hình 4.7: $E_1 = 12\\text{ V}$, $E_2 = 6\\text{ V}$, $r_1 = r_2 = 1\\text{ }\\Omega$, $R_1 = R_2 = 5\\text{ }\\Omega$, $R_V = \\infty$. Bỏ qua điện trở ampe kế và điện trở dây nối. Trả lời câu 4.26 – 4.27.',
    figure: '4.7',
    text: 'Số chỉ ampe kế là',
    options: { A: '$I_A = 1,5\\text{ A}$.', B: '$I_A = 4,0\\text{ A}$.', C: '$I_A = 1,3\\text{ A}$.', D: '$I_A = 0,5\\text{ A}$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Vì $R_V = \\infty$ nên không có dòng qua vôn kế; mạch chỉ gồm 1 vòng kín có $E_1$ và $E_2$ mắc xung đối (cả hai cực dương đều hướng về phía bên trái M).\n$$I_A = \\frac{E_1 - E_2}{R_1 + r_1 + R_2 + r_2} = \\frac{12 - 6}{5 + 1 + 5 + 1} = \\frac{6}{12} = 0,5\\text{ A}$$'
  },
  {
    id: '4.27', chapter: 4, page: 61, section: 'Dòng điện. Điện trở. Định luật Ohm',
    context: 'Cho mạch điện như hình 4.7: $E_1 = 12\\text{ V}$, $E_2 = 6\\text{ V}$, $r_1 = r_2 = 1\\text{ }\\Omega$, $R_1 = R_2 = 5\\text{ }\\Omega$, $R_V = \\infty$. Bỏ qua điện trở ampe kế và điện trở dây nối. Trả lời câu 4.26 – 4.27.',
    figure: '4.7',
    text: 'Số chỉ vôn kế là',
    options: { A: '$U_V = 9\\text{ V}$.', B: '$U_V = 10\\text{ V}$.', C: '$U_V = 11\\text{ V}$.', D: '$U_V = 12\\text{ V}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Vì $E_1 > E_2$, dòng điện thực tế $I = 0,5\\text{ A}$ chạy ngược chiều kim đồng hồ (đi từ N sang M ở nhánh trên và từ M sang N ở nhánh dưới).\nXét nhánh trên từ M đến N (gặp cực $+$ của $E_1$, đi ngược chiều dòng $I$):\n$$U_V = U_{MN} = E_1 - I(R_1 + r_1) = 12 - 0,5\\cdot(5 + 1) = 9\\text{ V}$$\n(Kiểm tra nhánh dưới từ M đến N: $U_{MN} = E_2 + I(R_2 + r_2) = 6 + 0,5\\cdot 6 = 9\\text{ V}$, hoàn toàn khớp!)'
  },
  {
    id: '4.28', chapter: 4, page: 61, section: 'Dòng điện. Điện trở. Định luật Ohm',
    starred: true,
    context: '*Cho mạch điện như hình 4.8. Trong đó $R_0 = 12\\text{ }\\Omega$, $AB = 100\\text{ cm}$ là một dây điện trở đồng chất, tiết diện đều. Trả lời câu 4.28 – 4.29.',
    figure: '4.8',
    text: 'Nếu $AC = 60\\text{ cm}$ và điện kế chỉ số 0 thì $R_x$ là',
    options: { A: '$8\\text{ }\\Omega$.', B: '$24\\text{ }\\Omega$.', C: '$18\\text{ }\\Omega$.', D: '$12\\text{ }\\Omega$.' },
    bookKey: 'C', answer: 'A',
    errata: 'ĐÍNH CHÍNH ĐÁP ÁN SBT GỐC: Cuối sách in đáp án C ($18\\text{ }\\Omega$) do lật ngược tỉ số cầu cân bằng ($R_x = R_0\\cdot\\frac{AC}{CB} = 18\\text{ }\\Omega$). Theo đúng Hình 4.8 ($R_0$ nằm trên nhánh AM phía A, $R_x$ nằm trên nhánh MB phía B), điều kiện cân bằng cầu Wheatstone là $\\frac{R_0}{R_x} = \\frac{R_{AC}}{R_{CB}} = \\frac{AC}{CB} = \\frac{60}{40} \\Rightarrow R_x = 8\\text{ }\\Omega$ (A). (Kiểm chứng ngay ở câu 4.29 kế tiếp: $AC = 80\\text{ cm}, CB = 20\\text{ cm}, R_x = 3\\text{ }\\Omega$ cho $\\frac{12}{3} = \\frac{80}{20} = 4$ và sách công nhận cân bằng — đáp án A!)',
    solution: 'Mạch điện Hình 4.8 là cầu Wheatstone dây trượt. Khi điện kế G chỉ 0 ($V_M = V_C$), cầu cân bằng:\n$$\\frac{R_0}{R_x} = \\frac{R_{AC}}{R_{CB}} = \\frac{AC}{AB - AC} = \\frac{60}{40} = \\frac{3}{2}$$\n$$\\Rightarrow R_x = \\frac{2}{3}R_0 = \\frac{2}{3}\\cdot 12 = 8\\text{ }\\Omega$$\n(Chọn **A** theo chuẩn Vật lý; lưu ý cuối SBT in nhầm đáp án C do đảo tỉ số).'
  },
  {
    id: '4.29', chapter: 4, page: 61, section: 'Dòng điện. Điện trở. Định luật Ohm',
    starred: true,
    context: '*Cho mạch điện như hình 4.8. Trong đó $R_0 = 12\\text{ }\\Omega$, $AB = 100\\text{ cm}$ là một dây điện trở đồng chất, tiết diện đều. Trả lời câu 4.28 – 4.29.',
    figure: '4.8',
    text: 'Nếu $AC = 80\\text{ cm}$ và $R_x = 3\\text{ }\\Omega$ thì',
    options: {
      A: 'số chỉ của điện kế bằng không.',
      B: 'chiều dòng điện qua điện kế từ M đến C.',
      C: 'chiều dòng điện qua điện kế từ C đến M.',
      D: 'dòng điện không qua $R_x$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Kiểm tra tỉ số cầu Wheatstone với $AC = 80\\text{ cm}$, $CB = 20\\text{ cm}$, $R_0 = 12\\text{ }\\Omega$, $R_x = 3\\text{ }\\Omega$:\n$$\\frac{R_0}{R_x} = \\frac{12}{3} = 4 = \\frac{80}{20} = \\frac{AC}{CB}$$\nCầu hoàn toàn cân bằng ($V_M = V_C$) ⇒ số chỉ của điện kế bằng không.'
  },

  // ===== SECTION 2: Định luật Kirchhoff. Phân giải mạch điện (4.30 - 4.60) =====
  {
    id: '4.30', chapter: 4, page: 61, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    figure: '4.9',
    text: 'Trong mạch điện ở hình 4.9 có bao nhiêu nút và bao nhiêu vòng kín?',
    options: {
      A: 'Hai nút và hai vòng.',
      B: 'Hai nút và ba vòng.',
      C: 'Hai nút và một vòng.',
      D: 'Một nút và ba vòng.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Mạch Hình 4.9 có:\n• **2 nút** (nút trên giữa và nút dưới giữa, mỗi nút là giao điểm của 3 nhánh).\n• **3 vòng kín** (vòng mắt lưới trái, vòng mắt lưới phải và vòng ngoài cùng).'
  },
  {
    id: '4.31', chapter: 4, page: 61, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.10. Vận dụng định luật Kirchhoff 1 tại các nút để giải từ câu 4.31 đến câu 4.32.',
    figure: '4.10',
    text: 'Tính độ lớn của dòng điện $I_4$.',
    options: { A: '$I_4 = 3,0\\text{ A}$.', B: '$I_4 = 15\\text{ A}$.', C: '$I_4 = 1,0\\text{ A}$.', D: '$I_4 = 5,0\\text{ A}$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Áp dụng định luật Kirchhoff 1 tại nút $c$ (ba nhánh $I_4, I_5, I_6$ gộp lại thành $I_7 = 10\\text{ A}$):\n$$I_4 + I_5 + I_6 = I_7 \\Rightarrow I_4 = 10 - 3 - 2 = 5,0\\text{ A}$$'
  },
  {
    id: '4.32', chapter: 4, page: 62, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.10. Vận dụng định luật Kirchhoff 1 tại các nút để giải từ câu 4.31 đến câu 4.32.',
    figure: '4.10',
    text: 'Tính độ lớn của dòng điện $I_3$.',
    options: { A: '$I_3 = 3,0\\text{ A}$.', B: '$I_3 = 10\\text{ A}$.', C: '$I_3 = 1,0\\text{ A}$.', D: '$I_3 = 5,0\\text{ A}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Áp dụng định luật Kirchhoff 1 tại nút $b$ (dòng $I_3$ rẽ thành $I_4, I_5, I_6$):\n$$I_3 = I_4 + I_5 + I_6 = I_7 = 10\\text{ A}$$'
  },
  {
    id: '4.33', chapter: 4, page: 62, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.11. Vận dụng định luật Kirchhoff 1 tại các nút để giải từ câu 4.33 đến câu 4.34.',
    figure: '4.11',
    text: 'Tính độ lớn và chiều của dòng $I_3$.',
    options: {
      A: '$I_3 = 7\\text{ A}$, chiều từ B đến C.',
      B: '$I_3 = 4\\text{ A}$, chiều từ C đến B.',
      C: '$I_3 = 3\\text{ A}$, chiều từ B đến C.',
      D: '$I_3 = 1\\text{ A}$, chiều từ C đến B.'
    },
    bookKey: 'D', answer: 'D',
    solution: '• Tại nút A: $I = I_1 + I_2 \\Rightarrow I_2 = 10 - 3 = 7\\text{ A}$ (đi xuống nút C).\n• Tại nút C: dòng vào là $I_2 = 7\\text{ A}$, dòng đi xuống là $I_4 = 6\\text{ A} < 7\\text{ A}$ ⇒ dòng còn lại $I_3 = 7 - 6 = 1\\text{ A}$ phải đi RA khỏi C sang B (chiều từ C đến B).'
  },
  {
    id: '4.34', chapter: 4, page: 62, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.11. Vận dụng định luật Kirchhoff 1 tại các nút để giải từ câu 4.33 đến câu 4.34.',
    figure: '4.11',
    text: 'Dòng điện $I_5$ có độ lớn bằng',
    options: { A: '$4\\text{ A}$.', B: '$3\\text{ A}$.', C: '$5\\text{ A}$.', D: '$2\\text{ A}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Tại nút B, có hai dòng đi vào là $I_1 = 3\\text{ A}$ và $I_3 = 1\\text{ A}$ (từ C sang B) ⇒ dòng đi ra xuống D là:\n$$I_5 = I_1 + I_3 = 3 + 1 = 4\\text{ A}$$'
  },
  {
    id: '4.35', chapter: 4, page: 62, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.12. Trả lời các câu 4.35–4.37.',
    figure: '4.12',
    text: 'Mạch điện gồm bao nhiêu nút?',
    options: { A: 'Sáu nút.', B: 'Hai nút.', C: 'Ba nút.', D: 'Bốn nút.' },
    bookKey: 'D', answer: 'D',
    solution: 'Trên sơ đồ Hình 4.12 có 4 giao điểm nối từ 3 nhánh trở lên (nút A, nút B ở đường trên và 2 điểm nút tương ứng ở chân nhánh $R_3$ và chân nhánh nguồn dòng $I$ ở đường dưới) ⇒ Bốn nút.'
  },
  {
    id: '4.36', chapter: 4, page: 62, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.12. Trả lời các câu 4.35–4.37.',
    figure: '4.12',
    text: 'Biểu thức định luật Kirchhoff cho nút B nào sau đây là **sai**?',
    options: {
      A: '$I = I_1 - I_2$.',
      B: '$I_1 = I + I_2$.',
      C: '$I = I_1 + I_2$.',
      D: '$I_2 = I_1 - I$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Tại nút B trên Hình 4.12: dòng $I_2$ đi vào từ trái, nguồn dòng $I$ đi vào từ dưới lên, dòng $I_1$ đi ra sang phải.\nPhương trình Kirchhoff 1 đúng: $I_1 = I + I_2 \\Leftrightarrow I = I_1 - I_2 \\Leftrightarrow I_2 = I_1 - I$.\nDo đó phương án **C** ($I = I_1 + I_2$) là **sai**.'
  },
  {
    id: '4.37', chapter: 4, page: 62, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.12. Trả lời các câu 4.35–4.37.',
    figure: '4.12',
    text: 'Biểu thức định luật Kirchhoff cho vòng (b) là',
    options: {
      A: '$I_2 R_2 - I_1 R_1 - I_3 R_3 = 0$.',
      B: '$I_2 R_2 + I_1 R_1 + I_3 R_3 = 0$.',
      C: '$I_2 R_2 - I_1 R_1 + I_3 R_3 = 0$.',
      D: '$I_2 R_2 + I_1 R_1 - I_3 R_3 = 0$.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Vòng (b) trên Hình 4.12 chạy theo chiều kim đồng hồ qua các nhánh $R_2, R_1, R_3$:\n• Qua $R_2$: cùng chiều $I_2 \\Rightarrow +I_2 R_2$.\n• Qua $R_1$: cùng chiều $I_1 \\Rightarrow +I_1 R_1$.\n• Qua $R_3$: đi từ dưới lên, ngược chiều $I_3 \\Rightarrow -I_3 R_3$.\nVậy: $I_2 R_2 + I_1 R_1 - I_3 R_3 = 0$.'
  },
  {
    id: '4.38', chapter: 4, page: 63, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch như hình 4.13. Trả lời các câu từ 4.38 đến 4.39.',
    figure: '4.13',
    text: 'Biểu thức định luật Kirchhoff cho nút B là',
    options: {
      A: '$I = I_1 - I_2$.',
      B: '$I_1 = I + I_2$.',
      C: '$I = I_1 + I_2$.',
      D: '$I_2 = I_1 + I$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Quan sát chiều các mũi tên trên Hình 4.13: nhánh giữa có dòng $I$ đi VÀO nút B (từ trái sang phải), còn nhánh trên $I_1$ và nhánh dưới $I_2$ đều có mũi tên sang trái tức đi RA khỏi nút B.\nTheo Kirchhoff 1 tại nút B: $I = I_1 + I_2$.'
  },
  {
    id: '4.39', chapter: 4, page: 63, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch như hình 4.13. Trả lời các câu từ 4.38 đến 4.39.',
    figure: '4.13',
    text: 'Biểu thức định luật Kirchhoff cho vòng (a) là',
    options: {
      A: '$I_2 R_2 + IR - E_2 = 0$.',
      B: '$I_1 R_1 + IR - E_1 = 0$.',
      C: '$I_1(R_1 + r_1) + IR - E_1 = 0$.',
      D: '$I_2(R_2 + r_2) + IR - E_2 = 0$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Đi theo chiều vòng (a) (ngược chiều kim đồng hồ trên Hình 4.13):\n• Trên nhánh trên (đi từ phải sang trái): gặp cực âm $(-)$ của $E_1$ trước ⇒ $-E_1$, đi cùng chiều $I_1$ qua $r_1$ và $R_1$ ⇒ $+I_1(R_1 + r_1)$.\n• Trên nhánh giữa (đi từ trái sang phải): đi cùng chiều $I$ qua $R$ ⇒ $+IR$.\nPhương trình vòng (a): $I_1(R_1 + r_1) + IR - E_1 = 0$.'
  },
  {
    id: '4.40', chapter: 4, page: 63, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.14. Biết: $E_1 = 6\\text{ V}$; $E_2 = 24\\text{ V}$; $r_1 = r_2 = 1\\text{ }\\Omega$; $R_1 = 9\\text{ }\\Omega$; $R_2 = 7\\text{ }\\Omega$; $R_V = \\infty$. Trả lời các câu 4.40 – 4.42.',
    figure: '4.14',
    text: 'Vôn kế chỉ bao nhiêu, cực dương của vôn kế nối vào điểm nào?',
    options: {
      A: '$16\\text{ V}$, nối vào M.',
      B: '$16\\text{ V}$, nối vào N.',
      C: '$12\\text{ V}$, nối vào M.',
      D: '$12\\text{ V}$, nối vào N.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Vì $R_V = \\infty$, dòng chỉ chạy trong vòng ngoài. Quan sát cực nguồn trên Hình 4.14: $E_2$ có cực $+$ hướng xuống A (đẩy dòng ngược chiều kim đồng hồ), $E_1$ có cực $+$ hướng sang B (đẩy dòng cùng chiều kim đồng hồ) ⇒ hai nguồn mắc xung đối.\nCường độ dòng điện mạch kín (chạy ngược chiều kim đồng hồ $N \\to A \\to M \\to B \\to N$):\n$$I = \\frac{E_2 - E_1}{R_1 + R_2 + r_1 + r_2} = \\frac{24 - 6}{9 + 7 + 1 + 1} = 1,0\\text{ A}$$\nXét đoạn M → B → N (đi cùng chiều $I$, gặp cực $+$ của $E_1$ trước):\n$$U_{MN} = V_M - V_N = E_1 + I(R_1 + r_1) = 6 + 1,0\\cdot(9 + 1) = +16\\text{ V}$$\nVì $V_M > V_N$ nên vôn kế chỉ $16\\text{ V}$ và cực dương nối vào điểm **M**.'
  },
  {
    id: '4.41', chapter: 4, page: 63, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.14. Biết: $E_1 = 6\\text{ V}$; $E_2 = 24\\text{ V}$; $r_1 = r_2 = 1\\text{ }\\Omega$; $R_1 = 9\\text{ }\\Omega$; $R_2 = 7\\text{ }\\Omega$; $R_V = \\infty$. Trả lời các câu 4.40 – 4.42.',
    figure: '4.14',
    text: 'Nguồn nào phát điện, nguồn nào thu điện?',
    options: {
      A: 'Nguồn $E_1$ phát điện, nguồn $E_2$ thu điện.',
      B: 'Nguồn $E_1$ thu điện, nguồn $E_2$ phát điện.',
      C: 'Cả hai nguồn đều phát điện.',
      D: 'Cả hai nguồn đều thu điện.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Hai nguồn mắc xung đối và $E_2 = 24\\text{ V} > E_1 = 6\\text{ V}$ nên dòng điện đi ra từ cực dương của $E_2$ (phát điện) và đi vào cực dương của $E_1$ (thu điện).'
  },
  {
    id: '4.42', chapter: 4, page: 63, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.14. Biết: $E_1 = 6\\text{ V}$; $E_2 = 24\\text{ V}$; $r_1 = r_2 = 1\\text{ }\\Omega$; $R_1 = 9\\text{ }\\Omega$; $R_2 = 7\\text{ }\\Omega$; $R_V = \\infty$. Trả lời các câu 4.40 – 4.42.',
    figure: '4.14',
    text: 'Hiệu điện thế $U_{AB}$ bằng',
    options: { A: '$30\\text{ V}$.', B: '$18\\text{ V}$.', C: '$16\\text{ V}$.', D: '$28\\text{ V}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Đi theo nhánh A → M → B (cùng chiều dòng $I = 1,0\\text{ A}$, qua $R_2$ và $R_1$):\n$$U_{AB} = I(R_2 + R_1) = 1,0\\cdot(7 + 9) = 16\\text{ V}$$'
  },
  {
    id: '4.43', chapter: 4, page: 64, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.15. Biết: $E_1 = 24\\text{ V}$; $E_2 = 9\\text{ V}$; $R_1 = 14\\text{ }\\Omega$; $R_2 = 8\\text{ }\\Omega$; $r_1 = r_2 = 1\\text{ }\\Omega$; $R_A = 0$. Trả lời các câu 4.43 – 4.46.',
    figure: '4.15',
    text: 'Số chỉ của ampe kế là bao nhiêu; cực dương của ampe kế nối vào điểm nào?',
    options: {
      A: '$0,6\\text{ A}$; nối vào M.',
      B: '$0,6\\text{ A}$; nối vào N.',
      C: '$2,6\\text{ A}$; nối vào N.',
      D: '$2,6\\text{ A}$; nối vào M.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Vì $R_A = 0$ nên hai điểm M và N chập nhau ($V_M = V_N$), tách mạch thành 2 vòng độc lập:\n• Vòng trên-phải ($E_1, r_1, R_1$): $I_1 = \\frac{E_1}{R_1 + r_1} = \\frac{24}{14 + 1} = 1,6\\text{ A}$, chạy từ cực $+$ của $E_1$ qua $R_1$ vào M rồi qua ampe kế từ M → N.\n• Vòng dưới-trái ($E_2, r_2, R_2$): $I_2 = \\frac{E_2}{R_2 + r_2} = \\frac{9}{8 + 1} = 1,0\\text{ A}$, chạy từ cực $+$ của $E_2$ qua $R_2$ vào M rồi qua ampe kế từ M → N.\n⇒ Dòng qua ampe kế có chiều từ M đến N (cực dương nối vào **M**) với độ lớn:\n$$I_A = I_1 + I_2 = 1,6 + 1,0 = 2,6\\text{ A}$$'
  },
  {
    id: '4.44', chapter: 4, page: 64, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.15. Biết: $E_1 = 24\\text{ V}$; $E_2 = 9\\text{ V}$; $R_1 = 14\\text{ }\\Omega$; $R_2 = 8\\text{ }\\Omega$; $r_1 = r_2 = 1\\text{ }\\Omega$; $R_A = 0$. Trả lời các câu 4.43 – 4.46.',
    figure: '4.15',
    text: 'Dòng điện chạy qua $R_2$ bằng',
    options: { A: '$1,0\\text{ A}$.', B: '$1,2\\text{ A}$.', C: '$0,8\\text{ A}$.', D: '$2,6\\text{ A}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Dòng điện chạy trong vòng dưới-trái qua $R_2$ là:\n$$I_2 = \\frac{E_2}{R_2 + r_2} = \\frac{9}{8 + 1} = 1,0\\text{ A}$$'
  },
  {
    id: '4.45', chapter: 4, page: 64, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.15. Biết: $E_1 = 24\\text{ V}$; $E_2 = 9\\text{ V}$; $R_1 = 14\\text{ }\\Omega$; $R_2 = 8\\text{ }\\Omega$; $r_1 = r_2 = 1\\text{ }\\Omega$; $R_A = 0$. Trả lời các câu 4.43 – 4.46.',
    figure: '4.15',
    text: 'Nguồn nào phát điện, nguồn nào thu điện?',
    options: {
      A: 'Nguồn $E_1$ phát điện, nguồn $E_2$ thu điện.',
      B: 'Nguồn $E_1$ thu điện, nguồn $E_2$ phát điện.',
      C: 'Cả hai nguồn đều phát điện.',
      D: 'Cả hai nguồn đều thu điện.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Nhờ ampe kế $R_A = 0$ nối tắt M và N, mỗi nguồn cấp dòng cho vòng độc lập của riêng mình (dòng đều đi ra từ cực dương của cả $E_1$ và $E_2$) ⇒ **Cả hai nguồn đều phát điện**.'
  },
  {
    id: '4.46', chapter: 4, page: 64, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    context: 'Cho mạch điện như hình 4.15. Biết: $E_1 = 24\\text{ V}$; $E_2 = 9\\text{ V}$; $R_1 = 14\\text{ }\\Omega$; $R_2 = 8\\text{ }\\Omega$; $r_1 = r_2 = 1\\text{ }\\Omega$; $R_A = 0$. Trả lời các câu 4.43 – 4.46.',
    figure: '4.15',
    text: 'Hiệu điện thế $U_{AB}$ bằng',
    options: { A: '$15\\text{ V}$.', B: '$14,4\\text{ V}$.', C: '$-14,4\\text{ V}$.', D: '$-15\\text{ V}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Tương ứng các đỉnh A (góc dưới trái) và B (góc trên phải) như Hình 4.14:\n• $V_A - V_M = I_2 R_2 = 1,0\\cdot 8 = 8,0\\text{ V}$.\n• $V_B - V_M = I_1 R_1 = 1,6\\cdot 14 = 22,4\\text{ V}$.\n$$U_{AB} = V_A - V_B = 8,0 - 22,4 = -14,4\\text{ V}$$'
  },
  {
    id: '4.47', chapter: 4, page: 64, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện hình 4.16; biết $E_1 = 4,5\\text{ V}$, $r_1 = 0,2\\text{ }\\Omega$, $E_2 = 16\\text{ V}$, $r_2 = 0,6\\text{ }\\Omega$, $R = 4,2\\text{ }\\Omega$, $R_A = 0$, $R_V = \\infty$. Trong trường hợp các khóa $K_1, K_2$ đều ngắt, hãy trả lời từ câu 4.47 đến câu 4.49.',
    figure: '4.16',
    text: 'Số chỉ ampe kế là',
    options: { A: '$5,0\\text{ A}$.', B: '$4,5\\text{ A}$.', C: '$2,3\\text{ A}$.', D: '$6,0\\text{ A}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Khi $K_1, K_2$ đều ngắt:\n• Hai nguồn $E_1, E_2$ mắc xung đối (cực âm nối với cực âm ở giữa) ⇒ $E_b = E_2 - E_1 = 16 - 4,5 = 11,5\\text{ V}$, $r_b = r_1 + r_2 = 0,8\\text{ }\\Omega$.\n• Mạch ngoài gồm $\\Big[R \\parallel (R/2 + R/2)\\Big] \\text{ nt } (R/2) = \\frac{R}{2} + \\frac{R}{2} = R = 4,2\\text{ }\\Omega$.\n$$I_A = \\frac{E_b}{R_{\\text{ngoài}} + r_b} = \\frac{11,5}{4,2 + 0,8} = \\frac{11,5}{5,0} = 2,3\\text{ A}$$'
  },
  {
    id: '4.48', chapter: 4, page: 64, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện hình 4.16; biết $E_1 = 4,5\\text{ V}$, $r_1 = 0,2\\text{ }\\Omega$, $E_2 = 16\\text{ V}$, $r_2 = 0,6\\text{ }\\Omega$, $R = 4,2\\text{ }\\Omega$, $R_A = 0$, $R_V = \\infty$. Trong trường hợp các khóa $K_1, K_2$ đều ngắt, hãy trả lời từ câu 4.47 đến câu 4.49.',
    figure: '4.16',
    text: 'Số chỉ vôn kế bằng',
    options: { A: '$9,66\\text{ V}$.', B: '$10,00\\text{ V}$.', C: '$8,20\\text{ V}$.', D: '$11,66\\text{ V}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Vôn kế đo hiệu điện thế hai đầu mạch ngoài (hoặc hai cực bộ nguồn):\n$$U_V = I\\cdot R_{\\text{ngoài}} = 2,3\\cdot 4,2 = 9,66\\text{ V}$$'
  },
  {
    id: '4.49', chapter: 4, page: 64, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện hình 4.16; biết $E_1 = 4,5\\text{ V}$, $r_1 = 0,2\\text{ }\\Omega$, $E_2 = 16\\text{ V}$, $r_2 = 0,6\\text{ }\\Omega$, $R = 4,2\\text{ }\\Omega$, $R_A = 0$, $R_V = \\infty$. Trong trường hợp các khóa $K_1, K_2$ đều ngắt, hãy trả lời từ câu 4.47 đến câu 4.49.',
    figure: '4.16',
    text: 'Chọn phát biểu đúng về các nguồn.',
    options: {
      A: 'Cả hai nguồn $E_1$ và $E_2$ là nguồn phát.',
      B: 'Nguồn $E_2$ đang phát, nguồn $E_1$ đang thu.',
      C: 'Nguồn $E_1$ đang phát, nguồn $E_2$ đang thu.',
      D: 'Chưa thể kết luận được.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Hai nguồn mắc xung đối và $E_2 = 16\\text{ V} > E_1 = 4,5\\text{ V}$ ⇒ nguồn $E_2$ đang phát điện, nguồn $E_1$ đang thu điện.'
  },
  {
    id: '4.50', chapter: 4, page: 65, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện như hình 4.17. Bỏ qua điện trở trong của các nguồn điện. Trả lời các câu hỏi 4.50 – 4.56.',
    figure: '4.17',
    text: 'Giá trị của dòng $I_1$ là',
    options: { A: '$2,0\\text{ A}$.', B: '$1,0\\text{ A}$.', C: '$-1,0\\text{ A}$.', D: '$-3,0\\text{ A}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Chọn gốc điện thế tại $D$ ($V_D = V_d = V_c = V_C = V_f = V_N = 0$, vì dây $f\\text{–}c\\text{–}d$ không có điện trở). Đặt $V_b = V_B = V_a = V_A = x$:\n• Nhánh giữa: $I_1 = \\frac{x + 10}{6}$.\n• Nhánh trên ($I_2$ đi $b \\to M \\to f \\to c$): $I_2 = \\frac{x - 14}{4}$.\n• Nhánh dưới ($I_3$ đi $c \\to d \\to 2\\Omega \\to a$): $I_3 = \\frac{0 - x}{2} = -\\frac{x}{2}$.\nPhương trình Kirchhoff 1 tại nút $c$ ($I_1 + I_2 = I_3$):\n$$\\frac{x + 10}{6} + \\frac{x - 14}{4} = -\\frac{x}{2} \\Rightarrow 2(x + 10) + 3(x - 14) = -6x \\Rightarrow 11x = 22 \\Rightarrow x = 2,0\\text{ V}$$\nThay vào tính $I_1$: $I_1 = \\frac{2 + 10}{6} = 2,0\\text{ A}$.'
  },
  {
    id: '4.51', chapter: 4, page: 65, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện như hình 4.17. Bỏ qua điện trở trong của các nguồn điện. Trả lời các câu hỏi 4.50 – 4.56.',
    figure: '4.17',
    text: 'Giá trị của dòng $I_2$ là',
    options: { A: '$2,0\\text{ A}$.', B: '$3,0\\text{ A}$.', C: '$-2,0\\text{ A}$.', D: '$-3,0\\text{ A}$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Từ kết quả câu 4.50 ($V_b = 2,0\\text{ V}$, $V_c = 0\\text{ V}$):\n$$I_2 = \\frac{V_b - 14}{4} = \\frac{2,0 - 14}{4} = -3,0\\text{ A}$$'
  },
  {
    id: '4.52', chapter: 4, page: 65, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện như hình 4.17. Bỏ qua điện trở trong của các nguồn điện. Trả lời các câu hỏi 4.50 – 4.56.',
    figure: '4.17',
    text: 'Giá trị của dòng $I_3$ là',
    options: { A: '$2,0\\text{ A}$.', B: '$1,0\\text{ A}$.', C: '$-2,0\\text{ A}$.', D: '$-1,0\\text{ A}$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Từ nút $c$: $I_3 = I_1 + I_2 = 2,0 + (-3,0) = -1,0\\text{ A}$ (hoặc $I_3 = -\\frac{V_b}{2} = -1,0\\text{ A}$).'
  },
  {
    id: '4.53', chapter: 4, page: 65, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện như hình 4.17. Bỏ qua điện trở trong của các nguồn điện. Trả lời các câu hỏi 4.50 – 4.56.',
    figure: '4.17',
    text: 'Chọn điểm D là gốc điện thế. Điện thế tại điểm B là',
    options: { A: '$V_B = 2,0\\text{ V}$.', B: '$V_B = -2,0\\text{ V}$.', C: '$V_B = 4,0\\text{ V}$.', D: '$V_B = -4,0\\text{ V}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Với $V_D = 0$, ta đã giải được ở câu 4.50: $V_B = V_A = -I_3\\cdot 2 = -(-1,0)\\cdot 2 = 2,0\\text{ V}$.'
  },
  {
    id: '4.54', chapter: 4, page: 65, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện như hình 4.17. Bỏ qua điện trở trong của các nguồn điện. Trả lời các câu hỏi 4.50 – 4.56.',
    figure: '4.17',
    text: 'Chọn điểm D là gốc điện thế. Điện thế tại điểm M là',
    options: { A: '$V_M = 14\\text{ V}$.', B: '$V_M = -12\\text{ V}$.', C: '$V_M = 12\\text{ V}$.', D: '$V_M = -14\\text{ V}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Vì dây $f\\text{–}c\\text{–}d$ đẳng thế ($V_f = V_D = 0$) và nguồn lý tưởng $14,0\\text{ V}$ có cực $+$ ở phía M, cực $-$ ở phía $f$:\n$$V_M = V_f + 14,0 = 14\\text{ V}$$\n(Kiểm tra qua $4,0\\text{ }\\Omega$: $V_M = V_B - 4I_2 = 2 - 4(-3) = 14\\text{ V}$!)'
  },
  {
    id: '4.55', chapter: 4, page: 65, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện như hình 4.17. Bỏ qua điện trở trong của các nguồn điện. Trả lời các câu hỏi 4.50 – 4.56.',
    figure: '4.17',
    text: 'Hiệu điện thế $U_{BC}$ là',
    options: { A: '$12\\text{ V}$.', B: '$2,0\\text{ V}$.', C: '$-12\\text{ V}$.', D: '$-2,0\\text{ V}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Ta có $V_B = 2,0\\text{ V}$ và $V_C = V_D = 0\\text{ V}$ ⇒ $U_{BC} = V_B - V_C = 2,0\\text{ V}$.'
  },
  {
    id: '4.56', chapter: 4, page: 65, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện như hình 4.17. Bỏ qua điện trở trong của các nguồn điện. Trả lời các câu hỏi 4.50 – 4.56.',
    figure: '4.17',
    text: 'Hiệu điện thế $U_{AN}$ là',
    options: { A: '$2,0\\text{ V}$.', B: '$4,0\\text{ V}$.', C: '$-2,0\\text{ V}$.', D: '$-4,0\\text{ V}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Do nối dây không điện trở: $V_A = V_B = 2,0\\text{ V}$ và $V_N = V_f = V_D = 0\\text{ V}$ ⇒ $U_{AN} = V_A - V_N = 2,0\\text{ V}$.'
  },
  {
    id: '4.57', chapter: 4, page: 65, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện như hình 4.18. Các điện trở có giá trị bằng nhau; bỏ qua điện trở trong của các nguồn điện. Trả lời các câu 4.57 – 4.60.',
    figure: '4.18',
    text: 'Điện thế tại điểm $a$ là',
    options: { A: '$12\\text{ V}$.', B: '$7,0\\text{ V}$.', C: '$9,0\\text{ V}$.', D: '$0\\text{ V}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Đường dây dưới cùng được nối đất ($V = 0$). Điểm $a$ nối trực tiếp với cực dương của nguồn lý tưởng $12\\text{ V}$ ⇒ $V_a = +12\\text{ V}$.'
  },
  {
    id: '4.58', chapter: 4, page: 66, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện như hình 4.18. Các điện trở có giá trị bằng nhau; bỏ qua điện trở trong của các nguồn điện. Trả lời các câu 4.57 – 4.60.',
    figure: '4.18',
    text: 'Điện thế tại điểm $b$ là',
    options: { A: '$12\\text{ V}$.', B: '$7,0\\text{ V}$.', C: '$9,0\\text{ V}$.', D: '$0\\text{ V}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Ta có $V_a = 12\\text{ V}$, $V_d = 9\\text{ V}$, $V_e = 0\\text{ V}$ và 3 điện trở đều bằng $R$. Áp dụng định lý nút tại giao điểm $b$ ($V_b = V_c$):\n$$\\frac{V_b - 12}{R} + \\frac{V_b - 0}{R} + \\frac{V_b - 9}{R} = 0 \\Rightarrow 3V_b = 21 \\Rightarrow V_b = 7,0\\text{ V}$$'
  },
  {
    id: '4.59', chapter: 4, page: 66, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện như hình 4.18. Các điện trở có giá trị bằng nhau; bỏ qua điện trở trong của các nguồn điện. Trả lời các câu 4.57 – 4.60.',
    figure: '4.18',
    text: 'Hiệu điện thế $U_{ab}$ là',
    options: { A: '$2,0\\text{ V}$.', B: '$5,0\\text{ V}$.', C: '$7,0\\text{ V}$.', D: '$9,0\\text{ V}$.' },
    bookKey: 'B', answer: 'B',
    solution: '$$U_{ab} = V_a - V_b = 12 - 7,0 = 5,0\\text{ V}$$'
  },
  {
    id: '4.60', chapter: 4, page: 66, section: 'Định luật Kirchhoff. Phân giải mạch điện',
    starred: true,
    context: '*Cho mạch điện như hình 4.18. Các điện trở có giá trị bằng nhau; bỏ qua điện trở trong của các nguồn điện. Trả lời các câu 4.57 – 4.60.',
    figure: '4.18',
    text: 'Hiệu điện thế $U_{ad}$ là',
    options: { A: '$12\\text{ V}$.', B: '$3,0\\text{ V}$.', C: '$21\\text{ V}$.', D: '$9,0\\text{ V}$.' },
    bookKey: 'B', answer: 'B',
    solution: '$$U_{ad} = V_a - V_d = 12 - 9,0 = 3,0\\text{ V}$$'
  },

  // ===== SECTION 3: Điện năng. Công suất điện (4.61 - 4.77) =====
  {
    id: '4.61', chapter: 4, page: 66, section: 'Điện năng. Công suất điện',
    text: 'Mắc bóng đèn $9\\text{ V} - 3\\text{ W}$ vào hai cực của acquy $12\\text{ V} - 3\\text{ }\\Omega$ thì đèn',
    options: {
      A: 'sáng bình thường.',
      B: 'sáng quá mức bình thường.',
      C: 'sáng mờ.',
      D: 'tắt cái bụp (đứt bóng).'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Điện trở và dòng định mức của đèn: $R_đ = \\frac{U_{đm}^2}{P_{đm}} = \\frac{9^2}{3} = 27\\text{ }\\Omega$; $I_{đm} = \\frac{3}{9} = \\frac{1}{3} \\approx 0,333\\text{ A}$.\nDòng thực tế qua đèn khi mắc vào acquy: $I = \\frac{E}{R_đ + r} = \\frac{12}{27 + 3} = 0,4\\text{ A} > I_{đm}$ (và $U_đ = 0,4\\cdot 27 = 10,8\\text{ V} > 9\\text{ V}$).\nVậy đèn **sáng quá mức bình thường**.'
  },
  {
    id: '4.62', chapter: 4, page: 66, section: 'Điện năng. Công suất điện',
    text: 'Một bóng đèn ghi $(6\\text{ V} - 6\\text{ W})$ được mắc vào một nguồn điện có điện trở trong là $2\\text{ }\\Omega$ thì sáng bình thường. Suất điện động của nguồn điện là',
    options: { A: '$9\\text{ V}$.', B: '$12\\text{ V}$.', C: '$8\\text{ V}$.', D: '$6\\text{ V}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Đèn sáng bình thường nên $U = U_{đm} = 6\\text{ V}$ và $I = I_{đm} = \\frac{P_{đm}}{U_{đm}} = \\frac{6}{6} = 1\\text{ A}$.\nSuất điện động nguồn: $E = U + Ir = 6 + 1\\cdot 2 = 8\\text{ V}$.'
  },
  {
    id: '4.63', chapter: 4, page: 66, section: 'Điện năng. Công suất điện',
    text: 'Mắc nối tiếp một bóng đèn $9\\text{ V} - 3\\text{ W}$ với một biến trở $R$ vào hai cực của acquy $12\\text{ V} - 3\\text{ }\\Omega$. Cần phải điều chỉnh $R$ bằng bao nhiêu để đèn sáng bình thường?',
    options: { A: '$1\\text{ }\\Omega$.', B: '$2\\text{ }\\Omega$.', C: '$6\\text{ }\\Omega$.', D: '$4\\text{ }\\Omega$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Để đèn sáng bình thường: $I = I_{đm} = \\frac{3}{9} = \\frac{1}{3}\\text{ A}$, $R_đ = 27\\text{ }\\Omega$.\nTừ $I = \\frac{E}{R_đ + R + r} \\Rightarrow \\frac{1}{3} = \\frac{12}{27 + R + 3} \\Rightarrow 30 + R = 36 \\Rightarrow R = 6\\text{ }\\Omega$.'
  },
  {
    id: '4.64', chapter: 4, page: 66, section: 'Điện năng. Công suất điện',
    text: 'Mắc nối tiếp đèn A ($110\\text{ V} - 50\\text{ W}$) với đèn B ($110\\text{ V} - 100\\text{ W}$) vào mạng điện $220\\text{ V}$ thì',
    options: {
      A: 'cả hai đèn đều sáng bình thường.',
      B: 'đèn A sáng mờ, đèn B sáng hơn bình thường.',
      C: 'đèn A sáng hơn mức bình thường, đèn B sáng mờ.',
      D: 'cả hai đèn đều sáng mờ.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Điện trở mỗi đèn: $R_A = \\frac{110^2}{50} = 242\\text{ }\\Omega$, $R_B = \\frac{110^2}{100} = 121\\text{ }\\Omega$ ($R_A = 2R_B$).\nKhi mắc nối tiếp vào $220\\text{ V}$, điện áp chia tỉ lệ thuận với điện trở:\n• $U_A = \\frac{2}{3}\\cdot 220 \\approx 146,7\\text{ V} > 110\\text{ V}$ ⇒ đèn A sáng hơn mức bình thường (dễ cháy).\n• $U_B = \\frac{1}{3}\\cdot 220 \\approx 73,3\\text{ V} < 110\\text{ V}$ ⇒ đèn B sáng mờ.'
  },
  {
    id: '4.65', chapter: 4, page: 66, section: 'Điện năng. Công suất điện',
    text: 'Một mạch điện kín có điện trở mạch ngoài bằng 5 lần điện trở trong của nguồn điện. Nếu xảy ra đoản mạch (hai cực của nguồn điện được nối tắt bởi một dây dẫn có điện trở không đáng kể) thì dòng điện',
    options: { A: 'tăng lên 5 lần.', B: 'tăng lên 4 lần.', C: 'tăng lên 6 lần.', D: 'tăng lên 25 lần.' },
    bookKey: 'C', answer: 'C',
    solution: 'Ban đầu ($R = 5r$): $I_1 = \\frac{E}{5r + r} = \\frac{E}{6r}$.\nKhi đoản mạch ($R = 0$): $I_2 = \\frac{E}{r} = 6 I_1$ ⇒ dòng điện **tăng lên 6 lần**.'
  },
  {
    id: '4.66', chapter: 4, page: 67, section: 'Điện năng. Công suất điện',
    text: 'Xét bóng đèn dây tóc $220\\text{ V} - 100\\text{ W}$ và nồi cơm điện $220\\text{ V} - 500\\text{ W}$, đang hoạt động bình thường trong một hộ gia đình. Phát biểu nào sau đây là đúng?',
    options: {
      A: 'Chúng mắc song song nhau.',
      B: 'Cường độ dòng điện qua chúng bằng nhau.',
      C: 'Cường độ dòng điện qua đèn lớn hơn.',
      D: 'Điện trở của chúng bằng nhau.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Trong mạng điện gia đình, mọi thiết bị điện đều được mắc **song song** để cùng nhận điện áp định mức $220\\text{ V}$ và hoạt động độc lập (nồi cơm có công suất gấp 5 lần nên dòng qua nồi cơm gấp 5 lần đèn).'
  },
  {
    id: '4.67', chapter: 4, page: 67, section: 'Điện năng. Công suất điện',
    text: 'Dùng một loại dây dẫn để nối từ ổ cắm đến bóng đèn dây tóc $220\\text{ V} - 40\\text{ W}$ (dây 1) và từ ổ cắm đến bếp điện $220\\text{ V} - 1000\\text{ W}$ (dây 2). Khi chúng hoạt động bình thường thì cường độ dòng điện:',
    options: { A: '$I_1 = 25I_2$.', B: '$I_2 = 25I_1$.', C: '$I_1 = I_2$.', D: '$I_2 = 5I_1$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Cùng hoạt động bình thường ở $U = 220\\text{ V}$ nên $I = \\frac{P}{U}$:\n$$\\frac{I_2}{I_1} = \\frac{P_2}{P_1} = \\frac{1000}{40} = 25 \\Rightarrow I_2 = 25I_1$$'
  },
  {
    id: '4.68', chapter: 4, page: 67, section: 'Điện năng. Công suất điện',
    text: 'Một sinh viên thức dậy học bài lúc 4 giờ sáng. Lúc 6 giờ đi học, bạn ấy đã quên tắt đèn cho đến 4 giờ chiều trở về. Trong thời gian đó, đèn đã sáng liên tục một cách vô ích. Cho rằng, công suất của đèn là $50\\text{ W}$ và tiền điện phải trả cho mỗi $\\text{kWh}$ điện là $5000\\text{ đồng}$. Tính số tiền mà bạn ấy phải chi trả một cách vô nghĩa cho sự lơ đễnh của mình.',
    options: { A: '$5000\\text{ đồng}$.', B: '$2500\\text{ đồng}$.', C: '$3000\\text{ đồng}$.', D: '$2000\\text{ đồng}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Thời gian đèn sáng vô ích từ 6 giờ sáng đến 4 giờ chiều (16 giờ): $t = 16 - 6 = 10\\text{ giờ}$.\nĐiện năng lãng phí: $A = P\\cdot t = 0,05\\text{ kW}\\cdot 10\\text{ h} = 0,5\\text{ kWh}$.\nSố tiền điện: $0,5 \\times 5000 = 2500\\text{ đồng}$.'
  },
  {
    id: '4.69', chapter: 4, page: 67, section: 'Điện năng. Công suất điện',
    text: 'Mỗi ngày bạn sử dụng một máy lạnh công suất $1,0\\text{ kW}$ hoạt động liên tục trong 10 giờ thì hàng tháng phải trả bao nhiêu tiền điện cho việc sử dụng này? Biết rằng một tháng có 30 ngày và giá mỗi $\\text{kWh}$ điện là $5000\\text{ đồng}$.',
    options: { A: '$1,5\\text{ triệu đồng}$.', B: '$1,0\\text{ triệu đồng}$.', C: '$500\\text{ ngàn đồng}$.', D: '$150\\text{ ngàn đồng}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Điện năng tiêu thụ trong 1 tháng: $A = 1,0\\text{ kW} \\times 10\\text{ h/ngày} \\times 30\\text{ ngày} = 300\\text{ kWh}$.\nTiền điện hàng tháng: $300 \\times 5000 = 1\\,500\\,000\\text{ đồng} = 1,5\\text{ triệu đồng}$.'
  },
  {
    id: '4.70', chapter: 4, page: 67, section: 'Điện năng. Công suất điện',
    context: 'Xét đoạn mạch như hình 4.19. Biết: $E = 6\\text{ V}$, $r = 2\\text{ }\\Omega$, $I = 2\\text{ A}$. Trả lời các câu 4.70 – 4.71.',
    figure: '4.19',
    text: 'Phát biểu nào sau đây là đúng khi nói về công suất?',
    options: {
      A: 'Nguồn đang phát ra bên ngoài công suất $12\\text{ W}$.',
      B: 'Nguồn đang thu công suất $12\\text{ W}$.',
      C: 'Nguồn đang thu công suất $20\\text{ W}$.',
      D: 'Nguồn đang thu công suất $8\\text{ W}$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Trên Hình 4.19, dòng điện $I$ đi VÀO cực dương $+$ của nguồn ⇒ nguồn đang **thu điện** (đang nạp).\nHiệu điện thế hai đầu nguồn thu: $U_{AB} = E + Ir = 6 + 2\\cdot 2 = 10\\text{ V}$.\nTổng công suất điện mà nguồn đang thu vào:\n$$P_{\\text{thu}} = U_{AB}\\cdot I = EI + I^2 r = 6\\cdot 2 + 2^2\\cdot 2 = 12 + 8 = 20\\text{ W}$$'
  },
  {
    id: '4.71', chapter: 4, page: 68, section: 'Điện năng. Công suất điện',
    context: 'Xét đoạn mạch như hình 4.19. Biết: $E = 6\\text{ V}$, $r = 2\\text{ }\\Omega$, $I = 2\\text{ A}$. Trả lời các câu 4.70 – 4.71.',
    figure: '4.19',
    text: 'Công suất tỏa nhiệt trên nguồn là',
    options: { A: '$20\\text{ W}$.', B: '$12\\text{ W}$.', C: '$8\\text{ W}$.', D: '$2\\text{ W}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Công suất tỏa nhiệt trên điện trở trong $r$ của nguồn:\n$$P_r = I^2 r = 2^2 \\cdot 2 = 8\\text{ W}$$'
  },
  {
    id: '4.72', chapter: 4, page: 68, section: 'Điện năng. Công suất điện',
    figure: '4.20',
    text: 'Ắc quy có suất điện động $E = 3,0\\text{ V}$, $r = 0,8\\text{ }\\Omega$ đang cung cấp điện cho mạch ngoài như hình 4.20. Biết cường độ dòng $I = 0,5\\text{ A}$. Tính công suất mà ắc quy cung cấp cho mạch ngoài.',
    options: { A: '$0,6\\text{ W}$.', B: '$1,5\\text{ W}$.', C: '$1,3\\text{ W}$.', D: '$0,8\\text{ W}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Công suất ắc quy phát ra mạch ngoài bằng tổng công suất nguồn trừ đi công suất tỏa nhiệt bên trong:\n$$P_{\\text{ngoài}} = EI - I^2 r = 3,0\\cdot 0,5 - (0,5)^2\\cdot 0,8 = 1,5 - 0,2 = 1,3\\text{ W}$$'
  },
  {
    id: '4.73', chapter: 4, page: 68, section: 'Điện năng. Công suất điện',
    context: 'Mạng điện dân dụng của nước ta có điện áp hiệu dụng là $220\\text{ V}$. Một hộ gia đình tiêu thụ điện với dòng điện trung bình là $5\\text{ A}$; mỗi ngày sử dụng điện 12 giờ; giá tiền điện được cho trong bảng sau (chưa tính VAT). Trả lời các câu 4.73 – 4.75.',
    tableHtml: '<table class="sbt-table"><thead><tr><th>Bậc thang tính giá điện sinh hoạt (kWh)</th><th>Giá bán điện (đồng/kWh)</th></tr></thead><tbody><tr><td>Bậc 1: 0–50</td><td>1.678</td></tr><tr><td>Bậc 2: 51–100</td><td>1.734</td></tr><tr><td>Bậc 3: 101–200</td><td>2.014</td></tr><tr><td>Bậc 4: 201–300</td><td>2.536</td></tr><tr><td>Bậc 5: 301–400</td><td>2.834</td></tr><tr><td>Bậc 6: 401 trở lên</td><td>2.927</td></tr></tbody></table>',
    text: 'Công suất tiêu thụ trung bình là',
    options: { A: '$550\\text{ W}$.', B: '$1100\\text{ W}$.', C: '$2,2\\text{ kW}$.', D: '$13,2\\text{ kW}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Công suất tiêu thụ trung bình:\n$$P = U\\cdot I = 220 \\times 5 = 1100\\text{ W} = 1,1\\text{ kW}$$'
  },
  {
    id: '4.74', chapter: 4, page: 68, section: 'Điện năng. Công suất điện',
    context: 'Mạng điện dân dụng của nước ta có điện áp hiệu dụng là $220\\text{ V}$. Một hộ gia đình tiêu thụ điện với dòng điện trung bình là $5\\text{ A}$; mỗi ngày sử dụng điện 12 giờ; giá tiền điện được cho trong bảng sau (chưa tính VAT). Trả lời các câu 4.73 – 4.75.',
    tableHtml: '<table class="sbt-table"><thead><tr><th>Bậc thang tính giá điện sinh hoạt (kWh)</th><th>Giá bán điện (đồng/kWh)</th></tr></thead><tbody><tr><td>Bậc 1: 0–50</td><td>1.678</td></tr><tr><td>Bậc 2: 51–100</td><td>1.734</td></tr><tr><td>Bậc 3: 101–200</td><td>2.014</td></tr><tr><td>Bậc 4: 201–300</td><td>2.536</td></tr><tr><td>Bậc 5: 301–400</td><td>2.834</td></tr><tr><td>Bậc 6: 401 trở lên</td><td>2.927</td></tr></tbody></table>',
    text: 'Điện năng tiêu thụ trong một tháng là',
    options: { A: '$396\\text{ kWh}$.', B: '$33\\text{ kWh}$.', C: '$13,2\\text{ kWh}$.', D: '$369\\text{ kWh}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Điện năng tiêu thụ trong 1 tháng (30 ngày):\n$$A = P\\cdot t = 1,1\\text{ kW} \\times 12\\text{ h/ngày} \\times 30\\text{ ngày} = 396\\text{ kWh}$$'
  },
  {
    id: '4.75', chapter: 4, page: 68, section: 'Điện năng. Công suất điện',
    starred: true,
    context: 'Mạng điện dân dụng của nước ta có điện áp hiệu dụng là $220\\text{ V}$. Một hộ gia đình tiêu thụ điện với dòng điện trung bình là $5\\text{ A}$; mỗi ngày sử dụng điện 12 giờ; giá tiền điện được cho trong bảng sau (chưa tính VAT). Trả lời các câu 4.73 – 4.75.',
    tableHtml: '<table class="sbt-table"><thead><tr><th>Bậc thang tính giá điện sinh hoạt (kWh)</th><th>Giá bán điện (đồng/kWh)</th></tr></thead><tbody><tr><td>Bậc 1: 0–50</td><td>1.678</td></tr><tr><td>Bậc 2: 51–100</td><td>1.734</td></tr><tr><td>Bậc 3: 101–200</td><td>2.014</td></tr><tr><td>Bậc 4: 201–300</td><td>2.536</td></tr><tr><td>Bậc 5: 301–400</td><td>2.834</td></tr><tr><td>Bậc 6: 401 trở lên</td><td>2.927</td></tr></tbody></table>',
    text: '*Tiền điện phải trả trong một tháng là',
    options: {
      A: '$1123\\text{ ngàn đồng}$.',
      B: '$1235\\text{ ngàn đồng}$.',
      C: '$898\\text{ ngàn đồng}$.',
      D: '$987\\text{ ngàn đồng}$.'
    },
    bookKey: 'D', answer: 'D',
    errata: 'LƯU Ý THUẾ VAT 10%: Tiền điện thuần theo bảng giá bậc thang (chưa VAT) là $897\\,664\\text{ đ} \\approx 898\\text{ ngàn đồng}$ (C). Tuy nhiên khi tính hóa đơn thực tế cộng thêm 10% thuế VAT thì $897\\,664 \\times 1,10 = 987\\,430\\text{ đ} \\approx 987\\text{ ngàn đồng}$ — đó chính là lý do đáp án cuối SBT chọn **D**! (Đi thi cần nhớ chi tiết nhân thêm $1,10$ VAT của câu này.)',
    solution: 'Tính tiền điện cho $396\\text{ kWh}$ theo 5 bậc thang:\n• Bậc 1 ($50\\text{ kWh}$): $50 \\times 1\\,678 = 83\\,900\\text{ đ}$\n• Bậc 2 ($50\\text{ kWh}$): $50 \\times 1\\,734 = 86\\,700\\text{ đ}$\n• Bậc 3 ($100\\text{ kWh}$): $100 \\times 2\\,014 = 201\\,400\\text{ đ}$\n• Bậc 4 ($100\\text{ kWh}$): $100 \\times 2\\,536 = 253\\,600\\text{ đ}$\n• Bậc 5 ($96\\text{ kWh}$): $96 \\times 2\\,834 = 272\\,064\\text{ đ}$\n• Tổng trước VAT: $897\\,664\\text{ đ} \\approx 898\\text{ ngàn đồng}$.\n• Tổng tiền phải trả tính cả 10% thuế VAT (theo chuẩn đáp án SBT): $897\\,664 \\times 1,10 = 987\\,430\\text{ đ} \\approx 987\\text{ ngàn đồng}$ (**D**).'
  },
  {
    id: '4.76', chapter: 4, page: 68, section: 'Điện năng. Công suất điện',
    starred: true,
    context: '*Một bếp điện có hai dây điện trở, dùng để nấu một ấm nước. Nếu chỉ dùng dây thứ nhất thì sau 3 phút nước sôi. Nếu chỉ dùng dây thứ hai thì sau 2 phút nước sôi. Bỏ qua sự mất mát nhiệt. Trả lời câu 4.76 – 4.77.',
    text: 'Nếu dùng cả hai dây mắc nối tiếp thì sau bao lâu nước sẽ sôi?',
    options: { A: '$5,0\\text{ phút}$.', B: '$2,5\\text{ phút}$.', C: '$1,0\\text{ phút}$.', D: '$1,2\\text{ phút}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Nhiệt lượng cần thiết để đun sôi ấm nước không đổi: $Q = \\frac{U^2}{R}t \\Rightarrow t \\propto R$.\nKhi mắc nối tiếp: $R_{nt} = R_1 + R_2 \\Rightarrow t_{nt} = t_1 + t_2 = 3 + 2 = 5,0\\text{ phút}$.'
  },
  {
    id: '4.77', chapter: 4, page: 68, section: 'Điện năng. Công suất điện',
    starred: true,
    context: '*Một bếp điện có hai dây điện trở, dùng để nấu một ấm nước. Nếu chỉ dùng dây thứ nhất thì sau 3 phút nước sôi. Nếu chỉ dùng dây thứ hai thì sau 2 phút nước sôi. Bỏ qua sự mất mát nhiệt. Trả lời câu 4.76 – 4.77.',
    text: 'Nếu dùng cả hai dây mắc song song thì sau bao lâu nước sẽ sôi?',
    options: { A: '$5,0\\text{ phút}$.', B: '$2,5\\text{ phút}$.', C: '$1,0\\text{ phút}$.', D: '$1,2\\text{ phút}$.' },
    bookKey: 'D', answer: 'D',
    errata: 'Bảng đáp án trang 90 cuối SBT in nhầm số thứ tự câu 4.77 thành “4.78 D” (chương IV chỉ có 77 câu).',
    solution: 'Khi mắc song song: $\\frac{1}{R_{ss}} = \\frac{1}{R_1} + \\frac{1}{R_2} \\Rightarrow \\frac{1}{t_{ss}} = \\frac{1}{t_1} + \\frac{1}{t_2}$.\n$$t_{ss} = \\frac{t_1 t_2}{t_1 + t_2} = \\frac{3 \\cdot 2}{3 + 2} = 1,2\\text{ phút}$$'
  }
];
