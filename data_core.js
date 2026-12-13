/**
 * IUH Vật Lý Đại Cương — Kho 40 Câu Hỏi Trọng Tâm Trích Xuất Trực Tiếp Từ 3 Video Bài Giảng
 * Nguồn video gốc:
 *   1. bài tập chương 3_OPTIMIZED.mp4 (17:52 · 14 câu: 3.25–3.79)
 *   2. bài tập chương 4_OPTIMIZED.mp4 (26:43 · 14 câu: 4.1–4.67)
 *   3. Bài tập chương 5 (1)_OPTIMIZED.mp4 (21:43 · 12 câu: 5.16–5.60)
 */
(function () {
  'use strict';

  window.SBT_VIDEO_PACKS = [
    {
      chapter: 3,
      roman: 'III',
      title: 'Chương III: Trường Tĩnh Điện (14 câu trọng tâm)',
      file: 'bài tập chương 3_OPTIMIZED.mp4',
      duration: '17:52',
      count: 14,
      summary: 'Trọng tâm mục 3.2–3.4: Định lý Ostrogradsky–Gauss cho mặt kín/lập phương/cầu đồng tâm, phân biệt mật độ dài λ và mật độ mặt σ, Bài toán 6 điện thế khối cầu & chồng chất đối xứng hai vòng dây.',
      slideAlerts: [
        'Câu 3.43: Giảng viên đọc nhầm thành "Câu 3.45" và nói "6 cạnh" — thực tế chuẩn là Câu 3.43 và chia cho 6 mặt khối lập phương.',
        'Câu 3.40 (Hình 3.16): Hình vẽ SBT có đường sức đi VÀO ở cả 2 đáy nên chuẩn SBT là $-2E\\pi R^2$ (C); trên video giảng nhầm như điện trường đều ($0$).',
        'Câu 3.48 (Hình 3.20): Theo cân bằng tĩnh điện vật dẫn, vỏ cầu kim loại ($10–15\\text{ cm}$) cảm ứng $-Q$ ở mặt trong nên $\\Phi_C = 0 \\Rightarrow \\Phi_B > \\Phi_A > \\Phi_C$ (C); video bỏ qua hưởng ứng nên đọc thành D.'
      ]
    },
    {
      chapter: 4,
      roman: 'IV',
      title: 'Chương IV: Dòng Điện Không Đổi (14 câu trọng tâm)',
      file: 'bài tập chương 4_OPTIMIZED.mp4',
      duration: '26:43',
      count: 14,
      summary: 'Dung lượng pin/ắc quy & mật độ dòng, điện trở dây dẫn phụ thuộc ρ–ℓ–S, quy tắc xét dấu $U_{MN}$ nhiều nguồn, hai nguồn mắc xung đối (ampe kế / vôn kế), Kirchhoff 1–2 nút/vòng kín và công suất định mức.',
      slideAlerts: [
        'Câu 4.4: Lướt nhanh công thức $j = I/S_n$ trước phần 4.9 — chú ý đổi $1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$ (tức $450\\text{ A/cm}^2 = 4{,}5\\cdot 10^6\\text{ A/m}^2$).',
        'Câu 4.9: Trong video bỏ sót giả thiết $S_1 = 2S_2$ nên đặt sai $\\ell_2 - \\ell_1 = 20$ và để trống; giải đúng phải lấy $\\ell_1/\\ell_2 = 4/3 \\Rightarrow \\ell_1 = 80\\text{ m}, \\ell_2 = 60\\text{ m}$ (B).',
        'Câu 4.26 & 4.27: Câu 4.26 hỏi số chỉ ampe kế ($0{,}5\\text{ A}$, video lỡ đọc nhầm "vôn kế"); Câu 4.27 hỏi số chỉ vôn kế ($U_{MN} = 9\\text{ V}$, nhánh trên là $E_1 - I(R_1 + r_1)$).',
        'Câu 4.35 (Hình 4.12): Slide video gộp 2 điểm nối dây lý tưởng dưới đáy thành 1 nút C nên tính 3 nút (A, B, C); đáp án in cuối SBT gốc đếm 4 ngã ba nút chọn D (Bốn nút).'
      ]
    },
    {
      chapter: 5,
      roman: 'V',
      title: 'Chương V: Trường Tĩnh Từ (12 câu trọng tâm)',
      file: 'Bài tập chương 5 (1)_OPTIMIZED.mp4',
      duration: '21:43',
      count: 12,
      summary: 'Phân loại 4 dạng tính $\\vec{B}, \\vec{H}$ + 3 nhận xét giải nhanh, đối xứng 4 đỉnh hình vuông & dây uốn vòng tròn, từ thông Solenoid & Định lý Gauss từ trường, và mômen lực từ động cơ.',
      slideAlerts: [
        'Slide công thức tâm vòng tròn: in dư $S$ thành $H_O = I\\cdot S/(2R)$ — công thức đúng là $H_O = I/(2R)$.',
        'Slide Lực Lorentz: khung công thức chép nhầm $F = ILB\\sin(\\vec{I},\\vec{B})$ và công thức bước ốc thiếu hệ số lượng giác — chuẩn là $F_L = |q|vB\\sin\\alpha$, $R = \\frac{mv\\sin\\alpha}{|q|B}$, $h = \\frac{2\\pi mv\\cos\\alpha}{|q|B}$.',
        'Câu 5.16: Giảng viên đọc nhầm $h_2 = 0{,}05\\text{ m}$ ($BM = 5\\text{ cm}$) — khoảng cách đúng từ $M$ đến dây $I_2$ là $h_2 = 10\\text{ cm} = 0{,}10\\text{ m} \\Rightarrow B_M = 4{,}0\\cdot 10^{-5}\\text{ T}$ (C).',
        'Câu 5.30: Đề ghi Hình 5.10 nhưng video giải chi tiết cả 2 hình: Hình 5.11 (ngược chiều) ra $170\\text{ A/m}$ đâm vào, Hình 5.10 (cùng chiều) ra $330\\text{ A/m}$ đâm ra.',
        'Câu 5.60: Đề định nghĩa $\\alpha$ là góc với MẶT PHẲNG KHUNG DÂY nên phải đổi sang góc pháp tuyến $90^\\circ - \\alpha$ trước khi thay vào $\\sin$, kích thước khung là $20\\times 40\\text{ cm}$.'
      ]
    }
  ];

  window.SBT_CORE_VIDEO_LIST = [
    // ===== CHƯƠNG III (14 CÂU — bài tập chương 3_OPTIMIZED.mp4) =====
    {
      id: '3.25',
      chapter: 3,
      order: 1,
      time: '01:26',
      topic: 'Định lý O-G tìm mặt kín Φ_E = 0',
      keyFormula: '$\\Phi_E = \\frac{\\sum Q_{\\text{trong}(S)}}{\\varepsilon_0} = 0$',
      videoNote: 'Kiểm tra đủ cả 2 trường hợp $\\Phi_E = 0$: mặt kín trống không chứa điện tích ($S_4$) VÀ mặt kín chứa điện tích trái dấu có tổng đại số triệt tiêu ($S_2$ chứa $+Q$ và $-Q$).'
    },
    {
      id: '3.26',
      chapter: 3,
      order: 2,
      time: '02:52',
      topic: 'Tính tổng đại số điện tích trong Định lý O-G',
      keyFormula: '$\\Phi_1 = \\frac{+Q - 2Q}{\\varepsilon_0} = -\\frac{Q}{\\varepsilon_0}$',
      videoNote: 'Cộng đại số CÓ XÉT DẤU các điện tích bên trong $(S_1)$: $(+Q) + (-2Q) = -Q$ (tuyệt đối không cộng độ lớn thành $+3Q$).'
    },
    {
      id: '3.30',
      chapter: 3,
      order: 3,
      time: '03:17',
      topic: 'Độ lớn điện thông tỉ lệ thuận điện tích q',
      keyFormula: '$\\Phi_E = \\frac{q}{\\varepsilon_0} \\propto q$',
      videoNote: 'Khi tăng điện tích bao kín lên 3 lần ($q \\to 3q$), điện thông $\\Phi_E$ cũng tăng lên 3 lần.'
    },
    {
      id: '3.31',
      chapter: 3,
      order: 4,
      time: '03:54',
      topic: 'Tính bất biến theo bán kính mặt cầu Gauss',
      keyFormula: '$\\Phi_E = \\frac{q}{\\varepsilon_0}$ (độc lập $R$)',
      videoNote: 'Bẫy phổ biến: giảm bán kính mặt cầu 2 lần làm $S$ giảm 4 lần nhưng $E$ tăng 4 lần, nên điện thông $\\Phi_E = q/\\varepsilon_0$ hoàn toàn không đổi.'
    },
    {
      id: '3.39',
      chapter: 3,
      order: 5,
      time: '04:37',
      topic: 'Xác định dấu điện tích từ chiều đường sức',
      keyFormula: 'Đường sức đi ra $\\Rightarrow \\Phi_E > 0 \\Rightarrow Q > 0$',
      videoNote: 'Quan sát Hình 3.15: các đường sức đều hướng ra khỏi mặt trụ $\\Rightarrow$ tổng điện tích bên trong phải dương ($Q > 0$).'
    },
    {
      id: '3.40',
      chapter: 3,
      order: 6,
      time: '05:12',
      topic: 'Điện thông qua mặt trụ Hình 3.16',
      keyFormula: '$\\Phi_E = \\Phi_{\\text{trái}} + \\Phi_{\\text{phải}} = -2E\\pi R^2$',
      videoNote: 'Lưu ý đối chiếu: Video giải nhầm như điện trường đều cho $0$, nhưng Hình 3.16 gốc in đường sức đi VÀO ở cả 2 đáy nên $\\Phi_E = -2E\\pi R^2$ (khớp SBT chọn C).'
    },
    {
      id: '3.43',
      chapter: 3,
      order: 7,
      time: '06:19',
      topic: 'Đối xứng 6 mặt khối lập phương (Hình 3.17)',
      keyFormula: '$\\Phi_{\\text{1 mặt}} = \\frac{\\Phi_{\\text{toàn phần}}}{6} = \\frac{Q - 6|q|}{6\\varepsilon_0}$',
      videoNote: 'Video đọc nhầm số thứ tự "Câu 3.45" và nói "6 cạnh" — hiểu chuẩn là chia đều tổng điện thông cho 6 mặt khối lập phương; không dùng dữ kiện cạnh $L$.'
    },
    {
      id: '3.48',
      chapter: 3,
      order: 8,
      time: '07:21',
      topic: 'Hệ cầu đồng tâm lõi điện môi + vỏ kim loại',
      keyFormula: '$q_B = Q,\\; q_A = 0{,}512Q,\\; q_C = Q + (-Q) = 0$',
      videoNote: 'Lưu ý quan trọng: Video bỏ qua hưởng ứng tĩnh điện trên vỏ kim loại nên chọn $\\Phi_B = \\Phi_C > \\Phi_A$ (D). Xét chuẩn Vật lý và đáp án SBT thì mặt $C$ nằm trong vỏ kim loại ($E=0$) nên $\\Phi_C = 0 \\Rightarrow \\Phi_B > \\Phi_A > \\Phi_C$ (C).'
    },
    {
      id: '3.51',
      chapter: 3,
      order: 9,
      time: '10:20',
      topic: 'Mật độ điện dài vòng dây tròn 1 chiều',
      keyFormula: '$\\lambda = \\frac{Q}{L} = \\frac{Q}{2\\pi R}$',
      videoNote: 'Vòng dây tròn mảnh là vật 1 chiều có chiều dài $L = 2\\pi R$ — tránh nhầm sang công thức diện tích đĩa $\\pi R^2$.'
    },
    {
      id: '3.56',
      chapter: 3,
      order: 10,
      time: '11:09',
      topic: 'Mật độ điện mặt tấm phẳng nửa đĩa tròn',
      keyFormula: '$Q = \\sigma\\cdot S = \\sigma\\cdot \\frac{\\pi R^2}{2}$',
      videoNote: 'Nửa đĩa tròn có diện tích $S = \\frac{1}{2}\\pi R^2$ (nhớ chia 2!) và đổi $\\text{cm} \\to 10^{-2}\\text{ m}$ để khớp đơn vị $\\mu\\text{C}$.'
    },
    {
      id: '3.60',
      chapter: 3,
      order: 11,
      time: '12:03',
      topic: 'Mật độ điện mặt của quả cầu rỗng',
      keyFormula: '$\\sigma = \\frac{Q}{S_{\\text{cầu}}} = \\frac{Q}{4\\pi R^2}$',
      videoNote: 'Phân biệt mặt cầu rỗng 2 chiều $S = 4\\pi R^2$ với diện tích hình tròn $\\pi R^2$ (SBT gõ nhầm chữ "khối").'
    },
    {
      id: '3.68',
      chapter: 3,
      order: 12,
      time: '12:53',
      topic: 'Bài toán 6: Điện thế điểm NGOÀI quả cầu ($r = 2R$)',
      keyFormula: '$V_{\\text{ngoài}} = \\frac{kQ}{r} \\Rightarrow Q = \\frac{V\\cdot 2R}{k}$',
      videoNote: 'Điểm cách tâm $r = 2R > R$ nằm ngoài quả cầu nên dùng $V = kQ/r$ (thay $r = 0{,}18\\text{ m}$), sau đó đổi sang $\\text{nC}$ ($\\times 10^9$).'
    },
    {
      id: '3.79',
      chapter: 3,
      order: 13,
      time: '14:18',
      topic: 'Chồng chất đối xứng 2 vòng tròn đồng trục',
      keyFormula: '$\\vec{E}_M = \\vec{E}_1 + \\vec{E}_2 = \\vec{0}$',
      videoNote: 'Hai vòng giống nhau mang điện cùng dấu ($q_1 = q_2 > 0$) tạo tại trung điểm $M$ hai vectơ dọc trục cùng độ lớn nhưng ngược chiều nhau nên triệt tiêu.'
    },
    {
      id: '3.71',
      chapter: 3,
      order: 14,
      time: '16:03',
      topic: 'Bài toán 6: Điện thế bề mặt quả cầu kim loại',
      keyFormula: '$V_{\\text{bề mặt}} = \\frac{kQ}{R} \\Rightarrow Q = \\frac{V\\cdot R}{k}$',
      videoNote: 'Vật dẫn cân bằng tĩnh điện đẳng thế bên trong và trên mặt ($r \\le R$ dùng $kQ/R$); giữ nguyên dấu âm $V = -360\\text{ V} \\Rightarrow Q = -4\\text{ nC}$.'
    },

    // ===== CHƯƠNG IV (14 CÂU — bài tập chương 4_OPTIMIZED.mp4) =====
    {
      id: '4.1',
      chapter: 4,
      order: 1,
      time: '02:12',
      topic: 'Sạc pin (nguồn thu) & quy đổi dung lượng mAh',
      keyFormula: '$Q = 4000\\text{ mAh} = 4\\text{ Ah} \\Rightarrow t = \\frac{Q}{I}$',
      videoNote: 'Pin khi đang được sạc là nguồn thu; đổi $\\text{mAh} \\to \\text{Ah}$ (nhân $10^{-3}$) để chia trực tiếp cho cường độ dòng $I$ (A) ra giờ.'
    },
    {
      id: '4.2',
      chapter: 4,
      order: 2,
      time: '03:45',
      topic: 'Phóng điện ắc quy (nguồn phát)',
      keyFormula: '$t = \\frac{Q}{I} = \\frac{12\\text{ Ah}}{0{,}5\\text{ A}} = 24\\text{ giờ}$',
      videoNote: 'Ắc quy đã "no" điện cấp dòng cho mạch ngoài đóng vai trò nguồn phát.'
    },
    {
      id: '4.4',
      chapter: 4,
      order: 3,
      time: '04:54',
      topic: 'Mật độ dòng điện & đường kính dây cầu chì',
      keyFormula: '$S_n = \\frac{I}{j} = \\pi\\left(\\frac{d}{2}\\right)^2$',
      videoNote: 'Slide chiếu lướt trước 4.9: nhớ đổi $j = 450\\text{ A/cm}^2 = 4{,}5\\cdot 10^6\\text{ A/m}^2$ ($1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$) để tính ra đường kính tính bằng $\\text{mm}$.'
    },
    {
      id: '4.9',
      chapter: 4,
      order: 4,
      time: '05:12',
      topic: 'Tỉ số điện trở hai dây khác tiết diện $S_1 = 2S_2$',
      keyFormula: '$\\frac{R_1}{R_2} = \\frac{\\ell_1}{2\\ell_2} = \\frac{2}{3} \\Rightarrow \\ell_1 = \\frac{4}{3}\\ell_2$',
      videoNote: 'Bẫy cực lớn (video giải bỏ sót $S_1 = 2S_2$): $R$ tỉ lệ thuận với $\\ell$ chỉ khi CÙNG tiết diện. Vì $S_1 = 2S_2$, dây 1 có $R_1$ nhỏ hơn nhưng lại dài hơn ($\\ell_1 = 80\\text{ m}, \\ell_2 = 60\\text{ m}$).'
    },
    {
      id: '4.25',
      chapter: 4,
      order: 5,
      time: '07:04',
      topic: 'Định luật Ohm đoạn mạch nhiều nguồn $U_{PQ}$',
      keyFormula: '$U_{PQ} = \\sum(\\pm E_i) \\pm I\\sum(R_k + r_i)$',
      videoNote: 'Giữ đúng thứ tự đầu $P$ – cuối $Q$: cực $(+)$ hướng về $P$ lấy $+E$, hướng về $Q$ lấy $-E$; dòng chạy $Q \\to P$ (ngược $P \\to Q$) lấy $-I$.'
    },
    {
      id: '4.26',
      chapter: 4,
      order: 6,
      time: '09:51',
      topic: 'Hai nguồn mắc xung đối — số chỉ ampe kế (Hình 4.7)',
      keyFormula: '$I_A = \\frac{E_1 - E_2}{R_1 + R_2 + r_1 + r_2} = 0{,}5\\text{ A}$',
      videoNote: 'Vôn kế lý tưởng ($R_V = \\infty$) bỏ khỏi mạch khi tính dòng; hai nguồn nối $(+)\\text{–}(+)$ mắc xung đối nên nguồn lớn $E_1$ phát, $E_2$ thu.'
    },
    {
      id: '4.27',
      chapter: 4,
      order: 7,
      time: '11:51',
      topic: 'Kiểm chứng chéo số chỉ vôn kế trên 2 nhánh (Hình 4.7)',
      keyFormula: '$U_{MN} = E_1 - I(R_1 + r_1) = E_2 + I(R_2 + r_2) = 9\\text{ V}$',
      videoNote: 'Có thể kiểm tra kết quả trên cả nhánh nguồn phát ($MN$ trên) lẫn nhánh nguồn thu ($MN$ dưới) — cả hai nhánh đều ra đúng $9\\text{ V}$.'
    },
    {
      id: '4.33',
      chapter: 4,
      order: 8,
      time: '14:50',
      topic: 'Kirchhoff 1 tại nút A, C & giả sử chiều $I_3$',
      keyFormula: 'Nút A: $I = I_1 + I_2$; Nút C: $I_4 = I_3 + I_2$',
      videoNote: 'Nếu giải ra giá trị âm ($I_3 = -1\\text{ A}$) thì độ lớn là $1\\text{ A}$ và chiều thực tế ngược lại ($C \\to B$).'
    },
    {
      id: '4.34',
      chapter: 4,
      order: 9,
      time: '17:44',
      topic: 'Dùng chiều thực tế $I_3$ giải nút B (Hình 4.11)',
      keyFormula: '$I_5 = I_1 + I_3 = 3 + 1 = 4\\text{ A}$',
      videoNote: 'Bắt buộc thay $I_3 = 1\\text{ A}$ theo chiều thực tế ($C \\to B$, đi vào nút B) vừa tìm được ở Câu 4.33.'
    },
    {
      id: '4.35',
      chapter: 4,
      order: 10,
      time: '18:31',
      topic: 'Đếm số nút mạch Hình 4.12',
      keyFormula: 'Nút đẳng thế vs ngã ba hình vẽ',
      videoNote: 'Video gộp 2 điểm nối bằng dây dẫn lý tưởng dưới đáy thành 1 nút C nên tính 3 nút (A, B, C); lưu ý đáp án in cuối SBT gốc đếm 4 ngã ba nút (D. Bốn nút).'
    },
    {
      id: '4.36',
      chapter: 4,
      order: 11,
      time: '19:26',
      topic: 'Phương trình Kirchhoff 1 tại nút B (Hình 4.12)',
      keyFormula: '$I + I_2 = I_1 \\Rightarrow$ sai là $I = I_1 + I_2$',
      videoNote: 'Tại nút B: dòng $I$ và $I_2$ đi vào, dòng $I_1$ đi ra khỏi nút.'
    },
    {
      id: '4.37',
      chapter: 4,
      order: 12,
      time: '20:13',
      topic: 'Kirchhoff 2 cho vòng kín $(b)$ $AR_2BR_1CR_3A$',
      keyFormula: '$U_{AB} + U_{BC} + U_{CA} = 0 \\Rightarrow I_2R_2 + I_1R_1 - I_3R_3 = 0$',
      videoNote: 'Trên đoạn $CA$ đi từ $C \\to A$ ngược chiều dòng $I_3$ ($A \\to C$) nên phải lấy dấu trừ $-I_3R_3$.'
    },
    {
      id: '4.62',
      chapter: 4,
      order: 13,
      time: '23:09',
      topic: 'Thông số định mức bóng đèn & Định luật Ohm toàn mạch',
      keyFormula: '$R_{\\text{đ}} = \\frac{U_{\\text{đ}}^2}{P_{\\text{đ}}},\\; I_{\\text{đ}} = \\frac{P_{\\text{đ}}}{U_{\\text{đ}}},\\; E = I_{\\text{đ}}(R_{\\text{đ}} + r)$',
      videoNote: 'Vì đèn sáng bình thường nên dòng thực tế bằng đúng $I_{\\text{đm}} = 1\\text{ A}$, suy ra $E = 1\\cdot(6+2) = 8\\text{ V}$.'
    },
    {
      id: '4.67',
      chapter: 4,
      order: 14,
      time: '25:18',
      topic: 'So sánh dòng định mức qua đèn và bếp điện',
      keyFormula: '$I = \\frac{P}{U} \\Rightarrow \\frac{I_2}{I_1} = \\frac{P_2}{P_1} = \\frac{1000}{40} = 25$',
      videoNote: 'Khi cùng hiệu điện thế $U = 220\\text{ V}$, cường độ dòng điện tỉ lệ thuận trực tiếp với công suất $P$.'
    },

    // ===== CHƯƠNG V (12 CÂU — Bài tập chương 5 (1)_OPTIMIZED.mp4) =====
    {
      id: '5.16',
      chapter: 5,
      order: 1,
      time: '03:25',
      topic: 'Nhận xét 2 & chồng chất từ trường tại M (Hình 5.6)',
      keyFormula: '$B_{1M} = 0;\\quad B_M = B_{2M} = \\frac{\\mu_0 I_2}{2\\pi h_2}$',
      videoNote: 'M nằm trên đường kéo dài AB nên $B_{1M} = 0$. Khoảng cách từ M đến dây $I_2$ là $h_2 = 10\\text{ cm} = 0{,}10\\text{ m}$ (sửa lỗi nói nhầm $0{,}05\\text{ m}$ trong video) $\\Rightarrow 4{,}0\\cdot 10^{-5}\\text{ T}$.'
    },
    {
      id: '5.17',
      chapter: 5,
      order: 2,
      time: '05:43',
      topic: 'Cảm ứng từ tại tâm O khung vuông cạnh a (Hình 5.7)',
      keyFormula: '$B_O = 4 B_{1O} = 4\\cdot\\frac{\\mu_0 I}{4\\pi(a/2)}(\\cos 45^\\circ - \\cos 135^\\circ)$',
      videoNote: 'Chia khung vuông thành 4 đoạn thẳng hữu hạn giống nhau ($h = a/2$, $\\theta_1 = 45^\\circ$, $\\theta_2 = 135^\\circ$) cho $\\frac{2\\sqrt{2}\\mu_0 I}{\\pi a}$.'
    },
    {
      id: '5.35',
      chapter: 5,
      order: 3,
      time: '08:17',
      topic: 'Đối xứng 4 dòng thẳng tại 4 đỉnh hình vuông',
      keyFormula: '$\\vec{H}_{1O} + \\vec{H}_{3O} = \\vec{0},\\; \\vec{H}_{2O} + \\vec{H}_{4O} = \\vec{0} \\Rightarrow H_O = 0$',
      videoNote: 'Cặp dây ở 2 đỉnh đối diện qua O cùng chiều thì tạo 2 vectơ từ trường ngược chiều tại tâm O nên triệt tiêu nhau (đúng cho cả Hình 5.18 lẫn 5.19).'
    },
    {
      id: '5.30',
      chapter: 5,
      order: 4,
      time: '09:40',
      topic: 'Dây thẳng dài uốn vòng tròn (Hình 5.10 & 5.11)',
      keyFormula: '$H_{\\text{hệ}} = \\left|\\frac{I}{2R} \\pm \\frac{I}{2\\pi R}\\right|$',
      videoNote: 'Video giải đủ 2 hình: nếu dòng trên vòng ngược chiều (Hình 5.11 trên slide / 5.13 SBT) ra $|250 - 79{,}6| = 170\\text{ A/m}$ (đâm vào giấy); nếu cùng chiều ra $330\\text{ A/m}$ (đâm ra).'
    },
    {
      id: '5.39',
      chapter: 5,
      order: 5,
      time: '11:58',
      topic: 'Ý nghĩa vật lý của từ thông Φ_m',
      keyFormula: '$\\Phi_m = B S \\cos\\alpha$',
      videoNote: 'Từ thông đặc trưng cho số đường cảm ứng từ gửi qua mặt S nhiều hay ít.'
    },
    {
      id: '5.40',
      chapter: 5,
      order: 6,
      time: '12:25',
      topic: 'Đơn vị chuẩn Weber trong hệ SI',
      keyFormula: '$1\\text{ Wb} = 1\\text{ T}\\cdot 1\\text{ m}^2$',
      videoNote: 'Từ $\\Phi_m = B\\cdot S\\cdot\\cos\\alpha$ với B tính bằng Tesla (T) và S tính bằng $\\text{m}^2$.'
    },
    {
      id: '5.43',
      chapter: 5,
      order: 7,
      time: '12:45',
      topic: 'Điều kiện từ thông qua khung dây không đổi',
      keyFormula: '$\\Phi_m = B S \\cos\\alpha = \\text{hằng số}$',
      videoNote: 'Chuyển động tịnh tiến trong từ trường đều giữ nguyên B, S và góc $\\alpha$ dù tốc độ thay đổi.'
    },
    {
      id: '5.47',
      chapter: 5,
      order: 8,
      time: '14:15',
      topic: 'Từ thông qua đĩa bán kính R trên trục Solenoid',
      keyFormula: '$\\Phi_m = \\mu\\mu_0\\frac{N}{\\ell}I\\pi r^2$',
      videoNote: 'Bẫy diện tích hiệu dụng: từ trường Solenoid chỉ nằm trong lõi bán kính r (bên ngoài B = 0) nên chỉ nhân với $S = \\pi r^2$, KHÔNG dùng $\\pi R^2$.'
    },
    {
      id: '5.41',
      chapter: 5,
      order: 9,
      time: '16:44',
      topic: 'Biểu thức Định lý Gauss đối với từ trường',
      keyFormula: '$\\oint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0$',
      videoNote: 'Từ thông gửi qua bất kỳ mặt kín $(S)$ nào trong từ trường luôn bằng không.'
    },
    {
      id: '5.42',
      chapter: 5,
      order: 10,
      time: '17:15',
      topic: 'Bản chất từ trường xoáy & không tồn tại từ tích',
      keyFormula: 'Đường cảm ứng từ luôn khép kín',
      videoNote: 'Trong tự nhiên không có đơn cực từ ("từ tích"); mọi đường cảm ứng từ đều là đường cong kín nên định lý O-G từ trường bằng 0, không phụ thuộc "tổng từ tích".'
    },
    {
      id: '5.51',
      chapter: 5,
      order: 11,
      time: '17:52',
      topic: 'Bẫy Định lý O-G trên mặt cầu kín (0 Wb)',
      keyFormula: '$\\Phi_m = \\oint_{\\text{mặt cầu kín}} \\vec{B}\\cdot d\\vec{S} = 0\\text{ Wb}$',
      videoNote: 'Đề cho dư $S = 50\\text{ cm}^2$ và $B = 0{,}2\\text{ T}$ để đánh lạc hướng — chỉ cần thấy "mặt cầu" (mặt kín) là chọn ngay $0\\text{ Wb}$.'
    },
    {
      id: '5.60',
      chapter: 5,
      order: 12,
      time: '18:24',
      topic: 'Mômen lực từ lên khung dây động cơ ($\\alpha_{\\text{đề}} = 0$)',
      keyFormula: '$M = N I B a b\\sin(90^\\circ - \\alpha_{\\text{đề}})$',
      videoNote: 'Đề gọi $\\alpha$ là góc giữa $\\vec{B}$ và MẶT PHẲNG khung dây $\\Rightarrow$ góc với pháp tuyến $\\vec{n}$ là $90^\\circ - 0^\\circ = 90^\\circ$; đổi $500\\text{ mT} = 0{,}5\\text{ T}$, $S = 0{,}2\\times 0{,}4\\text{ m}^2 \\Rightarrow 8{,}0\\text{ Nm}$.'
    }
  ];

  window.SBT_CORE_MAP = Object.fromEntries(window.SBT_CORE_VIDEO_LIST.map(item => [item.id, item]));
})();
