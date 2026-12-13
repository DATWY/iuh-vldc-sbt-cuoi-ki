/**
 * IUH Vật Lý Đại Cương — Sách Bài Tập Cuối Kỳ
 * CHƯƠNG III: ĐIỆN TRƯỜNG TĨNH — 100 Câu hỏi trắc nghiệm chuẩn hóa 100% (3.1 – 3.100)
 */
window.SBT_CH3 = [
  // ===== SECTION 1: Điện trường gây bởi hệ điện tích điểm (3.1 - 3.11) =====
  {
    id: '3.1', chapter: 3, page: 36, section: 'Điện trường gây bởi hệ điện tích điểm',
    text: 'Hai điểm A và B cách nhau một khoảng $a$ trong không khí. Người ta lần lượt đặt tại A các điện tích trái dấu $q_1$ và $q_2$ thì thấy cường độ điện trường tại B lần lượt là $E_1 = 100\\text{ kV/m}$ và $E_2 = 80\\text{ kV/m}$. Nếu đặt đồng thời tại A hai điện tích trên thì cường độ điện trường tại B sẽ là',
    options: { A: '$20\\text{ kV/m}$.', B: '$90\\text{ kV/m}$.', C: '$180\\text{ kV/m}$.', D: '$10\\text{ kV/m}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Vì $q_1$ và $q_2$ đặt tại cùng điểm A và trái dấu nhau nên hai vectơ $\\vec{E}_1$ và $\\vec{E}_2$ tại B cùng phương, ngược chiều.\nĐộ lớn cường độ điện trường tổng hợp tại B:\n$$E = |E_1 - E_2| = |100 - 80| = 20\\text{ kV/m}$$'
  },
  {
    id: '3.2', chapter: 3, page: 36, section: 'Điện trường gây bởi hệ điện tích điểm',
    text: 'Hai quả cầu kim loại nhỏ giống hệt nhau, tích điện trái dấu, đặt tại A và B. Mỗi quả cầu gây ra tại trung điểm M của AB một điện trường có cường độ là $E_1 = 10\\text{ kV/m}$ và $E_2 = 20\\text{ kV/m}$. Nếu cho 2 quả cầu tiếp xúc nhau rồi đưa về vị trí cũ thì cường độ điện trường tại M là:',
    options: { A: '$30\\text{ kV/m}$.', B: '$15\\text{ kV/m}$.', C: '$10\\text{ kV/m}$.', D: '$0\\text{ kV/m}$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Sau khi cho hai quả cầu kim loại giống hệt nhau tiếp xúc rồi tách ra, điện tích của chúng cân bằng và bằng nhau về cả dấu lẫn độ lớn: $q_1\' = q_2\' = \\frac{q_1 + q_2}{2}$.\nTại trung điểm M ($MA = MB$), hai điện tích giống nhau gây ra hai vectơ $\\vec{E}_1\'$ và $\\vec{E}_2\'$ cùng độ lớn nhưng ngược chiều nhau ⇒ $\\vec{E}_M = \\vec{E}_1\' + \\vec{E}_2\' = \\vec{0}$, tức $E_M = 0\\text{ kV/m}$.'
  },
  {
    id: '3.3', chapter: 3, page: 36, section: 'Điện trường gây bởi hệ điện tích điểm',
    figure: '3.1',
    text: 'Hai điện tích điểm $q_1$ và $q_2$ bằng nhau về độ lớn nhưng trái dấu, đặt trên một đường thẳng, chia đường thẳng đó làm 3 phần như trong hình 3.1. Phát biểu nào sau đây là **sai**?',
    options: {
      A: 'Những điểm nằm trên phần (2) thì vectơ cường độ điện trường luôn hướng sang trái.',
      B: 'Những điểm nằm trên phần (1) thì vectơ cường độ điện trường luôn hướng sang phải.',
      C: 'Những điểm nằm trên phần (3) thì vectơ cường độ điện trường luôn hướng sang phải.',
      D: 'Điểm có cường độ điện trường bằng không nằm trên phần (2).'
    },
    bookKey: 'D', answer: 'D',
    errata: 'Lưu ý hình in gốc Hình 3.1 trong sách bị in nhầm nhãn vùng ngoài cùng bên phải là “(2)” thay vì “(3)”. Bản vẽ vector đã chuẩn hóa đúng thành “(3)” để khớp với phương án C.',
    solution: 'Theo Hình 3.1, $q_1 < 0$ nằm bên trái, $q_2 > 0$ nằm bên phải với $|q_1| = |q_2|$:\n• Trên phần (2) (giữa $q_1, q_2$): $\\vec{E}_1$ hướng vào $q_1$ (sang trái), $\\vec{E}_2$ hướng ra xa $q_2$ (sang trái) ⇒ $\\vec{E}$ luôn hướng sang trái và **không thể bằng 0** (A đúng, D **sai**).\n• Trên phần (1) (trái $q_1$): gần $q_1$ hơn nên $E_1 > E_2$, mà $\\vec{E}_1$ hướng sang phải ⇒ $\\vec{E}$ hướng sang phải (B đúng).\n• Trên phần (3) (phải $q_2$): gần $q_2$ hơn nên $E_2 > E_1$, mà $\\vec{E}_2$ hướng sang phải ⇒ $\\vec{E}$ hướng sang phải (C đúng).'
  },
  {
    id: '3.4', chapter: 3, page: 36, section: 'Điện trường gây bởi hệ điện tích điểm',
    context: 'Hai điện tích điểm $Q_1 = 8\\text{ }\\mu\\text{C}$, $Q_2 = -6\\text{ }\\mu\\text{C}$ đặt tại hai điểm A, B cách nhau $10\\text{ cm}$ trong không khí. Trả lời các câu 3.4–3.6.',
    text: 'Cường độ điện trường do hai điện tích này gây ra tại điểm M, với $MA = 20\\text{ cm}$, $MB = 10\\text{ cm}$ là',
    options: { A: '$3,6\\cdot 10^6\\text{ V/m}$.', B: '$7,2\\cdot 10^6\\text{ V/m}$.', C: '$5,9\\cdot 10^6\\text{ V/m}$.', D: '$8,6\\cdot 10^6\\text{ V/m}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Vì $MA = AB + MB = 10 + 10 = 20\\text{ cm}$ nên A, B, M thẳng hàng và B nằm giữa A, M.\n• $E_1 = k\\frac{|Q_1|}{MA^2} = 9\\cdot 10^9\\frac{8\\cdot 10^{-6}}{0,2^2} = 1,8\\cdot 10^6\\text{ V/m}$ (hướng ra xa A).\n• $E_2 = k\\frac{|Q_2|}{MB^2} = 9\\cdot 10^9\\frac{6\\cdot 10^{-6}}{0,1^2} = 5,4\\cdot 10^6\\text{ V/m}$ (hướng về B).\nDo $\\vec{E}_1 \\uparrow\\downarrow \\vec{E}_2$ nên:\n$$E_M = |E_2 - E_1| = 5,4\\cdot 10^6 - 1,8\\cdot 10^6 = 3,6\\cdot 10^6\\text{ V/m}$$'
  },
  {
    id: '3.5', chapter: 3, page: 36, section: 'Điện trường gây bởi hệ điện tích điểm',
    context: 'Hai điện tích điểm $Q_1 = 8\\text{ }\\mu\\text{C}$, $Q_2 = -6\\text{ }\\mu\\text{C}$ đặt tại hai điểm A, B cách nhau $10\\text{ cm}$ trong không khí. Trả lời các câu 3.4–3.6.',
    text: 'Cường độ điện trường do hai điện tích này gây ra tại điểm C, biết $CA = CB = 5\\text{ cm}$ là',
    options: { A: '$5,0\\cdot 10^7\\text{ V/m}$.', B: '$7,2\\cdot 10^6\\text{ V/m}$.', C: '$5,9\\cdot 10^6\\text{ V/m}$.', D: '$0\\text{ V/m}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Vì $CA + CB = 10\\text{ cm} = AB$ nên C là trung điểm của đoạn AB.\nDo $Q_1 > 0$ và $Q_2 < 0$, cả hai vectơ $\\vec{E}_1$ và $\\vec{E}_2$ tại C đều hướng từ A sang B (cùng chiều):\n$$E_C = E_1 + E_2 = k\\frac{|Q_1| + |Q_2|}{0,05^2} = 9\\cdot 10^9\\frac{(8 + 6)\\cdot 10^{-6}}{0,05^2} = 5,04\\cdot 10^7 \\approx 5,0\\cdot 10^7\\text{ V/m}$$'
  },
  {
    id: '3.6', chapter: 3, page: 37, section: 'Điện trường gây bởi hệ điện tích điểm',
    context: 'Hai điện tích điểm $Q_1 = 8\\text{ }\\mu\\text{C}$, $Q_2 = -6\\text{ }\\mu\\text{C}$ đặt tại hai điểm A, B cách nhau $10\\text{ cm}$ trong không khí. Trả lời các câu 3.4–3.6.',
    text: 'Cường độ điện trường do hai điện tích này gây ra tại điểm D, biết $DA = 8\\text{ cm}$, $DB = 6\\text{ cm}$ là',
    options: { A: '$1,9\\cdot 10^7\\text{ V/m}$.', B: '$7,2\\cdot 10^6\\text{ V/m}$.', C: '$5,9\\cdot 10^6\\text{ V/m}$.', D: '$6,5\\cdot 10^6\\text{ V/m}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Ta có $DA^2 + DB^2 = 8^2 + 6^2 = 100 = AB^2$ ⇒ $\\triangle DAB$ vuông tại D, suy ra $\\vec{E}_1 \\perp \\vec{E}_2$.\n• $E_1 = 9\\cdot 10^9\\frac{8\\cdot 10^{-6}}{0,08^2} = 1,125\\cdot 10^7\\text{ V/m}$.\n• $E_2 = 9\\cdot 10^9\\frac{6\\cdot 10^{-6}}{0,06^2} = 1,5\\cdot 10^7\\text{ V/m}$.\n$$E_D = \\sqrt{E_1^2 + E_2^2} = \\sqrt{1,125^2 + 1,5^2}\\cdot 10^7 = 1,875\\cdot 10^7 \\approx 1,9\\cdot 10^7\\text{ V/m}$$'
  },
  {
    id: '3.7', chapter: 3, page: 37, section: 'Điện trường gây bởi hệ điện tích điểm',
    text: 'Trong chân không tại 6 đỉnh của lục giác đều cạnh $a$, người ta đặt 6 điện tích điểm cùng độ lớn $q$, gồm 3 điện tích âm và 3 điện tích dương đặt xen kẽ. Cường độ điện trường tại tâm của lục giác đó bằng:',
    options: { A: '$E = \\frac{kq}{a^2}$.', B: '$E = \\frac{6kq}{a^2}$.', C: '$E = \\frac{3kq}{a^2}$.', D: '$E = 0$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Mỗi cặp 2 đỉnh đối xứng qua tâm O mang 2 điện tích trái dấu ($+q$ và $-q$), gây ra tại tâm một vectơ điện trường hợp có độ lớn $E_{\\text{cặp}} = \\frac{2kq}{a^2}$ hướng về đỉnh âm.\nCó 3 cặp như vậy tạo thành 3 vectơ cùng độ lớn, lệch nhau từng đôi một góc $120^\\circ$ (tính đối xứng bậc 3) ⇒ tổng vectơ $\\vec{E}_O = \\vec{0}$, tức $E = 0$.'
  },
  {
    id: '3.8', chapter: 3, page: 37, section: 'Điện trường gây bởi hệ điện tích điểm',
    text: 'Điện thế tại hai điểm M và N lần lượt là $V_M = -140\\text{ V}$ và $V_N = 260\\text{ V}$. Công của lực điện trường đã thực hiện khi dịch chuyển điện tích $q = -12\\cdot 10^{-6}\\text{ C}$ từ N đến M là',
    options: { A: '$-1,44\\text{ mJ}$.', B: '$-4,8\\text{ mJ}$.', C: '$1,44\\text{ mJ}$.', D: '$4,8\\text{ mJ}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Áp dụng công thức công của lực điện trường khi đi từ N đến M:\n$$A_{NM} = q(V_N - V_M) = (-12\\cdot 10^{-6})\\cdot [260 - (-140)] = -12\\cdot 10^{-6} \\cdot 400 = -4,8\\cdot 10^{-3}\\text{ J} = -4,8\\text{ mJ}$$'
  },
  {
    id: '3.9', chapter: 3, page: 37, section: 'Điện trường gây bởi hệ điện tích điểm',
    text: 'Điện tích $Q = -5\\text{ }\\mu\\text{C}$ đặt cố định trong không khí; điện tích $q = +8\\text{ }\\mu\\text{C}$ di chuyển trên đường thẳng xuyên qua $Q$, từ M cách $Q$ một khoảng $50\\text{ cm}$, ra xa $Q$ thêm $30\\text{ cm}$. Tính công của lực điện trường đã thực hiện trong dịch chuyển đó.',
    options: { A: '$-0,27\\text{ J}$.', B: '$0,27\\text{ J}$.', C: '$-0,48\\text{ J}$.', D: '$0,48\\text{ J}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Khoảng cách đầu $r_1 = 0,5\\text{ m}$, khoảng cách sau $r_2 = 0,5 + 0,3 = 0,8\\text{ m}$.\nCông của lực điện trường:\n$$A_{12} = q(V_1 - V_2) = kQq\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right) = 9\\cdot 10^9\\cdot (-5\\cdot 10^{-6})(8\\cdot 10^{-6})\\left(\\frac{1}{0,5} - \\frac{1}{0,8}\\right)$$\n$$A_{12} = -0,36 \\cdot (2 - 1,25) = -0,27\\text{ J}$$'
  },
  {
    id: '3.10', chapter: 3, page: 37, section: 'Điện trường gây bởi hệ điện tích điểm',
    text: 'Có ba điện tích điểm $q_1 = 5\\text{ }\\mu\\text{C}$, $Q_2 = -4\\text{ }\\mu\\text{C}$ và $q_3 = 2\\text{ }\\mu\\text{C}$ đặt tại ba đỉnh của tam giác đều ABC, cạnh $a = 10\\text{ cm}$. Chọn gốc điện thế ở vô cùng. Điện thế tại trọng tâm của tam giác ABC là',
    options: { A: '$27\\text{ kV}$.', B: '$470\\text{ kV}$.', C: '$170\\text{ kV}$.', D: '$740\\text{ kV}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Khoảng cách từ trọng tâm G đến mỗi đỉnh tam giác đều cạnh $a$ là $r = \\frac{a}{\\sqrt{3}} = \\frac{0,1}{\\sqrt{3}}\\text{ m}$.\nÁp dụng nguyên lý chồng chất điện thế:\n$$V_G = k\\frac{q_1 + Q_2 + q_3}{r} = 9\\cdot 10^9\\frac{(5 - 4 + 2)\\cdot 10^{-6}}{0,1/\\sqrt{3}} = 270\\sqrt{3}\\text{ kV} \\approx 467,7\\text{ kV} \\approx 470\\text{ kV}$$'
  },
  {
    id: '3.11', chapter: 3, page: 37, section: 'Điện trường gây bởi hệ điện tích điểm',
    text: 'Hai quả cầu nhỏ, bằng kim loại, giống hệt nhau, tích điện $Q_1$ và $Q_2$, đặt tại A và B, lần lượt gây ra tại trung điểm M của AB các điện thế $V_1 = 100\\text{ V}$ và $V_2 = -300\\text{ V}$ (gốc điện thế ở vô cùng). Nếu cho 2 quả cầu tiếp xúc nhau, rồi đưa về vị trí cũ thì điện thế tổng hợp tại M bây giờ là.',
    options: { A: '$-200\\text{ V}$.', B: '$200\\text{ V}$.', C: '$400\\text{ V}$.', D: '$-100\\text{ V}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Theo định luật bảo toàn điện tích, sau khi tiếp xúc tổng điện tích không đổi: $Q_1\' + Q_2\' = Q_1 + Q_2$.\nVì khoảng cách $MA = MB = r$ không đổi nên điện thế tổng hợp tại M cũng không đổi:\n$$V_M\' = k\\frac{Q_1\' + Q_2\'}{r} = k\\frac{Q_1 + Q_2}{r} = V_1 + V_2 = 100 + (-300) = -200\\text{ V}$$'
  },

  // ===== SECTION 2: Đường sức điện. Điện thông. Định lý Gauss (3.12 - 3.49) =====
  {
    id: '3.12', chapter: 3, page: 38, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.2',
    text: 'Hình 3.2 minh họa các đường sức điện trường do hai quả cầu nhỏ Y và Z gây ra. Kết luận nào sau đây là **sai**?',
    options: {
      A: 'Y tích điện dương, Z tích điện âm.',
      B: 'Điện tích của Y và Z có cùng độ lớn.',
      C: 'Tại điểm X, cường độ điện trường bằng không.',
      D: 'Nếu đặt tại X một electron thì electron sẽ chuyển động sang phải.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Quan sát Hình 3.2:\n• Đường sức đi ra từ Y (Y dương) và đi vào Z (Z âm) ⇒ A đúng.\n• Hình ảnh đường sức đối xứng hoàn toàn, số đường sức ra từ Y bằng số đường sức vào Z ⇒ $|q_Y| = |q_Z|$ ⇒ B đúng.\n• Tại điểm X có đường sức đi qua hướng sang trái ⇒ $\\vec{E}_X \\ne \\vec{0}$ (hướng sang trái) ⇒ **C sai**.\n• Electron ($q < 0$) đặt tại X chịu lực $\\vec{F} = q\\vec{E}_X$ ngược chiều $\\vec{E}_X$, tức hướng sang phải ⇒ D đúng.'
  },
  {
    id: '3.13', chapter: 3, page: 38, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.3',
    text: 'So sánh độ lớn cường độ điện trường tại các điểm A, B, C, D trong hình 3.3.',
    options: {
      A: '$E_B > E_D > E_A > E_C$.',
      B: '$E_A > E_B > E_C > E_D$.',
      C: '$E_A > E_C > E_B > E_D$.',
      D: '$E_D > E_B > E_C > E_A$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Cường độ điện trường càng lớn ở nơi đường sức điện càng dày (mau).\nQuan sát mật độ đường sức tại các điểm trên Hình 3.3: dày nhất tại B (giữa 2 điện tích trái dấu), tiếp đến là D (gần điện tích âm), thưa hơn tại A và thưa nhất tại C (xa nhất).\nDo đó: $E_B > E_D > E_A > E_C$.'
  },
  {
    id: '3.14', chapter: 3, page: 38, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.4',
    text: 'Hình 3.4 biểu diễn đường sức điện trường của hệ 2 điện tích điểm $q_1$ và $q_2$. Hãy xác định tỉ số $\\frac{|q_1|}{|q_2|}$',
    options: {
      A: '$\\frac{|q_1|}{|q_2|} = 4$.',
      B: '$\\frac{|q_1|}{|q_2|} = 1$.',
      C: '$\\frac{|q_1|}{|q_2|} = 3$.',
      D: '$\\frac{|q_1|}{|q_2|} = 2$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Số đường sức điện xuất phát từ (hoặc đi vào) một điện tích điểm tỉ lệ thuận với độ lớn của điện tích đó ($N \\propto |q|$).\nĐếm trực tiếp trên Hình 3.4: có $N_1 = 16$ đường sức gắn với $q_1$ và $N_2 = 4$ đường sức gắn với $q_2$.\n$$\\frac{|q_1|}{|q_2|} = \\frac{N_1}{N_2} = \\frac{16}{4} = 4$$'
  },
  {
    id: '3.15', chapter: 3, page: 39, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Hình 3.5 minh họa đường sức điện giữa 2 bản kim loại phẳng, đặt song song với nhau. Trả lời câu 3.15 – 3.16.',
    figure: '3.5',
    text: 'Kết luận nào sau đây là đúng?',
    options: {
      A: 'Bản trên tích điện dương, bản dưới tích điện âm.',
      B: 'Bản trên tích điện âm, bản dưới tích điện dương.',
      C: 'Cả 2 bản đều tích điện dương.',
      D: 'Cả 2 bản đều tích điện âm.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Đường sức điện trường luôn đi ra từ điện tích dương và đi vào điện tích âm.\nTrên Hình 3.5, các mũi tên đường sức hướng từ bản dưới lên bản trên ⇒ bản dưới tích điện dương, bản trên tích điện âm.'
  },
  {
    id: '3.16', chapter: 3, page: 39, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Hình 3.5 minh họa đường sức điện giữa 2 bản kim loại phẳng, đặt song song với nhau. Trả lời câu 3.15 – 3.16.',
    figure: '3.5',
    text: 'So sánh cường độ điện trường tại các điểm X, Y, Z.',
    options: {
      A: '$E_X > E_Y = E_Z$.',
      B: '$E_X < E_Y = E_Z$.',
      C: '$E_X = E_Y = E_Z$.',
      D: '$E_X = E_Y = E_Z = 0$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Ở vùng giữa hai bản kim loại phẳng song song tích điện trái dấu (nơi các đường sức thẳng, song song và cách đều nhau), điện trường là điện trường đều.\nVì X, Y, Z đều nằm trong vùng điện trường đều này nên $E_X = E_Y = E_Z$.'
  },
  {
    id: '3.17', chapter: 3, page: 39, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.6',
    text: 'Hình 3.6 minh họa một vành bán khuyên, tích điện đều với điện tích tổng cộng là $Q > 0$. Vectơ cường độ điện trường tại tâm P của vành bán khuyên có hướng như mô tả nào sau đây?',
    options: { A: '$\\nearrow$.', B: '$\\searrow$.', C: '$\\rightarrow$.', D: '$\\leftarrow$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Vành bán khuyên tích điện đều $Q > 0$ nằm đối xứng qua trục ngang đi qua P và ở bên trái điểm P.\nMỗi cặp phần tử đối xứng trên và dưới tạo ra các thành phần thẳng đứng triệt tiêu nhau, còn thành phần nằm ngang cùng hướng ra xa điện tích dương (sang phải $\\rightarrow$).'
  },
  {
    id: '3.18', chapter: 3, page: 39, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.7',
    text: 'Hình 3.7 minh họa một vành bán khuyên gồm 2 nửa bằng nhau (mỗi nửa là $1/4$ vòng tròn), tích điện đều với điện tích $Q_1, Q_2$ cùng độ lớn nhưng trái dấu. Nếu $Q_1 > 0$ và $Q_2 < 0$ thì vectơ cường độ điện trường tại tâm P của vành bán khuyên có hướng như mô tả nào sau đây?',
    options: { A: '$\\downarrow$.', B: '$\\searrow$.', C: '$\\nearrow$.', D: '$\\uparrow$.' },
    bookKey: 'A', answer: 'A',
    solution: '• Nửa trên $Q_1 > 0$ đẩy điện trường tại P theo hướng xuống dưới – sang phải ($\\searrow$).\n• Nửa dưới $Q_2 < 0$ hút điện trường tại P theo hướng xuống dưới – sang trái ($\\swarrow$).\nDo $|Q_1| = |Q_2|$ và đối xứng trục ngang, hai thành phần ngang ngược chiều triệt tiêu nhau, hai thành phần thẳng đứng cùng hướng xuống dưới ⇒ $\\vec{E}_P$ hướng thẳng xuống dưới ($\\downarrow$).'
  },
  {
    id: '3.19', chapter: 3, page: 39, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.8',
    text: 'Hình 3.8 minh họa một thanh dài $2a$, tích điện đều $Q < 0$. Vectơ cường độ điện trường tại điểm P trên trung trực của thanh sẽ có hướng như mô tả nào sau đây?',
    options: { A: '$\\nearrow$.', B: '$\\searrow$.', C: '$\\rightarrow$.', D: '$\\leftarrow$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Do tính đối xứng qua đường trung trực nằm ngang, các thành phần thẳng đứng triệt tiêu. Vì thanh tích điện âm ($Q < 0$) nằm bên trái P nên vectơ cường độ điện trường tại P hướng thẳng về phía thanh (sang trái $\\leftarrow$).'
  },
  {
    id: '3.20', chapter: 3, page: 40, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    text: 'Vào một ngày giông bão, trên bề mặt Trái Đất tồn tại một điện trường với vectơ cường độ điện trường hướng thẳng đứng từ trên xuống và có độ lớn $18\\text{ kV/m}$. Một chiếc ô tô có đáy hình chữ nhật kích thước $5\\text{ m} \\times 2\\text{ m}$ đang chạy trên một con đường dốc hợp với phương ngang góc $12^\\circ$. Hãy xác định thông lượng điện trường qua đáy ô tô.',
    options: { A: '$18\\text{ kV}\\cdot\\text{m}$.', B: '$176\\text{ kV}\\cdot\\text{m}$.', C: '$12\\text{ kV}\\cdot\\text{m}$.', D: '$100\\text{ kV}\\cdot\\text{m}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Đáy xe nghiêng góc $12^\\circ$ so với phương ngang ⇒ vectơ pháp tuyến của đáy xe hợp với phương thẳng đứng (phương của $\\vec{E}$) một góc $\\alpha = 12^\\circ$.\nDiện tích đáy: $S = 5 \\times 2 = 10\\text{ m}^2$.\n$$\\Phi_E = E\\cdot S\\cdot\\cos\\alpha = 18\\cdot 10\\cdot\\cos 12^\\circ \\approx 176,07 \\approx 176\\text{ kV}\\cdot\\text{m}$$'
  },
  {
    id: '3.21', chapter: 3, page: 40, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    text: 'Một vòng dây đường kính $40\\text{ cm}$ được quay trong một điện trường đều cho đến khi tìm được vị trí có điện thông cực đại. Giá trị điện thông đo được tại vị trí này là $5,2\\cdot 10^5\\text{ V}\\cdot\\text{m}$. Hỏi độ lớn của cường độ điện trường là bao nhiêu?',
    options: { A: '$2,08\\text{ MV/m}$.', B: '$2,08\\text{ kV/m}$.', C: '$4,14\\text{ MV/m}$.', D: '$4,14\\text{ kV/m}$.' },
    bookKey: 'C', answer: 'C',
    errata: 'Đề gốc in nhầm đơn vị điện thông là “V/m”, đúng chuẩn vật lý là “V·m”.',
    solution: 'Bán kính vòng dây: $R = 20\\text{ cm} = 0,2\\text{ m}$ ⇒ $S = \\pi R^2 = \\pi (0,2)^2 \\approx 0,12566\\text{ m}^2$.\nĐiện thông cực đại khi $\\cos\\alpha = 1$: $\\Phi_{\\max} = E\\cdot S$.\n$$E = \\frac{\\Phi_{\\max}}{\\pi R^2} = \\frac{5,2\\cdot 10^5}{\\pi\\cdot 0,2^2} \\approx 4,138\\cdot 10^6\\text{ V/m} \\approx 4,14\\text{ MV/m}$$'
  },
  {
    id: '3.22', chapter: 3, page: 40, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Hình 3.9 mô tả các điện tích trong không khí và các mặt kín $(S_1), (S_2), (S_3)$. Trả lời các câu 3.22–3.24.',
    figure: '3.9',
    text: 'Điện thông gửi qua mặt kín $(S_3)$ là',
    options: {
      A: '$\\Phi_3 = 3,4\\cdot 10^5\\text{ V}\\cdot\\text{m}$.',
      B: '$\\Phi_3 = 4,3\\cdot 10^5\\text{ V}\\cdot\\text{m}$.',
      C: '$\\Phi_3 = 4,5\\cdot 10^6\\text{ V}\\cdot\\text{m}$.',
      D: '$\\Phi_3 = 5,4\\cdot 10^6\\text{ V}\\cdot\\text{m}$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Trên Hình 3.9, mặt kín $(S_3)$ bao bọc 3 điện tích bên trong: $-5\\text{ }\\mu\\text{C}$, $+4\\text{ }\\mu\\text{C}$ và $+4\\text{ }\\mu\\text{C}$ (điện tích $-5\\text{ }\\mu\\text{C}$ ở góc phải dưới nằm ngoài $(S_3)$).\nTổng điện tích trong $(S_3)$: $\\sum q_3 = -5 + 4 + 4 = +3\\text{ }\\mu\\text{C}$.\nTheo định lý Gauss:\n$$\\Phi_3 = \\frac{\\sum q_3}{\\varepsilon_0} = \\frac{3\\cdot 10^{-6}}{8,85\\cdot 10^{-12}} \\approx 3,39\\cdot 10^5 \\approx 3,4\\cdot 10^5\\text{ V}\\cdot\\text{m}$$'
  },
  {
    id: '3.23', chapter: 3, page: 40, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Hình 3.9 mô tả các điện tích trong không khí và các mặt kín $(S_1), (S_2), (S_3)$. Trả lời các câu 3.22–3.24.',
    figure: '3.9',
    text: 'Thông lượng cảm ứng điện gửi qua mặt kín $(S_2)$ bằng',
    options: { A: '$4\\text{ }\\mu\\text{C}$.', B: '$3\\text{ }\\mu\\text{C}$.', C: '$-5\\text{ }\\mu\\text{C}$.', D: '$-1\\text{ }\\mu\\text{C}$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Mặt kín $(S_2)$ chứa hai điện tích bên trong là $-5\\text{ }\\mu\\text{C}$ và $+4\\text{ }\\mu\\text{C}$.\nTheo định lý Gauss cho cảm ứng điện:\n$$\\Phi_{D2} = \\sum q_{\\text{trong }(S_2)} = -5 + 4 = -1\\text{ }\\mu\\text{C}$$'
  },
  {
    id: '3.24', chapter: 3, page: 40, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Hình 3.9 mô tả các điện tích trong không khí và các mặt kín $(S_1), (S_2), (S_3)$. Trả lời các câu 3.22–3.24.',
    figure: '3.9',
    text: 'Sắp xếp đúng theo giá trị điện thông gửi qua các mặt kín $(S_1), (S_2), (S_3)$ là',
    options: {
      A: '$\\Phi_1 > \\Phi_2 > \\Phi_3$.',
      B: '$\\Phi_1 > \\Phi_3 > \\Phi_2$.',
      C: '$\\Phi_3 > \\Phi_2 > \\Phi_1$.',
      D: '$\\Phi_1 = \\Phi_2 = \\Phi_3$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Tổng điện tích chứa trong từng mặt kín:\n• $(S_1)$: $\\sum q_1 = +4\\text{ }\\mu\\text{C}$\n• $(S_2)$: $\\sum q_2 = +4 - 5 = -1\\text{ }\\mu\\text{C}$\n• $(S_3)$: $\\sum q_3 = +4 - 5 + 4 = +3\\text{ }\\mu\\text{C}$\nVì $\\Phi_E = \\frac{\\sum q}{\\varepsilon_0}$ và $+4 > +3 > -1$ ⇒ $\\Phi_1 > \\Phi_3 > \\Phi_2$.'
  },
  {
    id: '3.25', chapter: 3, page: 41, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Hình 3.10 mô tả vị trí của các điện tích trong không khí và các mặt kín $S_1, S_2, S_3, S_4$. Trả lời các câu 3.25–3.26.',
    figure: '3.10',
    text: 'Hãy chỉ ra các mặt kín có điện thông bằng không.',
    options: { A: '$S_2$ và $S_4$.', B: '$S_3$.', C: '$S_1$.', D: '$S_2, S_3$ và $S_4$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Xét tổng điện tích nằm bên trong từng mặt kín trên Hình 3.10:\n• $S_1$ chứa $(-2Q)$ và $(+Q)$ ⇒ $\\sum q_1 = -Q \\ne 0$.\n• $S_2$ chứa $(+Q)$ và $(-Q)$ ⇒ $\\sum q_2 = +Q - Q = 0$ ⇒ $\\Phi_2 = 0$.\n• $S_3$ chứa cả ba điện tích $(-2Q, +Q, -Q)$ ⇒ $\\sum q_3 = -2Q \\ne 0$.\n• $S_4$ là mặt kín nằm hẳn bên trái, không chứa điện tích nào ⇒ $\\sum q_4 = 0$ ⇒ $\\Phi_4 = 0$.\nVậy các mặt kín có điện thông bằng 0 là $S_2$ và $S_4$.'
  },
  {
    id: '3.26', chapter: 3, page: 41, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Hình 3.10 mô tả vị trí của các điện tích trong không khí và các mặt kín $S_1, S_2, S_3, S_4$. Trả lời các câu 3.25–3.26.',
    figure: '3.10',
    text: 'Biểu thức tính điện thông gửi qua mặt kín $S_1$ là',
    options: {
      A: '$\\Phi_1 = -\\frac{Q}{\\varepsilon_0}$.',
      B: '$\\Phi_1 = \\frac{Q}{\\varepsilon_0}$.',
      C: '$\\Phi_1 = \\frac{3Q}{\\varepsilon_0}$.',
      D: '$\\Phi_1 = -\\frac{2Q}{\\varepsilon_0}$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Mặt kín $S_1$ bao bọc hai điện tích $-2Q$ và $+Q$ ⇒ $\\sum q_1 = -2Q + Q = -Q$.\nTheo định lý Gauss trong không khí ($\\varepsilon = 1$):\n$$\\Phi_1 = \\frac{\\sum q_1}{\\varepsilon_0} = -\\frac{Q}{\\varepsilon_0}$$'
  },
  {
    id: '3.27', chapter: 3, page: 41, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    text: 'Hai điện tích $Q_1 = 9\\text{ }\\mu\\text{C}$ và $Q_2 = -6\\text{ }\\mu\\text{C}$ đặt trong không khí và nằm ngoài mặt kín $(S)$. Điện thông $\\Phi_E$ do hai điện tích trên gửi qua mặt $(S)$ có giá trị nào sau đây?',
    options: { A: '$8,2\\cdot 10^6\\text{ V}\\cdot\\text{m}$.', B: '$3,4\\cdot 10^5\\text{ V}\\cdot\\text{m}$.', C: '$0\\text{ (V}\\cdot\\text{m)}$.', D: '$5,0\\text{ V}\\cdot\\text{m}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Cả hai điện tích đều nằm NGOÀI mặt kín $(S)$ nên $\\sum q_{\\text{trong }(S)} = 0$.\nTheo định lý Gauss: $\\Phi_E = \\frac{0}{\\varepsilon_0} = 0\\text{ V}\\cdot\\text{m}$.'
  },
  {
    id: '3.28', chapter: 3, page: 41, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    text: 'Hai điện tích $Q_1 = 8\\text{ }\\mu\\text{C}$ và $Q_2 = -5\\text{ }\\mu\\text{C}$ đặt trong không khí và nằm trong mặt kín $(S)$. Điện thông $\\Phi_E$ do hai điện tích trên gửi qua mặt $(S)$ có giá trị nào sau đây?',
    options: { A: '$6,8\\cdot 10^{-6}\\text{ V}\\cdot\\text{m}$.', B: '$3,4\\cdot 10^5\\text{ V}\\cdot\\text{m}$.', C: '$0\\text{ V}\\cdot\\text{m}$.', D: '$5,8\\text{ V}\\cdot\\text{m}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Tổng điện tích trong $(S)$: $\\sum q = 8 + (-5) = 3\\text{ }\\mu\\text{C}$.\n$$\\Phi_E = \\frac{\\sum q}{\\varepsilon_0} = \\frac{3\\cdot 10^{-6}}{8,85\\cdot 10^{-12}} \\approx 3,39\\cdot 10^5 \\approx 3,4\\cdot 10^5\\text{ V}\\cdot\\text{m}$$'
  },
  {
    id: '3.29', chapter: 3, page: 41, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.11',
    text: 'Hình 3.11 mô tả mặt cầu và vị trí của các điện tích điểm. Xác định điện thông qua mặt cầu.',
    options: { A: '$-226\\text{ V}\\cdot\\text{m}$.', B: '$113\\text{ V}\\cdot\\text{m}$.', C: '$452\\text{ V}\\cdot\\text{m}$.', D: '$0\\text{ V}\\cdot\\text{m}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Trên Hình 3.11, chỉ có $+1,00\\text{ nC}$ và $-3,00\\text{ nC}$ nằm bên trong mặt cầu (điện tích $+2,00\\text{ nC}$ nằm ngoài).\nTổng điện tích trong mặt cầu: $\\sum q = +1,00 - 3,00 = -2,00\\text{ nC} = -2,00\\cdot 10^{-9}\\text{ C}$.\n$$\\Phi_E = \\frac{-2,00\\cdot 10^{-9}}{8,854\\cdot 10^{-12}} \\approx -225,9 \\approx -226\\text{ V}\\cdot\\text{m}$$'
  },
  {
    id: '3.30', chapter: 3, page: 41, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    text: 'Một mặt cầu $(S)$ bao kín một điện tích $q$. Nếu giá trị của $q$ tăng lên 3 lần thì điện thông gửi qua $(S)$',
    options: { A: 'tăng 3 lần.', B: 'không thay đổi.', C: 'giảm 3 lần.', D: 'tăng 9 lần.' },
    bookKey: 'A', answer: 'A',
    solution: 'Theo định lý Gauss $\\Phi_E = \\frac{q}{\\varepsilon\\varepsilon_0}$, điện thông tỉ lệ thuận bậc nhất với $q$ ⇒ khi $q$ tăng 3 lần thì $\\Phi_E$ tăng 3 lần.'
  },
  {
    id: '3.31', chapter: 3, page: 41, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    text: 'Một mặt cầu $(S)$ bao kín một điện tích $q$. Nếu bán kính của mặt cầu giảm 2 lần thì điện thông gửi qua $(S)$ sẽ',
    options: { A: 'tăng gấp đôi.', B: 'không thay đổi.', C: 'giảm 2 lần.', D: 'giảm 4 lần.' },
    bookKey: 'B', answer: 'B',
    solution: 'Điện thông $\\Phi_E = \\frac{q}{\\varepsilon\\varepsilon_0}$ chỉ phụ thuộc vào điện tích $q$ bên trong, hoàn toàn KHÔNG phụ thuộc bán kính của mặt cầu kín ⇒ không thay đổi.'
  },
  {
    id: '3.32', chapter: 3, page: 42, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    text: 'Một mặt hình lập phương $(S)$ bao kín một điện tích $q$. Nếu mặt hình lập phương biến thành mặt cầu thì điện thông gửi qua $(S)$ sẽ',
    options: { A: 'tăng gấp đôi.', B: 'không thay đổi.', C: 'giảm 2 lần.', D: 'tăng 4 lần.' },
    bookKey: 'B', answer: 'B',
    solution: 'Theo định lý Gauss, điện thông qua mặt kín không phụ thuộc vào hình dạng mặt kín bao quanh điện tích $q$ ⇒ không thay đổi.'
  },
  {
    id: '3.33', chapter: 3, page: 42, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Hình 3.12 mô tả các mặt kín $S, S\', S\'\'$ và vị trí của các điện tích. Trả lời các câu 3.33–3.34.',
    figure: '3.12',
    text: 'Các điện tích đóng góp vào tổng thông lượng điện trường qua bề mặt $S$ là',
    options: { A: '$q_1$.', B: '$q_2$ và $q_3$.', C: 'cả bốn điện tích.', D: 'không có điện tích nào.' },
    bookKey: 'A', answer: 'A',
    solution: 'Trên Hình 3.12, bên trong mặt kín $S$ chỉ chứa duy nhất điện tích $q_1$. Theo định lý Gauss, chỉ các điện tích bên trong mới đóng góp vào thông lượng qua mặt kín đó.'
  },
  {
    id: '3.34', chapter: 3, page: 42, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Hình 3.12 mô tả các mặt kín $S, S\', S\'\'$ và vị trí của các điện tích. Trả lời các câu 3.33–3.34.',
    figure: '3.12',
    text: 'Các điện tích đóng góp vào tổng thông lượng điện trường qua bề mặt $S\'\'$ là',
    options: { A: '$q_4$.', B: '$q_2$ và $q_3$.', C: 'cả bốn điện tích.', D: 'không có điện tích nào.' },
    bookKey: 'D', answer: 'D',
    solution: 'Trên Hình 3.12, bên trong mặt kín $S\'\'$ không chứa bất kỳ điện tích nào ⇒ không có điện tích nào đóng góp vào tổng điện thông qua $S\'\'$ ($\\Phi_{S\'\'} = 0$).'
  },
  {
    id: '3.35', chapter: 3, page: 42, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.13',
    text: 'Một điện tích điểm $q$ nằm tại tâm của một vòng dây bán kính $a$ tích điện đều với mật độ điện dài $\\lambda$, như thể hiện trong hình 3.13. Xác định thông lượng cảm ứng điện qua một mặt cầu có tâm tại $q$ và có bán kính $R < a$.',
    options: {
      A: '$\\Phi_D = q$.',
      B: '$\\Phi_D = \\frac{q}{R}$.',
      C: '$\\Phi_D = \\frac{q}{a}$.',
      D: '$\\Phi_D = q\\lambda$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Vì bán kính mặt cầu $R < a$ nên toàn bộ vòng dây tích điện nằm bên ngoài mặt cầu; bên trong mặt cầu chỉ chứa duy nhất điện tích điểm $q$.\nTheo định lý Gauss cho cảm ứng điện: $\\Phi_D = \\sum q_{\\text{trong }(S)} = q$.'
  },
  {
    id: '3.36', chapter: 3, page: 42, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Các điện tích: $5\\text{ }\\mu\\text{C}$, $-9\\text{ }\\mu\\text{C}$, $27\\text{ }\\mu\\text{C}$ và $-84\\text{ }\\mu\\text{C}$ được đặt trong không khí bên trong một tàu ngầm. Trả lời các câu 3.36–3.37.',
    text: 'Tính thông lượng điện trường tổng hợp qua thân tàu ngầm.',
    options: { A: '$-6,89\\text{ kV}\\cdot\\text{m}$.', B: '$5,25\\text{ MV}\\cdot\\text{m}$.', C: '$5,25\\text{ kV}\\cdot\\text{m}$.', D: '$-6,89\\text{ MV}\\cdot\\text{m}$.' },
    bookKey: 'D', answer: 'D',
    errata: 'Phương án D trong sách gốc bị in sót tiếp đầu ngữ “M” (in là “−6,89 V.m” thay vì đúng toán học là “−6,89 MV.m”). Đáp án in cuối sách là D.',
    solution: 'Tổng điện tích đặt bên trong tàu ngầm:\n$$\\sum q = 5 - 9 + 27 - 84 = -61\\text{ }\\mu\\text{C} = -61\\cdot 10^{-6}\\text{ C}$$\nTheo định lý Gauss:\n$$\\Phi_E = \\frac{\\sum q}{\\varepsilon_0} = \\frac{-61\\cdot 10^{-6}}{8,854\\cdot 10^{-12}} \\approx -6,89\\cdot 10^6\\text{ V}\\cdot\\text{m} = -6,89\\text{ MV}\\cdot\\text{m}$$\n(Chọn phương án D — sách gốc in thiếu chữ M thành $-6,89\\text{ V}\\cdot\\text{m}$).'
  },
  {
    id: '3.37', chapter: 3, page: 43, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Các điện tích: $5\\text{ }\\mu\\text{C}$, $-9\\text{ }\\mu\\text{C}$, $27\\text{ }\\mu\\text{C}$ và $-84\\text{ }\\mu\\text{C}$ được đặt trong không khí bên trong một tàu ngầm. Trả lời các câu 3.36–3.37.',
    text: 'Số đường sức điện trường rời khỏi tàu ngầm lớn hơn, bằng hay nhỏ hơn số đường sức điện trường đi vào nó?',
    options: { A: 'lớn hơn.', B: 'bằng.', C: 'nhỏ hơn.', D: 'không thể kết luận.' },
    bookKey: 'C', answer: 'C',
    solution: 'Vì tổng điện tích bên trong âm ($\\sum q = -61\\text{ }\\mu\\text{C} < 0$) nên điện thông toàn phần âm ($\\Phi_E < 0$), nghĩa là số đường sức đi ra khỏi thân tàu ngầm nhỏ hơn số đường sức đi vào nó.'
  },
  {
    id: '3.38', chapter: 3, page: 43, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.14',
    text: 'Điện thông qua mặt cầu kín trong điện trường đều ở hình 3.14 là',
    options: {
      A: '$\\Phi_E = E\\cdot R$.',
      B: '$\\Phi_E = E\\cdot R^2$.',
      C: '$\\Phi_E = E\\cdot\\pi R^2$.',
      D: '$\\Phi_E = 0$.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Mặt cầu kín đặt trong điện trường đều có bao nhiêu đường sức đi vào nửa cầu trái thì có bấy nhiêu đường sức đi ra nửa cầu phải (bên trong không có điện tích) ⇒ $\\Phi_E = 0$.'
  },
  {
    id: '3.39', chapter: 3, page: 43, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.15',
    text: 'Gọi $Q$ là tổng điện tích bên trong mặt trụ ở hình 3.15. Phát biểu nào sau đây là đúng?',
    options: { A: '$Q > 0$.', B: '$Q < 0$.', C: '$Q = 0$.', D: 'Chưa đủ điều kiện để xác định.' },
    bookKey: 'A', answer: 'A',
    solution: 'Trên Hình 3.15, các đường sức $\\vec{E}$ đều hướng ĐI RA ở cả hai mặt đáy (trái hướng sang trái, phải hướng sang phải), còn trên mặt xung quanh $\\vec{E}$ song song với mặt trụ nên điện thông mặt bên bằng 0.\nDo đó $\\Phi_E = +2E\\pi R^2 > 0$. Theo định lý Gauss, $Q = \\varepsilon_0\\Phi_E > 0$.'
  },
  {
    id: '3.40', chapter: 3, page: 43, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.16',
    text: 'Điện thông qua mặt trụ kín trong điện trường đều ở hình 3.16 là',
    options: {
      A: '$\\Phi_E = E\\cdot\\pi R^2$.',
      B: '$\\Phi_E = -2E\\cdot R$.',
      C: '$\\Phi_E = -2E\\cdot\\pi R^2$.',
      D: '$\\Phi_E = 0$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Trên Hình 3.16, mặt trụ có đường kính $2R$ (bán kính $R$, diện tích mỗi đáy $S = \\pi R^2$). Các vectơ $\\vec{E}$ hướng ĐI VÀO ở cả hai mặt đáy (ngược chiều pháp tuyến ngoài, $\\cos 180^\\circ = -1$) và song song với mặt xung quanh ($\\Phi_{\\text{bên}} = 0$).\n$$\\Phi_E = -E\\pi R^2 + (-E\\pi R^2) + 0 = -2E\\cdot\\pi R^2$$'
  },
  {
    id: '3.41', chapter: 3, page: 43, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    text: 'Một điện tích điểm $12\\text{ }\\mu\\text{C}$ được đặt tại tâm của một vỏ cầu có bán kính $35\\text{ cm}$. Điện thông qua bề mặt vỏ cầu là',
    options: { A: '$22,0\\text{ MV}\\cdot\\text{m}$.', B: '$1,36\\text{ MV}\\cdot\\text{m}$.', C: '$34,0\\text{ MV}\\cdot\\text{m}$.', D: '$1,20\\text{ MV}\\cdot\\text{m}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Áp dụng định lý Gauss (không phụ thuộc bán kính $35\\text{ cm}$):\n$$\\Phi_E = \\frac{q}{\\varepsilon_0} = \\frac{12\\cdot 10^{-6}}{8,854\\cdot 10^{-12}} \\approx 1,355\\cdot 10^6\\text{ V}\\cdot\\text{m} \\approx 1,36\\text{ MV}\\cdot\\text{m}$$'
  },
  {
    id: '3.42', chapter: 3, page: 43, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    text: 'Một điện tích điểm $12\\text{ }\\mu\\text{C}$ được đặt tại tâm của một vỏ cầu có bán kính $15\\text{ cm}$. Điện thông qua bất kỳ bề mặt bán cầu nào của vỏ cầu là',
    options: { A: '$270\\text{ kV}\\cdot\\text{m}$.', B: '$678\\text{ kV}\\cdot\\text{m}$.', C: '$120\\text{ kV}\\cdot\\text{m}$.', D: '$150\\text{ kV}\\cdot\\text{m}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Do tính đối xứng cầu, điện thông qua nửa mặt cầu (bán cầu) bằng đúng một nửa điện thông qua toàn bộ mặt cầu:\n$$\\Phi_{\\text{bán cầu}} = \\frac{q}{2\\varepsilon_0} = \\frac{12\\cdot 10^{-6}}{2\\cdot 8,854\\cdot 10^{-12}} \\approx 6,777\\cdot 10^5\\text{ V}\\cdot\\text{m} \\approx 678\\text{ kV}\\cdot\\text{m}$$'
  },
  {
    id: '3.43', chapter: 3, page: 44, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.17',
    text: 'Một điện tích điểm $Q > 0$ nằm ở tâm của một khối lập phương có cạnh $L$. Ngoài ra, sáu điện tích điểm $q < 0$ giống hệt nhau được đặt đối xứng xung quanh $Q$ như trong hình 3.17. Xác định điện thông qua một mặt của khối lập phương.',
    options: {
      A: '$\\Phi_E = \\frac{Q - 6|q|}{6\\varepsilon_0}$.',
      B: '$\\Phi_E = \\frac{Q}{6\\varepsilon_0}$.',
      C: '$\\Phi_E = \\frac{6|q|}{\\varepsilon_0}$.',
      D: '$\\Phi_E = \\frac{QL}{6\\varepsilon_0}$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Tổng điện tích bên trong khối lập phương (gồm $Q > 0$ và sáu điện tích $q = -|q| < 0$): $\\sum q = Q + 6q = Q - 6|q|$.\nVì hệ điện tích đặt hoàn toàn đối xứng với 6 mặt của khối lập phương nên điện thông qua 1 mặt bằng $1/6$ điện thông toàn phần:\n$$\\Phi_{\\text{1 mặt}} = \\frac{Q - 6|q|}{6\\varepsilon_0}$$'
  },
  {
    id: '3.44', chapter: 3, page: 44, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.17',
    text: 'Một điện tích điểm $Q > 0$ nằm ở tâm của một khối lập phương có cạnh $L$. Ngoài ra, sáu điện tích điểm $q < 0$ giống hệt nhau được đặt đối xứng xung quanh $Q$ như trong hình 3.17. Xác định thông lượng cảm ứng điện qua cả khối lập phương.',
    options: {
      A: '$\\Phi_D = Q - 6|q|$.',
      B: '$\\Phi_D = Q$.',
      C: '$\\Phi_D = 6|q|$.',
      D: '$\\Phi_D = QL$.'
    },
    bookKey: 'A', answer: 'A',
    errata: 'Các phương án trong bản in gốc ghi nhầm ký hiệu là $\\Phi_E$ thay vì thông lượng cảm ứng điện $\\Phi_D$ như câu hỏi yêu cầu.',
    solution: 'Theo định lý Gauss cho cảm ứng điện, thông lượng cảm ứng điện qua toàn bộ mặt kín khối lập phương bằng tổng đại số điện tích bên trong:\n$$\\Phi_D = \\sum q_{\\text{trong}} = Q + 6q = Q - 6|q|$$'
  },
  {
    id: '3.45', chapter: 3, page: 44, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.18',
    text: 'Một dây dẫn thẳng dài vô hạn tích điện đều với mật độ điện dài $\\lambda$, nằm cách điểm O một khoảng $d$ như hình 3.18. Xác định điện thông do dây dẫn thẳng này gây ra qua bề mặt của một quả cầu tâm O bán kính $R < d$.',
    options: {
      A: '$\\Phi_E = \\frac{\\lambda d}{\\varepsilon_0}$.',
      B: '$\\Phi_E = 0$.',
      C: '$\\Phi_E = \\frac{\\lambda R}{\\varepsilon_0}$.',
      D: '$\\Phi_E = \\frac{\\lambda(d - R)}{\\varepsilon_0}$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Vì bán kính quả cầu $R < d$ (khoảng cách từ tâm O đến dây dẫn), dây dẫn tích điện nằm hoàn toàn BÊN NGOÀI quả cầu ⇒ $\\sum q_{\\text{trong}} = 0$ ⇒ $\\Phi_E = 0$.'
  },
  {
    id: '3.46', chapter: 3, page: 45, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    figure: '3.19',
    text: 'Trong hình 3.19, một lưới bướm được đặt trong điện trường đều có độ lớn $3\\text{ mV/m}$. Vành lưới là một đường tròn bán kính $a = 11\\text{ cm}$, được đặt vuông góc với đường sức điện trường. Lưới không chứa điện tích. Tính điện thông qua lưới.',
    options: {
      A: '$-3,0\\cdot 10^{-3}\\text{ V}\\cdot\\text{m}$.',
      B: '$3,0\\cdot 10^{-3}\\text{ V}\\cdot\\text{m}$.',
      C: '$-1,1\\cdot 10^{-4}\\text{ V}\\cdot\\text{m}$.',
      D: '$1,1\\cdot 10^{-4}\\text{ V}\\cdot\\text{m}$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Xét mặt kín tạo bởi túi lưới cong (bên trái) và hình tròn miệng vành (bên phải). Vì không chứa điện tích nên $\\Phi_{\\text{lưới}} + \\Phi_{\\text{vành}} = 0$.\nTrên Hình 3.19, các đường sức $\\vec{E}$ đi từ trái sang phải, tức ĐI RA khỏi mặt kín qua hình tròn miệng vành ($\\Phi_{\\text{vành}} = +E\\cdot\\pi a^2$).\nDo đó điện thông qua túi lưới (đường sức đi từ ngoài vào trong túi) mang dấu âm:\n$$\\Phi_{\\text{lưới}} = -E\\pi a^2 = -(3\\cdot 10^{-3})\\cdot\\pi\\cdot(0,11)^2 \\approx -1,14\\cdot 10^{-4} \\approx -1,1\\cdot 10^{-4}\\text{ V}\\cdot\\text{m}$$'
  },
  {
    id: '3.47', chapter: 3, page: 45, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Một quả cầu tâm O bán kính $5\\text{ cm}$ tích điện $Q > 0$ phân bố đều trong thể tích quả cầu. Đồng tâm với nó là một quả cầu kim loại rỗng, bán kính trong $10\\text{ cm}$ và bán kính ngoài $15\\text{ cm}$, không tích điện. Không có điện tích nào gần đó để ảnh hưởng đến sự phân bố điện tích của hệ thống. Xét các điểm A, B, C, D cách O lần lượt là $4\\text{ cm}, 8\\text{ cm}, 12\\text{ cm}, 16\\text{ cm}$ (như hình 3.20).',
    figure: '3.20',
    text: 'Thông lượng cảm ứng điện gửi qua mặt cầu tâm O đi qua C bằng',
    options: { A: '$\\frac{Q}{8}$.', B: '$Q$.', C: '$\\frac{Q}{64}$.', D: '$0$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Điểm C cách O một đoạn $12\\text{ cm}$, nằm hẳn bên trong lớp kim loại của vỏ cầu rỗng ($10\\text{ cm} < 12\\text{ cm} < 15\\text{ cm}$).\nDo hưởng ứng tĩnh điện, mặt trong vỏ cầu kim loại xuất hiện điện tích $-Q$ (và mặt ngoài $+Q$), hoặc trực tiếp hơn: bên trong vật dẫn cân bằng tĩnh điện luôn có $\\vec{E} = \\vec{0} \\Rightarrow \\vec{D} = \\vec{0}$.\nVì vậy $\\Phi_{D}(C) = Q + (-Q) = 0$.'
  },
  {
    id: '3.48', chapter: 3, page: 45, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Một quả cầu tâm O bán kính $5\\text{ cm}$ tích điện $Q > 0$ phân bố đều trong thể tích quả cầu. Đồng tâm với nó là một quả cầu kim loại rỗng, bán kính trong $10\\text{ cm}$ và bán kính ngoài $15\\text{ cm}$, không tích điện. Không có điện tích nào gần đó để ảnh hưởng đến sự phân bố điện tích của hệ thống. Xét các điểm A, B, C, D cách O lần lượt là $4\\text{ cm}, 8\\text{ cm}, 12\\text{ cm}, 16\\text{ cm}$ (như hình 3.20).',
    figure: '3.20',
    text: 'So sánh điện thông gửi qua các mặt cầu đồng tâm O lần lượt đi qua A, B, C.',
    options: {
      A: '$\\Phi_A > \\Phi_B > \\Phi_C$.',
      B: '$\\Phi_A = \\Phi_B = \\Phi_C$.',
      C: '$\\Phi_B > \\Phi_A > \\Phi_C$.',
      D: '$\\Phi_B = \\Phi_C > \\Phi_A$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Tính tổng điện tích chứa trong từng mặt cầu Gauss:\n• Qua A ($r_A = 4\\text{ cm} < 5\\text{ cm}$): $q_A = Q\\left(\\frac{4}{5}\\right)^3 = 0,512\\,Q$.\n• Qua B ($r_B = 8\\text{ cm}$, nằm giữa lõi và vỏ): $q_B = Q$.\n• Qua C ($r_C = 12\\text{ cm}$, trong lòng vỏ kim loại): $q_C = Q + (-Q) = 0$.\nVì $Q > 0,512\\,Q > 0$ ⇒ $\\Phi_B > \\Phi_A > \\Phi_C$.'
  },
  {
    id: '3.49', chapter: 3, page: 45, section: 'Đường sức điện. Điện thông. Định lý Gauss',
    context: 'Một quả cầu tâm O bán kính $5\\text{ cm}$ tích điện $Q > 0$ phân bố đều trong thể tích quả cầu. Đồng tâm với nó là một quả cầu kim loại rỗng, bán kính trong $10\\text{ cm}$ và bán kính ngoài $15\\text{ cm}$, không tích điện. Không có điện tích nào gần đó để ảnh hưởng đến sự phân bố điện tích của hệ thống. Xét các điểm A, B, C, D cách O lần lượt là $4\\text{ cm}, 8\\text{ cm}, 12\\text{ cm}, 16\\text{ cm}$ (như hình 3.20).',
    figure: '3.20',
    text: 'So sánh điện thông gửi qua các mặt cầu đồng tâm O lần lượt đi qua B, C, D.',
    options: {
      A: '$\\Phi_B > \\Phi_C > \\Phi_D$.',
      B: '$\\Phi_B = \\Phi_C = \\Phi_D$.',
      C: '$\\Phi_B = \\Phi_D > \\Phi_C$.',
      D: '$\\Phi_B < \\Phi_C < \\Phi_D$.'
    },
    bookKey: 'C', answer: 'C',
    solution: '• Qua B ($8\\text{ cm}$): $q_B = Q$.\n• Qua C ($12\\text{ cm}$): $q_C = Q - Q = 0$.\n• Qua D ($16\\text{ cm} > 15\\text{ cm}$, ngoài vỏ kim loại trung hòa): $q_D = Q + 0 = Q$.\nSuy ra $\\Phi_B = \\Phi_D > \\Phi_C$.'
  },

  // ===== SECTION 3: Phân bố điện tích (3.50 - 3.63) =====
  {
    id: '3.50', chapter: 3, page: 46, section: 'Phân bố điện tích',
    text: 'Một đoạn dây thẳng tích điện đều với điện tích tổng cộng $1,8\\text{ nC}$, mật độ điện tích dài của dây là $20\\text{ nC/m}$. Chiều dài của dây bằng',
    options: { A: '$9\\text{ mm}$.', B: '$9\\text{ cm}$.', C: '$0,9\\text{ mm}$.', D: '$0,9\\text{ cm}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Từ $\\lambda = \\frac{q}{\\ell}$ suy ra:\n$$\\ell = \\frac{q}{\\lambda} = \\frac{1,8\\text{ nC}}{20\\text{ nC/m}} = 0,09\\text{ m} = 9\\text{ cm}$$'
  },
  {
    id: '3.51', chapter: 3, page: 46, section: 'Phân bố điện tích',
    text: 'Một vòng dây tròn bán kính $4\\text{ cm}$ tích điện đều với điện tích tổng cộng là $12,0\\text{ nC}$. Mật độ điện tích dài của vòng dây là',
    options: { A: '$47,8\\text{ nC/m}$.', B: '$95,5\\text{ nC/m}$.', C: '$0,48\\text{ nC/m}$.', D: '$0,96\\text{ nC/m}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Chu vi vòng dây: $\\ell = 2\\pi R = 2\\pi(0,04) \\approx 0,2513\\text{ m}$.\n$$\\lambda = \\frac{q}{2\\pi R} = \\frac{12,0\\text{ nC}}{2\\pi\\cdot 0,04\\text{ m}} \\approx 47,75 \\approx 47,8\\text{ nC/m}$$'
  },
  {
    id: '3.52', chapter: 3, page: 46, section: 'Phân bố điện tích',
    figure: '3.21',
    text: 'Một bán khuyên bán kính $R$ tích điện đều với điện tích tổng cộng là $Q$ như hình 3.21. Mật độ điện tích dài của bán khuyên được xác định theo công thức nào sau đây?',
    options: { A: '$\\frac{Q}{R}$.', B: '$\\frac{2\\pi Q}{R}$.', C: '$\\frac{\\pi Q}{2\\cdot R}$.', D: '$\\frac{Q}{\\pi\\cdot R}$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Chiều dài bán khuyên (nửa đường tròn) là $\\ell = \\pi R$.\n$$\\lambda = \\frac{Q}{\\ell} = \\frac{Q}{\\pi\\cdot R}$$'
  },
  {
    id: '3.53', chapter: 3, page: 46, section: 'Phân bố điện tích',
    figure: '3.22',
    text: 'Một vật nhiễm điện có dạng cung tròn như hình 3.22 với tổng điện tích $Q$ phân bố đều. Bán kính cung tròn là $R$. Mật độ điện tích dài của vật nhiễm điện này được xác định theo công thức',
    options: { A: '$\\frac{3Q}{2\\pi\\cdot R}$.', B: '$\\frac{2\\pi Q}{3\\cdot R}$.', C: '$\\frac{\\pi Q}{3\\cdot R}$.', D: '$\\frac{2Q}{\\pi\\cdot R}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Cung tròn chắn góc $120^\\circ = \\frac{2\\pi}{3}\\text{ rad}$ (tức $1/3$ đường tròn) nên có chiều dài $\\ell = \\frac{2\\pi R}{3}$.\n$$\\lambda = \\frac{Q}{\\ell} = \\frac{Q}{2\\pi R / 3} = \\frac{3Q}{2\\pi\\cdot R}$$'
  },
  {
    id: '3.54', chapter: 3, page: 46, section: 'Phân bố điện tích',
    figure: '3.23',
    text: 'Một lượng điện tích $6,3\\cdot 10^{-8}\\text{ C}$ được phân bố đều trên một cung tròn của vòng dây kim loại có bán kính $2,7\\text{ cm}$ như hình 3.23. Mật độ điện tích dài của cung tròn này là',
    options: { A: '$148,6\\text{ }\\mu\\text{C/m}$.', B: '$14,9\\text{ }\\mu\\text{C/m}$.', C: '$1,5\\text{ }\\mu\\text{C/m}$.', D: '$0,2\\text{ }\\mu\\text{C/m}$.' },
    bookKey: 'A', answer: 'C',
    errata: 'ĐÍNH CHÍNH ĐÁP ÁN SBT GỐC: Cuối sách in đáp án A (148,6 µC/m) do nhầm bậc đổi đơn vị cm → m (tính nhầm gấp 100 lần). Tính đúng: $\\ell = \\frac{\\pi}{2}(0,027) = 0,04241\\text{ m} \\Rightarrow \\lambda = \\frac{6,3\\cdot 10^{-8}}{0,04241} = 1,485\\cdot 10^{-6}\\text{ C/m} \\approx 1,5\\text{ }\\mu\\text{C/m}$ (Đáp án chuẩn Vật lý: C).',
    solution: 'Trên Hình 3.23, cung tròn là $1/4$ đường tròn (góc vuông $90^\\circ = \\frac{\\pi}{2}\\text{ rad}$) có bán kính $R = 2,7\\text{ cm} = 0,027\\text{ m}$.\nChiều dài cung tròn:\n$$\\ell = \\frac{\\pi R}{2} = \\frac{\\pi \\cdot 0,027}{2} \\approx 0,04241\\text{ m}$$\nMật độ điện tích dài:\n$$\\lambda = \\frac{q}{\\ell} = \\frac{6,3\\cdot 10^{-8}}{0,04241} \\approx 1,485\\cdot 10^{-6}\\text{ C/m} \\approx 1,5\\text{ }\\mu\\text{C/m}$$\n(Chọn **C** theo chuẩn vật lý; lưu ý đáp án in cuối SBT ghi nhầm là A do sai số 100 lần khi đổi đơn vị).'
  },
  {
    id: '3.55', chapter: 3, page: 47, section: 'Phân bố điện tích',
    text: 'Một mặt phẳng hình chữ nhật có kích thước $a \\times b$, tích điện đều với tổng điện tích $Q$. Mật độ điện tích mặt của mặt phẳng được xác định theo công thức',
    options: { A: '$\\frac{a\\cdot b}{Q}$.', B: '$Q\\cdot a\\cdot b$.', C: '$\\frac{Q}{a\\cdot b}$.', D: '$\\frac{1}{Q\\cdot a\\cdot b}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Diện tích hình chữ nhật $S = a\\cdot b$ ⇒ mật độ điện mặt $\\sigma = \\frac{Q}{S} = \\frac{Q}{a\\cdot b}$.'
  },
  {
    id: '3.56', chapter: 3, page: 47, section: 'Phân bố điện tích',
    text: 'Một tấm phẳng dạng nửa đĩa tròn bán kính $5\\text{ cm}$, tích điện đều với mật độ điện tích mặt $30\\text{ }\\mu\\text{C/m}^2$. Điện tích tổng cộng của tấm phẳng này bằng',
    options: { A: '$0,12\\text{ }\\mu\\text{C}$.', B: '$1,2\\text{ }\\mu\\text{C}$.', C: '$12\\text{ }\\mu\\text{C}$.', D: '$120\\text{ }\\mu\\text{C}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Diện tích nửa đĩa tròn bán kính $R = 0,05\\text{ m}$: $S = \\frac{\\pi R^2}{2} = \\frac{\\pi (0,05)^2}{2} \\approx 3,927\\cdot 10^{-3}\\text{ m}^2$.\n$$Q = \\sigma\\cdot S = 30\\cdot 3,927\\cdot 10^{-3} \\approx 0,118 \\approx 0,12\\text{ }\\mu\\text{C}$$'
  },
  {
    id: '3.57', chapter: 3, page: 47, section: 'Phân bố điện tích',
    text: 'Một tấm phẳng hình vuông cạnh $6\\text{ cm}$ tích điện đều với tổng điện tích $1,8\\text{ }\\mu\\text{C}$. Mật độ điện tích mặt của tấm phẳng là',
    options: {
      A: '$6\\cdot 10^{-4}\\text{ C/m}^2$.',
      B: '$4\\cdot 10^{-4}\\text{ C/m}^2$.',
      C: '$3\\cdot 10^{-4}\\text{ C/m}^2$.',
      D: '$5\\cdot 10^{-4}\\text{ C/m}^2$.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Diện tích hình vuông $S = (0,06)^2 = 3,6\\cdot 10^{-3}\\text{ m}^2$.\n$$\\sigma = \\frac{Q}{S} = \\frac{1,8\\cdot 10^{-6}}{3,6\\cdot 10^{-3}} = 5\\cdot 10^{-4}\\text{ C/m}^2$$'
  },
  {
    id: '3.58', chapter: 3, page: 47, section: 'Phân bố điện tích',
    text: 'Một lượng điện tích $6,3\\cdot 10^{-8}\\text{ C}$ được phân bố đều trên bề mặt của $\\frac{1}{4}$ đĩa tròn kim loại, bán kính $2,7\\text{ cm}$. Mật độ điện tích mặt của đĩa này là',
    options: {
      A: '$110\\text{ }\\mu\\text{C/m}^2$.',
      B: '$11\\text{ }\\mu\\text{C/m}^2$.',
      C: '$1,1\\text{ }\\mu\\text{C/m}^2$.',
      D: '$0,11\\text{ }\\mu\\text{C/m}^2$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Diện tích $1/4$ đĩa tròn bán kính $R = 0,027\\text{ m}$: $S = \\frac{\\pi R^2}{4} = \\frac{\\pi (0,027)^2}{4} \\approx 5,7256\\cdot 10^{-4}\\text{ m}^2$.\n$$\\sigma = \\frac{q}{S} = \\frac{6,3\\cdot 10^{-8}}{5,7256\\cdot 10^{-4}} \\approx 1,10\\cdot 10^{-4}\\text{ C/m}^2 = 110\\text{ }\\mu\\text{C/m}^2$$'
  },
  {
    id: '3.59', chapter: 3, page: 47, section: 'Phân bố điện tích',
    figure: '3.24',
    text: 'Một tấm kim loại phẳng có dạng hình quạt tròn như hình 3.24. Điện tích tổng cộng của tấm này là $Q$. Công thức tính mật độ điện tích mặt của hình quạt tròn này là',
    options: {
      A: '$\\frac{3Q}{2\\pi\\cdot R^2}$.',
      B: '$\\frac{3Q}{\\pi\\cdot R^2}$.',
      C: '$\\frac{2Q}{3\\pi\\cdot R^2}$.',
      D: '$\\frac{2Q}{\\pi\\cdot R^2}$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Hình quạt có góc ở tâm $120^\\circ$ bằng $1/3$ hình tròn nên có diện tích $S = \\frac{1}{3}\\pi R^2$.\n$$\\sigma = \\frac{Q}{S} = \\frac{3Q}{\\pi\\cdot R^2}$$'
  },
  {
    id: '3.60', chapter: 3, page: 47, section: 'Phân bố điện tích',
    text: 'Một quả cầu rỗng bán kính $R$ tích điện đều với tổng điện tích $Q$. Mật độ điện tích mặt (SBT in nhầm là “khối”) của quả cầu được xác định theo công thức',
    options: {
      A: '$\\frac{Q}{4\\pi\\cdot R^2}$.',
      B: '$\\frac{Q}{\\pi\\cdot R^2}$.',
      C: '$\\frac{Q}{4\\pi\\cdot R}$.',
      D: '$\\frac{Q}{2\\pi\\cdot R^2}$.'
    },
    bookKey: 'A', answer: 'A',
    errata: 'Đề gốc in nhầm chữ “khối” thay vì “mặt” (vì là quả cầu rỗng và cả 4 đáp án đều có mẫu bậc $R^2$ hoặc $R$).',
    solution: 'Diện tích bề mặt quả cầu rỗng bán kính $R$ là $S = 4\\pi R^2$.\nMật độ điện tích mặt: $\\sigma = \\frac{Q}{S} = \\frac{Q}{4\\pi\\cdot R^2}$.'
  },
  {
    id: '3.61', chapter: 3, page: 48, section: 'Phân bố điện tích',
    text: 'Một khối cầu kim loại bán kính $R$ tích điện đều với điện tích tổng cộng $Q$. Mật độ điện tích khối của khối cầu được xác định theo công thức',
    options: {
      A: '$\\frac{4Q}{3\\pi\\cdot R^3}$.',
      B: '$\\frac{3Q}{4\\pi\\cdot R^3}$.',
      C: '$\\frac{Q}{4\\pi\\cdot R^2}$.',
      D: '$\\frac{Q}{2\\pi\\cdot R^3}$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Thể tích khối cầu bán kính $R$: $V = \\frac{4}{3}\\pi R^3$.\nMật độ điện tích khối: $\\rho = \\frac{Q}{V} = \\frac{3Q}{4\\pi\\cdot R^3}$.'
  },
  {
    id: '3.62', chapter: 3, page: 48, section: 'Phân bố điện tích',
    text: 'Một lượng điện tích $6,3\\cdot 10^{-8}\\text{ C}$ được phân bố đều bên trong một quả cầu có bán kính $2,7\\text{ cm}$. Mật độ điện tích khối của quả cầu là',
    options: {
      A: '$6,9\\cdot 10^{-6}\\text{ C/m}^3$.',
      B: '$9,6\\cdot 10^{-6}\\text{ C/m}^3$.',
      C: '$6,7\\cdot 10^{-4}\\text{ C/m}^3$.',
      D: '$7,6\\cdot 10^{-4}\\text{ C/m}^3$.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Thể tích khối cầu bán kính $R = 0,027\\text{ m}$:\n$$V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi (0,027)^3 \\approx 8,2448\\cdot 10^{-5}\\text{ m}^3$$\nMật độ điện tích khối:\n$$\\rho = \\frac{q}{V} = \\frac{6,3\\cdot 10^{-8}}{8,2448\\cdot 10^{-5}} \\approx 7,64\\cdot 10^{-4} \\approx 7,6\\cdot 10^{-4}\\text{ C/m}^3$$'
  },
  {
    id: '3.63', chapter: 3, page: 48, section: 'Phân bố điện tích',
    starred: true, figure: '3.25',
    text: '*Điện tích $6,3\\cdot 10^{-8}\\text{ C}$ được phân bố đều trên tấm kim loại phẳng có dạng hình quạt tròn như hình 3.25, biết bán kính $R = 2,7\\text{ cm}$. Mật độ điện tích mặt của hình quạt tròn này là',
    options: {
      A: '$41,3\\text{ }\\mu\\text{C/m}^2$.',
      B: '$4,1\\text{ }\\mu\\text{C/m}^2$.',
      C: '$0,4\\text{ }\\mu\\text{C/m}^2$.',
      D: '$413\\text{ }\\mu\\text{C/m}^2$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Trên Hình 3.25, hình quạt có góc ở tâm $240^\\circ = \\frac{2}{3}$ hình tròn.\nDiện tích hình quạt: $S = \\frac{2}{3}\\pi R^2 = \\frac{2}{3}\\pi (0,027)^2 \\approx 1,5268\\cdot 10^{-3}\\text{ m}^2$.\n$$\\sigma = \\frac{q}{S} = \\frac{6,3\\cdot 10^{-8}}{1,5268\\cdot 10^{-3}} \\approx 4,126\\cdot 10^{-5}\\text{ C/m}^2 = 41,3\\text{ }\\mu\\text{C/m}^2$$'
  },

  // ===== SECTION 4: Điện trường gây bởi vật tích điện (3.64 - 3.92) =====
  {
    id: '3.64', chapter: 3, page: 48, section: 'Điện trường gây bởi vật tích điện',
    text: 'Mặt phẳng $(P)$ rộng vô hạn, tích điện đều với mật độ điện mặt $\\sigma$, đặt trong không khí. Phát biểu nào sau đây là **sai** khi nói về điện trường do mặt phẳng này gây ra tại những điểm nằm ngoài $(P)$?',
    options: {
      A: 'Là điện trường đều.',
      B: 'Tại mọi điểm, $\\vec{E}$ luôn vuông góc với $(P)$.',
      C: 'Cường độ điện trường có độ lớn như nhau $E = \\frac{|\\sigma|}{2\\varepsilon_0}$.',
      D: 'Đường sức điện trường song song với $(P)$.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Điện trường do mặt phẳng vô hạn tích điện đều gây ra là điện trường đều có $E = \\frac{|\\sigma|}{2\\varepsilon_0}$ và các đường sức luôn VUÔNG GÓC với mặt phẳng $(P)$. Do đó phát biểu D (“song song với $(P)$”) là sai.'
  },
  {
    id: '3.65', chapter: 3, page: 49, section: 'Điện trường gây bởi vật tích điện',
    text: 'Một tấm kim loại phẳng rất rộng hình chữ nhật có kích thước $2\\text{ m} \\times 5\\text{ m}$, tích điện đều. Biết điện tích của tấm kim loại bằng $4\\text{ }\\mu\\text{C}$. Cường độ điện trường tại điểm M cách tấm kim loại đó $10\\text{ cm}$ là',
    options: { A: '$11,3\\text{ kV/m}$.', B: '$5,6\\text{ kV/m}$.', C: '$45,2\\text{ kV/m}$.', D: '$22,6\\text{ kV/m}$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Vì khoảng cách $10\\text{ cm} \\ll 2\\text{ m}, 5\\text{ m}$ nên coi tấm phẳng là mặt phẳng rộng vô hạn có diện tích $S = 2 \\times 5 = 10\\text{ m}^2$.\nMật độ điện mặt tổng: $\\sigma = \\frac{Q}{S} = \\frac{4\\cdot 10^{-6}}{10} = 4\\cdot 10^{-7}\\text{ C/m}^2$.\n$$E = \\frac{|\\sigma|}{2\\varepsilon_0} = \\frac{4\\cdot 10^{-7}}{2\\cdot 8,854\\cdot 10^{-12}} \\approx 22,59\\cdot 10^3\\text{ V/m} \\approx 22,6\\text{ kV/m}$$\n(Lưu ý: nếu tính theo bản kim loại dày có 2 mặt, mỗi mặt có $\\sigma\' = \\sigma/2$, thì $E = \\frac{\\sigma\'}{\\varepsilon_0} = \\frac{\\sigma}{2\\varepsilon_0}$ vẫn cho cùng kết quả $22,6\\text{ kV/m}$!)'
  },
  {
    id: '3.66', chapter: 3, page: 49, section: 'Điện trường gây bởi vật tích điện',
    text: 'Cảm ứng điện gần mặt phẳng rộng tích điện đều, đặt trong không khí là $D$. Trị số mật độ điện mặt $|\\sigma|$ là',
    options: { A: '$D$.', B: '$2D$.', C: '$\\frac{D}{2}$.', D: '$D^2$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Ta có $E = \\frac{|\\sigma|}{2\\varepsilon_0}$ và $D = \\varepsilon_0 E = \\frac{|\\sigma|}{2} \\Rightarrow |\\sigma| = 2D$.'
  },
  {
    id: '3.67', chapter: 3, page: 49, section: 'Điện trường gây bởi vật tích điện',
    text: 'Khối cầu bán kính $10\\text{ cm}$, tích điện đều với điện tích $Q = 6\\text{ }\\mu\\text{C}$, đặt trong không khí. Tính cường độ điện trường tại tâm O của khối cầu.',
    options: {
      A: '$E = 5,4\\cdot 10^6\\text{ V/m}$.',
      B: '$E = 4,5\\cdot 10^8\\text{ V/m}$.',
      C: '$E = 540\\text{ V/m}$.',
      D: '$E = 0\\text{ V/m}$.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Bên trong khối cầu tích điện đều: $E = \\frac{k|Q|r}{\\varepsilon R^3}$. Tại tâm O ($r = 0$) ⇒ $E = 0\\text{ V/m}$.'
  },
  {
    id: '3.68', chapter: 3, page: 49, section: 'Điện trường gây bởi vật tích điện',
    text: 'Quả cầu đặc bán kính $R = 9\\text{ cm}$ tích điện đều đặt trong không khí. Nếu điện thế ở vô cùng bằng không thì điện thế cách tâm O một đoạn $2R$ là $1\\text{ V}$. Điện tích của quả cầu này là',
    options: { A: '$0,02\\text{ nC}$.', B: '$0,1\\text{ nC}$.', C: '$0,2\\text{ nC}$.', D: '$1\\text{ nC}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Điểm khảo sát nằm ngoài quả cầu tại $r = 2R = 18\\text{ cm} = 0,18\\text{ m}$.\nTừ $V = \\frac{kQ}{r}$ suy ra:\n$$Q = \\frac{V\\cdot r}{k} = \\frac{1\\cdot 0,18}{9\\cdot 10^9} = 2\\cdot 10^{-11}\\text{ C} = 0,02\\text{ nC}$$'
  },
  {
    id: '3.69', chapter: 3, page: 49, section: 'Điện trường gây bởi vật tích điện',
    text: 'Tích điện $Q = 6,28\\text{ nC}$ cho khối cầu kim loại tâm O, bán kính $R = 10\\text{ cm}$, đặt cô lập trong không khí. Cường độ điện trường cách tâm O một đoạn $30\\text{ cm}$ là',
    options: { A: '$62,8\\text{ V/m}$.', B: '$3,14\\text{ V/m}$.', C: '$628\\text{ V/m}$.', D: '$0$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Điểm cách tâm $r = 30\\text{ cm} = 0,3\\text{ m} > R = 10\\text{ cm}$ nằm ngoài quả cầu.\n$$E = \\frac{k|Q|}{r^2} = \\frac{9\\cdot 10^9 \\cdot 6,28\\cdot 10^{-9}}{0,3^2} = \\frac{56,52}{0,09} = 628\\text{ V/m}$$'
  },
  {
    id: '3.70', chapter: 3, page: 49, section: 'Điện trường gây bởi vật tích điện',
    text: 'Quả cầu kim loại rỗng, bán kính $10\\text{ cm}$, tích điện $Q = 6\\text{ nC}$, đặt trong không khí. Tính điện thế tại tâm O của quả cầu, chọn gốc điện thế ở vô cùng.',
    options: { A: '$54\\text{ V}$.', B: '$5400\\text{ V}$.', C: '$0\\text{ V}$.', D: '$540\\text{ V}$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Bên trong quả cầu kim loại rỗng, điện thế tại mọi điểm bằng nhau và bằng điện thế trên bề mặt:\n$$V_O = \\frac{kQ}{R} = \\frac{9\\cdot 10^9 \\cdot 6\\cdot 10^{-9}}{0,1} = 540\\text{ V}$$'
  },
  {
    id: '3.71', chapter: 3, page: 49, section: 'Điện trường gây bởi vật tích điện',
    text: 'Quả cầu kim loại bán kính $R = 10\\text{ cm}$ đặt cô lập trong không khí, tích điện cho quả cầu cho đến khi đo được điện thế ở bề mặt $-360\\text{ V}$. Chọn gốc điện thế ở vô cùng. Tổng điện tích $Q$ của quả cầu là',
    options: { A: '$-4\\text{ nC}$.', B: '$4\\text{ }\\mu\\text{C}$.', C: '$4\\text{ nC}$.', D: '$-4\\text{ }\\mu\\text{C}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Từ $V = \\frac{kQ}{R}$ suy ra:\n$$Q = \\frac{V\\cdot R}{k} = \\frac{(-360)\\cdot 0,1}{9\\cdot 10^9} = -4\\cdot 10^{-9}\\text{ C} = -4\\text{ nC}$$'
  },
  {
    id: '3.72', chapter: 3, page: 50, section: 'Điện trường gây bởi vật tích điện',
    text: 'Điện tích $Q$ phân bố đều trên mặt quả bóng cao su hình cầu, tâm O. Bơm quả bóng phồng lên thì cường độ điện trường $E$ ở một điểm bên ngoài quả bóng, cách bề mặt quả bóng một đoạn không đổi sẽ',
    options: { A: 'tăng.', B: 'giảm.', C: 'không đổi.', D: 'không kết luận được.' },
    bookKey: 'B', answer: 'B',
    solution: 'Gọi $d$ là khoảng cách không đổi từ điểm khảo sát đến bề mặt bóng ⇒ khoảng cách tới tâm O là $r = R + d$.\nKhi bơm bóng phồng lên, $R$ tăng ⇒ $r = R + d$ tăng, còn điện tích $Q$ không đổi.\nDo $E = \\frac{k|Q|}{(R + d)^2}$ nên $E$ sẽ **giảm**.'
  },
  {
    id: '3.73', chapter: 3, page: 50, section: 'Điện trường gây bởi vật tích điện',
    text: 'Điện tích $Q$ phân bố đều trên mặt quả bóng cao su hình cầu, tâm O. Bơm quả bóng phồng lên thì cảm ứng điện $D$ ở một điểm bên trong quả bóng, cách tâm O một đoạn không đổi sẽ',
    options: { A: 'tăng.', B: 'giảm.', C: 'không đổi.', D: 'không kết luận được.' },
    bookKey: 'C', answer: 'C',
    solution: 'Với mặt cầu tích điện đều, cường độ điện trường và cảm ứng điện tại mọi điểm BÊN TRONG mặt cầu luôn bằng $0$ ($E = 0, D = 0$). Khi bơm phồng lên, điểm đó vẫn nằm bên trong mặt cầu nên $D$ luôn bằng $0$ (không đổi).'
  },
  {
    id: '3.74', chapter: 3, page: 50, section: 'Điện trường gây bởi vật tích điện',
    context: 'Một vòng dây tròn, bán kính $R$ tích điện đều với điện tích tổng cộng là $Q$, đặt trong không khí. Trả lời câu 3.74 – 3.76.',
    figure: '3.26',
    text: 'Cường độ điện trường tại tâm vòng dây được tính theo biểu thức nào sau đây?',
    options: {
      A: '$E = \\frac{k|Q|}{R^2}$.',
      B: '$E = \\frac{k|Q|}{\\sqrt{2}\\cdot R^2}$.',
      C: '$E = \\frac{k|Q|}{2\\sqrt{2}\\cdot R^2}$.',
      D: '$E = 0$.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Do tính đối xứng tâm của vòng dây tròn tích điện đều (hoặc thay $h = 0$ vào $E_M = \\frac{k|Q|h}{(R^2+h^2)^{3/2}}$), ta được $E_O = 0$.'
  },
  {
    id: '3.75', chapter: 3, page: 50, section: 'Điện trường gây bởi vật tích điện',
    context: 'Một vòng dây tròn, bán kính $R$ tích điện đều với điện tích tổng cộng là $Q$, đặt trong không khí. Trả lời câu 3.74 – 3.76.',
    figure: '3.26',
    text: 'Biểu thức điện thế tại tâm vòng dây là',
    options: {
      A: '$V = \\frac{kQ}{R}$.',
      B: '$V = \\frac{k|Q|}{R^2}$.',
      C: '$V = \\frac{k|Q|}{R^2}$.',
      D: '$V = 0$.'
    },
    bookKey: 'A', answer: 'A',
    errata: 'Bản in gốc phương án B và C bị in trùng hệt nhau ($V = \\frac{k|Q|}{R^2}$). Đáp án đúng là A.',
    solution: 'Mọi phần tử điện tích $dq$ trên vòng dây đều cách tâm O đúng bằng $R$, nên:\n$$V_O = \\int \\frac{k\\,dq}{R} = \\frac{kQ}{R}$$'
  },
  {
    id: '3.76', chapter: 3, page: 50, section: 'Điện trường gây bởi vật tích điện',
    context: 'Một vòng dây tròn, bán kính $R$ tích điện đều với điện tích tổng cộng là $Q$, đặt trong không khí. Trả lời câu 3.74 – 3.76.',
    figure: '3.26',
    text: 'Cường độ điện trường tại điểm M trên trục vòng dây, cách tâm vòng dây một đoạn $R$, được tính theo biểu thức nào sau đây?',
    options: {
      A: '$E = \\frac{k|Q|}{R^2}$.',
      B: '$E = \\frac{k|Q|}{\\sqrt{2}\\cdot R^2}$.',
      C: '$E = \\frac{k|Q|}{2\\sqrt{2}\\cdot R^2}$.',
      D: '$E = 0$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Thay $h = R$ vào công thức cường độ điện trường trên trục vòng dây:\n$$E_M = \\frac{k|Q|h}{(R^2 + h^2)^{3/2}} = \\frac{k|Q|R}{(2R^2)^{3/2}} = \\frac{k|Q|R}{2\\sqrt{2}\\cdot R^3} = \\frac{k|Q|}{2\\sqrt{2}\\cdot R^2}$$'
  },
  {
    id: '3.77', chapter: 3, page: 50, section: 'Điện trường gây bởi vật tích điện',
    text: 'Tính điện thế do một vòng dây tròn, bán kính $4\\text{ cm}$, tích điện đều với điện tích $Q = 4\\cdot 10^{-8}\\text{ C}$, gây ra tại tâm vòng dây (đặt trong không khí).',
    options: { A: '$900\\text{ V}$.', B: '$-900\\text{ V}$.', C: '$9000\\text{ V}$.', D: '$-9000\\text{ V}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Áp dụng công thức điện thế tại tâm vòng dây tròn:\n$$V_O = \\frac{kQ}{R} = \\frac{9\\cdot 10^9 \\cdot 4\\cdot 10^{-8}}{0,04} = 9000\\text{ V}$$'
  },
  {
    id: '3.78', chapter: 3, page: 51, section: 'Điện trường gây bởi vật tích điện',
    text: 'Một vòng dây tròn bán kính $R = 5\\text{ cm}$, tích điện đều với điện tích tổng cộng là $Q = -2,6\\cdot 10^{-9}\\text{ C}$, đặt trong không khí. Tính điện thế tại điểm M trên trục vòng dây, cách tâm vòng dây đoạn $12\\text{ cm}$. Chọn gốc điện thế tại vô cùng.',
    options: { A: '$90\\text{ V}$.', B: '$180\\text{ V}$.', C: '$-180\\text{ V}$.', D: '$-90\\text{ V}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Khoảng cách từ M đến mỗi điểm trên vành: $\\sqrt{R^2 + h^2} = \\sqrt{5^2 + 12^2} = 13\\text{ cm} = 0,13\\text{ m}$.\n$$V_M = \\frac{kQ}{\\sqrt{R^2 + h^2}} = \\frac{9\\cdot 10^9 \\cdot (-2,6\\cdot 10^{-9})}{0,13} = -180\\text{ V}$$'
  },
  {
    id: '3.79', chapter: 3, page: 51, section: 'Điện trường gây bởi vật tích điện',
    figure: '3.27',
    text: 'Hai vòng tròn mảnh đồng trục cùng bán kính $R$, tích điện đều với điện tích lần lượt là $q_1$ và $q_2$ cùng dương và bằng nhau, đặt gần nhau như hình 3.27. Xét vectơ cường độ điện trường $\\vec{E}$ tại điểm M nằm trên đoạn thẳng $O_1 O_2$ có $O_1 M = O_2 M$. Nhận xét đúng về $\\vec{E}$ là',
    options: {
      A: '$\\vec{E} = \\vec{0}$.',
      B: '$\\vec{E}$ hướng về $O_2$.',
      C: '$\\vec{E}$ hướng về $O_1$.',
      D: '$\\vec{E}$ vuông góc $O_1 O_2$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Tại trung điểm M của $O_1 O_2$ ($h_1 = h_2$), hai vòng giống hệt nhau có $q_1 = q_2 > 0$ gây ra hai vectơ $\\vec{E}_1$ (hướng sang phải, ra xa $O_1$) và $\\vec{E}_2$ (hướng sang trái, ra xa $O_2$) cùng độ lớn, ngược chiều ⇒ $\\vec{E} = \\vec{E}_1 + \\vec{E}_2 = \\vec{0}$.'
  },
  {
    id: '3.80', chapter: 3, page: 51, section: 'Điện trường gây bởi vật tích điện',
    text: 'Một sợi dây thẳng dài vô hạn, đặt trong không khí, tích điện đều với mật độ điện tích dài $\\lambda$. Cường độ điện trường do sợi dây này gây ra tại điểm M cách dây một đoạn $h$ được tính bởi biểu thức nào sau đây?',
    options: {
      A: '$E = \\frac{k|\\lambda|}{h}$.',
      B: '$E = \\frac{2k|\\lambda|}{h}$.',
      C: '$E = \\frac{k|\\lambda|}{h^2}$.',
      D: '$E = \\frac{k|\\lambda|}{2h}$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Theo lý thuyết (trang 35), dây thẳng dài vô hạn tích điện đều trong không khí ($\\varepsilon = 1$) gây ra điện trường: $E = \\frac{2k|\\lambda|}{h}$.'
  },
  {
    id: '3.81', chapter: 3, page: 51, section: 'Điện trường gây bởi vật tích điện',
    text: 'Một sợi dây thẳng dài vô hạn, đặt trong không khí, tích điện đều với mật độ điện dài $\\lambda = 6\\cdot 10^{-9}\\text{ C/m}$. Cường độ điện trường do sợi dây này gây ra tại điểm M cách dây một đoạn $20\\text{ cm}$ là',
    options: { A: '$270\\text{ V/m}$.', B: '$1350\\text{ V/m}$.', C: '$540\\text{ V/m}$.', D: '$135\\text{ V/m}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Áp dụng công thức dây thẳng dài vô hạn với $h = 0,2\\text{ m}$:\n$$E = \\frac{2k|\\lambda|}{h} = \\frac{2\\cdot 9\\cdot 10^9 \\cdot 6\\cdot 10^{-9}}{0,2} = 540\\text{ V/m}$$'
  },
  {
    id: '3.82', chapter: 3, page: 51, section: 'Điện trường gây bởi vật tích điện',
    text: 'Trong không khí có sợi dây thẳng rất dài, tích điện đều với mật độ điện dài $\\lambda = +25\\text{ }\\mu\\text{C/m}$. Độ lớn của vectơ cảm ứng điện $D$ ở vị trí cách dây một đoạn $5\\text{ cm}$ là',
    options: {
      A: '$9\\cdot 10^8\\text{ V/m}$.',
      B: '$1,8\\cdot 10^6\\text{ C/m}^2$.',
      C: '$9\\cdot 10^8\\text{ }\\mu\\text{C/m}^2$.',
      D: '$79,6\\text{ }\\mu\\text{C/m}^2$.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Từ $D = \\varepsilon_0 E = \\varepsilon_0 \\frac{2k|\\lambda|}{h} = \\frac{|\\lambda|}{2\\pi h}$ (vì $k = \\frac{1}{4\\pi\\varepsilon_0}$):\n$$D = \\frac{25\\text{ }\\mu\\text{C/m}}{2\\pi \\cdot 0,05\\text{ m}} \\approx 79,58 \\approx 79,6\\text{ }\\mu\\text{C/m}^2$$'
  },
  {
    id: '3.83', chapter: 3, page: 52, section: 'Điện trường gây bởi vật tích điện',
    context: 'Tấm kim loại $(P)$ phẳng rất rộng, tích điện dương, phân bố đều (hình 3.28). Trả lời câu 3.83 – 3.84.',
    figure: '3.28',
    text: 'So sánh cường độ điện trường do $(P)$ gây ra tại các điểm A, B, C.',
    options: {
      A: '$E_A > E_B > E_C$.',
      B: '$E_A < E_B < E_C$.',
      C: '$E_A = E_B = E_C$.',
      D: '$E_A + E_C = 2E_B$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Điện trường do tấm phẳng rộng vô hạn tích điện đều gây ra là điện trường đều ($E = \\frac{|\\sigma|}{2\\varepsilon_0}$ không phụ thuộc khoảng cách tới tấm) ⇒ $E_A = E_B = E_C$.'
  },
  {
    id: '3.84', chapter: 3, page: 52, section: 'Điện trường gây bởi vật tích điện',
    context: 'Tấm kim loại $(P)$ phẳng rất rộng, tích điện dương, phân bố đều (hình 3.28). Trả lời câu 3.83 – 3.84.',
    figure: '3.28',
    text: 'So sánh điện thế do $(P)$ gây ra tại các điểm A, B, C.',
    options: {
      A: '$V_A < V_B < V_C$.',
      B: '$V_A = V_B = V_C$.',
      C: '$V_A > V_B > V_C$.',
      D: '$V_B > V_A = V_C$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Tấm $(P)$ tích điện DƯƠNG nên vectơ $\\vec{E}$ hướng vuông góc đi ra xa tấm (hướng thẳng đứng lên trên, từ A → B → C).\nVì $\\vec{E}$ luôn hướng theo chiều điện thế GIẢM nên $V_A > V_B > V_C$.'
  },
  {
    id: '3.85', chapter: 3, page: 52, section: 'Điện trường gây bởi vật tích điện',
    context: 'Tấm kim loại $(P)$ phẳng rất rộng, tích điện âm, phân bố đều (hình 3.29). Trả lời câu 3.85 – 3.86.',
    figure: '3.29',
    text: 'So sánh cường độ điện trường do $(P)$ gây ra tại các điểm A, B, C.',
    options: {
      A: '$E_A > E_B > E_C$.',
      B: '$E_A = E_B < E_C$.',
      C: '$E_A = E_B = E_C$.',
      D: '$E_A = E_B > E_C$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Điện trường do tấm phẳng rất rộng tích điện đều là điện trường đều tại mọi điểm ở cùng một phía ⇒ $E_A = E_B = E_C$.'
  },
  {
    id: '3.86', chapter: 3, page: 52, section: 'Điện trường gây bởi vật tích điện',
    context: 'Tấm kim loại $(P)$ phẳng rất rộng, tích điện âm, phân bố đều (hình 3.29). Trả lời câu 3.85 – 3.86.',
    figure: '3.29',
    text: 'So sánh điện thế $V$ do $(P)$ gây ra tại các điểm A, B, C.',
    options: {
      A: '$V_A = V_B > V_C$.',
      B: '$V_A = V_B < V_C$.',
      C: '$V_A = V_B = V_C$.',
      D: '$V_A > V_B > V_C$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Tấm $(P)$ tích điện ÂM nên $\\vec{E}$ hướng vuông góc đi VÀO tấm (hướng xuống dưới, từ C → B). Do $\\vec{E}$ hướng theo chiều điện thế giảm nên $V_C > V_B$.\nĐoạn thẳng AB song song với tấm $(P)$ (vuông góc đường sức, thuộc cùng một mặt đẳng thế) nên $V_A = V_B$.\nVậy $V_A = V_B < V_C$.'
  },
  {
    id: '3.87', chapter: 3, page: 53, section: 'Điện trường gây bởi vật tích điện',
    context: 'Tụ điện phẳng là linh kiện điện tử phổ biến ứng dụng tích trữ năng lượng và phóng điện nhanh chóng cung cấp nguồn tạm thời khi cần thiết cho các thiết bị như: máy tính, điện thoại, máy ảnh, các thiết bị thông minh,... Tụ điện phẳng được cấu tạo bởi hai bản cực kim loại đặt song song, gần nhau, tích điện đều, trái dấu, cùng trị số mật độ điện mặt $|\\sigma|$ và ngăn cách bởi lớp điện môi $\\varepsilon$ như hình 3.30. Trả lời các câu hỏi 3.87–3.88.',
    figure: '3.30',
    text: 'Biểu thức tính cường độ điện trường trong không gian giữa hai bản tụ là',
    options: {
      A: '$\\frac{|\\sigma|}{2\\varepsilon\\varepsilon_0}$.',
      B: '$\\frac{2|\\sigma|}{\\varepsilon\\varepsilon_0}$.',
      C: '$\\frac{|\\sigma|}{\\varepsilon\\varepsilon_0}$.',
      D: '$0$.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Trong khoảng giữa hai bản tụ, điện trường của bản dương và bản âm cùng chiều nhau nên cộng lại:\n$$E = E_+ + E_- = \\frac{|\\sigma|}{2\\varepsilon\\varepsilon_0} + \\frac{|\\sigma|}{2\\varepsilon\\varepsilon_0} = \\frac{|\\sigma|}{\\varepsilon\\varepsilon_0}$$'
  },
  {
    id: '3.88', chapter: 3, page: 53, section: 'Điện trường gây bởi vật tích điện',
    context: 'Tụ điện phẳng là linh kiện điện tử phổ biến ứng dụng tích trữ năng lượng và phóng điện nhanh chóng cung cấp nguồn tạm thời khi cần thiết cho các thiết bị như: máy tính, điện thoại, máy ảnh, các thiết bị thông minh,... Tụ điện phẳng được cấu tạo bởi hai bản cực kim loại đặt song song, gần nhau, tích điện đều, trái dấu, cùng trị số mật độ điện mặt $|\\sigma|$ và ngăn cách bởi lớp điện môi $\\varepsilon$ như hình 3.30. Trả lời các câu hỏi 3.87–3.88.',
    figure: '3.30',
    text: 'Biểu thức tính cảm ứng điện ở phía ngoài hai bản tụ là',
    options: { A: '$\\frac{|\\sigma|}{2}$.', B: '$2|\\sigma|$.', C: '$|\\sigma|$.', D: '$0$.' },
    bookKey: 'D', answer: 'D',
    solution: 'Ở phía ngoài hai bản tụ, $\\vec{E}_+$ và $\\vec{E}_-$ có cùng độ lớn $\\frac{|\\sigma|}{2\\varepsilon\\varepsilon_0}$ nhưng ngược chiều nhau nên triệt tiêu hoàn toàn: $E = 0 \\Rightarrow D = 0$.'
  },
  {
    id: '3.89', chapter: 3, page: 53, section: 'Điện trường gây bởi vật tích điện',
    figure: '3.31',
    text: 'Tụ điện cầu là linh kiện điện tử phổ biến cho phép tích trữ năng lượng và phóng điện nhanh chóng trong một thể tích nhỏ, phù hợp cho các thiết bị y tế cấy ghép yêu cầu độ chính xác cao, ổn định,... Tụ điện cầu được cấu tạo bởi hai mặt cầu đồng tâm O, điện tích phân bố đều, điện tích mặt cầu trong là $+Q$, mặt ngoài là $-Q$, được ngăn cách bởi lớp điện môi $\\varepsilon$ như hình 3.31. Biểu thức tính cường độ điện trường tại điểm M nằm giữa hai mặt cầu là',
    options: {
      A: '$\\frac{k|Q|}{\\varepsilon r^2}$.',
      B: '$\\frac{2k|Q|}{\\varepsilon r^2}$.',
      C: '$\\frac{\\varepsilon k|Q|}{r^2}$.',
      D: '$0$.'
    },
    bookKey: 'A', answer: 'A',
    solution: 'Xét mặt cầu Gauss tâm O bán kính $r$ đi qua M (nằm giữa hai mặt cầu). Điện tích chứa bên trong chỉ là $+Q$ của mặt cầu trong (mặt cầu ngoài $-Q$ gây điện trường bằng 0 ở bên trong nó).\nTheo định lý Gauss: $E\\cdot 4\\pi r^2 = \\frac{|Q|}{\\varepsilon\\varepsilon_0} \\Rightarrow E = \\frac{k|Q|}{\\varepsilon r^2}$.'
  },
  {
    id: '3.90', chapter: 3, page: 53, section: 'Điện trường gây bởi vật tích điện',
    figure: '3.32',
    text: 'Hình 3.32 thể hiện các đường đi từ không khí xuyên qua tấm điện môi $\\varepsilon$. Chọn phát biểu đúng.',
    options: {
      A: 'Đây là hệ các đường sức điện trường.',
      B: 'Đây là hệ các đường cảm ứng điện.',
      C: 'Tấm điện môi có $\\varepsilon = 2$.',
      D: 'Có 2 đáp án đúng.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Trên Hình 3.32, cả 4 đường đi từ không khí xuyên liên tục qua tấm điện môi không bị gián đoạn (mật độ đường không thay đổi khi đi qua mặt phân cách điện môi không có điện tích tự do).\nĐây là đặc trưng của hệ đường cảm ứng điện $\\vec{D}$ (còn đường sức $\\vec{E}$ sẽ bị gián đoạn bớt tại bề mặt do điện tích liên kết phân cực).'
  },
  {
    id: '3.91', chapter: 3, page: 53, section: 'Điện trường gây bởi vật tích điện',
    figure: '3.33',
    text: 'Hình 3.33 thể hiện các đường đi từ không khí xuyên qua tấm điện môi $\\varepsilon$. Chọn phát biểu đúng.',
    options: {
      A: 'Đây là hệ các đường sức điện trường.',
      B: 'Đây là hệ các đường cảm ứng điện.',
      C: 'Tấm điện môi có $\\varepsilon = 2$.',
      D: 'Có 2 đáp án đúng.'
    },
    bookKey: 'D', answer: 'D',
    solution: 'Trên Hình 3.33, số đường bên ngoài không khí là $N_0 = 4$ đường, khi vào trong tấm điện môi chỉ còn $N = 2$ đường (bị gián đoạn bớt do điện tích phân cực bề mặt).\n• Đây chính là hệ các đường sức điện trường $\\vec{E}$ (A đúng).\n• Độ lớn điện trường giảm $\\varepsilon$ lần trong điện môi: $\\varepsilon = \\frac{E_0}{E} = \\frac{N_0}{N} = \\frac{4}{2} = 2$ (C đúng).\nVậy có 2 đáp án đúng (A và C) ⇒ Chọn **D**.'
  },
  {
    id: '3.92', chapter: 3, page: 54, section: 'Điện trường gây bởi vật tích điện',
    text: 'Chọn phát biểu **sai**.',
    options: {
      A: 'Lưới thép bao quanh dây nối micro với ampli có tác dụng ngăn cản sóng vô tuyến điện của đài phát thanh, truyền hình,... xâm nhập vào dây, gây nhiễu loạn tín hiệu.',
      B: 'Dây xích nối xe bồn chở xăng thả xuống quét lọc cọc trên đường có tác dụng ngăn cản các điện tích phát sinh trên xe truyền xuống đất.',
      C: 'Các thanh kim loại nhọn gắn ở đuôi và cánh máy bay có tác dụng lôi kéo các điện tích phát sinh trên máy bay vào đó để dễ dàng thoát ra ngoài.',
      D: 'Trong thời tiết mưa dông thường xảy ra hiện tượng tích điện trái dấu giữa đám mây và mặt đất, hình thành nên điện trường lớn và không ngừng gia tăng, đến một mức tới hạn sẽ xảy ra sự phóng điện tích từ đám mây dông xuống đất, nếu đi qua cột thu lôi chống sét sẽ an toàn.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Dây xích sắt nối đất ở xe bồn chở xăng có tác dụng DẪN (truyền) các điện tích tĩnh điện phát sinh do ma sát từ bồn xe xuống đất để tránh phát tia lửa điện gây cháy nổ — KHÔNG phải “ngăn cản” truyền xuống đất.\nVậy phát biểu **B sai**.'
  },

  // ===== SECTION 5: Tụ điện (3.93 - 3.100) =====
  {
    id: '3.93', chapter: 3, page: 54, section: 'Tụ điện',
    text: 'Một tụ $C = 5\\text{ }\\mu\\text{F}$, ghép với tụ $C_0$ thì được bộ tụ có điện dung $3\\text{ }\\mu\\text{F}$. Tính $C_0$ và xác định cách ghép.',
    options: {
      A: '$2\\text{ }\\mu\\text{F}$, nối tiếp.',
      B: '$2\\text{ }\\mu\\text{F}$, song song.',
      C: '$7,5\\text{ }\\mu\\text{F}$, nối tiếp.',
      D: '$7,5\\text{ }\\mu\\text{F}$, song song.'
    },
    bookKey: 'C', answer: 'C',
    solution: 'Vì điện dung bộ tụ $C_b = 3\\text{ }\\mu\\text{F} < C = 5\\text{ }\\mu\\text{F}$ nên hai tụ phải ghép **nối tiếp**.\n$$\\frac{1}{C_0} = \\frac{1}{C_b} - \\frac{1}{C} = \\frac{1}{3} - \\frac{1}{5} = \\frac{2}{15} \\Rightarrow C_0 = 7,5\\text{ }\\mu\\text{F}$$'
  },
  {
    id: '3.94', chapter: 3, page: 54, section: 'Tụ điện',
    text: 'Hai tụ $C_1 = 10\\text{ }\\mu\\text{F}$, $C_2 = 20\\text{ }\\mu\\text{F}$ lần lượt chịu được hiệu điện thế tối đa là $U_1 = 150\\text{ V}$, $U_2 = 200\\text{ V}$. Nếu ghép nối tiếp hai tụ này thì bộ tụ có thể chịu được hiệu điện thế tối đa là',
    options: { A: '$350\\text{ V}$.', B: '$225\\text{ V}$.', C: '$175\\text{ V}$.', D: '$200\\text{ V}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Điện tích tối đa mỗi tụ chịu được:\n• $Q_{1\\max} = C_1 U_1 = 10\\cdot 150 = 1500\\text{ }\\mu\\text{C}$\n• $Q_{2\\max} = C_2 U_2 = 20\\cdot 200 = 4000\\text{ }\\mu\\text{C}$\nKhi ghép nối tiếp, $Q_1 = Q_2 = Q \\le \\min(Q_{1\\max}, Q_{2\\max}) = 1500\\text{ }\\mu\\text{C}$.\nHiệu điện thế tối đa bộ tụ chịu được:\n$$U_{\\max} = \\frac{Q_{\\max}}{C_1} + \\frac{Q_{\\max}}{C_2} = \\frac{1500}{10} + \\frac{1500}{20} = 150 + 75 = 225\\text{ V}$$'
  },
  {
    id: '3.95', chapter: 3, page: 54, section: 'Tụ điện',
    text: 'Một động cơ điện cần một tụ $5\\text{ }\\mu\\text{F} - 220\\text{ V}$ để khởi động. Trên thực tế, người thợ chỉ có một số tụ loại $10\\text{ }\\mu\\text{F} - 22\\text{ V}$. Hỏi phải cần bao nhiêu tụ, ghép chúng như thế nào để được tụ điện tương đương với tụ cần?',
    options: {
      A: '10 tụ, ghép nối tiếp.',
      B: '50 tụ, ghép thành 5 dãy song song, mỗi dãy 10 tụ.',
      C: '10 tụ, ghép song song.',
      D: '50 tụ, ghép 10 dãy song song, mỗi dãy 5 tụ.'
    },
    bookKey: 'B', answer: 'B',
    solution: '• Để chịu được hiệu điện thế $220\\text{ V}$ từ tụ $22\\text{ V}$, mỗi dãy phải ghép nối tiếp $n = \\frac{220}{22} = 10$ tụ.\n• Điện dung mỗi dãy 10 tụ nối tiếp: $C_{\\text{dãy}} = \\frac{10\\text{ }\\mu\\text{F}}{10} = 1\\text{ }\\mu\\text{F}$.\n• Để đạt điện dung $5\\text{ }\\mu\\text{F}$, cần ghép song song $m = \\frac{5}{1} = 5$ dãy.\n⇒ Tổng số tụ: $N = 5 \\times 10 = 50$ tụ (5 dãy song song, mỗi dãy 10 tụ nối tiếp).'
  },
  {
    id: '3.96', chapter: 3, page: 55, section: 'Tụ điện',
    text: 'Quả cầu kim loại bán kính $R = 90\\text{ cm}$, đặt cô lập trong không khí thì có điện dung bao nhiêu?',
    options: { A: '$100\\text{ pF}$.', B: '$10\\text{ pF}$.', C: '$30\\text{ pF}$.', D: '$300\\text{ pF}$.' },
    bookKey: 'A', answer: 'A',
    solution: 'Điện dung của quả cầu cô lập bán kính $R = 0,9\\text{ m}$ trong không khí:\n$$C = \\frac{R}{k} = \\frac{0,9}{9\\cdot 10^9} = 10^{-10}\\text{ F} = 100\\text{ pF}$$'
  },
  {
    id: '3.97', chapter: 3, page: 55, section: 'Tụ điện',
    text: 'Tụ điện có điện dung $C = 5\\text{ }\\mu\\text{F}$, được tích điện ở hiệu điện thế $U = 6\\text{ V}$. Tính năng lượng điện trường của tụ điện.',
    options: {
      A: '$1,8\\cdot 10^{-4}\\text{ J}$.',
      B: '$9,0\\cdot 10^{-5}\\text{ J}$.',
      C: '$1,5\\cdot 10^{-5}\\text{ J}$.',
      D: '$3,0\\cdot 10^{-5}\\text{ J}$.'
    },
    bookKey: 'B', answer: 'B',
    solution: 'Năng lượng điện trường của tụ điện:\n$$W = \\frac{1}{2}CU^2 = \\frac{1}{2}(5\\cdot 10^{-6})\\cdot 6^2 = 9,0\\cdot 10^{-5}\\text{ J}$$'
  },
  {
    id: '3.98', chapter: 3, page: 55, section: 'Tụ điện',
    figure: '3.34',
    text: 'Các nút nhấn của bàn phím máy tính thường có cấu tạo và nguyên lý hoạt động như một tụ điện có điện dung thay đổi (xem hình 3.34). Khi ta nhấn một phím thì điện dung sẽ',
    options: { A: 'tăng lên.', B: 'giảm đi.', C: 'không đổi.', D: 'tăng hoặc giảm.' },
    bookKey: 'A', answer: 'A',
    solution: 'Điện dung tụ phẳng $C = \\frac{\\varepsilon\\varepsilon_0 S}{d}$. Khi nhấn phím xuống, bản di động ép lớp điện môi đàn hồi lại làm khoảng cách $d$ giữa hai bản giảm ⇒ điện dung $C$ **tăng lên**.'
  },
  {
    id: '3.99', chapter: 3, page: 55, section: 'Tụ điện',
    figure: '3.35',
    text: 'Trong sơ đồ hình 3.35, điện dung của các tụ là: $C_1 = 12\\text{ }\\mu\\text{F}$, $C_2 = 20\\text{ }\\mu\\text{F}$, $C_3 = 30\\text{ }\\mu\\text{F}$. Tính điện dung tương đương của bộ tụ điện.',
    options: { A: '$56\\text{ }\\mu\\text{F}$.', B: '$6,0\\text{ }\\mu\\text{F}$.', C: '$9,7\\text{ }\\mu\\text{F}$.', D: '$62\\text{ }\\mu\\text{F}$.' },
    bookKey: 'C', answer: 'C',
    solution: 'Từ Hình 3.35, cấu trúc mạch là $C_1$ nối tiếp với $(C_2 \\parallel C_3)$:\n• $C_{23} = C_2 + C_3 = 20 + 30 = 50\\text{ }\\mu\\text{F}$.\n• $C_b = \\frac{C_1 C_{23}}{C_1 + C_{23}} = \\frac{12 \\cdot 50}{12 + 50} = \\frac{600}{62} \\approx 9,68 \\approx 9,7\\text{ }\\mu\\text{F}$.'
  },
  {
    id: '3.100', chapter: 3, page: 55, section: 'Tụ điện',
    figure: '3.36',
    text: 'Tính điện dung của bộ tụ điện trong sơ đồ hình 3.36.',
    options: { A: '$22\\text{ }\\mu\\text{F}$.', B: '$13\\text{ }\\mu\\text{F}$.', C: '$2,0\\text{ }\\mu\\text{F}$.', D: '$2,4\\text{ }\\mu\\text{F}$.' },
    bookKey: 'B', answer: 'B',
    solution: 'Chập các điểm nối bằng dây dẫn không có tụ trên Hình 3.36:\n• Đỉnh trên nối trực tiếp với $b$; đỉnh dưới nối trực tiếp với $a$.\n• Do đó giữa $a$ và $b$ gồm 3 nhánh mắc song song: tụ $4,0\\text{ }\\mu\\text{F}$, tụ $6,0\\text{ }\\mu\\text{F}$, và nhánh giữa gồm ($7,0\\text{ }\\mu\\text{F}$ nối tiếp $5,0\\text{ }\\mu\\text{F}$).\n• $C_{\\text{giữa}} = \\frac{7,0 \\cdot 5,0}{7,0 + 5,0} = \\frac{35}{12} \\approx 2,92\\text{ }\\mu\\text{F}$.\n• $C_{ab} = 4,0 + 6,0 + 2,92 = 12,92 \\approx 13\\text{ }\\mu\\text{F}$.'
  }
];
