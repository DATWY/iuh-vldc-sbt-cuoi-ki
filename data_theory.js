/**
 * IUH Vật Lý Đại Cương — Sách Bài Tập Cuối Kỳ (Chương III, IV, V)
 * Tóm tắt lý thuyết chuẩn hóa 100% (trang 34–35, 56, 69) + Bảng đáp án gốc (trang 89–90)
 */
window.SBT_THEORY = [
  {
    chapter: 3,
    roman: 'III',
    title: 'ĐIỆN TRƯỜNG TĨNH',
    pages: 'Trang 34–35',
    subtitle: 'Định luật Coulomb, cường độ điện trường, điện thế, mật độ điện tích, định lý Gauss & tụ điện',
    color: '#2563eb',
    sections: [
      {
        heading: '1. Định luật Coulomb, Cường độ điện trường & Điện thế',
        items: [
          {
            name: 'Định luật Coulomb',
            formula: '$$F = k\\frac{|q_1 q_2|}{\\varepsilon r^2}, \\quad k = 9\\cdot 10^9\\text{ Nm}^2/\\text{C}^2$$',
            note: 'Trong chân không hoặc không khí lấy $\\varepsilon \\approx 1$.'
          },
          {
            name: 'Cường độ điện trường',
            formula: '$$\\vec{E} = \\frac{\\vec{F}}{q}; \\quad E = \\frac{F}{|q|}$$',
            note: 'Nếu $q > 0$ thì $\\vec{F}$ cùng chiều $\\vec{E}$; nếu $q < 0$ (như electron) thì $\\vec{F}$ ngược chiều $\\vec{E}$.'
          },
          {
            name: 'Cường độ điện trường gây bởi một điện tích điểm',
            formula: '$$E = k\\frac{|q|}{\\varepsilon r^2}$$',
            note: 'Hướng ra xa điện tích nếu $q > 0$, hướng vào điện tích nếu $q < 0$.'
          },
          {
            name: 'Cường độ điện trường gây bởi nhiều điện tích điểm',
            formula: '$$\\vec{E} = \\vec{E}_1 + \\vec{E}_2 + \\dots + \\vec{E}_n$$',
            note: 'Nguyên lý chồng chất điện trường (cộng vectơ).'
          },
          {
            name: 'Công của lực điện trường, điện thế – hiệu điện thế',
            formula: '$$A_{12} = qU_{12} = q(V_1 - V_2)$$',
            note: 'Chú ý dấu của điện tích $q$ và thứ tự điểm đầu $(1)$ → điểm cuối $(2)$.'
          },
          {
            name: 'Điện thế gây bởi một điện tích điểm (gốc điện thế ở vô cùng)',
            formula: '$$V = k\\frac{q}{\\varepsilon r}$$',
            note: 'Đại lượng đại số: giữ nguyên dấu của $q$.'
          },
          {
            name: 'Điện thế gây bởi nhiều điện tích điểm',
            formula: '$$V = V_1 + V_2 + \\dots + V_n$$',
            note: 'Cộng đại số trực tiếp (không cần xét hướng).'
          }
        ]
      },
      {
        heading: '2. Phân bố điện tích liên tục',
        items: [
          {
            name: 'Mật độ điện dài',
            formula: '$$\\lambda = \\frac{dq}{d\\ell} \\quad \\text{(Phân bố đều: } \\lambda = \\frac{q}{\\ell}\\text{)}$$',
            note: 'Đơn vị: $\\text{C/m}$. Cung tròn góc $\\alpha$ (rad): $\\ell = R\\alpha$.'
          },
          {
            name: 'Mật độ điện mặt',
            formula: '$$\\sigma = \\frac{dq}{dS} \\quad \\text{(Phân bố đều: } \\sigma = \\frac{q}{S}\\text{)}$$',
            note: 'Đơn vị: $\\text{C/m}^2$. Hình quạt góc $\\alpha$: $S = \\frac{\\alpha}{2\\pi}\\pi R^2$; mặt cầu: $S = 4\\pi R^2$.'
          },
          {
            name: 'Mật độ điện khối',
            formula: '$$\\rho = \\frac{dq}{dV} \\quad \\text{(Phân bố đều: } \\rho = \\frac{q}{V}\\text{)}$$',
            note: 'Đơn vị: $\\text{C/m}^3$. Khối cầu đặc: $V = \\frac{4}{3}\\pi R^3$.'
          }
        ]
      },
      {
        heading: '3. Điện thông, Cảm ứng điện & Định lý Gauss',
        items: [
          {
            name: 'Thông lượng điện trường (Điện thông)',
            formula: '$$\\Phi_E = \\int_{(S)} \\vec{E}\\,d\\vec{S} = \\int_{(S)} E\\cdot dS\\cdot\\cos\\alpha \\quad \\text{(Điện trường đều: } \\Phi_E = E\\cdot S\\cdot\\cos\\alpha\\text{)}$$',
            note: 'Đơn vị: $\\text{V}\\cdot\\text{m}$. Góc $\\alpha$ là góc giữa $\\vec{E}$ và pháp tuyến ngoài $\\vec{n}$ của mặt $S$.'
          },
          {
            name: 'Cảm ứng điện',
            formula: '$$\\vec{D} = \\varepsilon\\varepsilon_0\\vec{E}; \\quad \\varepsilon_0 = 8,85\\cdot 10^{-12}\\text{ F/m}$$',
            note: 'Đơn vị của $D$: $\\text{C/m}^2$. Không phụ thuộc vào hằng số điện môi $\\varepsilon$ của môi trường đồng nhất.'
          },
          {
            name: 'Thông lượng cảm ứng điện',
            formula: '$$\\Phi_D = \\int_{(S)} \\vec{D}\\,d\\vec{S} = \\int_{(S)} D\\cdot dS\\cdot\\cos\\alpha \\quad \\text{(Điện trường đều: } \\Phi_D = D\\cdot S\\cdot\\cos\\alpha\\text{)}$$',
            note: 'Đơn vị: $\\text{C}$.'
          },
          {
            name: 'Định lý Gauss (dạng điện thông & thông lượng cảm ứng điện)',
            formula: '$$\\Phi_E = \\oint_{(S)} \\vec{E}\\,d\\vec{S} = \\frac{\\sum q_{\\text{trong }(S)}}{\\varepsilon\\varepsilon_0} \\quad \\text{hay} \\quad \\Phi_D = \\oint_{(S)} \\vec{D}\\,d\\vec{S} = \\sum q_{\\text{trong }(S)}$$',
            note: 'Chỉ các điện tích nằm BÊN TRONG mặt kín $(S)$ mới đóng góp vào thông lượng; không phụ thuộc kích thước hay hình dạng mặt kín.'
          }
        ]
      },
      {
        heading: '4. Điện trường gây bởi các vật tích điện đối xứng',
        items: [
          {
            name: 'Điểm nằm trên trung trực của dây thẳng',
            formula: '$$E_M = \\frac{2k|\\lambda|}{\\varepsilon h}\\sin\\varphi \\xrightarrow{\\text{dây dài vô hạn}} E_M = \\frac{2k|\\lambda|}{\\varepsilon h}$$',
            note: 'Cảm ứng điện gần dây thẳng dài vô hạn: $D = \\varepsilon\\varepsilon_0 E = \\frac{|\\lambda|}{2\\pi h}$.'
          },
          {
            name: 'Điểm nằm trên trục vòng dây tròn ($V_\\infty = 0$)',
            formula: '$$E_M = \\frac{k|Q|h}{\\varepsilon(R^2+h^2)^{3/2}} \\xrightarrow{\\text{Tại tâm vòng dây}} E_O = 0$$ $$V_M = \\frac{kQ}{\\varepsilon\\sqrt{R^2+h^2}} \\xrightarrow{\\text{Tại tâm vòng dây}} V_O = \\frac{kQ}{\\varepsilon R}$$',
            note: 'Tại tâm vòng dây tích điện đều: $E_O = 0$ nhưng $V_O = \\frac{kQ}{\\varepsilon R} \\ne 0$!'
          },
          {
            name: 'Mặt phẳng rộng vô hạn tích điện đều',
            formula: '$$E_M = \\frac{|\\sigma|}{2\\varepsilon\\varepsilon_0}$$',
            note: 'Điện trường đều ở mỗi bên mặt phẳng ($E$ không phụ thuộc khoảng cách). Giữa hai bản tụ phẳng tích điện trái dấu: $E = \\frac{|\\sigma|}{\\varepsilon\\varepsilon_0}$, ngoài hai bản: $E = 0$.'
          },
          {
            name: 'Mặt cầu tích điện đều ($V_\\infty = 0$)',
            formula: '$$\\text{Ngoài mặt cầu } (r > R):\\; E = \\frac{k|Q|}{\\varepsilon r^2},\\; V = \\frac{kQ}{\\varepsilon r}$$ $$\\text{Bên trong mặt cầu } (r \\le R):\\; E = 0,\\; V = \\frac{kQ}{\\varepsilon R}$$',
            note: 'Quả cầu kim loại cân bằng tĩnh điện luôn phân bố điện tích trên mặt ngoài nên dùng công thức mặt cầu.'
          },
          {
            name: 'Khối cầu đặc tích điện đều theo thể tích ($V_\\infty = 0$)',
            formula: '$$\\text{Ngoài khối cầu } (r > R):\\; E = \\frac{k|Q|}{\\varepsilon r^2},\\; V = \\frac{kQ}{\\varepsilon r}$$ $$\\text{Bên trong khối cầu } (r \\le R):\\; E = \\frac{k|Q|r}{\\varepsilon R^3},\\; V = \\frac{kQ}{2\\varepsilon R^3}(3R^2 - r^2)$$',
            note: 'Tại tâm khối cầu ($r = 0$): $E = 0$ và $V_O = \\frac{3}{2}\\frac{kQ}{\\varepsilon R}$.'
          },
          {
            name: 'Liên hệ giữa cường độ điện trường và điện thế',
            formula: '$$\\vec{E} \\text{ hướng theo chiều điện thế giảm: } E = -\\frac{dV}{dn}. \\quad \\text{Điện trường đều: } E = \\frac{U}{d}$$',
            note: 'Đi dọc theo đường sức điện thì điện thế giảm dần; đi vuông góc đường sức (mặt đẳng thế) thì điện thế không đổi.'
          }
        ]
      },
      {
        heading: '5. Bổ trợ phần Tụ điện (áp dụng cho câu 3.93–3.100)',
        items: [
          {
            name: 'Điện dung tụ phẳng & quả cầu kim loại cô lập',
            formula: '$$C_{\\text{phẳng}} = \\frac{\\varepsilon\\varepsilon_0 S}{d}; \\qquad C_{\\text{cầu}} = \\frac{\\varepsilon R}{k} = 4\\pi\\varepsilon\\varepsilon_0 R$$',
            note: 'Khi nhấn phím bàn phím (Hình 3.34), khoảng cách $d$ giảm ⇒ điện dung $C$ tăng.'
          },
          {
            name: 'Ghép tụ điện & Năng lượng điện trường tụ điện',
            formula: '$$\\text{Nối tiếp: } \\frac{1}{C_t} = \\sum \\frac{1}{C_i}; \\quad \\text{Song song: } C_t = \\sum C_i; \\quad W = \\frac{1}{2}CU^2 = \\frac{Q^2}{2C}$$',
            note: 'Khi ghép nối tiếp, điện tích tối đa của bộ tụ bị giới hạn bởi $Q_{\\max} = \\min(C_1 U_1, C_2 U_2)$ ⇒ $U_{\\max} = Q_{\\max}/C_t$.'
          }
        ]
      }
    ]
  },
  {
    chapter: 4,
    roman: 'IV',
    title: 'DÒNG ĐIỆN KHÔNG ĐỔI',
    pages: 'Trang 56',
    subtitle: 'Cường độ & mật độ dòng điện, Định luật Ohm tổng quát, Kirchhoff 1 & 2, Công suất & Hiệu suất',
    color: '#0f766e',
    sections: [
      {
        heading: '1. Dòng điện, Mật độ dòng điện & Định luật Ohm',
        items: [
          {
            name: 'Cường độ dòng điện',
            formula: '$$I = \\frac{\\Delta q}{\\Delta t} = \\frac{q}{t}$$',
            note: 'Dung lượng pin $\\text{mAh}$ hay $\\text{Ah}$ là điện lượng $q = I \\cdot t$.'
          },
          {
            name: 'Mật độ dòng điện',
            formula: '$$J = \\frac{I}{S} = n_0 q_0 v$$',
            note: 'Đơn vị chuẩn SI: $\\text{A/m}^2$ (thực tế hay gặp $\\text{A/cm}^2$, lưu ý $1\\text{ cm}^2 = 100\\text{ mm}^2$).'
          },
          {
            name: 'Điện trở dây dẫn đồng chất (bổ trợ câu 4.8–4.9)',
            formula: '$$R = \\rho\\frac{\\ell}{S} = \\rho\\frac{4\\ell}{\\pi d^2}$$',
            note: 'Với $d$ là đường kính tiết diện dây, $S = \\pi r^2 = \\frac{\\pi d^2}{4}$.'
          },
          {
            name: 'Định luật Ohm đối với đoạn mạch thuần trở',
            formula: '$$I = \\frac{U}{R}$$',
            note: 'Các thiết bị điện dân dụng mắc song song vào cùng mạng $U = 220\\text{ V}$.'
          },
          {
            name: 'Định luật Ohm mạch kín',
            formula: '$$I = \\frac{\\xi}{R + r}$$',
            note: 'Khi đoản mạch ($R = 0$): $I_{\\text{đm}} = \\frac{\\xi}{r}$.'
          },
          {
            name: 'Định luật Ohm tổng quát (cho đoạn mạch AB chứa nguồn)',
            formula: '$$U_{AB} = V_A - V_B = \\sum_i \\xi_i + \\sum_i I_i R_i$$',
            note: 'Quy ước dấu chuẩn SBT IUH: Đi từ $A$ đến $B$, nếu gặp cực dương $(+)$ của nguồn trước thì $\\xi$ lấy dấu $+$, trái lại lấy dấu $-$; nếu đi cùng chiều dòng điện của nhánh nào thì $I$ của nhánh đó lấy dấu $+$, trái lại lấy dấu $-$. (Ở đây $R_i$ gồm cả điện trở ngoài và điện trở trong $r_i$.)'
          }
        ]
      },
      {
        heading: '2. Ghép điện trở & Các định luật Kirchhoff',
        items: [
          {
            name: 'Ghép nối tiếp các điện trở',
            formula: '$$R_t = \\sum R_i; \\quad I = I_i; \\quad U = \\sum U_i$$',
            note: 'Hiệu điện thế chia tỉ lệ thuận với điện trở: $U_i = U\\frac{R_i}{R_t}$.'
          },
          {
            name: 'Ghép song song các điện trở',
            formula: '$$\\frac{1}{R_t} = \\sum \\frac{1}{R_i}; \\quad I = \\sum I_i; \\quad U = U_i$$',
            note: 'Với mạch cầu Wheatstone cân bằng ($R_1 R_4 = R_2 R_3$): không có dòng qua nhánh cầu $R_5$ hay điện kế $G$.'
          },
          {
            name: 'Định luật Kirchhoff 1 (Định luật nút)',
            formula: '$$\\sum I_{\\text{vào}} = \\sum I_{\\text{ra}}$$',
            note: 'Tổng đại số các dòng điện tại một nút (giao điểm từ 3 nhánh trở lên) bằng $0$.'
          },
          {
            name: 'Định luật Kirchhoff 2 (Định luật vòng kín)',
            formula: '$$\\sum_{\\text{vòng kín}} U = 0 \\quad \\Leftrightarrow \\quad \\sum I_i R_i = \\sum \\xi_j$$',
            note: 'Đi một vòng kín theo chiều quy ước: gặp cực âm → dương của nguồn thì $\\xi$ lấy dấu $+$ (hoặc theo chuẩn $U = \\xi + IR$ với $\\sum U = 0$).'
          }
        ]
      },
      {
        heading: '3. Định luật Joule–Lenz, Công suất & Hiệu suất',
        items: [
          {
            name: 'Định luật Joule – Lenz',
            formula: '$$Q = I^2 R t$$',
            note: 'Với cùng hiệu điện thế $U$ không đổi: $Q = \\frac{U^2}{R}t \\Rightarrow t \\propto R$ (mắc nối tiếp $t = t_1 + t_2$; mắc song song $\\frac{1}{t} = \\frac{1}{t_1} + \\frac{1}{t_2}$).'
          },
          {
            name: 'Công suất dòng điện trong đoạn mạch',
            formula: '$$P = IU$$',
            note: 'Điện năng tiêu thụ: $A = P\\cdot t$ ($1\\text{ kWh} = 1000\\text{ W}\\cdot 1\\text{ giờ}$).'
          },
          {
            name: 'Công suất của nguồn điện & máy thu',
            formula: '$$P_n = I\\xi$$',
            note: 'Nếu dòng điện đi ra từ cực dương: nguồn ĐANG PHÁT (cung cấp ra mạch ngoài $P_{\\text{ngoài}} = I\\xi - I^2 r$). Nếu dòng đi vào cực dương: nguồn ĐANG THU (nhận tổng công suất $P_{\\text{thu}} = IU = I\\xi + I^2 r$, tỏa nhiệt $P_r = I^2 r$).'
          },
          {
            name: 'Hiệu suất của nguồn điện',
            formula: '$$H = \\frac{P}{P_n} = \\frac{U}{\\xi} = \\frac{R}{R + r}$$',
            note: 'Hiệu suất tăng khi điện trở mạch ngoài $R$ lớn hơn nhiều so với điện trở trong $r$.'
          }
        ]
      }
    ]
  },
  {
    chapter: 5,
    roman: 'V',
    title: 'TỪ TRƯỜNG TĨNH',
    pages: 'Trang 69',
    subtitle: 'Cảm ứng từ & cường độ từ trường, định lý Gauss & Ampere, lực từ, mômen lực từ & lực Lorentz',
    color: '#b45309',
    sections: [
      {
        heading: '1. Từ trường gây bởi các dòng điện',
        items: [
          {
            name: 'Cảm ứng từ & Cường độ từ trường',
            formula: '$$H = \\frac{B}{\\mu\\mu_0}; \\quad \\mu_0 = 4\\pi\\cdot 10^{-7}\\text{ H/m}$$',
            note: 'Đơn vị của $B$ là Tesla ($\\text{T}$); đơn vị của $H$ là $\\text{A/m}$. Trong không khí $\\mu \\approx 1$.'
          },
          {
            name: 'Nguyên lý chồng chất từ trường',
            formula: '$$\\vec{B} = \\sum_i \\vec{B}_i$$',
            note: 'Xác định chiều từng $\\vec{B}_i$ bằng quy tắc nắm bàn tay phải rồi cộng vectơ.'
          },
          {
            name: 'Đoạn dòng điện thẳng',
            formula: '$$B = \\frac{\\mu\\mu_0 I}{4\\pi h}(\\cos\\theta_1 - \\cos\\theta_2) \\xrightarrow{\\text{Dđ thẳng rất dài}} B = \\frac{\\mu\\mu_0 I}{2\\pi h}$$',
            note: 'Chú ý: $\\theta_1, \\theta_2$ là góc tạo bởi chiều dòng điện $I$ với vectơ nối từ hai đầu đoạn dây đến điểm khảo sát $M$. Với nửa đường thẳng (tia $Ox$) tại điểm chân đường vuông góc $O$: $\\theta_1 = 90^\\circ, \\theta_2 = 180^\\circ$ hoặc $0^\\circ \\Rightarrow B = \\frac{\\mu\\mu_0 I}{4\\pi h}$. Trên phương kéo dài của dây thẳng: $B = 0$!'
          },
          {
            name: 'Dòng điện tròn tại điểm trên trục vòng tròn',
            formula: '$$B = \\frac{\\mu\\mu_0 I R^2}{2(R^2+h^2)^{3/2}} \\xrightarrow{\\text{Tại tâm vòng dây}} B = \\frac{\\mu\\mu_0 I}{2R}$$',
            note: 'Với cung tròn góc chắn ở tâm $\\alpha$ (rad): $B = \\frac{\\alpha}{2\\pi}\\frac{\\mu\\mu_0 I}{2R} = \\frac{\\mu\\mu_0 I\\alpha}{4\\pi R}$, $H = \\frac{I\\alpha}{4\\pi R}$. Khung có $N$ vòng thì nhân thêm $N$.'
          },
          {
            name: 'Trong lòng ống dây điện (solenoid / toroid)',
            formula: '$$B = \\mu\\mu_0 n I = \\mu\\mu_0 \\frac{N}{\\ell} I$$',
            note: 'Cường độ từ trường: $H = n I = \\frac{N}{\\ell}I$. Trong lòng solenoid dài, từ trường là từ trường đều.'
          }
        ]
      },
      {
        heading: '2. Từ thông, Định lý Gauss & Định lý Ampere',
        items: [
          {
            name: 'Từ thông',
            formula: '$$\\Phi_m = \\int_{(S)} \\vec{B}\\cdot d\\vec{S} = \\int_{(S)} B\\cdot dS\\cdot\\cos\\alpha \\xrightarrow{\\text{Từ trường đều}} \\Phi_m = B\\cdot S\\cdot\\cos\\alpha$$',
            note: 'Đơn vị: Weber ($1\\text{ Wb} = 1\\text{ T}\\cdot 1\\text{ m}^2$). Chú ý $\\alpha$ là góc giữa $\\vec{B}$ và vectơ pháp tuyến $\\vec{n}$ (nếu đề cho góc $\\beta$ giữa $\\vec{B}$ và mặt phẳng khung thì $\\cos\\alpha = \\sin\\beta$!).'
          },
          {
            name: 'Định lý Gauss đối với từ trường',
            formula: '$$\\Phi_m = \\oint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0$$',
            note: 'Từ trường là trường xoáy, các đường sức từ khép kín, không có "từ tích" tự do ⇒ từ thông qua MỌI mặt kín luôn bằng $0$.'
          },
          {
            name: 'Định lý Ampere (Lưu số cường độ từ trường)',
            formula: '$$\\oint_{(C)} \\vec{H}\\cdot d\\vec{\\ell} = \\sum_k I_k$$',
            note: 'Dùng để tính $H$ và $B$ cho dây dài vô hạn, solenoid, toroid.'
          }
        ]
      },
      {
        heading: '3. Lực từ, Mômen lực từ & Lực Lorentz',
        items: [
          {
            name: 'Lực từ (Ampere) tác dụng lên đoạn dòng điện thẳng',
            formula: '$$F = I\\ell B\\sin\\alpha$$',
            note: 'Chiều xác định bằng quy tắc bàn tay trái (hoặc $\\vec{F} = I\\vec{\\ell}\\times\\vec{B}$). Hai dòng điện thẳng song song CÙNG CHIỀU thì HÚT nhau, NGƯỢC CHIỀU thì ĐẨY nhau.'
          },
          {
            name: 'Mômen lực từ tác dụng lên khung dây trong từ trường đều',
            formula: '$$M = N B I S \\sin\\alpha$$',
            note: 'Cẩn thận ký hiệu góc: ở công thức tóm tắt $\\alpha = (\\vec{n}, \\vec{B})$. Nếu đề bài gọi $\\alpha$ là góc giữa MẶT PHẲNG KHUNG DÂY và đường sức từ (như câu 5.60–5.62) thì $M = N B I S \\cos\\alpha$!'
          },
          {
            name: 'Lực Lorentz tác dụng lên hạt mang điện chuyển động',
            formula: '$$\\vec{F} = q\\vec{v}\\times\\vec{B}; \\quad F = |q|vB\\sin\\alpha$$',
            note: 'Lực Lorentz luôn vuông góc với $\\vec{v}$ nên KHÔNG sinh công ⇒ tốc độ $v$, độ lớn động lượng $p = mv$ và động năng $W_đ$ luôn KHÔNG ĐỔI (ngay cả trong từ trường không đều!).'
          },
          {
            name: 'Bán kính quỹ đạo tròn & Chu kỳ quay ($\\vec{v} \\perp \\vec{B}$)',
            formula: '$$R = \\frac{mv}{|q|B}; \\qquad T = \\frac{2\\pi m}{|q|B}; \\qquad f = \\frac{1}{T} = \\frac{|q|B}{2\\pi m}$$',
            note: 'Chu kỳ $T$ KHÔNG phụ thuộc vận tốc $v$ hay bán kính $R$! Hằng số: $e = 1,6\\cdot 10^{-19}\\text{ C}$, $m_e = 9,1\\cdot 10^{-31}\\text{ kg}$, $m_p = 1,67\\cdot 10^{-27}\\text{ kg}$.'
          }
        ]
      }
    ]
  }
];

/**
 * Bảng đáp án in gốc cuối Sách Bài Tập (trang 89–90 PDF)
 * Lưu ý giữ nguyên giá trị in trong sách (kể cả 2 lỗi số thứ tự in nhầm: 4.78->4.77 và 6.66->5.66 được ghi chú riêng)
 */
window.SBT_BOOK_KEYS = {
  3: {
    '3.1':'A','3.2':'D','3.3':'D','3.4':'A','3.5':'A','3.6':'A','3.7':'D','3.8':'B','3.9':'A','3.10':'B',
    '3.11':'A','3.12':'C','3.13':'A','3.14':'A','3.15':'B','3.16':'C','3.17':'C','3.18':'A','3.19':'D','3.20':'B',
    '3.21':'C','3.22':'A','3.23':'D','3.24':'B','3.25':'A','3.26':'A','3.27':'C','3.28':'B','3.29':'A','3.30':'A',
    '3.31':'B','3.32':'B','3.33':'A','3.34':'D','3.35':'A','3.36':'D','3.37':'C','3.38':'D','3.39':'A','3.40':'C',
    '3.41':'B','3.42':'B','3.43':'A','3.44':'A','3.45':'B','3.46':'C','3.47':'D','3.48':'C','3.49':'C','3.50':'B',
    '3.51':'A','3.52':'D','3.53':'A','3.54':'A','3.55':'C','3.56':'A','3.57':'D','3.58':'A','3.59':'B','3.60':'A',
    '3.61':'B','3.62':'D','3.63':'A','3.64':'D','3.65':'D','3.66':'B','3.67':'D','3.68':'A','3.69':'C','3.70':'D',
    '3.71':'A','3.72':'B','3.73':'C','3.74':'D','3.75':'A','3.76':'C','3.77':'C','3.78':'C','3.79':'A','3.80':'B',
    '3.81':'C','3.82':'D','3.83':'C','3.84':'C','3.85':'C','3.86':'B','3.87':'C','3.88':'D','3.89':'A','3.90':'B',
    '3.91':'D','3.92':'B','3.93':'C','3.94':'B','3.95':'B','3.96':'A','3.97':'B','3.98':'A','3.99':'C','3.100':'B'
  },
  4: {
    '4.1':'C','4.2':'C','4.3':'B','4.4':'C','4.5':'B','4.6':'C','4.7':'A','4.8':'D','4.9':'B','4.10':'B',
    '4.11':'D','4.12':'C','4.13':'D','4.14':'D','4.15':'A','4.16':'D','4.17':'B','4.18':'A','4.19':'C','4.20':'C',
    '4.21':'D','4.22':'B','4.23':'C','4.24':'A','4.25':'B','4.26':'D','4.27':'A','4.28':'C','4.29':'A','4.30':'B',
    '4.31':'D','4.32':'B','4.33':'D','4.34':'A','4.35':'D','4.36':'C','4.37':'D','4.38':'C','4.39':'C','4.40':'A',
    '4.41':'B','4.42':'C','4.43':'D','4.44':'A','4.45':'C','4.46':'C','4.47':'C','4.48':'A','4.49':'B','4.50':'A',
    '4.51':'D','4.52':'D','4.53':'A','4.54':'A','4.55':'B','4.56':'A','4.57':'A','4.58':'B','4.59':'B','4.60':'B',
    '4.61':'B','4.62':'C','4.63':'C','4.64':'C','4.65':'C','4.66':'A','4.67':'B','4.68':'B','4.69':'A','4.70':'C',
    '4.71':'C','4.72':'C','4.73':'B','4.74':'A','4.75':'D','4.76':'A','4.77':'D'
  },
  5: {
    '5.1':'D','5.2':'B','5.3':'B','5.4':'C','5.5':'B','5.6':'D','5.7':'B','5.8':'A','5.9':'B','5.10':'D',
    '5.11':'A','5.12':'B','5.13':'A','5.14':'A','5.15':'B','5.16':'C','5.17':'C','5.18':'B','5.19':'D','5.20':'B',
    '5.21':'C','5.22':'A','5.23':'B','5.24':'D','5.25':'B','5.26':'D','5.27':'D','5.28':'B','5.29':'A','5.30':'A',
    '5.31':'A','5.32':'D','5.33':'B','5.34':'C','5.35':'B','5.36':'B','5.37':'B','5.38':'D','5.39':'B','5.40':'A',
    '5.41':'A','5.42':'D','5.43':'A','5.44':'C','5.45':'A','5.46':'B','5.47':'B','5.48':'A','5.49':'B','5.50':'B',
    '5.51':'B','5.52':'C','5.53':'A','5.54':'D','5.55':'B','5.56':'A','5.57':'B','5.58':'B','5.59':'B','5.60':'B',
    '5.61':'A','5.62':'D','5.63':'D','5.64':'B','5.65':'A','5.66':'B','5.67':'B','5.68':'C','5.69':'D','5.70':'A',
    '5.71':'A','5.72':'B','5.73':'C','5.74':'C','5.75':'A','5.76':'B','5.77':'C','5.78':'A','5.79':'C','5.80':'B',
    '5.81':'B','5.82':'B'
  }
};
