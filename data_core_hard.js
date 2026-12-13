/**
 * IUH Vật Lý Đại Cương — ĐỀ NÂNG CAO 40 CÂU TRỌNG TÂM VIDEO (BIẾN THỂ KHÓ THEO FORMAT ĐỀ THI THẬT 2024–2026)
 * Ánh xạ 1:1 với 40 câu trọng tâm trong 3 video bài giảng (14 Ch.III + 14 Ch.IV + 12 Ch.V),
 * nâng cấp độ khó theo đúng các dạng bẫy, giải ngược và kết hợp nhiều bước của bộ 5 Đề 2025–2026 & Đề 716 IUH.
 * 100% kiểm chứng số học bởi _build/verify_core_hard.py.
 */
(function () {
  'use strict';

  window.SBT_CORE_HARD_40 = [
    // ================= CHƯƠNG III: TRƯỜNG TĨNH ĐIỆN (14 CÂU — NC.01 ĐẾN NC.14) =================
    {
      id: 'NC.01',
      baseId: '3.25',
      chapter: 3,
      section: 'Đường sức điện. Điện thông. Định lý Gauss',
      videoTime: '01:26',
      hardTag: 'Giải ngược Gauss · Φ_E & Φ_D',
      starred: true,
      figure: 'NC.01',
      text: 'Trong không khí, mặt kín $(S_1)$ bao quanh ba điện tích điểm $+2Q$, $-5Q$ và $q_x$; còn mặt kín $(S_2)$ bao quanh hai điện tích $q_x$ và $-Q$. Biết điện thông gửi qua $(S_1)$ bằng không ($\\Phi_E(S_1) = 0$). Xác định giá trị của $q_x$ và thông lượng cảm ứng điện $\\Phi_D$ gửi qua mặt kín $(S_2)$.',
      options: {
        A: '$q_x = +3Q$ và $\\Phi_D(S_2) = +2Q$.',
        B: '$q_x = -3Q$ và $\\Phi_D(S_2) = -4Q$.',
        C: '$q_x = +3Q$ và $\\Phi_D(S_2) = \\frac{2Q}{\\varepsilon_0}$.',
        D: '$q_x = +7Q$ và $\\Phi_D(S_2) = +6Q$.'
      },
      answer: 'A',
      bookKey: 'A',
      solution: 'Theo định lý Ostrogradsky–Gauss cho mặt kín $(S_1)$:\n$$\\Phi_E(S_1) = \\frac{+2Q - 5Q + q_x}{\\varepsilon_0} = 0 \\Rightarrow q_x = +3Q$$\nThông lượng cảm ứng điện $\\Phi_D$ qua mặt kín $(S_2)$ bằng tổng đại số điện tích bên trong (KHÔNG chia $\\varepsilon_0$):\n$$\\Phi_D(S_2) = \\sum Q_{\\text{trong}(S_2)} = q_x + (-Q) = +3Q - Q = +2Q$$',
      trapNote: 'Bẫy Đề 1 Q20 & Đề 4 Q2: Thông lượng cảm ứng điện $\\Phi_D = \\sum Q$ (đơn vị C) KHÔNG có $\\varepsilon_0$ ở mẫu; chỉ điện thông $\\Phi_E$ mới chia cho $\\varepsilon\\varepsilon_0$.'
    },
    {
      id: 'NC.02',
      baseId: '3.26',
      chapter: 3,
      section: 'Đường sức điện. Điện thông. Định lý Gauss',
      videoTime: '02:52',
      hardTag: 'Gauss trong điện môi ε = 2,5',
      starred: true,
      figure: null,
      text: 'Một vỏ kín đặt hoàn toàn trong dầu điện môi đồng chất có hằng số điện môi $\\varepsilon = 2{,}5$. Bên trong vỏ kín chứa bốn điện tích điểm: $+15\\,\\mu\\text{C}$, $-40\\,\\mu\\text{C}$, $+8\\,\\mu\\text{C}$ và $-27{,}25\\,\\mu\\text{C}$. Lấy $\\varepsilon_0 = 8{,}85\\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$. Xác định điện thông $\\Phi_E$ gửi qua vỏ kín và nhận xét về số đường sức điện trường đi qua vỏ.',
      options: {
        A: '$\\Phi_E = -5{,}0\\cdot 10^6\\text{ V}\\cdot\\text{m}$; số đường sức đi ra lớn hơn đi vào.',
        B: '$\\Phi_E = -2{,}0\\cdot 10^6\\text{ V}\\cdot\\text{m}$; số đường sức đi ra nhỏ hơn đi vào.',
        C: '$\\Phi_E = +2{,}0\\cdot 10^6\\text{ V}\\cdot\\text{m}$; số đường sức đi ra lớn hơn đi vào.',
        D: '$\\Phi_E = -5{,}0\\cdot 10^6\\text{ V}\\cdot\\text{m}$; số đường sức đi ra nhỏ hơn đi vào.'
      },
      answer: 'B',
      bookKey: 'B',
      solution: 'Tổng đại số điện tích bên trong vỏ kín:\n$$\\sum Q = (15 - 40 + 8 - 27{,}25)\\,\\mu\\text{C} = -44{,}25\\,\\mu\\text{C} = -44{,}25\\cdot 10^{-6}\\text{ C}$$\nÁp dụng định lý Gauss trong điện môi $\\varepsilon = 2{,}5$:\n$$\\Phi_E = \\frac{\\sum Q}{\\varepsilon\\varepsilon_0} = \\frac{-44{,}25\\cdot 10^{-6}}{2{,}5\\cdot 8{,}85\\cdot 10^{-12}} = -2{,}0\\cdot 10^6\\text{ V}\\cdot\\text{m}$$\nVì $\\Phi_E < 0$ nên số đường sức điện trường đi ra khỏi vỏ kín **nhỏ hơn** số đường sức đi vào (giống dạng câu tàu ngầm Đề 3 Q3).',
      trapNote: 'Bẫy quên hằng số điện môi $\\varepsilon = 2{,}5$ sẽ cho ra phương án nhiễu D ($-5{,}0\\cdot 10^6\\text{ V}\\cdot\\text{m}$).'
    },
    {
      id: 'NC.03',
      baseId: '3.30',
      chapter: 3,
      section: 'Đường sức điện. Điện thông. Định lý Gauss',
      videoTime: '03:17',
      hardTag: 'Đổi môi trường ε & Quan hệ E–D',
      starred: true,
      figure: null,
      text: 'Một mặt cầu kín $(S)$ bao quanh một điện tích điểm $q$ đặt trong không khí ($\\varepsilon = 1$). Nếu tăng độ lớn điện tích lên $2$ lần ($q\' = 2q$) đồng thời nhúng toàn bộ hệ vào chất lỏng điện môi có hằng số điện môi $\\varepsilon = 3$, thì thông lượng cảm ứng điện $\\Phi_D$ và điện thông $\\Phi_E$ qua $(S)$ thay đổi như thế nào?',
      options: {
        A: '$\\Phi_D$ tăng $2$ lần; $\\Phi_E$ tăng $6$ lần.',
        B: '$\\Phi_D$ tăng $\\frac{2}{3}$ lần; $\\Phi_E$ tăng $\\frac{2}{3}$ lần.',
        C: '$\\Phi_D$ tăng $2$ lần; $\\Phi_E$ bằng $\\frac{2}{3}$ giá trị ban đầu.',
        D: '$\\Phi_D$ không đổi; $\\Phi_E$ giảm $3$ lần.'
      },
      answer: 'C',
      bookKey: 'C',
      solution: 'Ban đầu trong không khí: $\\Phi_D = q$ và $\\Phi_E = \\frac{q}{\\varepsilon_0}$.\nSau khi tăng $q\' = 2q$ và đưa vào điện môi $\\varepsilon = 3$:\n- Thông lượng cảm ứng điện: $\\Phi_D\' = q\' = 2q = 2\\Phi_D$ (tăng $2$ lần, độc lập với $\\varepsilon$).\n- Điện thông: $\\Phi_E\' = \\frac{q\'}{\\varepsilon\\varepsilon_0} = \\frac{2q}{3\\varepsilon_0} = \\frac{2}{3}\\Phi_E$.',
      trapNote: 'Khớp trực tiếp Đề 2 Q9 & Đề 4 Q6: $\\vec{D}$ và $\\Phi_D$ không phụ thuộc $\\varepsilon$, còn đường sức $\\vec{E}$ và $\\Phi_E$ giảm đi $\\varepsilon$ lần trong điện môi.'
    },
    {
      id: 'NC.04',
      baseId: '3.31',
      chapter: 3,
      section: 'Đường sức điện. Điện thông. Định lý Gauss',
      videoTime: '03:54',
      hardTag: 'Mặt cầu quét qua vòng dây (Đề 2 Q12)',
      starred: true,
      figure: 'NC.04',
      text: 'Trong không khí, đặt một điện tích điểm $q = 5\\text{ nC}$ tại tâm của một vòng dây tròn bán kính $a = 10\\text{ cm}$ tích điện đều với mật độ điện dài $\\lambda = 20\\text{ nC/m}$. Xét hai mặt cầu kín đồng tâm với vòng dây có bán kính lần lượt là $R_1 = 6\\text{ cm}$ và $R_2 = 15\\text{ cm}$. Lấy $\\varepsilon_0 = 8{,}85\\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$. Độ chênh lệch điện thông $\\Delta\\Phi_E = \\Phi_E(R_2) - \\Phi_E(R_1)$ bằng bao nhiêu?',
      options: {
        A: '$0\\text{ V}\\cdot\\text{m}$ vì điện thông không phụ thuộc bán kính mặt cầu.',
        B: '$565\\text{ V}\\cdot\\text{m}$.',
        C: '$1985\\text{ V}\\cdot\\text{m}$.',
        D: '$1420\\text{ V}\\cdot\\text{m}$.'
      },
      answer: 'D',
      bookKey: 'D',
      solution: '- Mặt cầu $R_1 = 6\\text{ cm} < a = 10\\text{ cm}$ chỉ bao quanh điện tích điểm $q$ (vòng dây nằm ngoài): $\\Phi_E(R_1) = \\frac{q}{\\varepsilon_0}$.\n- Mặt cầu $R_2 = 15\\text{ cm} > a$ bao trọn cả điện tích $q$ LẪN vòng dây $Q_{\\text{vòng}} = \\lambda\\cdot 2\\pi a$:\n$$Q_{\\text{vòng}} = 20\\cdot 10^{-9}\\cdot 2\\pi\\cdot 0{,}10 \\approx 12{,}566\\cdot 10^{-9}\\text{ C}$$\nDo đó độ chênh lệch điện thông chỉ đến từ vòng dây:\n$$\\Delta\\Phi_E = \\frac{Q_{\\text{vòng}}}{\\varepsilon_0} = \\frac{12{,}566\\cdot 10^{-9}}{8{,}85\\cdot 10^{-12}} \\approx 1420\\text{ V}\\cdot\\text{m}$$',
      trapNote: 'Bẫy Câu 3.31 + Đề 2 Q12: Điện thông chỉ bất biến theo bán kính $R$ khi KHÔNG có thêm điện tích mới lọt vào bên trong mặt cầu!'
    },
    {
      id: 'NC.05',
      baseId: '3.39',
      chapter: 3,
      section: 'Đường sức điện. Điện thông. Định lý Gauss',
      videoTime: '04:37',
      hardTag: 'Đếm đường sức & chiều lực điện (Đề 2 Q8)',
      starred: true,
      figure: 'NC.05',
      text: 'Quan sát phổ đường sức điện trường của hệ hai điện tích điểm $q_1$ (bên trái) và $q_2$ (bên phải) đặt trong không khí: có $8$ đường sức kết thúc (đi vào) ở $q_1$ và $20$ đường sức xuất phát (đi ra) từ $q_2$. Chọn kết luận **ĐÚNG** về tỉ số $q_2 / q_1$ và chiều chuyển động ban đầu của một **electron** đặt đứng yên tại trung điểm đoạn nối $q_1 q_2$.',
      options: {
        A: '$q_2 / q_1 = -2{,}5$; electron chuyển động sang trái (về phía $q_1$).',
        B: '$q_2 / q_1 = -2{,}5$; electron chuyển động sang phải (về phía $q_2$).',
        C: '$q_2 / q_1 = +2{,}5$; electron chuyển động sang phải (về phía $q_2$).',
        D: '$q_2 / q_1 = -0{,}4$; electron chuyển động sang trái (về phía $q_1$).'
      },
      answer: 'B',
      bookKey: 'B',
      solution: '- Đường sức đi vào $q_1 \\Rightarrow q_1 < 0$; đi ra từ $q_2 \\Rightarrow q_2 > 0$.\n- Số đường sức tỉ lệ thuận độ lớn điện tích:\n$$\\frac{q_2}{q_1} = -\\frac{N_2}{N_1} = -\\frac{20}{8} = -2{,}5$$\n- Tại trung điểm, vectơ $\\vec{E}$ hướng từ điện tích dương $q_2$ sang điện tích âm $q_1$ (hướng sang trái). Vì electron mang điện tích âm ($q_e < 0$), lực điện $\\vec{F} = q_e\\vec{E}$ ngược chiều $\\vec{E}$ nên electron chuyển động **sang phải** (bị hút về phía $q_2 > 0$).',
      trapNote: 'Bẫy Đề 3 Q18: Đọc thật kỹ hạt thử là proton ($+$ chạy theo $\\vec{E}$) hay electron ($-$ chạy ngược $\\vec{E}$), và đúng thứ tự tử/mẫu $q_2 / q_1$!'
    },
    {
      id: 'NC.06',
      baseId: '3.40',
      chapter: 3,
      section: 'Đường sức điện. Điện thông. Định lý Gauss',
      videoTime: '05:12',
      hardTag: 'Mặt trụ kín bất đối xứng → Tìm Q',
      starred: true,
      figure: 'NC.06',
      text: 'Một mặt trụ kín bán kính đáy $R = 10\\text{ cm}$ đặt trong không khí có trục song song với các đường sức điện trường ở mặt xung quanh. Tại mặt đáy trái, các đường sức vuông góc và đi **vào** mặt trụ với độ lớn đều $E_1 = 500\\text{ V/m}$; tại mặt đáy phải, các đường sức cũng vuông góc và đi **vào** mặt trụ với độ lớn đều $E_2 = 1500\\text{ V/m}$. Lấy $\\varepsilon_0 = 8{,}85\\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$. Tổng điện tích $Q$ nằm bên trong mặt trụ bằng:',
      options: {
        A: '$+0{,}278\\text{ nC}$.',
        B: '$-0{,}278\\text{ nC}$.',
        C: '$-0{,}556\\text{ nC}$.',
        D: '$0\\text{ nC}$.'
      },
      answer: 'C',
      bookKey: 'C',
      solution: '- Mặt xung quanh có $\\vec{E} \\perp \\vec{n} \\Rightarrow \\Phi_{\\text{xq}} = 0$.\n- Ở cả hai đáy, vectơ pháp tuyến ngoài $\\vec{n}$ hướng ra ngoài còn $\\vec{E}$ đi vào nên $\\alpha = 180^\\circ$ ($\\cos 180^\\circ = -1$):\n$$\\Phi_E = -E_1\\pi R^2 - E_2\\pi R^2 = -(500 + 1500)\\cdot \\pi(0{,}10)^2 = -20\\pi \\approx -62{,}83\\text{ V}\\cdot\\text{m}$$\nTheo định lý Gauss:\n$$Q = \\varepsilon_0\\Phi_E = 8{,}85\\cdot 10^{-12}\\cdot (-20\\pi) \\approx -5{,}56\\cdot 10^{-10}\\text{ C} = -0{,}556\\text{ nC}$$',
      trapNote: 'Khắc phục hoàn toàn lỗi nhầm trong video Câu 3.40: Khi đường sức đi VÀO ở cả hai đáy, điện thông cộng dồn mang dấu âm chứ không triệt tiêu!'
    },
    {
      id: 'NC.07',
      baseId: '3.43',
      chapter: 3,
      section: 'Đường sức điện. Điện thông. Định lý Gauss',
      videoTime: '06:19',
      hardTag: 'Gauss lập phương — Điện tích tại ĐỈNH',
      starred: true,
      figure: 'NC.07',
      text: 'Đặt một điện tích điểm $+Q$ tại đúng **một đỉnh** của khối lập phương rỗng cạnh $L$ trong không khí. Dựa vào tính đối xứng hình học và định lý Gauss, điện thông gửi qua **một mặt của khối lập phương không chứa đỉnh đó** bằng bao nhiêu?',
      options: {
        A: '$\\frac{Q}{6\\varepsilon_0}$.',
        B: '$\\frac{Q}{8\\varepsilon_0}$.',
        C: '$\\frac{Q}{12\\varepsilon_0}$.',
        D: '$\\frac{Q}{24\\varepsilon_0}$.'
      },
      answer: 'D',
      bookKey: 'D',
      solution: '- Ghép $8$ khối lập phương cạnh $L$ kề nhau quanh đỉnh đặt $+Q$ để tạo thành một khối lập phương lớn cạnh $2L$ nhận $+Q$ làm tâm đối xứng.\n- Tổng điện thông qua cả khối lớn là $\\frac{Q}{\\varepsilon_0} \\Rightarrow$ điện thông gửi qua $1$ khối lập phương nhỏ ban đầu là $\\Phi_{\\text{khối nhỏ}} = \\frac{Q}{8\\varepsilon_0}$.\n- Trong $6$ mặt của khối nhỏ: $3$ mặt đi qua đỉnh $+Q$ có $\\vec{E}$ nằm song song mặt phẳng nên $\\Phi = 0$; $3$ mặt còn lại đối xứng nhau hoàn toàn nên mỗi mặt nhận:\n$$\\Phi_{\\text{1 mặt}} = \\frac{1}{3}\\cdot \\frac{Q}{8\\varepsilon_0} = \\frac{Q}{24\\varepsilon_0}$$',
      trapNote: 'Biến thể nâng cao kinh điển của Câu 3.43: Tâm khối chia $6$; tâm mặt chia $2$; giữa cạnh chia $4$; tại đỉnh thì cả khối nhận $Q/(8\\varepsilon_0)$ và mỗi mặt đối diện nhận $Q/(24\\varepsilon_0)$!'
    },
    {
      id: 'NC.08',
      baseId: '3.48',
      chapter: 3,
      section: 'Đường sức điện. Điện thông. Định lý Gauss',
      videoTime: '07:21',
      hardTag: 'Vỏ kim loại mang điện -2Q (Nâng cấp 3.48)',
      starred: true,
      figure: 'NC.08',
      text: 'Một quả cầu đặc cách điện tâm $O$ bán kính $5\\text{ cm}$ tích điện $+Q$ ($Q > 0$) phân bố đều trong thể tích. Đồng tâm với nó là một vỏ cầu kim loại rỗng bán kính trong $10\\text{ cm}$, bán kính ngoài $15\\text{ cm}$ **đang mang tổng điện tích $-2Q$**. Xét bốn mặt cầu Gauss tâm $O$ đi qua $A, B, C, D$ cách $O$ lần lượt $4\\text{ cm}, 8\\text{ cm}, 12\\text{ cm}, 16\\text{ cm}$. Phát biểu nào sau đây là **ĐÚNG**?',
      options: {
        A: 'Mặt trong vỏ kim loại tích điện $-Q$, mặt ngoài tích điện $-Q$, và $\\Phi_D = -\\Phi_B$, $\\Phi_C = 0$.',
        B: 'Mặt trong vỏ kim loại tích điện $-Q$, mặt ngoài tích điện $-3Q$, và $\\Phi_D = -3\\Phi_B$.',
        C: 'Mặt trong vỏ kim loại tích điện $-2Q$, mặt ngoài trung hòa, và $\\Phi_C = -\\Phi_B$.',
        D: 'Mặt cầu qua $D$ có điện thông dương bằng $\\Phi_B$ vì vỏ kim loại bị nối đất.'
      },
      answer: 'A',
      bookKey: 'A',
      solution: '- Mặt cầu qua $C$ ($r = 12\\text{ cm}$) nằm trong ruột vỏ kim loại cân bằng tĩnh điện $\\Rightarrow E_C = 0 \\Rightarrow \\Phi_C = 0 \\Rightarrow Q + q_{\\text{trong}} = 0 \\Rightarrow q_{\\text{trong}} = -Q$.\n- Bảo toàn điện tích trên vỏ kim loại mang tổng điện tích $-2Q$:\n$$q_{\\text{trong}} + q_{\\text{ngoài}} = -2Q \\Rightarrow q_{\\text{ngoài}} = -2Q - (-Q) = -Q$$\n- Mặt cầu qua $B$ ($8\\text{ cm}$) chứa $+Q \\Rightarrow \\Phi_B = +\\frac{Q}{\\varepsilon_0}$.\n- Mặt cầu qua $D$ ($16\\text{ cm}$) chứa tổng $+Q + (-2Q) = -Q \\Rightarrow \\Phi_D = -\\frac{Q}{\\varepsilon_0} = -\\Phi_B$.',
      trapNote: 'Khác Câu 3.48 gốc (vỏ trung hòa $\\Rightarrow q_{\\text{ngoài}} = +Q$): khi vỏ mang sẵn điện tích $Q_{\\text{vỏ}}$, luôn dùng bảo toàn $q_{\\text{ngoài}} = Q_{\\text{vỏ}} - q_{\\text{trong}}$!'
    },
    {
      id: 'NC.09',
      baseId: '3.51',
      chapter: 3,
      section: 'Phân bố điện tích',
      videoTime: '10:20',
      hardTag: 'Cung tròn 120° → Bẫy R tự triệt tiêu',
      starred: true,
      figure: 'NC.09',
      text: 'Một dây mảnh uốn thành cung tròn có góc ở tâm $\\varphi = 120^\\circ$, đặt trong không khí và tích điện đều với mật độ điện dài $\\lambda = 30\\text{ nC/m}$. Chọn gốc điện thế ở vô cùng, lấy $k = 9\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$. Điện thế $V_O$ tại tâm $O$ của cung tròn là:',
      options: {
        A: 'Không tính được vì thiếu bán kính $R$ của cung tròn.',
        B: '$282{,}7\\text{ V}$.',
        C: '$565{,}5\\text{ V}$.',
        D: '$1696{,}5\\text{ V}$.'
      },
      answer: 'C',
      bookKey: 'C',
      solution: '- Chiều dài cung tròn góc $\\varphi = 120^\\circ = \\frac{2\\pi}{3}\\text{ rad}$ là $\\ell = \\varphi R = \\frac{2\\pi}{3}R$, nên tổng điện tích $Q = \\lambda\\ell = \\frac{2\\pi}{3}\\lambda R$.\n- Mọi phần tử điện tích $dq$ trên cung đều cách tâm $O$ đúng bằng $R$, do đó bán kính $R$ tự triệt tiêu:\n$$V_O = \\frac{kQ}{R} = \\frac{k\\cdot \\frac{2\\pi}{3}\\lambda R}{R} = \\frac{2\\pi}{3}k\\lambda = \\frac{2\\pi}{3}\\cdot 9\\cdot 10^9\\cdot 30\\cdot 10^{-9} = 180\\pi \\approx 565{,}5\\text{ V}$$',
      trapNote: 'Bẫy cực tinh tế: Điện thế tại tâm cung tròn có $\\lambda$ cho trước KHÔNG phụ thuộc bán kính $R$ — đừng rơi vào đáp án A ("thiếu dữ kiện")!'
    },
    {
      id: 'NC.10',
      baseId: '3.56',
      chapter: 3,
      section: 'Phân bố điện tích',
      videoTime: '11:09',
      hardTag: 'Nửa hình vành khuyên (Nâng cấp 3.56)',
      starred: true,
      figure: 'NC.10',
      text: 'Một tấm phẳng mỏng hình **nửa vành khuyên tròn** có bán kính trong $R_1 = 6\\text{ cm}$ và bán kính ngoài $R_2 = 10\\text{ cm}$, tích điện đều với tổng điện tích $Q = 1{,}6\\,\\mu\\text{C}$. Mật độ điện mặt $\\sigma$ của tấm phẳng này bằng bao nhiêu?',
      options: {
        A: '$79{,}6\\,\\mu\\text{C/m}^2$.',
        B: '$101{,}9\\,\\mu\\text{C/m}^2$.',
        C: '$318{,}3\\,\\mu\\text{C/m}^2$.',
        D: '$159{,}2\\,\\mu\\text{C/m}^2$.'
      },
      answer: 'D',
      bookKey: 'D',
      solution: '- Diện tích nửa hình vành khuyên ($1/2$ hiệu hai diện tích hình tròn):\n$$S = \\frac{1}{2}\\pi(R_2^2 - R_1^2) = \\frac{1}{2}\\pi(0{,}10^2 - 0{,}06^2) = 0{,}0032\\pi \\approx 0{,}010053\\text{ m}^2$$\n- Mật độ điện mặt:\n$$\\sigma = \\frac{Q}{S} = \\frac{1{,}6\\,\\mu\\text{C}}{0{,}0032\\pi\\text{ m}^2} = \\frac{500}{\\pi} \\approx 159{,}2\\,\\mu\\text{C/m}^2$$',
      trapNote: 'Kết hợp 2 bẫy Đề 2 Q14: quên hệ số $1/2$ sẽ ra A ($79{,}6$), quên trừ lõi $R_1^2$ sẽ ra B ($101{,}9$)!'
    },
    {
      id: 'NC.11',
      baseId: '3.60',
      chapter: 3,
      section: 'Phân bố điện tích',
      videoTime: '12:03',
      hardTag: 'Liên hệ σ (cầu rỗng) & ρ (cầu đặc)',
      starred: true,
      figure: null,
      text: 'Một vỏ cầu rỗng bán kính $R$ và một quả cầu đặc cùng bán kính $R$ được tích cùng một lượng điện tích đều $Q$. Biết mật độ điện mặt của vỏ cầu rỗng là $\\sigma = 60\\,\\mu\\text{C/m}^2$ và mật độ điện khối của quả cầu đặc là $\\rho = 1200\\,\\mu\\text{C/m}^3$. Bán kính $R$ bằng bao nhiêu?',
      options: {
        A: '$5\\text{ cm}$.',
        B: '$15\\text{ cm}$.',
        C: '$20\\text{ cm}$.',
        D: '$30\\text{ cm}$.'
      },
      answer: 'B',
      bookKey: 'B',
      solution: '- Vỏ cầu rỗng: $\\sigma = \\frac{Q}{4\\pi R^2} \\Rightarrow Q = 4\\pi R^2\\sigma$.\n- Quả cầu đặc: $\\rho = \\frac{Q}{\\frac{4}{3}\\pi R^3} \\Rightarrow Q = \\frac{4}{3}\\pi R^3\\rho$.\n- Cho hai biểu thức $Q$ bằng nhau:\n$$4\\pi R^2\\sigma = \\frac{4}{3}\\pi R^3\\rho \\Rightarrow R = \\frac{3\\sigma}{\\rho} = \\frac{3\\cdot 60}{1200} = 0{,}15\\text{ m} = 15\\text{ cm}$$',
      trapNote: 'Liên kết trực tiếp Đề 1 Q1 (mật độ khối $\\rho$) và Đề 4 Q12 (mật độ mặt $\\sigma$): tỉ số $\\sigma/\\rho = R/3$.'
    },
    {
      id: 'NC.12',
      baseId: '3.68',
      chapter: 3,
      section: 'Điện thế. Điện trường vật dẫn',
      videoTime: '12:53',
      hardTag: 'Điện thế ngoài cầu + Công dịch chuyển electron',
      starred: true,
      figure: null,
      text: 'Một quả cầu kim loại cô lập bán kính $R = 10\\text{ cm}$ tích điện đều đặt trong không khí (chọn gốc điện thế ở vô cùng). Biết điện thế tại điểm $M$ cách tâm quả cầu một đoạn $r = 3R$ bằng $+300\\text{ V}$. Lấy $e = 1{,}6\\cdot 10^{-19}\\text{ C}$. Tính công của lực điện trường khi một **electron** di chuyển từ bề mặt quả cầu ra tới điểm $M$.',
      options: {
        A: '$-9{,}6\\cdot 10^{-17}\\text{ J}$.',
        B: '$+9{,}6\\cdot 10^{-17}\\text{ J}$.',
        C: '$-4{,}8\\cdot 10^{-17}\\text{ J}$.',
        D: '$+3{,}2\\cdot 10^{-17}\\text{ J}$.'
      },
      answer: 'A',
      bookKey: 'A',
      solution: '- Vì $V_{\\text{ngoài}} = \\frac{kQ}{r} \\propto \\frac{1}{r}$ nên điện thế trên bề mặt ($r = R$) gấp $3$ lần tại $M$ ($r = 3R$):\n$$V_{\\text{mặt}} = 3\\cdot V_M = 3\\cdot 300 = 900\\text{ V}$$\n- Công của lực điện khi electron ($q_e = -1{,}6\\cdot 10^{-19}\\text{ C}$) đi từ bề mặt ra $M$:\n$$A = q_e(V_{\\text{mặt}} - V_M) = (-1{,}6\\cdot 10^{-19})\\cdot(900 - 300) = -9{,}6\\cdot 10^{-17}\\text{ J}$$',
      trapNote: 'Bẫy Đề 716 Q7: Quả cầu mang điện dương hút electron, nên kéo electron ra xa thì lực điện sinh công ÂM ($A < 0$)!'
    },
    {
      id: 'NC.13',
      baseId: '3.79',
      chapter: 3,
      section: 'Điện thế. Điện trường vật dẫn',
      videoTime: '14:18',
      hardTag: '2 vòng dây TRÁI DẤU (Phản bẫy 3.79)',
      starred: true,
      figure: 'NC.13',
      text: 'Hai vòng dây tròn mảnh giống hệt nhau có bán kính $R = 6\\text{ cm}$ đặt song song đồng trục trong không khí, tâm hai vòng cách nhau $d = 16\\text{ cm}$. Vòng thứ nhất tích điện đều $q_1 = +40\\text{ nC}$, vòng thứ hai tích điện đều $q_2 = -40\\text{ nC}$. Lấy $k = 9\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$. Cường độ điện trường tổng hợp tại trung điểm $M$ của đoạn nối hai tâm bằng bao nhiêu?',
      options: {
        A: '$0\\text{ kV/m}$.',
        B: '$28{,}8\\text{ kV/m}$.',
        C: '$57{,}6\\text{ kV/m}$.',
        D: '$72{,}0\\text{ kV/m}$.'
      },
      answer: 'C',
      bookKey: 'C',
      solution: '- Trung điểm $M$ cách tâm mỗi vòng đoạn $h = d/2 = 8\\text{ cm} = 0{,}08\\text{ m}$.\n- Khoảng cách từ $M$ tới mỗi điểm trên vành: $\\sqrt{R^2 + h^2} = \\sqrt{0{,}06^2 + 0{,}08^2} = 0{,}10\\text{ m}$.\n- Vì $q_1 > 0$ đẩy ra xa vòng 1 còn $q_2 < 0$ hút về phía vòng 2, nên $\\vec{E}_1$ và $\\vec{E}_2$ **CÙNG CHIỀU** nhau (KHÔNG triệt tiêu như Câu 3.79 cùng dấu!):\n$$E_M = 2\\cdot \\frac{k|q|h}{(R^2 + h^2)^{3/2}} = 2\\cdot \\frac{9\\cdot 10^9\\cdot 40\\cdot 10^{-9}\\cdot 0{,}08}{(0{,}10)^3} = 57\\,600\\text{ V/m} = 57{,}6\\text{ kV/m}$$',
      trapNote: 'Phản bẫy trực tiếp Câu 3.79: Đừng thuộc vẹt "$E_M = 0$"! Chỉ khi $q_1 = q_2$ (cùng dấu) mới triệt tiêu; nếu trái dấu $+Q$ và $-Q$ thì $E_M = 2E_1$ (còn điện thế $V_M = 0$).'
    },
    {
      id: 'NC.14',
      baseId: '3.71',
      chapter: 3,
      section: 'Điện thế. Điện trường vật dẫn',
      videoTime: '16:03',
      hardTag: 'Giải ngược E ngoài → V tại tâm (Dấu âm)',
      starred: true,
      figure: 'NC.14',
      text: 'Một quả cầu kim loại bán kính $R = 15\\text{ cm}$ tích điện đều, đặt cô lập trong chất lỏng điện môi có hằng số $\\varepsilon = 2$ (gốc điện thế ở vô cùng). Tại điểm cách tâm quả cầu $r = 30\\text{ cm}$, vectơ cường độ điện trường có độ lớn $E = 900\\text{ V/m}$ và **hướng về phía tâm quả cầu**. Điện thế tại tâm $O$ của quả cầu bằng:',
      options: {
        A: '$0\\text{ V}$.',
        B: '$+540\\text{ V}$.',
        C: '$-270\\text{ V}$.',
        D: '$-540\\text{ V}$.'
      },
      answer: 'D',
      bookKey: 'D',
      solution: '- Vì $\\vec{E}$ hướng về phía tâm quả cầu nên quả cầu tích điện **âm** ($Q < 0$).\n- Ở điểm ngoài ($r = 30\\text{ cm} > R$): $E = \\frac{k|Q|}{\\varepsilon r^2} \\Rightarrow \\frac{k|Q|}{\\varepsilon} = E r^2 = 900\\cdot (0{,}30)^2 = 81\\text{ V}\\cdot\\text{m}$.\n- Bên trong quả cầu kim loại đẳng thế với mặt cầu ($V_O = V_{\\text{mặt}}$) và giữ nguyên dấu âm của $Q$:\n$$V_O = \\frac{kQ}{\\varepsilon R} = -\\frac{E r^2}{R} = -\\frac{81}{0{,}15} = -540\\text{ V}$$',
      trapNote: 'Gộp 3 bẫy Đề 1 Q15 + Đề 5 Q5: (1) $E$ bên trong kim loại bằng $0$ nhưng $V_O = V_{\\text{mặt}} \\neq 0$; (2) $\\vec{E}$ hướng vào $\\Rightarrow V < 0$; (3) không cần nhân thêm $\\varepsilon$ vì $\\varepsilon$ đã triệt tiêu trong tỉ số $V/E$!'
    },

    // ================= CHƯƠNG IV: DÒNG ĐIỆN KHÔNG ĐỔI (14 CÂU — NC.15 ĐẾN NC.28) =================
    {
      id: 'NC.15',
      baseId: '4.1',
      chapter: 4,
      section: 'Cường độ dòng. Điện trở. Định luật Ohm',
      videoTime: '02:12',
      hardTag: 'Sạc pin mAh + Hiệu suất năng lượng',
      starred: true,
      figure: null,
      text: 'Một viên pin điện thoại có thông số $5000\\text{ mAh} - 3{,}7\\text{ V}$ (ban đầu đã cạn) được sạc đầy bằng dòng điện không đổi $I = 2{,}5\\text{ A}$. Biết hiệu suất của bộ sạc là $80\\%$. Thời gian sạc đầy và tổng điện năng bộ sạc đã lấy từ lưới điện lần lượt là:',
      options: {
        A: '$2\\text{ giờ}$ và $66{,}6\\text{ kJ}$.',
        B: '$2\\text{ giờ}$ và $83{,}25\\text{ kJ}$.',
        C: '$2{,}5\\text{ giờ}$ và $83{,}25\\text{ kJ}$.',
        D: '$2\\text{ giờ}$ và $53{,}28\\text{ kJ}$.'
      },
      answer: 'B',
      bookKey: 'B',
      solution: '- Đổi dung lượng: $Q = 5000\\text{ mAh} = 5\\text{ Ah} = 5\\cdot 3600 = 18\\,000\\text{ C}$.\n- Thời gian sạc đầy: $t = \\frac{Q}{I} = \\frac{5\\text{ Ah}}{2{,}5\\text{ A}} = 2\\text{ giờ}$.\n- Năng lượng tích trữ trong pin: $A_{\\text{pin}} = U\\cdot Q = 3{,}7\\cdot 18\\,000 = 66\\,600\\text{ J} = 66{,}6\\text{ kJ}$.\n- Vì hiệu suất sạc $H = 80\\%$, điện năng lấy từ lưới phải lớn hơn:\n$$A_{\\text{lưới}} = \\frac{A_{\\text{pin}}}{0{,}80} = \\frac{66{,}6}{0{,}80} = 83{,}25\\text{ kJ}$$',
      trapNote: 'Nâng cấp từ Câu 4.1 + Đề 3 Q21 (xe đạp điện $1728\\text{ kJ}$): luôn chia hiệu suất $H$ (không nhân $0{,}8$ sẽ ra bẫy D!).'
    },
    {
      id: 'NC.16',
      baseId: '4.2',
      chapter: 4,
      section: 'Cường độ dòng. Điện trở. Định luật Ohm',
      videoTime: '03:45',
      hardTag: 'Phóng ắc-quy + Hao phí nhiệt nội trở',
      starred: true,
      figure: null,
      text: 'Một ắc-quy $12\\text{ V}$, điện trở trong $r = 0{,}5\\,\\Omega$, dung lượng $30\\text{ Ah}$ (ban đầu đã nạp đầy) được nối vào một điện trở tải ngoài $R = 5{,}5\\,\\Omega$ cho đến khi phóng cạn hoàn toàn. Tổng nhiệt lượng tỏa ra **ngay bên trong ắc-quy** trong suốt quá trình phóng điện là:',
      options: {
        A: '$108\\text{ kJ}$.',
        B: '$1188\\text{ kJ}$.',
        C: '$1296\\text{ kJ}$.',
        D: '$30\\text{ kJ}$.'
      },
      answer: 'A',
      bookKey: 'A',
      solution: '- Dòng điện phóng: $I = \\frac{E}{R + r} = \\frac{12}{5{,}5 + 0{,}5} = 2\\text{ A}$.\n- Thời gian phóng cạn: $t = \\frac{Q}{I} = \\frac{30\\text{ Ah}}{2\\text{ A}} = 15\\text{ giờ} = 54\\,000\\text{ s}$.\n- Nhiệt lượng tỏa ra trên điện trở trong $r$ của ắc-quy:\n$$A_r = r I^2 t = 0{,}5\\cdot 2^2\\cdot 54\\,000 = 108\\,000\\text{ J} = 108\\text{ kJ}$$',
      trapNote: 'Đề hỏi nhiệt tỏa BÊN TRONG ắc-quy ($rI^2 t$), không phải trên tải ngoài ($1188\\text{ kJ}$) hay năng lượng toàn phần ($1296\\text{ kJ}$)!'
    },
    {
      id: 'NC.17',
      baseId: '4.4',
      chapter: 4,
      section: 'Cường độ dòng. Điện trở. Định luật Ohm',
      videoTime: '04:54',
      hardTag: 'Bẫy song song + Đường kính dây cầu chì',
      starred: true,
      figure: null,
      text: 'Một nhánh điện gia đình $220\\text{ V}$ mắc **song song** một bếp từ $3300\\text{ W}$ và một máy sưởi $660\\text{ W}$ hoạt động bình thường cùng lúc. Để bảo vệ nhánh điện này bằng cầu chì làm từ dây chì có mật độ dòng giới hạn $j_{\\max} = 450\\text{ A/cm}^2$, cần chọn **đường kính** dây chì tối thiểu bằng bao nhiêu?',
      options: {
        A: '$1{,}13\\text{ mm}$.',
        B: '$2{,}26\\text{ mm}$.',
        C: '$1{,}60\\text{ mm}$.',
        D: '$4{,}52\\text{ mm}$.'
      },
      answer: 'B',
      bookKey: 'B',
      solution: '- Tổng công suất nhánh song song: $P = 3300 + 660 = 3960\\text{ W} \\Rightarrow I = \\frac{P}{U} = \\frac{3960}{220} = 18\\text{ A}$.\n- Tiết diện dây chì tối thiểu: $S = \\frac{I}{j_{\\max}} = \\frac{18}{450} = 0{,}04\\text{ cm}^2$.\n- Bán kính dây: $r = \\sqrt{\\frac{S}{\\pi}} = \\sqrt{\\frac{0{,}04}{\\pi}} \\approx 0{,}1128\\text{ cm} = 1{,}13\\text{ mm}$.\n- **Đường kính** dây chì: $d = 2r \\approx 2{,}26\\text{ mm}$.',
      trapNote: 'Bẫy 2 tầng kinh điển Đề 2 Q1 + Câu 4.4: đề hỏi ĐƯỜNG KÍNH $d = 2r$ (đừng chọn nhầm bán kính $1{,}13\\text{ mm}$ ở đáp án A!).'
    },
    {
      id: 'NC.18',
      baseId: '4.9',
      chapter: 4,
      section: 'Cường độ dòng. Điện trở. Định luật Ohm',
      videoTime: '05:12',
      hardTag: 'Kéo dãn thể tích không đổi + Mạch cầu 5R/8',
      starred: true,
      figure: 'NC.18',
      text: 'Một sợi dây kim loại đồng chất có điện trở ban đầu $R_0 = 8\\,\\Omega$ được kéo dãn đều (thể tích dây không đổi) sao cho chiều dài tăng lên gấp $2{,}5$ lần. Sau đó cắt sợi dây đã kéo dãn thành $5$ đoạn bằng nhau rồi ghép thành sơ đồ mạch cầu $5$ điện trở giống nhau hình thoi $ABCD$ có đường chéo giữa $A-C$ (giống sơ đồ kinh điển IUH: vào $A$, ra $B$ là hai đỉnh kề nhau). Điện trở tương đương $R_{AB}$ bằng:',
      options: {
        A: '$2{,}50\\,\\Omega$.',
        B: '$5{,}00\\,\\Omega$.',
        C: '$6{,}25\\,\\Omega$.',
        D: '$10{,}0\\,\\Omega$.'
      },
      answer: 'C',
      bookKey: 'C',
      solution: '- Khi kéo dãn dây dài gấp $n = 2{,}5$ lần (thể tích $V = \\ell S$ không đổi $\\Rightarrow S$ giảm $2{,}5$ lần), điện trở tăng $n^2$ lần:\n$$R\' = n^2 R_0 = (2{,}5)^2\\cdot 8 = 50\\,\\Omega$$\n- Cắt làm $5$ đoạn bằng nhau $\\Rightarrow$ mỗi điện trở $R = 50/5 = 10\\,\\Omega$.\n- Áp dụng bộ công thức mạch cầu $5$ điện trở IUH khi dòng vào $A$ ra $B$ (2 đỉnh kề nhau):\n$$R_{AB} = \\frac{5}{8}R = \\frac{5}{8}\\cdot 10 = 6{,}25\\,\\Omega$$',
      trapNote: 'Hợp nhất Câu 4.9 (tỉ lệ $R \\propto \\ell/S$) và Đề 1 Q9 (mạch cầu tủ IUH: vào $A$ ra $D$ là $R$, vào $A$ ra $C$ là $R/2$, vào $A$ ra $B$ là $5R/8$)!'
    },
    {
      id: 'NC.19',
      baseId: '4.25',
      chapter: 4,
      section: 'Định luật Kirchhoff. Mạch nhiều nguồn',
      videoTime: '07:04',
      hardTag: 'Đoạn mạch 2 nguồn ngược chiều — Bẫy dấu U_PQ',
      starred: true,
      figure: 'NC.19',
      text: 'Xét đoạn mạch nối tiếp $PQ$ đi theo thứ tự từ $P$ đến $Q$ gồm: nguồn $E_1 = 18\\text{ V}, r_1 = 1\\,\\Omega$ (gặp cực dương $+$ trước), điện trở $R = 4\\,\\Omega$, và nguồn $E_2 = 6\\text{ V}, r_2 = 1\\,\\Omega$ (gặp cực âm $-$ trước). Biết dòng điện chạy trong đoạn mạch có cường độ $I = 2{,}5\\text{ A}$ và đi theo chiều **từ $Q$ sang $P$**. Hiệu điện thế $U_{PQ} = V_P - V_Q$ bằng bao nhiêu?',
      options: {
        A: '$+27\\text{ V}$.',
        B: '$+9\\text{ V}$.',
        C: '$+3\\text{ V}$.',
        D: '$-3\\text{ V}$.'
      },
      answer: 'D',
      bookKey: 'D',
      solution: 'Áp dụng công thức hiệu điện thế tổng quát đi theo chiều $P \\to Q$:\n- Gặp cực $(+)$ của $E_1$ trước $\\Rightarrow +E_1 = +18\\text{ V}$.\n- Gặp cực $(-)$ của $E_2$ trước $\\Rightarrow -E_2 = -6\\text{ V}$.\n- Chiều dòng điện $Q \\to P$ **ngược** chiều đi $P \\to Q \\Rightarrow -I(r_1 + R + r_2)$.\nSuy ra:\n$$U_{PQ} = +E_1 - E_2 - I(r_1 + R + r_2) = 18 - 6 - 2{,}5\\cdot(1 + 4 + 1) = 12 - 15 = -3\\text{ V}$$',
      trapNote: 'Bẫy cực mạnh của Câu 4.25 + Đề 1 Q3: Nếu quên đổi dấu $-I$ khi dòng đi ngược $Q \\to P$, sẽ tính nhầm thành $+27\\text{ V}$ (A)!'
    },
    {
      id: 'NC.20',
      baseId: '4.26',
      chapter: 4,
      section: 'Định luật Kirchhoff. Mạch nhiều nguồn',
      videoTime: '09:51',
      hardTag: 'Mạch 2 vòng có Ampe kế đảo cực E2 (Đề 2 Q24)',
      starred: true,
      figure: 'NC.20',
      text: 'Một mạch gồm $2$ nhánh kín song song dùng chung một dây dẫn giữa chứa ampe kế lý tưởng ($R_A = 0\\,\\Omega$) nối hai nút $M, N$ (tách mạch thành hai vòng độc lập). Nhánh trái có $E_1 = 18\\text{ V}, r_1 = 1\\,\\Omega, R_1 = 5\\,\\Omega$ đẩy dòng chạy từ $M \\to N$ qua ampe kế. Nhánh phải có $E_2 = 24\\text{ V}, r_2 = 2\\,\\Omega, R_2 = 10\\,\\Omega$ được mắc **đảo cực** sao cho dòng từ nhánh phải chạy từ $N \\to M$ qua ampe kế. Số chỉ của ampe kế bằng:',
      options: {
        A: '$1{,}0\\text{ A}$.',
        B: '$5{,}0\\text{ A}$.',
        C: '$0{,}33\\text{ A}$.',
        D: '$2{,}0\\text{ A}$.'
      },
      answer: 'A',
      bookKey: 'A',
      solution: 'Vì $R_A = 0$ nối tắt hai nút $M, N$ ($U_{MN} = 0$), hai vòng trái và phải hoạt động độc lập:\n- Dòng nhánh trái: $I_1 = \\frac{E_1}{R_1 + r_1} = \\frac{18}{5 + 1} = 3{,}0\\text{ A}$ (qua ampe kế theo chiều $M \\to N$).\n- Dòng nhánh phải: $I_2 = \\frac{E_2}{R_2 + r_2} = \\frac{24}{10 + 2} = 2{,}0\\text{ A}$ (qua ampe kế theo chiều ngược lại $N \\to M$).\n- Dòng tổng qua ampe kế: $I_A = |I_1 - I_2| = |3{,}0 - 2{,}0| = 1{,}0\\text{ A}$ (chiều $M \\to N$).',
      trapNote: 'Khác Đề 2 Q24 ($I_1 + I_2 = 1{,}5\\text{ A}$ khi 2 dòng cùng chiều qua ampe kế): luôn kiểm tra cực nguồn để biết $I_1$ và $I_2$ cộng hay trừ nhau!'
    },
    {
      id: 'NC.21',
      baseId: '4.27',
      chapter: 4,
      section: 'Định luật Kirchhoff. Mạch nhiều nguồn',
      videoTime: '11:51',
      hardTag: '2 nguồn xung đối: Số chỉ Vôn kế & Công suất thu',
      starred: true,
      figure: 'NC.21',
      text: 'Hai nguồn mắc xung đối tạo thành $1$ vòng kín gồm nhánh trên ($E_1 = 24\\text{ V}, r_1 = 1\\,\\Omega, R_1 = 5\\,\\Omega$) và nhánh dưới ($E_2 = 12\\text{ V}, r_2 = 2\\,\\Omega, R_2 = 4\\,\\Omega$) nối chung tại hai nút $M, N$ (cực dương hai nguồn cùng hướng về $M$). Một vôn kế lý tưởng ($R_V = \\infty$) mắc vào hai điểm $M, N$. Xác định số chỉ vôn kế $U_{MN}$ và công suất toàn phần mà **máy thu $E_2$** (tính trên bản thân nguồn $E_2, r_2$) nhận được.',
      options: {
        A: '$U_{MN} = 18\\text{ V}$ và $P_{\\text{thu}} = 12\\text{ W}$.',
        B: '$U_{MN} = 18\\text{ V}$ và $P_{\\text{thu}} = 14\\text{ W}$.',
        C: '$U_{MN} = 16\\text{ V}$ và $P_{\\text{thu}} = 14\\text{ W}$.',
        D: '$U_{MN} = 18\\text{ V}$ và $P_{\\text{thu}} = 18\\text{ W}$.'
      },
      answer: 'B',
      bookKey: 'B',
      solution: '- Dòng điện vòng kín ($E_1$ phát, $E_2$ thu):\n$$I = \\frac{E_1 - E_2}{R_1 + r_1 + R_2 + r_2} = \\frac{24 - 12}{5 + 1 + 4 + 2} = 1{,}0\\text{ A}$$\n- Số chỉ vôn kế (kiểm tra cả 2 nhánh): $U_{MN} = E_1 - I(R_1 + r_1) = 24 - 6 = 18\\text{ V}$ (hoặc $E_2 + I(R_2 + r_2) = 12 + 6 = 18\\text{ V}$).\n- Hiệu điện thế hai cực máy thu $E_2$: $U_{E_2} = E_2 + I r_2 = 12 + 1\\cdot 2 = 14\\text{ V}$.\n- Công suất toàn phần máy thu $E_2$ nhận được: $P_{\\text{thu}} = U_{E_2}\\cdot I = 14\\cdot 1 = 14\\text{ W}$.',
      trapNote: 'Kết hợp Câu 4.27 + Đề 3 Q20: $P_{\\text{thu}} = (E_2 + I r_2)I$ (gồm cả phần nạp hóa năng $E_2 I = 12\\text{ W}$ lẫn tỏa nhiệt nội trở $r_2 I^2 = 2\\text{ W}$, KHÔNG gồm $R_2$!).'
    },
    {
      id: 'NC.22',
      baseId: '4.33',
      chapter: 4,
      section: 'Định luật Kirchhoff. Mạch nhiều nguồn',
      videoTime: '14:50',
      hardTag: 'Kirchhoff 1 liên tiếp qua 2 nút (Đề 1 Q11)',
      starred: true,
      figure: 'NC.22',
      text: 'Trong một mạng điện có hai nút $A$ và $B$ nối với nhau bằng nhánh $AB$. Tại nút $A$, dòng $I_1 = 8\\text{ A}$ đi vào $A$ và dòng $I_2 = 5\\text{ A}$ đi ra khỏi $A$. Tại nút $B$, ngoài nhánh $AB$ còn có dòng $I_4 = 7\\text{ A}$ đi ra khỏi $B$ và nhánh thứ ba nối từ $C$ tới $B$ mang dòng $I_5$. Độ lớn và chiều thực tế của dòng $I_5$ là:',
      options: {
        A: '$I_5 = 4\\text{ A}$, chiều đi từ $B$ sang $C$.',
        B: '$I_5 = 10\\text{ A}$, chiều đi từ $C$ vào $B$.',
        C: '$I_5 = 4\\text{ A}$, chiều đi từ $C$ vào $B$.',
        D: '$I_5 = 10\\text{ A}$, chiều đi từ $B$ sang $C$.'
      },
      answer: 'C',
      bookKey: 'C',
      solution: '- Áp dụng Kirchhoff 1 tại nút $A$: $I_1 = I_2 + I_{AB} \\Rightarrow I_{AB} = 8 - 5 = 3\\text{ A}$ (đi ra khỏi $A$, tức đi từ $A \\to B$ vào nút $B$).\n- Áp dụng Kirchhoff 1 tại nút $B$: hiện mới có $I_{AB} = 3\\text{ A}$ đi vào $B$, trong khi có tới $I_4 = 7\\text{ A}$ đi ra khỏi $B$.\n- Do đó nhánh $CB$ phải bổ sung thêm dòng **đi từ $C$ vào $B$**:\n$$I_5 = I_4 - I_{AB} = 7 - 3 = 4\\text{ A}$$',
      trapNote: 'Dạng chuẩn Đề 1 Q11 & Câu 4.33: Luôn vẽ mũi tên chiều thực tế của nhánh trung gian $AB$ trước khi sang nút $B$!'
    },
    {
      id: 'NC.23',
      baseId: '4.34',
      chapter: 4,
      section: 'Định luật Kirchhoff. Mạch nhiều nguồn',
      videoTime: '17:44',
      hardTag: 'Kirchhoff 1 kết hợp Công suất tỏa nhiệt',
      starred: true,
      figure: 'NC.23',
      text: 'Bốn nhánh dây gặp nhau tại một nút $M$. Hai nhánh đi **vào** nút $M$ chứa điện trở $R_1 = 4\\,\\Omega$ (tỏa nhiệt công suất $P_1 = 36\\text{ W}$) và điện trở $R_2 = 2\\,\\Omega$ (tỏa nhiệt công suất $P_2 = 50\\text{ W}$). Hai nhánh đi **ra** khỏi nút $M$ gồm một nhánh có dòng $I_4 = 2\\text{ A}$ và một nhánh chứa điện trở $R_3 = 3\\,\\Omega$. Công suất tỏa nhiệt trên điện trở $R_3$ bằng:',
      options: {
        A: '$108\\text{ W}$.',
        B: '$84\\text{ W}$.',
        C: '$18\\text{ W}$.',
        D: '$192\\text{ W}$.'
      },
      answer: 'A',
      bookKey: 'A',
      solution: '- Tìm cường độ hai dòng đi vào nút $M$ từ $P = I^2 R$:\n$$I_1 = \\sqrt{\\frac{P_1}{R_1}} = \\sqrt{\\frac{36}{4}} = 3\\text{ A}, \\qquad I_2 = \\sqrt{\\frac{P_2}{R_2}} = \\sqrt{\\frac{50}{2}} = 5\\text{ A}$$\n- Theo Kirchhoff 1 tại nút $M$: $I_1 + I_2 = I_3 + I_4 \\Rightarrow I_3 = 3 + 5 - 2 = 6\\text{ A}$.\n- Công suất tỏa nhiệt trên $R_3$: $P_3 = I_3^2 R_3 = 6^2\\cdot 3 = 108\\text{ W}$.',
      trapNote: 'Bẫy hay gặp: Công suất KHÔNG cộng đại số như dòng điện tại nút — phải giải ra $I_1, I_2$ trước rồi dùng KCL tìm $I_3$!'
    },
    {
      id: 'NC.24',
      baseId: '4.35',
      chapter: 4,
      section: 'Định luật Kirchhoff. Mạch nhiều nguồn',
      videoTime: '18:31',
      hardTag: 'Tôpô mạch Kirchhoff & Số phương trình độc lập',
      starred: true,
      figure: null,
      text: 'Một mạch điện phẳng có $4$ nút độc lập (mỗi nút có từ $3$ nhánh trở lên) và $6$ nhánh chứa phần tử điện có dòng chạy qua (sau khi đã loại bỏ nhánh chứa vôn kế lý tưởng $R_V = \\infty$). Để giải tìm đầy đủ $6$ ẩn dòng điện nhánh bằng hệ định luật Kirchhoff, cần viết bao nhiêu phương trình **độc lập** theo Kirchhoff 1 (nút) và Kirchhoff 2 (vòng)?',
      options: {
        A: '$4$ phương trình Kirchhoff 1 và $2$ phương trình Kirchhoff 2.',
        B: '$3$ phương trình Kirchhoff 1 và $3$ phương trình Kirchhoff 2.',
        C: '$2$ phương trình Kirchhoff 1 và $4$ phương trình Kirchhoff 2.',
        D: '$4$ phương trình Kirchhoff 1 và $6$ phương trình Kirchhoff 2.'
      },
      answer: 'B',
      bookKey: 'B',
      solution: 'Với mạch liên thông có $N_{\\text{nút}} = 4$ nút độc lập và $N_{\\text{nhánh}} = 6$ nhánh:\n- Số phương trình Kirchhoff 1 độc lập: $N_{\\text{nút}} - 1 = 4 - 1 = 3$ phương trình.\n- Số phương trình Kirchhoff 2 độc lập: $N_{\\text{nhánh}} - (N_{\\text{nút}} - 1) = 6 - 3 = 3$ phương trình.\nTổng cộng vừa đủ $3 + 3 = 6$ phương trình độc lập cho $6$ ẩn dòng điện.',
      trapNote: 'Nâng cấp từ Câu 4.35 & Đề 1 Q23: Nhớ quy tắc $N_{\\text{nút}} - 1$ phương trình KCL — phương trình nút cuối cùng luôn là tổ hợp tuyến tính của các nút trước!'
    },
    {
      id: 'NC.25',
      baseId: '4.36',
      chapter: 4,
      section: 'Định luật Kirchhoff. Mạch nhiều nguồn',
      videoTime: '19:26',
      hardTag: 'Hệ 2 vòng Kirchhoff — 2 nguồn song song',
      starred: true,
      figure: 'NC.25',
      text: 'Hai nguồn điện $(E_1 = 15\\text{ V}, r_1 = 1\\,\\Omega)$ và $(E_2 = 9\\text{ V}, r_2 = 1\\,\\Omega)$ được mắc song song (hai cực dương nối chung tại nút $A$, hai cực âm nối chung tại nút $B$) rồi nối vào điện trở tải ngoài $R = 2\\,\\Omega$ đặt giữa $A$ và $B$. Vận dụng định luật Kirchhoff 1 và 2, xác định dòng điện $I_R$ qua tải $R$ và trạng thái hoạt động của nguồn $E_2$.',
      options: {
        A: '$I_R = 4{,}8\\text{ A}$; nguồn $E_2$ đóng vai trò **máy thu** (đang bị nạp dòng $0{,}6\\text{ A}$).',
        B: '$I_R = 4{,}8\\text{ A}$; nguồn $E_2$ đóng vai trò **nguồn phát** (phát dòng $0{,}6\\text{ A}$).',
        C: '$I_R = 6{,}0\\text{ A}$; nguồn $E_2$ không có dòng chạy qua.',
        D: '$I_R = 3{,}0\\text{ A}$; nguồn $E_2$ đóng vai trò máy thu.'
      },
      answer: 'A',
      bookKey: 'A',
      solution: 'Đặt $U_{AB} = I_R R$. Dòng chảy ra từ cực dương mỗi nguồn tới nút $A$ là $I_1 = \\frac{E_1 - U_{AB}}{r_1}$ và $I_2 = \\frac{E_2 - U_{AB}}{r_2}$.\nTheo Kirchhoff 1 tại nút $A$ ($I_1 + I_2 = I_R$):\n$$\\frac{15 - U_{AB}}{1} + \\frac{9 - U_{AB}}{1} = \\frac{U_{AB}}{2} \\Rightarrow 24 = 2{,}5\\,U_{AB} \\Rightarrow U_{AB} = 9{,}6\\text{ V}$$\n- Dòng qua tải: $I_R = \\frac{9{,}6}{2} = 4{,}8\\text{ A}$.\n- Dòng nhánh 2: $I_2 = \\frac{9 - 9{,}6}{1} = -0{,}6\\text{ A} < 0$ (chảy ngược từ $A$ vào cực dương của $E_2$) $\\Rightarrow$ nguồn $E_2$ đóng vai trò **máy thu** (bị nạp $0{,}6\\text{ A}$)!',
      trapNote: 'Bài toán 2 vòng kinh điển phân loại 9–10 điểm: khi $U_{AB} > E_2$, nguồn yếu $E_2$ bị nguồn mạnh $E_1$ nạp ngược lại!'
    },
    {
      id: 'NC.26',
      baseId: '4.37',
      chapter: 4,
      section: 'Định luật Kirchhoff. Mạch nhiều nguồn',
      videoTime: '20:13',
      hardTag: 'Kirchhoff 2 quy ước dấu IUH — 3 nhánh',
      starred: true,
      figure: 'NC.26',
      text: 'Xét một vòng kín $ABCA$ đi theo chiều kim đồng hồ gồm $3$ nhánh: (1) trên $AB$ gặp cực âm $(-)$ trước của nguồn $E_1 = 18\\text{ V}$ và điện trở $R_1 = 3\\,\\Omega$ có dòng $I_1 = 2\\text{ A}$ chạy theo chiều $A \\to B$; (2) trên $BC$ gặp cực dương $(+)$ trước của nguồn $E_2 = 3\\text{ V}$ và điện trở $R_2 = 3\\,\\Omega$ có dòng $I_2 = 1\\text{ A}$ chạy theo chiều $C \\to B$; (3) trên $CA$ chỉ có điện trở $R_3 = 4\\,\\Omega$ có dòng $I_3$ chạy theo chiều $C \\to A$. Theo định luật Kirchhoff 2, giá trị của $I_3$ bằng:',
      options: {
        A: '$1{,}5\\text{ A}$.',
        B: '$3{,}0\\text{ A}$.',
        C: '$4{,}5\\text{ A}$.',
        D: '$6{,}0\\text{ A}$.'
      },
      answer: 'B',
      bookKey: 'B',
      solution: 'Áp dụng quy ước dấu Kirchhoff 2 chuẩn IUH (Đề 4 Q21, Đề 5 Q2) theo chiều vòng $A \\to B \\to C \\to A$:\n- Nhánh $AB$: gặp cực $(-)$ của $E_1$ trước $\\Rightarrow -E_1$; đi cùng chiều $I_1 \\Rightarrow +I_1 R_1$.\n- Nhánh $BC$: gặp cực $(+)$ của $E_2$ trước $\\Rightarrow +E_2$; đi ngược chiều $I_2 \\Rightarrow -I_2 R_2$.\n- Nhánh $CA$: đi cùng chiều $I_3 \\Rightarrow +I_3 R_3$.\nPhương trình vòng kín:\n$$-E_1 + E_2 + I_1 R_1 - I_2 R_2 + I_3 R_3 = 0 \\Rightarrow -18 + 3 + 2\\cdot 3 - 1\\cdot 3 + 4 I_3 = 0 \\Rightarrow 4 I_3 = 12 \\Rightarrow I_3 = 3{,}0\\text{ A}$$',
      trapNote: 'Kiểm tra dấu thật kỹ: $I_2$ chạy từ $C \\to B$ ngược chiều đi $B \\to C$ nên mang dấu TRỪ ($-I_2 R_2$); cực $(-)$ gặp trước mang dấu $-E_1$.'
    },
    {
      id: 'NC.27',
      baseId: '4.62',
      chapter: 4,
      section: 'Điện năng. Công suất điện',
      videoTime: '23:09',
      hardTag: '2 bóng đèn nối tiếp + Biến trở (Đề 716 Q11)',
      starred: true,
      figure: 'NC.27',
      text: 'Mắc nối tiếp hai bóng đèn $Đ_1\\,(12\\text{ V} - 6\\text{ W})$, $Đ_2\\,(6\\text{ V} - 3\\text{ W})$ và một biến trở $R_x$ vào nguồn điện có suất điện động $E = 24\\text{ V}$, điện trở trong $r = 2\\,\\Omega$. Cần điều chỉnh $R_x$ bằng bao nhiêu để **cả hai bóng đèn cùng sáng bình thường**?',
      options: {
        A: 'Không thể làm cả hai đèn cùng sáng bình thường vì hiệu điện thế định mức khác nhau.',
        B: '$R_x = 12\\,\\Omega$.',
        C: '$R_x = 10\\,\\Omega$.',
        D: '$R_x = 6\\,\\Omega$.'
      },
      answer: 'C',
      bookKey: 'C',
      solution: '- Thông số định mức từng đèn:\n$$I_{\\text{đm}1} = \\frac{6}{12} = 0{,}5\\text{ A},\\; R_1 = \\frac{12^2}{6} = 24\\,\\Omega; \\qquad I_{\\text{đm}2} = \\frac{3}{6} = 0{,}5\\text{ A},\\; R_2 = \\frac{6^2}{3} = 12\\,\\Omega$$\n- Vì $I_{\\text{đm}1} = I_{\\text{đm}2} = 0{,}5\\text{ A}$ nên hai đèn mắc nối tiếp HOÀN TOÀN CÓ THỂ sáng bình thường đồng thời!\n- Định luật Ohm toàn mạch:\n$$I = \\frac{E}{R_1 + R_2 + R_x + r} = 0{,}5 \\Rightarrow 24 + 12 + R_x + 2 = \\frac{24}{0{,}5} = 48 \\Rightarrow R_x = 10\\,\\Omega$$',
      trapNote: 'Bẫy cực hay: Hai đèn nối tiếp chỉ cần CÙNG dòng định mức $I_{\\text{đm}}$ là sáng bình thường được (không cần cùng $U_{\\text{đm}}$!), và nhớ trừ nội trở $r = 2\\,\\Omega$!'
    },
    {
      id: 'NC.28',
      baseId: '4.67',
      chapter: 4,
      section: 'Điện năng. Công suất điện',
      videoTime: '25:18',
      hardTag: 'Bài toán công tơ điện 30 ngày (Đề 716 Q17)',
      starred: true,
      figure: null,
      text: 'Một hộ gia đình sử dụng mạng điện $220\\text{ V}$ trong $30$ ngày có công tơ điện tăng thêm đúng $189\\text{ kWh}$ (số điện). Gia đình chỉ dùng $4$ bóng đèn $25\\text{ W}$ (bật $6\\text{ giờ/ngày}$), $2$ quạt điện $75\\text{ W}$ (bật $8\\text{ giờ/ngày}$) và $1$ bếp điện công suất $1500\\text{ W}$ hoạt động đều ở hiệu điện thế định mức. Hỏi trung bình mỗi ngày gia đình bật bếp điện bao lâu?',
      options: {
        A: '$2{,}5\\text{ giờ/ngày}$.',
        B: '$3{,}0\\text{ giờ/ngày}$.',
        C: '$3{,}6\\text{ giờ/ngày}$.',
        D: '$4{,}5\\text{ giờ/ngày}$.'
      },
      answer: 'B',
      bookKey: 'B',
      solution: '- Điện năng $4$ bóng đèn trong $30$ ngày: $A_{\\text{đèn}} = 4\\cdot 0{,}025\\text{ kW}\\cdot 6\\cdot 30 = 18\\text{ kWh}$.\n- Điện năng $2$ quạt trong $30$ ngày: $A_{\\text{quạt}} = 2\\cdot 0{,}075\\text{ kW}\\cdot 8\\cdot 30 = 36\\text{ kWh}$.\n- Điện năng bếp điện trong $30$ ngày: $A_{\\text{bếp}} = 189 - (18 + 36) = 135\\text{ kWh}$, tương ứng $4{,}5\\text{ kWh/ngày}$.\n- Thời gian bật bếp mỗi ngày:\n$$t = \\frac{4{,}5\\text{ kWh}}{1{,}5\\text{ kW}} = 3{,}0\\text{ giờ/ngày}$$',
      trapNote: 'Dạng tủ từ Đề 716 Q17 + Đề 2 Q6: luôn đổi W $\\to$ kW (chia $1000$) trước khi nhân số giờ và số ngày!'
    },

    // ================= CHƯƠNG V: TRƯỜNG TĨNH TỪ (12 CÂU — NC.29 ĐẾN NC.40) =================
    {
      id: 'NC.29',
      baseId: '5.16',
      chapter: 5,
      section: 'Từ trường dòng điện. Chồng chất từ trường',
      videoTime: '03:25',
      hardTag: 'Đoạn hữu hạn góc nhọn 30°–60° + Dây vô hạn',
      starred: true,
      figure: 'NC.29',
      text: 'Trong không khí, một đoạn dây thẳng hữu hạn $AB$ mang dòng điện $I_1 = 10\\text{ A}$ gây từ trường tại điểm $M$ cách đường thẳng $AB$ đoạn $h_1 = 5\\text{ cm}$; hình vẽ cho thấy hai góc **nhọn** hợp bởi $MA, MB$ với đoạn $AB$ lần lượt là $30^\\circ$ và $60^\\circ$ (hình chiếu $H$ của $M$ nằm bên trong đoạn $AB$). Một dây thẳng rất dài thứ hai mang dòng $I_2 = 8\\text{ A}$ cách $M$ đoạn $h_2 = 8\\text{ cm}$ tạo tại $M$ vectơ cảm ứng từ **ngược chiều** với $\\vec{B}_1$. Cảm ứng từ tổng hợp tại $M$ có độ lớn gần nhất với:',
      options: {
        A: '$47{,}3\\,\\mu\\text{T}$.',
        B: '$12{,}7\\,\\mu\\text{T}$.',
        C: '$7{,}32\\,\\mu\\text{T}$.',
        D: '$27{,}3\\,\\mu\\text{T}$.'
      },
      answer: 'C',
      bookKey: 'C',
      solution: '- Với đoạn dây hữu hạn có $H$ nằm trong $AB$ và hai góc nhọn $30^\\circ, 60^\\circ$, góc thứ hai trong công thức Biot–Savart là góc bù $\\theta_2 = 180^\\circ - 60^\\circ = 120^\\circ$:\n$$B_1 = \\frac{\\mu_0 I_1}{4\\pi h_1}(\\cos 30^\\circ - \\cos 120^\\circ) = \\frac{10^{-7}\\cdot 10}{0{,}05}\\left(\\frac{\\sqrt{3}}{2} + \\frac{1}{2}\\right) \\approx 27{,}32\\,\\mu\\text{T}$$\n- Dây thẳng dài vô hạn $I_2$:\n$$B_2 = \\frac{\\mu_0 I_2}{2\\pi h_2} = \\frac{2\\cdot 10^{-7}\\cdot 8}{0{,}08} = 20{,}0\\,\\mu\\text{T}$$\n- Vì $\\vec{B}_1$ và $\\vec{B}_2$ ngược chiều: $B_M = |B_1 - B_2| = |27{,}32 - 20{,}0| = 7{,}32\\,\\mu\\text{T}$.',
      trapNote: 'Hợp nhất bẫy Đề 3 Q8 (đổi góc nhọn $60^\\circ \\to 120^\\circ$, ai bấm $\\cos 30^\\circ - \\cos 60^\\circ$ sẽ ra bẫy B = $12{,}7\\,\\mu\\text{T}$!) với chồng chất từ trường Câu 5.16!'
    },
    {
      id: 'NC.30',
      baseId: '5.17',
      chapter: 5,
      section: 'Từ trường dòng điện. Chồng chất từ trường',
      videoTime: '05:43',
      hardTag: 'Khung tam giác đều cạnh a (Nâng cấp 5.17)',
      starred: true,
      figure: 'NC.30',
      text: 'Một dây dẫn mảnh mang dòng điện không đổi $I$ được uốn thành khung hình **tam giác đều cạnh $a$**, đặt trong môi trường có độ từ thẩm $\\mu$. Biểu thức tính độ lớn cảm ứng từ $B_O$ tại tâm $O$ (trọng tâm) của khung tam giác đều là:',
      options: {
        A: '$B_O = \\frac{2\\sqrt{2}\\,\\mu\\mu_0 I}{\\pi a}$.',
        B: '$B_O = \\frac{9\\,\\mu\\mu_0 I}{2\\pi a}$.',
        C: '$B_O = \\frac{3\\sqrt{3}\\,\\mu\\mu_0 I}{2\\pi a}$.',
        D: '$B_O = \\frac{3\\,\\mu\\mu_0 I}{2\\pi a}$.'
      },
      answer: 'B',
      bookKey: 'B',
      solution: '- Khoảng cách từ trọng tâm $O$ đến mỗi cạnh tam giác đều cạnh $a$: $h = \\frac{1}{3}\\cdot\\frac{a\\sqrt{3}}{2} = \\frac{a\\sqrt{3}}{6}$.\n- Hai góc tạo bởi đoạn dây với tia nối tới $O$: $\\theta_1 = 30^\\circ, \\theta_2 = 150^\\circ \\Rightarrow \\cos 30^\\circ - \\cos 150^\\circ = \\sqrt{3}$.\n- Ba cạnh tạo $3$ vectơ cảm ứng từ cùng chiều tại $O$:\n$$B_O = 3\\cdot \\frac{\\mu\\mu_0 I}{4\\pi(a\\sqrt{3}/6)}\\cdot\\sqrt{3} = \\frac{3\\cdot 6\\,\\mu\\mu_0 I}{4\\pi a} = \\frac{9\\,\\mu\\mu_0 I}{2\\pi a}$$',
      trapNote: 'Nâng cấp trực tiếp Câu 5.17 (khung vuông cho $\\frac{2\\sqrt{2}\\mu\\mu_0 I}{\\pi a}$ ở A): tam giác đều phải tính đúng $h = a\\sqrt{3}/6$ và $\\theta_1=30^\\circ, \\theta_2=150^\\circ$.'
    },
    {
      id: 'NC.31',
      baseId: '5.35',
      chapter: 5,
      section: 'Từ trường dòng điện. Chồng chất từ trường',
      videoTime: '08:17',
      hardTag: '4 dòng tại 4 đỉnh vuông — 2 ra 2 vào (Phản bẫy 5.35)',
      starred: true,
      figure: 'NC.31',
      text: 'Bốn dây dẫn thẳng dài vô hạn đặt song song vuông góc mặt phẳng hình vẽ tại bốn đỉnh $A, B, C, D$ (theo thứ tự cùng chiều kim đồng hồ) của một hình vuông cạnh $a = 20\\text{ cm}$ trong không khí, mang cùng dòng điện $I = 10\\text{ A}$. Biết hai dòng trên ($A, B$) hướng **ra** ($\\odot$), còn hai dòng dưới ($C, D$) hướng **vào** ($\\otimes$). Cường độ từ trường tổng hợp $H_O$ tại tâm $O$ của hình vuông bằng:',
      options: {
        A: '$0\\text{ A/m}$.',
        B: '$15{,}9\\text{ A/m}$.',
        C: '$22{,}5\\text{ A/m}$.',
        D: '$31{,}8\\text{ A/m}$.'
      },
      answer: 'D',
      bookKey: 'D',
      solution: '- Khoảng cách từ tâm $O$ tới mỗi đỉnh: $r = \\frac{a}{\\sqrt{2}} \\Rightarrow H_1 = \\frac{I}{2\\pi r} = \\frac{\\sqrt{2}\\,I}{2\\pi a}$.\n- Khác với Câu 5.35, ở đây hai cặp đỉnh đối diện $(A, C)$ và $(B, D)$ mang dòng **NGƯỢC CHIỀU** nhau nên mỗi cặp cộng cùng chiều tạo thành $2H_1$ dọc theo hai đường chéo vuông góc nhau!\n- Tổng hợp hai vectơ vuông góc có cùng độ lớn $2H_1$:\n$$H_O = \\sqrt{(2H_1)^2 + (2H_1)^2} = 2\\sqrt{2}\\,H_1 = \\frac{2I}{\\pi a} = \\frac{2\\cdot 10}{\\pi\\cdot 0{,}20} = \\frac{100}{\\pi} \\approx 31{,}8\\text{ A/m}$$',
      trapNote: 'Phản bẫy trực tiếp Câu 5.35 & Đề 2 Q18: Đừng thấy 4 đỉnh hình vuông là khoanh $0$! Chỉ triệt tiêu khi từng cặp đỉnh ĐỐI DIỆN cùng chiều nhau.'
    },
    {
      id: 'NC.32',
      baseId: '5.30',
      chapter: 5,
      section: 'Từ trường dòng điện. Chồng chất từ trường',
      videoTime: '09:40',
      hardTag: '2 cung bán khuyên đồng tâm (Đề 716 Q18)',
      starred: true,
      figure: 'NC.32',
      text: 'Một mạch kín trong không khí mang dòng điện $I = 10\\text{ A}$ gồm hai nửa đường tròn đồng tâm $O$ (góc ở tâm $180^\\circ$) có bán kính $R_1 = 5\\text{ cm}$ và $R_2 = 10\\text{ cm}$, được khép kín bằng hai đoạn dây thẳng nằm dọc theo đường kính đi qua tâm $O$ (dòng chạy ngược chiều kim đồng hồ trên cung nhỏ $R_1$ và cùng chiều kim đồng hồ trên cung lớn $R_2$). Cường độ từ trường $H_O$ tại tâm $O$ bằng:',
      options: {
        A: '$25\\text{ A/m}$.',
        B: '$50\\text{ A/m}$.',
        C: '$75\\text{ A/m}$.',
        D: '$150\\text{ A/m}$.'
      },
      answer: 'A',
      bookKey: 'A',
      solution: '- Hai đoạn thẳng nối hai cung đều có đường kéo dài đi qua tâm $O \\Rightarrow H_{\\text{thẳng}} = 0$.\n- Hai nửa vòng tròn ($\\frac{1}{2}$ vòng) có dòng ngược chiều nhau nên $\\vec{H}_1$ và $\\vec{H}_2$ ngược chiều:\n$$H_O = \\frac{1}{2}\\cdot\\frac{I}{2R_1} - \\frac{1}{2}\\cdot\\frac{I}{2R_2} = \\frac{10}{4}\\left(\\frac{1}{0{,}05} - \\frac{1}{0{,}10}\\right) = 2{,}5\\cdot(20 - 10) = 25\\text{ A/m}$$',
      trapNote: 'Chuẩn dạng Đề 716 Q18 + Đề 1 Q8: Quên hệ số $1/2$ của nửa vòng tròn sẽ ra $50\\text{ A/m}$ (B); cộng nhầm hai cung sẽ ra $75\\text{ A/m}$ (C)!'
    },
    {
      id: 'NC.33',
      baseId: '5.39',
      chapter: 5,
      section: 'Từ thông. Định lý Gauss từ trường',
      videoTime: '11:58',
      hardTag: 'Quay khung N vòng + Bẫy góc mặt phẳng β',
      starred: true,
      figure: 'NC.33',
      text: 'Một khung dây phẳng gồm $N = 200$ vòng, kích thước $10\\text{ cm} \\times 20\\text{ cm}$, đặt trong từ trường đều $B = 0{,}25\\text{ T}$. Ban đầu mặt phẳng khung dây đặt **song song** với các đường sức từ. Sau đó quay khung đến vị trí mà **mặt phẳng khung dây** hợp với các đường sức từ một góc $\\beta = 30^\\circ$. Độ lớn độ biến thiên từ thông $|\\Delta\\Phi_m|$ gửi qua khung dây là:',
      options: {
        A: '$0{,}866\\text{ Wb}$.',
        B: '$0{,}50\\text{ Wb}$.',
        C: '$2{,}5\\cdot 10^{-3}\\text{ Wb}$.',
        D: '$1{,}00\\text{ Wb}$.'
      },
      answer: 'B',
      bookKey: 'B',
      solution: '- Diện tích $1$ vòng: $S = 0{,}10\\cdot 0{,}20 = 0{,}02\\text{ m}^2$.\n- Ban đầu mặt phẳng khung song song $\\vec{B}$ ($\\alpha_1 = 90^\\circ$) $\\Rightarrow \\Phi_1 = 0$.\n- Lúc sau mặt phẳng khung hợp với $\\vec{B}$ góc $\\beta = 30^\\circ \\Rightarrow$ góc hợp bởi pháp tuyến $\\vec{n}$ và $\\vec{B}$ là $\\alpha_2 = 90^\\circ - 30^\\circ = 60^\\circ$:\n$$|\\Delta\\Phi_m| = N B S \\cos 60^\\circ = 200\\cdot 0{,}25\\cdot 0{,}02\\cdot 0{,}5 = 0{,}50\\text{ Wb}$$',
      trapNote: 'Bẫy 3 tầng: (1) Quên đổi góc mặt phẳng $30^\\circ \\to \\alpha = 60^\\circ$ sẽ ra $0{,}866\\text{ Wb}$ (A); (2) Quên nhân $N = 200$ vòng sẽ ra $2{,}5\\cdot 10^{-3}\\text{ Wb}$ (C)!'
    },
    {
      id: 'NC.34',
      baseId: '5.40',
      chapter: 5,
      section: 'Từ thông. Định lý Gauss từ trường',
      videoTime: '12:25',
      hardTag: 'Đổi H → B (lõi μ = 250) & Đơn vị Wb',
      starred: true,
      figure: null,
      text: 'Một cuộn dây phẳng gồm $N = 500$ vòng có tiết diện $S = 40\\text{ cm}^2$ đặt vuông góc với các đường sức của một từ trường đều trong môi trường có độ từ thẩm $\\mu = 250$. Biết cường độ từ trường là $H = 2000\\text{ A/m}$ và $\\mu_0 = 4\\pi\\cdot 10^{-7}\\text{ T}\\cdot\\text{m/A}$. Từ thông gửi qua cuộn dây gần nhất với giá trị nào?',
      options: {
        A: '$4000\\text{ Wb}$.',
        B: '$5{,}03\\cdot 10^{-3}\\text{ Wb}$.',
        C: '$1{,}26\\text{ Wb}$.',
        D: '$1{,}26\\cdot 10^4\\text{ Wb}$.'
      },
      answer: 'C',
      bookKey: 'C',
      solution: '- Đổi từ cường độ từ trường $H$ sang cảm ứng từ $B$ (lưu ý có độ từ thẩm $\\mu = 250$):\n$$B = \\mu\\mu_0 H = 250\\cdot 4\\pi\\cdot 10^{-7}\\cdot 2000 = 0{,}2\\pi \\approx 0{,}6283\\text{ T}$$\n- Đổi diện tích: $S = 40\\text{ cm}^2 = 40\\cdot 10^{-4}\\text{ m}^2 = 4\\cdot 10^{-3}\\text{ m}^2$.\n- Từ thông qua $N = 500$ vòng (vuông góc $\\vec{B} \\Rightarrow \\alpha = 0^\\circ$):\n$$\\Phi_m = N B S = 500\\cdot 0{,}6283\\cdot 4\\cdot 10^{-3} \\approx 1{,}26\\text{ Wb}$$',
      trapNote: 'Bẫy Đề 3 Q11 + Đề 5 Q1: Thay thẳng $H$ vào chỗ $B$ ra A ($4000\\text{ Wb}$); quên $\\mu = 250$ ra B; quên đổi $\\text{cm}^2 \\to 10^{-4}\\text{ m}^2$ ra D!'
    },
    {
      id: 'NC.35',
      baseId: '5.43',
      chapter: 5,
      section: 'Từ thông. Định lý Gauss từ trường',
      videoTime: '12:45',
      hardTag: 'Tổng hợp Từ thông & Mômen quay khung dây',
      starred: true,
      figure: null,
      text: 'Một khung dây cứng mang dòng điện không đổi $I$ được đặt trong từ trường đều $\\vec{B}$. Nhận xét nào sau đây là **ĐÚNG** về đồng thời từ thông $\\Phi_m$ và mômen lực từ $M$ tác dụng lên khung?',
      options: {
        A: 'Khi mặt phẳng khung vuông góc $\\vec{B}$, từ thông $|\\Phi_m|$ đạt cực đại và mômen lực từ làm khung quay mạnh nhất.',
        B: 'Khi mặt phẳng khung song song $\\vec{B}$, từ thông $\\Phi_m = 0$ nhưng mômen lực từ $M$ đạt cực đại làm khung quay.',
        C: 'Khi khung chuyển động tịnh tiến nhanh dần đều trong từ trường đều, từ thông $\\Phi_m$ tăng dần theo tốc độ.',
        D: 'Khi mặt phẳng khung vuông góc $\\vec{B}$, lực từ tác dụng lên từng cạnh khung đều bằng không.'
      },
      answer: 'B',
      bookKey: 'B',
      solution: '- Mặt phẳng khung **song song** $\\vec{B}$ ($\\alpha = 90^\\circ$): $\\Phi_m = NBS\\cos 90^\\circ = 0$, nhưng mômen ngẫu lực từ $M = NIBS\\sin 90^\\circ = M_{\\max}$ làm khung **quay** $\\Rightarrow$ **B đúng**.\n- Khi mặt phẳng khung **vuông góc** $\\vec{B}$ ($\\alpha = 0^\\circ$): $|\\Phi_m| = \\Phi_{\\max}$ nhưng $M = 0$ (khung KHÔNG quay, các cạnh vẫn chịu lực từ nằm trong mặt phẳng khung kéo dãn/nén) $\\Rightarrow$ A, D sai.\n- Tịnh tiến trong từ trường đều giữ nguyên $B, S, \\alpha$ nên $\\Phi_m$ không đổi $\\Rightarrow$ C sai.',
      trapNote: 'Hợp nhất Câu 5.43 + Đề 3 Q22 + Đề 4 Q8: $\\Phi_m \\propto \\cos\\alpha$ còn $M \\propto \\sin\\alpha$ — hai đại lượng này vuông pha nhau!'
    },
    {
      id: 'NC.36',
      baseId: '5.47',
      chapter: 5,
      section: 'Từ thông. Định lý Gauss từ trường',
      videoTime: '14:15',
      hardTag: 'Giải ngược Solenoid lõi μ = 400 (Đề 1 Q7)',
      starred: true,
      figure: 'NC.36',
      text: 'Một ống dây solenoid rất dài có chiều dài $\\ell = 50\\text{ cm}$, quấn đều $N = 1000$ vòng quanh lõi sắt từ có độ từ thẩm $\\mu = 400$ và bán kính lõi $r = 4\\text{ cm}$. Một mặt đĩa tròn đồng trục có bán kính $R = 10\\text{ cm}$ ($R > r$) đặt vuông góc với trục ống dây hứng được từ thông $\\Phi_m = 2{,}53\\text{ mWb}$. Lấy $\\mu_0 = 4\\pi\\cdot 10^{-7}\\text{ T}\\cdot\\text{m/A}$. Cường độ dòng điện $I$ chạy trong ống dây gần nhất với:',
      options: {
        A: '$0{,}08\\text{ A}$.',
        B: '$0{,}50\\text{ A}$.',
        C: '$2{,}00\\text{ A}$.',
        D: '$200\\text{ A}$.'
      },
      answer: 'B',
      bookKey: 'B',
      solution: '- Ngoài lòng solenoid dài $B = 0$, nên từ thông chỉ đi qua tiết diện lõi $S_{\\text{lõi}} = \\pi r^2$ (KHÔNG dùng $\\pi R^2$!):\n$$\\Phi_m = B\\cdot\\pi r^2 = \\mu\\mu_0\\frac{N}{\\ell}I\\cdot\\pi r^2$$\n- Rút $I$:\n$$I = \\frac{\\Phi_m}{\\mu\\mu_0\\frac{N}{\\ell}\\pi r^2} = \\frac{2{,}53\\cdot 10^{-3}}{400\\cdot 4\\pi\\cdot 10^{-7}\\cdot \\frac{1000}{0{,}50}\\cdot \\pi\\cdot (0{,}04)^2} \\approx 0{,}50\\text{ A}$$',
      trapNote: 'Nâng cấp Câu 5.47 + Đề 1 Q7 + Đề 2 Q21: Thay nhầm $R = 10\\text{ cm}$ thay cho $r = 4\\text{ cm}$ sẽ dính bẫy A ($0{,}08\\text{ A}$); quên lõi $\\mu = 400$ sẽ dính bẫy D ($200\\text{ A}$)!'
    },
    {
      id: 'NC.37',
      baseId: '5.41',
      chapter: 5,
      section: 'Từ thông. Định lý Gauss từ trường',
      videoTime: '16:44',
      hardTag: 'Dùng Gauss từ trường tính mặt cong bán cầu (Đề 2 Q13)',
      starred: true,
      figure: 'NC.37',
      text: 'Một bán cầu kín bán kính $R = 10\\text{ cm}$ (gồm mặt đáy tròn phẳng $S_1$ và chỏm mặt cong bán cầu $S_2$) đặt trong từ trường đều $B = 0{,}4\\text{ T}$. Các đường sức từ hướng vào mặt đáy $S_1$ và hợp với pháp tuyến đi vào của $S_1$ một góc $\\alpha = 60^\\circ$. Vận dụng định lý Gauss đối với từ trường, hãy xác định từ thông $\\Phi_{m2}$ gửi ra ngoài qua **mặt cong bán cầu $S_2$**.',
      options: {
        A: '$0\\text{ mWb}$.',
        B: '$-6{,}28\\text{ mWb}$.',
        C: '$+10{,}9\\text{ mWb}$.',
        D: '$+6{,}28\\text{ mWb}$.'
      },
      answer: 'D',
      bookKey: 'D',
      solution: '- Mặt đáy phẳng $S_1$ có pháp tuyến hướng ra ngoài hợp với $\\vec{B}$ góc $180^\\circ - 60^\\circ = 120^\\circ$:\n$$\\Phi_{m1} = B\\cdot\\pi R^2\\cos 120^\\circ = -0{,}4\\cdot\\pi(0{,}10)^2\\cdot 0{,}5 = -6{,}28\\cdot 10^{-3}\\text{ Wb} = -6{,}28\\text{ mWb}$$\n- Theo định lý Gauss cho toàn bộ mặt kín ($S_1$ và $S_2$): $\\Phi_{m1} + \\Phi_{m2} = 0$.\n- Suy ra từ thông qua mặt cong $S_2$: $\\Phi_{m2} = -\\Phi_{m1} = +6{,}28\\text{ mWb}$.',
      trapNote: 'Ứng dụng siêu hay của Câu 5.41 + Đề 2 Q13: Tuyệt đối KHÔNG lấy diện tích mặt cong $2\\pi R^2$ nhân $B$, mà tính mặt phẳng $S_1$ rồi đổi dấu qua Gauss!'
    },
    {
      id: 'NC.38',
      baseId: '5.42',
      chapter: 5,
      section: 'Lực từ. Lực Lorentz. Mômen lực từ',
      videoTime: '17:15',
      hardTag: 'Bẫy bản chất Từ trường xoáy & Lực Lorentz',
      starred: true,
      figure: null,
      text: 'Xét các phát biểu về từ trường tĩnh và chuyển động của hạt mang điện trong từ trường (bỏ qua trọng lực). Chọn phát biểu **ĐÚNG** duy nhất:',
      options: {
        A: 'Một hạt mang điện chuyển động trong từ trường đều luôn có vectơ động lượng không đổi.',
        B: 'Bắn đồng thời một electron và một proton vuông góc với từ trường đều với cùng tốc độ đầu thì chúng có cùng bán kính quỹ đạo.',
        C: 'Đường cảm ứng từ luôn là các đường cong khép kín (không tồn tại từ tích tự do); khi hai hạt alpha bay vuông góc vào từ trường đều với tốc độ khác nhau, chu kỳ quay của chúng bằng nhau.',
        D: 'Không gian xung quanh một điện tích chuyển động thẳng đều chỉ tồn tại điện trường mà không có từ trường.'
      },
      answer: 'C',
      bookKey: 'C',
      solution: '- **C đúng:** Từ trường là trường xoáy (đường sức khép kín, không có đơn cực từ); và chu kỳ quỹ đạo tròn $T = \\frac{2\\pi m}{|q|B}$ độc lập với tốc độ $v$ nên 2 hạt alpha cùng $m, q$ luôn có cùng chu kỳ $T$.\n- **A sai:** Chỉ **độ lớn** động lượng $p = mv$ không đổi; vectơ $\\vec{p}$ đổi hướng liên tục.\n- **B sai:** $r = \\frac{mv}{|q|B}$, vì $m_p \\gg m_e$ nên $r_p > r_e$.\n- **D sai:** Điện tích chuyển động tạo ra CẢ điện trường VÀ từ trường (Đề 2 Q22).',
      trapNote: 'Hợp nhất 4 bẫy lý thuyết hay mất điểm nhất trong Radar 15 Bẫy IUH (Đề 1 Q10, Đề 2 Q22, Đề 2 Q23, Câu 5.42)!'
    },
    {
      id: 'NC.39',
      baseId: '5.51',
      chapter: 5,
      section: 'Lực từ. Lực Lorentz. Mômen lực từ',
      videoTime: '17:52',
      hardTag: 'Lorentz bay xiên 30° + Đổi H→B + Xoắn lò xo',
      starred: true,
      figure: 'NC.39',
      text: 'Bắn một electron ($m_e = 9{,}1\\cdot 10^{-31}\\text{ kg}, |q_e| = 1{,}6\\cdot 10^{-19}\\text{ C}$) với tốc độ $v = 4\\cdot 10^6\\text{ m/s}$ vào từ trường đều trong không khí có cường độ $H = 79{,}6\\text{ A/m}$ sao cho vectơ vận tốc hợp với đường sức từ một góc $\\alpha = 30^\\circ$. Quỹ đạo chuyển động của electron và bán kính vòng xoắn lần lượt là:',
      options: {
        A: 'Đường xoắn lò xo; bán kính $r = 11{,}4\\text{ cm}$.',
        B: 'Đường xoắn ốc; bán kính $r = 11{,}4\\text{ cm}$.',
        C: 'Đường xoắn lò xo; bán kính $r = 22{,}8\\text{ cm}$.',
        D: 'Đường xoắn lò xo; bán kính $r = 19{,}7\\text{ cm}$.'
      },
      answer: 'A',
      bookKey: 'A',
      solution: '- Khi $0^\\circ < \\alpha < 90^\\circ$, quỹ đạo là đường **xoắn lò xo** (helix — TUYỆT ĐỐI không chọn "xoắn ốc"!).\n- Đổi từ $H$ sang $B$: $B = \\mu_0 H = 4\\pi\\cdot 10^{-7}\\cdot 79{,}6 \\approx 1{,}00\\cdot 10^{-4}\\text{ T}$.\n- Bán kính vòng xoắn chỉ phụ thuộc thành phần vận tốc vuông góc $v_\\perp = v\\sin 30^\\circ$:\n$$r = \\frac{m_e v\\sin 30^\\circ}{|q_e|B} = \\frac{9{,}1\\cdot 10^{-31}\\cdot 4\\cdot 10^6\\cdot 0{,}5}{1{,}6\\cdot 10^{-19}\\cdot 1{,}00\\cdot 10^{-4}} = 0{,}11375\\text{ m} \\approx 11{,}4\\text{ cm}$$',
      trapNote: 'Hợp nhất 3 bẫy kinh điển: (1) "xoắn lò xo" vs "xoắn ốc" (Bẫy #1); (2) đổi $B = \\mu_0 H$ (Đề 3 Q11); (3) thiếu $\\sin 30^\\circ$ ra $22{,}8\\text{ cm}$ (C) hoặc bấm nhầm $\\cos 30^\\circ$ ra $19{,}7\\text{ cm}$ (D)!'
    },
    {
      id: 'NC.40',
      baseId: '5.60',
      chapter: 5,
      section: 'Lực từ. Lực Lorentz. Mômen lực từ',
      videoTime: '18:24',
      hardTag: 'Giải ngược Động cơ — Đổi H→B & Bẫy góc β',
      starred: true,
      figure: 'NC.40',
      text: 'Một khung dây động cơ điện hình chữ nhật kích thước $20\\text{ cm} \\times 30\\text{ cm}$ gồm $N = 150$ vòng đặt trong không khí có từ trường đều với cường độ $H = 1{,}592\\cdot 10^5\\text{ A/m}$. Tại thời điểm **mặt phẳng khung dây** hợp với các đường sức từ một góc $\\beta = 60^\\circ$, để mômen lực từ tác dụng lên khung đạt $M = 3{,}6\\text{ N}\\cdot\\text{m}$ thì cường độ dòng điện $I$ chạy qua khung phải bằng bao nhiêu?',
      options: {
        A: '$2{,}31\\text{ A}$.',
        B: '$2{,}0\\text{ A}$.',
        C: '$4{,}0\\text{ A}$.',
        D: '$8{,}0\\text{ A}$.'
      },
      answer: 'C',
      bookKey: 'C',
      solution: '- Đổi cường độ từ trường sang cảm ứng từ: $B = \\mu_0 H = 4\\pi\\cdot 10^{-7}\\cdot 1{,}592\\cdot 10^5 \\approx 0{,}200\\text{ T}$.\n- Diện tích khung dây: $S = 0{,}20\\cdot 0{,}30 = 0{,}06\\text{ m}^2$.\n- Mặt phẳng khung hợp với $\\vec{B}$ góc $\\beta = 60^\\circ \\Rightarrow$ góc giữa pháp tuyến $\\vec{n}$ và $\\vec{B}$ là $\\alpha = 90^\\circ - 60^\\circ = 30^\\circ$ ($\\sin\\alpha = \\cos\\beta = 0{,}5$).\n- Từ công thức $M = N I B S \\sin 30^\\circ$, rút $I$:\n$$I = \\frac{M}{N B S \\sin 30^\\circ} = \\frac{3{,}6}{150\\cdot 0{,}200\\cdot 0{,}06\\cdot 0{,}5} = 4{,}0\\text{ A}$$',
      trapNote: 'Nâng cấp 3 bước từ Câu 5.60 + Đề 4 Q4 + Đề 5 Q23: bấm nhầm $\\sin 60^\\circ$ thay vì $\\sin 30^\\circ$ sẽ ra bẫy A ($2{,}31\\text{ A}$); quên góc ra B ($2{,}0\\text{ A}$)!'
    }
  ];

  window.SBT_CORE_HARD_MAP = Object.fromEntries(window.SBT_CORE_HARD_40.map(item => [item.id, item]));
})();
