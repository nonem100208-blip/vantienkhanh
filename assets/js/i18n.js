/* ==========================================================================
   VTK TRILINGUAL I18N ENGINE (Tiếng Việt · English · 简体中文)
   Supports full UI translation, kinetic typewriter, live bot demo scenarios,
   custom order brief builder, music widget, and VietQR payment labels.
   ========================================================================== */
(function () {
  const SUPPORTED_LANGS = ['vi', 'en', 'zh'];

  const TRANSLATIONS = {
    vi: {
      htmlLang: 'vi-VN',
      pageTitle: 'Văn Tiến Khánh — Thiết Kế Tool & Bot Theo Yêu Cầu | Trang Cá Nhân',
      metaDesc: 'Văn Tiến Khánh — Nhận làm Tool tự động hóa, Bot Telegram/Discord/API theo nhu cầu khách hàng (VI · EN · ZH) và không gian cá nhân.',

      // Header & Navigation
      brandRole: 'Tool · Bot · Web Studio',
      navIntro: 'Giới thiệu',
      navServices: 'Tool · Bot · Web',
      navStudio: 'Demo & Báo giá',
      navVibe: 'Góc cá nhân',
      navConnect: 'Kết nối & Thanh toán',
      mobNavHome: 'Trang đầu',
      mobNavServices: 'Dịch vụ',
      mobNavVibe: 'Cá nhân',
      mobNavPay: 'Thanh toán',
      clockCity: 'Hà Nội',
      musicLabel: 'Nhạc',
      musicOn: 'BẬT',
      musicOff: 'TẮT',
      themeTooltip: 'Đổi giao diện Sáng / Tối',

      // Hero Section
      heroAvail: 'Đang nhận dự án · Thiết kế Tool, Bot & Website theo yêu cầu',
      heroGreeting: 'Xin chào, mình là',
      heroName: 'Văn Tiến Khánh',
      heroRoles: [
        'Thiết kế Tool Tự Động Hóa theo yêu cầu',
        'Phát triển Bot Telegram · Discord · Đa nền tảng',
        'Thiết kế Website · Landing Page sang trọng chuẩn yêu cầu',
        'Tối ưu quy trình · Tiết kiệm 90% thời gian thủ công'
      ],
      heroBio: 'Mình chuyên thiết kế & lập trình <strong>Tool tự động hóa</strong>, <strong>Bot thông minh</strong> và <strong>Website theo yêu cầu</strong> bám sát đúng nhu cầu riêng của bạn — đồng thời đây cũng là góc nhỏ lưu giữ âm nhạc và kết nối bạn bè.',
      vibeTag1: 'Làm Tool & Bot 1-1',
      vibeTag2: 'Tự động hóa & API',
      vibeTag3: 'Hỗ trợ VI · EN · 中文',
      vibeTag4: 'Hà Nội, VN',
      ctaOrder: 'Đặt làm Tool / Bot ngay',
      ctaTelegram: 'Nhắn Telegram',
      ctaQr: 'VietQR & USDT',
      stat1Val: '100%',
      stat1Label: 'Thiết kế riêng theo ý khách',
      stat2Val: '24/7',
      stat2Label: 'Vận hành mượt & ổn định',
      stat3Val: '3 Ngôn ngữ',
      stat3Label: 'Tiếng Việt · English · 中文',

      // Hero 3D Pass
      passBadge: 'DEVELOPER & CREATOR PASS',
      passLocation: 'Hà Nội · Sẵn sàng hỗ trợ',
      passVerifiedTitle: 'Chính chủ Văn Tiến Khánh',
      passRoleLine: 'Custom Automation · Bot Architect',
      passVip1Val: '1-1',
      passVip1Lbl: 'May đo theo ý',
      passVip2Val: '100%',
      passVip2Lbl: 'Bảo mật dữ liệu',
      passVip3Val: '24/7',
      passVip3Lbl: 'Hỗ trợ tận tâm',
      passChipFb: 'Facebook',
      passChipTg: 'Telegram',
      passChipTiktok: 'TikTok',
      passChipLocket: 'Locket',
      passChipQr: 'VietQR / USDT',
      musicPlaying: 'Đang phát nhạc nền',
      musicPaused: 'Nhạc nền · Bấm để phát',
      musicPlayHint: 'Bấm để phát nhạc thư giãn',
      musicNextTitle: 'Đổi bài kế tiếp',

      // Marquee items
      marquee: [
        'Telegram Bot & Mini App',
        'Discord Automation Bot',
        'Tool Tự Động Hóa Trình Duyệt',
        'Chạy Đa Luồng & Quản Lý Proxy',
        'Thiết Kế Website & Landing Page Theo Yêu Cầu',
        'Tích Hợp VietQR · USDT & Webhook Tự Động',
        'AI Chatbot (GPT · Claude · Gemini)',
        'Phần Mềm Windows GUI Theo Yêu Cầu'
      ],

      // Services Section
      srvBadge: 'Dịch vụ lập trình & thiết kế theo yêu cầu',
      srvHeading: 'Nhận làm Tool, Bot &amp; Web <span>chuẩn theo nhu cầu của bạn.</span>',
      srvSub: 'Biến mọi thao tác thủ công lặp đi lặp lại thành công cụ tự động chạy mượt chỉ với 1 cú nhấp chuột — bảo mật, tốc độ cao và dễ sử dụng ngay cả khi bạn không rành kỹ thuật.',

      srv1Tag: 'Phổ biến nhất',
      srv1Title: 'Bot Telegram · Discord · Chat Tự Động',
      srv1Desc: 'Xây dựng hệ thống bot thông minh phục vụ kinh doanh, quản trị nhóm, CSKH và thông báo tự động 24/7.',
      srv1Feat1: 'Bot bán hàng, check thanh toán VietQR / Crypto tự động realtime',
      srv1Feat2: 'Quản lý group, duyệt thành viên, lọc spam & phân quyền thông minh',
      srv1Feat3: 'Bắn thông báo đơn hàng, biến động số dư, tín hiệu giá tức thì',
      srv1Feat4: 'Tích hợp AI trả lời khách hàng & Telegram Mini App hiện đại',
      srv1Btn: 'Đặt làm Bot ngay',

      srv2Tag: 'Hiệu suất cao',
      srv2Title: 'Tool Tự Động Hóa Web · PC · Đa Luồng',
      srv2Desc: 'Tự động hóa mọi quy trình thao tác trên trình duyệt, giả lập hoặc máy tính với tốc độ đa luồng vượt trội.',
      srv2Feat1: 'Điều khiển trình duyệt tự động (Playwright, Selenium, Antidetect)',
      srv2Feat2: 'Hỗ trợ đa luồng (Multi-thread), gắn Proxy, quản lý hàng loạt profile',
      srv2Feat3: 'Auto đăng bài, nuôi tài khoản, điểm danh, làm tác vụ lặp lại',
      srv2Feat4: 'Giao diện tiếng Việt / Anh / Trung trực quan, bấm 1 nút là chạy',
      srv2Btn: 'Đặt làm Tool Automation',

      srv3Tag: 'Giao diện sang trọng',
      srv3Title: 'Thiết Kế Website Theo Yêu Cầu',
      srv3Desc: 'Thiết kế & lập trình website cá nhân, landing page giới thiệu dịch vụ và web bán hàng tự động với giao diện hiện đại, mượt mà trên mọi thiết bị.',
      srv3Feat1: 'Web cá nhân (Portfolio/Bio), Landing Page & Website thương hiệu độc quyền',
      srv3Feat2: 'Web dịch vụ / bán hàng tích hợp thanh toán VietQR & USDT tự động',
      srv3Feat3: 'Tốc độ tải siêu nhanh, chuẩn SEO, hiển thị đẹp trên Điện thoại & Máy tính',
      srv3Feat4: 'Hỗ trợ đa ngôn ngữ (Việt · Anh · Trung), dễ quản trị & gắn tên miền riêng',
      srv3Btn: 'Đặt thiết kế Website',

      srv4Tag: 'May đo 1-1',
      srv4Title: 'Phần Mềm &amp; Công Cụ Thiết Kế Riêng',
      srv4Desc: 'Bạn có ý tưởng hoặc bài toán riêng biệt? Mình lắng nghe và code giải pháp độc quyền phục vụ đúng quy trình của bạn.',
      srv4Feat1: 'Đóng gói file .EXE chạy ngay trên Windows hoặc treo VPS Cloud 24/7',
      srv4Feat2: 'Bảo mật dữ liệu tuyệt đối, không chia sẻ logic riêng của khách hàng',
      srv4Feat3: 'Tùy chọn bàn giao Full Source Code hoặc cấp bản quyền riêng',
      srv4Feat4: 'Kèm hướng dẫn chi tiết + Bảo hành lỗi & hỗ trợ nâng cấp nhanh',
      srv4Btn: 'Tư vấn ý tưởng riêng',
      frag1Cmd: '/kich_hoat_vip · Đơn #VTK-842',
      frag1Paid: 'VietQR +1.500.000đ · Đã khớp (0.9s)',
      frag1Key: 'Đã cấp License Key & mở quyền nhóm VIP',
      frag2In: 'Kịch bản',
      frag2Core: 'VTK Core',
      frag2L1: 'Luồng #01 · Proxy',
      frag2L2: 'Luồng #02 · Trình duyệt',
      frag2L3: '250/250 xong · 0 lỗi',
      frag3Status: '99 Điểm tốc độ · Tải 0.4s',
      frag3Pay: 'Thanh toán VietQR & USDT',
      frag4Step1: 'Code riêng 1-1',
      frag4Step2: 'Đóng gói .EXE / VPS',
      frag4Step3: 'Bàn giao Source / Key',

      // Workflow Steps
      wfStep1Num: 'BƯỚC 01',
      wfStep1Title: 'Mô tả nhu cầu',
      wfStep1Desc: 'Gửi ý tưởng hoặc thao tác bạn muốn làm tự động qua Telegram / Facebook. Tư vấn giải pháp miễn phí.',
      wfStep2Num: 'BƯỚC 02',
      wfStep2Title: 'Báo giá minh bạch',
      wfStep2Desc: 'Thống nhất rõ tính năng, chi phí hợp lý và thời gian bàn giao cụ thể trước khi tiến hành.',
      wfStep3Num: 'BƯỚC 03',
      wfStep3Title: 'Code & Gửi Demo',
      wfStep3Desc: 'Tối ưu hiệu năng, gửi video demo hoặc bản chạy thử để bạn kiểm tra đúng ý 100%.',
      wfStep4Num: 'BƯỚC 04',
      wfStep4Title: 'Bàn giao & Bảo hành',
      wfStep4Desc: 'Bàn giao đầy đủ công cụ, hướng dẫn sử dụng tận tình và đồng hành bảo hành kỹ thuật 1-1.',
      featuredRibbon: 'ĐƯỢC ĐẶT NHIỀU NHẤT',
      ctaBannerTag: 'TƯ VẤN & BÁO GIÁ TRỰC TIẾP 1-1',
      ctaBannerTitle: 'Bạn đã có ý tưởng <span>Tool, Bot hoặc Website</span> riêng?',
      ctaBannerSub: 'Nhắn trực tiếp cho mình qua Telegram để được tư vấn hướng làm tối ưu và nhận báo giá nhanh hoàn toàn miễn phí.',
      ctaBannerBtn: 'Trao đổi ngay trên Telegram',

      // Interactive Studio (Simulator + Custom Brief Builder)
      studioBadge: 'Trải nghiệm thực tế & Đặt hàng nhanh',
      studioHeading: 'Xem thử vận hành &amp; <span>gửi yêu cầu trong 30 giây.</span>',
      studioSub: 'Chọn kịch bản bên trái để xem cách Tool / Bot hoạt động, hoặc điền nhanh nhu cầu bên phải để nhắn trực tiếp cho mình.',

      simWindowTitle: 'vtk-engine — Mô phỏng Bot & Tool Trực Tiếp',
      simTab1: 'Bot Telegram',
      simTab2: 'Tool Đa Luồng',
      simTab3: 'Theo Dõi API',
      simRunBtn: 'Chạy lại kịch bản',
      simCmdHint: 'Mẹo: Bấm nút lệnh nhanh hoặc gõ help, skills, demo, contact, music, matrix vào dòng lệnh bên dưới!',
      simInputPlaceholder: 'Gõ lệnh (vd: help, skills, contact, matrix)...',

      // Brief Builder Form
      formBadge: 'BÁO GIÁ NHANH 1-1',
      formTitle: 'Gửi yêu cầu làm Tool / Bot',
      formSub: 'Chọn các tùy chọn bên dưới — hệ thống sẽ tự tạo bản mô tả gọn gàng bằng ngôn ngữ bạn đang chọn để gửi ngay cho mình.',
      formTypeLabel: '1. Bạn đang cần làm gì?',
      formTypes: {
        bot: 'Bot Telegram / Discord',
        auto: 'Tool Tự Động Hóa (Web/PC)',
        web: 'Thiết Kế Website Theo Yêu Cầu',
        data: 'Thiết Kế Website Theo Yêu Cầu',
        custom: 'Phần Mềm / Ý Tưởng Riêng'
      },
      formPlatLabel: '2. Nền tảng mong muốn',
      formPlats: {
        win: 'Máy tính Windows (.exe)',
        cloud: 'Chạy Online 24/7 (VPS/Web)',
        chat: 'Chạy trên Telegram / Discord',
        advise: 'Cần tư vấn thêm'
      },
      formTimeLabel: '3. Mức độ ưu tiên',
      formTimes: {
        flex: 'Linh hoạt · Tối ưu chi phí',
        std: 'Tiêu chuẩn (2–5 ngày)',
        urgent: 'Cần gấp · Ưu tiên làm ngay'
      },
      formDescLabel: '4. Mô tả ngắn nhu cầu của bạn',
      formDescPlaceholder: 'Ví dụ: Mình cần làm 1 Bot Telegram tự động kiểm tra giao dịch VietQR và cấp link vào nhóm VIP cho khách, hoặc Tool tự động hóa thao tác trên web...',
      formSendTg: 'Gửi qua Telegram (@iamkyto)',
      formSendFb: 'Chép nội dung & Mở Facebook',
      formCopyOnly: 'Sao chép bản mô tả',
      formGuarantee: 'Phản hồi nhanh · Bảo mật tuyệt đối ý tưởng & dữ liệu khách hàng',

      // Personal Vibe Section
      vibeBadge: 'Góc nhỏ đời thường',
      vibeHeading: 'Đằng sau những dòng code — <span>trẻ trung, giản dị &amp; tích cực.</span>',
      vibeSub: 'Ngoài công việc làm Tool & Bot cho khách hàng trong và ngoài nước, đây là vài điều quen thuộc tạo nên năng lượng mỗi ngày của mình.',
      vibeCard1Title: 'Đam mê tối ưu & Sáng tạo',
      vibeCard1Desc: 'Luôn thích biến những quy trình phức tạp, tốn sức thành công cụ gọn gàng, đẹp mắt và chạy mượt chỉ trong tích tắc.',
      vibeCard2Title: 'Gu âm nhạc & Góc chill',
      vibeCard2Desc: 'Thích bật vài bản nhạc quen thuộc lúc ngồi code đêm, đi dạo phố Hà Nội hoặc cà phê trò chuyện thoải mái cùng bạn bè.',
      vibeCard3Title: 'Làm việc tử tế & Lâu dài',
      vibeCard3Desc: 'Cởi mở, rõ ràng và trọng chữ tín — dù là bạn bè ghé chơi hay khách hàng đặt làm dự án đều luôn nhận được sự hỗ trợ nhiệt tình nhất.',
      passSerial: 'NO. VTK-2026 // VERIFIED STUDIO',
      vibe1Tag1: 'Kiến trúc gọn sạch',
      vibe1Tag2: 'Đa luồng siêu tốc',
      vibe1Tag3: 'Uptime 99.9%',
      vibe2Tag1: 'Code đêm & Nhạc chill',
      vibe2Tag2: 'Cà phê phố Hà Nội',
      vibe2Tag3: 'Năng lượng tích cực',
      vibe3Tag1: 'Bảo mật tuyệt đối',
      vibe3Tag2: 'Bàn giao đúng hẹn',
      vibe3Tag3: 'Bảo hành 1-1',
      tgLivePill: 'NHANH NHẤT',

      // Optional Admin Sections
      optProductsBadge: 'Sản phẩm & Công cụ có sẵn',
      optProductsHeading: 'Kho Tool &amp; Dịch vụ <span>nổi bật</span>',
      optPostsBadge: 'Bài viết & Chia sẻ',
      optPostsHeading: 'Góc cập nhật &amp; <span>khoảnh khắc</span>',
      prodTagService: 'Dịch vụ uy tín',
      prodTagProduct: 'Sản phẩm / Tool',
      prodPriceContact: 'Liên hệ báo giá',
      prodOrderBtn: 'Đặt mua / Tư vấn',
      prodTgBtn: 'Nhắn Telegram',
      newsReadMore: 'Đọc chi tiết',

      // Connect & Payment Section
      connBadge: 'Kết nối trực tiếp 24/7',
      connHeading: 'Liên hệ &amp; <span>Mạng xã hội</span>',
      connSub: 'Trao đổi yêu cầu làm Tool / Bot hoặc kết bạn trò chuyện trực tiếp với mình qua các kênh chính chủ bên dưới.',
      shareRowTitle: 'Chia sẻ trang cá nhân',
      tgQuickNote: 'Khuyên dùng để trao đổi làm Tool & Bot nhanh nhất',
      fbQuickNote: 'Trang cá nhân chính chủ — Kết bạn & Nhắn tin',
      tiktokQuickNote: 'Kênh TikTok chính chủ — Video & Chia sẻ',
      locketQuickNote: 'Kết bạn Locket — Khoảnh khắc đời thường',

      payBadge: 'Thanh toán Nội địa & Quốc tế',
      payHeading: 'Ngân hàng <span>VietQR &amp; Ví USDT</span>',
      paySub: 'Hỗ trợ chuyển khoản nhanh qua VietQR nội địa hoặc thanh toán quốc tế bằng USDT (Mạng BEP20 / BNB Smart Chain).',
      bankTierLabel: 'THẺ THANH TOÁN CHÍNH CHỦ',
      bankCopyBtn: 'Chép STK',
      bankHolderCaption: 'CHỦ TÀI KHOẢN',
      bankQrBtn: 'Mã VietQR',
      usdtTierLabel: 'VÍ TIỀN MÃ HÓA · CRYPTO WALLET',
      usdtNetworkBadge: 'BEP20 · BSC',
      usdtCopyBtn: 'Chép Ví',
      usdtQrBtn: 'QR USDT',
      usdtAddrCaption: 'ĐỊA CHỈ VÍ USDT (MẠNG BEP20 / BNB SMART CHAIN)',
      usdtWarning: 'Chỉ gửi USDT đúng mạng BEP20 (BNB Smart Chain)',
      noPaymentConfigured: 'Chưa cấu hình tài khoản thanh toán.',

      // Modal & Footer & Toasts
      modalTabBank: 'Ngân hàng VietQR',
      modalTabUsdt: 'USDT (BEP20)',
      qrModalTitle: 'Quét Mã VietQR Chính Chủ',
      qrModalDesc: 'Mở ứng dụng Ngân hàng bất kỳ để quét mã chuyển khoản nhanh',
      qrAccountPrefix: 'Số tài khoản',
      usdtModalTitle: 'Thanh Toán USDT (BEP20)',
      usdtModalDesc: 'Quét mã QR hoặc sao chép địa chỉ ví mạng BNB Smart Chain (BEP20)',
      usdtModalCopyBtn: 'Sao chép địa chỉ ví USDT',
      footerCopyright: 'Thiết kế Tool & Bot theo yêu cầu · Góc nhỏ cá nhân.',
      footerTop: 'Đầu trang',
      footerServices: 'Dịch vụ Tool/Bot',

      toastCopiedLink: 'Đã sao chép địa chỉ vantienkhanh.id.vn!',
      toastCopiedStk: 'Đã sao chép số tài khoản ngân hàng!',
      toastCopiedUsdt: 'Đã sao chép địa chỉ ví USDT (BEP20)!',
      toastCopiedBrief: 'Đã chép nội dung yêu cầu! Hãy dán gửi cho Khánh nhé.',
      toastOpeningTg: 'Đang mở Telegram @iamkyto để trao đổi...',
      toastLangChanged: 'Đã chuyển ngôn ngữ: Tiếng Việt 🇻🇳',
      toastMusicPlaying: 'Đang phát: ',

      // Brief message template
      briefHeader: '👋 Xin chào Văn Tiến Khánh! Mình muốn trao đổi đặt làm dự án:',
      briefTypeKey: '• Hạng mục',
      briefPlatKey: '• Nền tảng',
      briefTimeKey: '• Tiến độ',
      briefDescKey: '• Chi tiết nhu cầu',
      briefDefaultDesc: 'Mình muốn được tư vấn chi tiết hơn về giải pháp & báo giá.',

      // Live Simulation Scenarios
      simScenarios: {
        bot: [
          { t: '00:01', tag: 'INIT', color: '#38bdf8', msg: 'Khởi động VTK Telegram Bot Engine v4.2 (Webhook 24/7)...' },
          { t: '00:02', tag: 'EVENT', color: '#a78bfa', msg: 'Khách hàng @client_vip gửi lệnh /order_tool (Ngôn ngữ: Tiếng Việt)' },
          { t: '00:03', tag: 'VIETQR', color: '#34d399', msg: 'Tự động tạo mã thanh toán VietQR & theo dõi giao dịch realtime...' },
          { t: '00:04', tag: 'PAID', color: '#10b981', msg: 'Xác nhận thanh toán thành công trong 1.2s! Tự động kích hoạt License Key & gửi thông báo cho Admin.' }
        ],
        auto: [
          { t: '00:01', tag: 'CORE', color: '#38bdf8', msg: 'Khởi chạy VTK Multi-Thread Automation · 12 luồng song song + Proxy Pool...' },
          { t: '00:02', tag: 'TASK', color: '#f59e0b', msg: '[Luồng #01 → #12] Đăng nhập tự động, vượt kiểm tra & thực thi kịch bản...' },
          { t: '00:03', tag: 'SYNC', color: '#a78bfa', msg: 'Đã xử lý xong 250/250 tác vụ không lỗi · Tự động lưu báo cáo ra Google Sheets.' },
          { t: '00:04', tag: 'DONE', color: '#10b981', msg: 'Hoàn tất trong 18.4 giây (Tiết kiệm ~4 giờ thao tác tay cho khách hàng!).' }
        ],
        api: [
          { t: '00:01', tag: 'API', color: '#38bdf8', msg: 'Kết nối luồng dữ liệu Realtime REST API & Web Scraper...' },
          { t: '00:02', tag: 'SCAN', color: '#f59e0b', msg: 'Quét 1,500 mục dữ liệu/phút · Phát hiện 3 biến động giá mục tiêu!' },
          { t: '00:03', tag: 'HOOK', color: '#a78bfa', msg: 'Đồng bộ JSON tức thì về Dashboard + Bắn cảnh báo về Telegram trong 85ms.' },
          { t: '00:04', tag: 'OK', color: '#10b981', msg: 'Hệ thống đang canh gác ổn định 24/7 · Độ trễ trung bình: 64ms.' }
        ]
      },

      // Terminal Commands Localized Output
      termHelp: `Các lệnh khả dụng:<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">services</span> — Xem các dịch vụ nhận làm Tool & Bot<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">skills</span> &nbsp;&nbsp;— Công nghệ & ngôn ngữ lập trình sử dụng<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">demo</span> &nbsp;&nbsp;&nbsp;&nbsp;— Chạy lại mô phỏng tự động hóa<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">contact</span> &nbsp;— Thông tin liên hệ đặt làm dự án<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">music</span> &nbsp;&nbsp;&nbsp;— Bật / Tạm dừng nhạc nền<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">matrix</span> &nbsp;&nbsp;— Bật / Tắt hiệu ứng mưa mã Matrix<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">clear</span> &nbsp;&nbsp;&nbsp;— Xóa sạch màn hình console`,
      termServices: `<span style="color:#34d399;font-weight:700;">[DỊCH VỤ THIẾT KẾ RIÊNG THEO YÊU CẦU]</span><br>
  1. Bot Telegram / Discord / Zalo (CSKH, Bán hàng, Báo số dư, AI)<br>
  2. Tool Tự Động Hóa Trình Duyệt & PC Đa Luồng (Playwright, Proxy, GUI)<br>
  3. Tool Cào Dữ Liệu, Check Live & Đấu Nối API / Google Sheets<br>
  4. Phần mềm tùy biến 1-1 hỗ trợ đa ngôn ngữ (VI · EN · ZH)`,
      termContact: `<span style="color:#38bdf8;font-weight:700;">[LIÊN HỆ VĂN TIẾN KHÁNH]</span><br>
  • Telegram (Nhanh nhất): <a href="https://t.me/iamkyto" target="_blank" style="color:#34d399;text-decoration:underline;">https://t.me/iamkyto (@iamkyto)</a><br>
  • Facebook: <a href="https://www.facebook.com/khanhtinevna008" target="_blank" style="color:#34d399;text-decoration:underline;">fb.com/khanhtinevna008</a><br>
  • Website: vantienkhanh.id.vn`,
      termUnknown: 'Lệnh không tồn tại. Gõ <span style="color:#38bdf8;">help</span> để xem danh sách lệnh.'
    },

    /* ======================================================================
       ENGLISH (EN)
       ====================================================================== */
    en: {
      htmlLang: 'en',
      pageTitle: 'Van Tien Khanh — Custom Tool & Bot Developer | Personal Space',
      metaDesc: 'Van Tien Khanh — Bespoke Automation Tools, Telegram/Discord Bots & API Integration tailored to your workflow (EN · VI · ZH).',

      brandRole: 'Tool · Bot · Web Studio',
      navIntro: 'Overview',
      navServices: 'Tools · Bots · Web',
      navStudio: 'Live Demo & Quote',
      navVibe: 'Personal Vibe',
      navConnect: 'Connect & Pay',
      mobNavHome: 'Home',
      mobNavServices: 'Services',
      mobNavVibe: 'About',
      mobNavPay: 'Pay',
      clockCity: 'Hanoi, VN',
      musicLabel: 'Music',
      musicOn: 'ON',
      musicOff: 'OFF',
      themeTooltip: 'Toggle Light / Dark Theme',

      heroAvail: 'Open for Commissions · Custom Tools, Bots & Websites',
      heroGreeting: "Hello, I'm",
      heroName: 'Van Tien Khanh',
      heroRoles: [
        'Bespoke Automation Tools Built on Demand',
        'Telegram · Discord · Multi-Platform Bots',
        'Custom Website Design · Modern Web Experiences',
        'Workflow Engineering · Save 90% Manual Effort'
      ],
      heroBio: 'I design and engineer high-speed <strong>custom automation tools</strong>, <strong>intelligent bots</strong>, and <strong>bespoke websites</strong> tailored 100% to your needs — alongside a cozy personal corner for music and meaningful connections.',
      vibeTag1: '1-on-1 Custom Build',
      vibeTag2: 'Automation & APIs',
      vibeTag3: 'EN · VI · 中文 Support',
      vibeTag4: 'Hanoi, Vietnam',
      ctaOrder: 'Request a Custom Tool / Bot',
      ctaTelegram: 'Message on Telegram',
      ctaQr: 'USDT & QR Pay',
      stat1Val: '100%',
      stat1Label: 'Tailored to Your Workflow',
      stat2Val: '24/7',
      stat2Label: 'Reliable Cloud / PC Uptime',
      stat3Val: 'Trilingual',
      stat3Label: 'English · Tiếng Việt · 中文',

      passBadge: 'DEVELOPER & CREATOR PASS',
      passLocation: 'Hanoi · Available Worldwide',
      passVerifiedTitle: 'Verified — Van Tien Khanh',
      passRoleLine: 'Custom Automation · Bot Architect',
      passVip1Val: '1-on-1',
      passVip1Lbl: 'Bespoke Build',
      passVip2Val: '100%',
      passVip2Lbl: 'Private & Safe',
      passVip3Val: '24/7',
      passVip3Lbl: 'Direct Support',
      passChipFb: 'Facebook',
      passChipTg: 'Telegram',
      passChipTiktok: 'TikTok',
      passChipLocket: 'Locket',
      passChipQr: 'USDT / QR',
      musicPlaying: 'Now Playing',
      musicPaused: 'Ambient Music · Paused',
      musicPlayHint: 'Click to play chill track',
      musicNextTitle: 'Next track',

      marquee: [
        'Telegram Bots & Mini Apps',
        'Discord Automation Bots',
        'Browser & Web Automation',
        'Multi-Threaded Proxy Engines',
        'Custom Website & Landing Page Design',
        'USDT · VietQR & Webhook Integrations',
        'AI Agents (GPT · Claude · Gemini)',
        'Custom Windows GUI Software'
      ],

      srvBadge: 'Bespoke Design & Engineering',
      srvHeading: 'Custom Tools, Bots &amp; Websites <span>built around your exact needs.</span>',
      srvSub: 'Turn repetitive manual tasks into fast, one-click automated systems — cleanly engineered, private, and effortless to operate even with zero coding background.',

      srv1Tag: 'Most Popular',
      srv1Title: 'Telegram · Discord · Automated Chatbots',
      srv1Desc: 'Smart, instant-response bots for automated sales, community management, customer support, and 24/7 real-time alerts.',
      srv1Feat1: 'Auto-fulfillment, payment verification (VietQR / Crypto / APIs) & VIP access',
      srv1Feat2: 'Group moderation, member onboarding, anti-spam & role automation',
      srv1Feat3: 'Instant alerts for orders, balance changes, and market/price signals',
      srv1Feat4: 'AI LLM integration (OpenAI / Claude / Gemini) & Telegram Mini Apps',
      srv1Btn: 'Commission a Custom Bot',

      srv2Tag: 'High Speed',
      srv2Title: 'Web, Desktop & Multi-Thread Automation',
      srv2Desc: 'Automate complex browser actions, account workflows, and repetitive desktop routines with high-concurrency multi-threading.',
      srv2Feat1: 'Headless & antidetect browser automation (Playwright, Selenium)',
      srv2Feat2: 'Multi-threaded execution, proxy rotation & multi-profile management',
      srv2Feat3: 'Automated posting, scheduled tasks, form filling & batch operations',
      srv2Feat4: 'Clean, intuitive Desktop/Web UI — launch everything with a single click',
      srv2Btn: 'Order an Automation Tool',

      srv3Tag: 'Bespoke Design',
      srv3Title: 'Custom Website Design &amp; Development',
      srv3Desc: 'Design and build sleek personal portfolios, high-converting landing pages, and automated digital storefronts tailored to your brand.',
      srv3Feat1: 'Luxury personal bio sites, portfolios & bespoke brand landing pages',
      srv3Feat2: 'Automated service & digital shop websites with USDT / QR payment hooks',
      srv3Feat3: 'Ultra-fast loading, SEO-ready architecture, flawless on Mobile & Desktop',
      srv3Feat4: 'Trilingual support (EN · VI · ZH), easy admin dashboard & custom domain setup',
      srv3Btn: 'Order a Custom Website',

      srv4Tag: '1-on-1 Bespoke',
      srv4Title: 'Tailor-Made Software &amp; Internal Utilities',
      srv4Desc: 'Have a unique idea or internal workflow? Tell me how you work and I will build a private tool exclusively for you.',
      srv4Feat1: 'Standalone Windows .EXE app or 24/7 cloud/VPS background deployment',
      srv4Feat2: 'Strict confidentiality — your business logic and data stay 100% private',
      srv4Feat3: 'Flexible delivery: compiled app, license-key protection, or full source code',
      srv4Feat4: 'Step-by-step user guide + dedicated 1-on-1 warranty & upgrade support',
      srv4Btn: 'Discuss Your Custom Idea',
      frag1Cmd: '/activate_vip · Order #VTK-842',
      frag1Paid: 'USDT +120.00 · Verified (0.9s)',
      frag1Key: 'License Key issued & VIP role granted',
      frag2In: 'Tasks',
      frag2Core: 'VTK Core',
      frag2L1: 'Worker #01 · Proxy',
      frag2L2: 'Worker #02 · Browser',
      frag2L3: '250/250 Done · 0 err',
      frag3Status: '99 Perf Score · 0.4s Load',
      frag3Pay: 'Auto USDT & QR Checkout',
      frag4Step1: '1-on-1 Build',
      frag4Step2: '.EXE / 24/7 VPS',
      frag4Step3: 'Source / License',

      wfStep1Num: 'STEP 01',
      wfStep1Title: 'Share Your Idea',
      wfStep1Desc: 'Describe the workflow or bot you want via Telegram or Facebook. Free technical consultation.',
      wfStep2Num: 'STEP 02',
      wfStep2Title: 'Clear Quote & Plan',
      wfStep2Desc: 'Receive transparent pricing, feature scope, and exact delivery timeline upfront before starting.',
      wfStep3Num: 'STEP 03',
      wfStep3Title: 'Build & Live Demo',
      wfStep3Desc: 'Clean, optimized development with live video walkthroughs or test builds to verify every detail.',
      wfStep4Num: 'STEP 04',
      wfStep4Title: 'Handover & Support',
      wfStep4Desc: 'Full delivery with clear documentation, setup assistance, and responsive 1-on-1 warranty support.',
      featuredRibbon: 'FLAGSHIP SERVICE',
      ctaBannerTag: 'DIRECT 1-ON-1 CONSULTATION',
      ctaBannerTitle: 'Have a custom <span>Tool, Bot, or Website</span> idea in mind?',
      ctaBannerSub: 'Message me directly on Telegram for a free technical walkthrough and a clear, fast quote tailored to your budget.',
      ctaBannerBtn: 'Chat Now on Telegram',

      studioBadge: 'Interactive Preview & Instant Brief',
      studioHeading: 'Watch it in action &amp; <span>request yours in 30 seconds.</span>',
      studioSub: 'Switch scenarios on the left to preview how my bots & tools execute, or configure your project brief on the right to reach me directly.',

      simWindowTitle: 'vtk-engine — Live Bot & Automation Simulator',
      simTab1: 'Telegram Bot',
      simTab2: 'Multi-Thread Tool',
      simTab3: 'API Monitor',
      simRunBtn: 'Replay Scenario',
      simCmdHint: 'Tip: Click a quick-command chip or type help, skills, demo, contact, music, matrix below!',
      simInputPlaceholder: 'Type a command (e.g., help, skills, contact, matrix)...',

      formBadge: 'DIRECT 1-ON-1 QUOTE',
      formTitle: 'Build Your Custom Project Brief',
      formSub: 'Pick your preferences below — a clean project summary will be generated in English so we can start chatting right away.',
      formTypeLabel: '1. What would you like me to build?',
      formTypes: {
        bot: 'Telegram / Discord Bot',
        auto: 'Automation Tool (Web/PC)',
        web: 'Custom Website Design & Development',
        data: 'Custom Website Design & Development',
        custom: 'Custom Software / Other'
      },
      formPlatLabel: '2. Preferred Platform',
      formPlats: {
        win: 'Windows Desktop (.exe)',
        cloud: '24/7 Cloud / Web Server',
        chat: 'Inside Telegram / Discord',
        advise: 'Not sure — Advise me'
      },
      formTimeLabel: '3. Timeline / Priority',
      formTimes: {
        flex: 'Flexible · Best Value',
        std: 'Standard (2–5 days)',
        urgent: 'Urgent · Express Build'
      },
      formDescLabel: '4. Briefly describe your workflow or idea',
      formDescPlaceholder: 'Example: I need a Telegram bot that monitors API/payment webhooks and auto-manages VIP members, or a multi-threaded browser tool that automates...',
      formSendTg: 'Send via Telegram (@iamkyto)',
      formSendFb: 'Copy Brief & Open Facebook',
      formCopyOnly: 'Copy Brief Text',
      formGuarantee: 'Fast response · 100% NDA-level privacy for your ideas & workflows',

      vibeBadge: 'Beyond the Keyboard',
      vibeHeading: 'Behind the code — <span>youthful, grounded &amp; positive.</span>',
      vibeSub: 'Outside building custom tools and bots for clients worldwide, here is a glimpse into my everyday rhythm and mindset.',
      vibeCard1Title: 'Craftsmanship & Efficiency',
      vibeCard1Desc: 'Passionate about turning tedious, repetitive tasks into sleek, reliable tools that save people hours every single day.',
      vibeCard2Title: 'Music & Coffee Flow',
      vibeCard2Desc: 'Always coding with good melodies on loop, enjoying Hanoi street coffee, and keeping creative energy light and genuine.',
      vibeCard3Title: 'Trust & Long-Term Partnership',
      vibeCard3Desc: 'Friendly, transparent, and dependable — whether you stop by as a friend or partner with me on a custom software build.',
      passSerial: 'NO. VTK-2026 // VERIFIED STUDIO',
      vibe1Tag1: 'Clean Architecture',
      vibe1Tag2: 'High Concurrency',
      vibe1Tag3: '99.9% Uptime',
      vibe2Tag1: 'Late-Night Coding',
      vibe2Tag2: 'Hanoi Street Coffee',
      vibe2Tag3: 'Positive Flow',
      vibe3Tag1: '100% Confidential',
      vibe3Tag2: 'On-Time Delivery',
      vibe3Tag3: '1-on-1 Warranty',
      tgLivePill: 'FASTEST',

      optProductsBadge: 'Ready-Made Tools & Services',
      optProductsHeading: 'Featured <span>Tools &amp; Packages</span>',
      optPostsBadge: 'Updates & Notes',
      optPostsHeading: 'Recent <span>Moments &amp; Shares</span>',
      prodTagService: 'Verified Service',
      prodTagProduct: 'Tool / Product',
      prodPriceContact: 'Contact for Quote',
      prodOrderBtn: 'Order / Inquire',
      prodTgBtn: 'Telegram Chat',
      newsReadMore: 'Read article',

      connBadge: 'Direct Channels · 24/7',
      connHeading: 'Get in touch &amp; <span>Social Links</span>',
      connSub: 'Reach out anytime to discuss a custom Tool / Bot project or connect with me directly via official channels.',
      shareRowTitle: 'Copy & Share Website Link',
      tgQuickNote: 'Fastest channel for Custom Tool & Bot inquiries',
      fbQuickNote: 'Official Personal Profile — Connect & Message',
      tiktokQuickNote: 'Official TikTok — Short Videos & Updates',
      locketQuickNote: 'Add on Locket — Everyday Moments',

      payBadge: 'Global & Local Settlement',
      payHeading: 'USDT (BEP20) &amp; <span>Bank VietQR</span>',
      paySub: 'Instant global crypto settlement via USDT (BEP20 / BNB Smart Chain) or local bank transfer via VietQR.',
      bankTierLabel: 'VERIFIED PERSONAL ACCOUNT',
      bankCopyBtn: 'Copy Acc',
      bankHolderCaption: 'ACCOUNT HOLDER',
      bankQrBtn: 'VietQR',
      usdtTierLabel: 'GLOBAL CRYPTO SETTLEMENT',
      usdtNetworkBadge: 'BEP20 · BSC',
      usdtCopyBtn: 'Copy Wallet',
      usdtQrBtn: 'USDT QR',
      usdtAddrCaption: 'USDT WALLET ADDRESS (BEP20 / BNB SMART CHAIN)',
      usdtWarning: 'Send only USDT via BNB Smart Chain (BEP20)',
      noPaymentConfigured: 'No payment account configured yet.',

      modalTabBank: 'VietQR Bank',
      modalTabUsdt: 'USDT (BEP20)',
      qrModalTitle: 'Official VietQR Payment',
      qrModalDesc: 'Scan with any supported Banking App for instant transfer',
      qrAccountPrefix: 'Account No',
      usdtModalTitle: 'Pay with USDT (BEP20)',
      usdtModalDesc: 'Scan QR or copy wallet address — BNB Smart Chain (BEP20) only',
      usdtModalCopyBtn: 'Copy USDT Wallet Address',
      footerCopyright: 'Custom Tool & Bot Engineering · Personal Space.',
      footerTop: 'Back to top',
      footerServices: 'Custom Tools/Bots',

      toastCopiedLink: 'Copied vantienkhanh.id.vn to clipboard!',
      toastCopiedStk: 'Bank account number copied!',
      toastCopiedUsdt: 'Copied USDT (BEP20) wallet address!',
      toastCopiedBrief: 'Project brief copied! Paste it in chat anytime.',
      toastOpeningTg: 'Opening Telegram @iamkyto...',
      toastLangChanged: 'Language switched to English 🇺🇸',
      toastMusicPlaying: 'Now playing: ',

      briefHeader: "👋 Hi Van Tien Khanh! I'd like to discuss a custom project:",
      briefTypeKey: '• Category',
      briefPlatKey: '• Platform',
      briefTimeKey: '• Timeline',
      briefDescKey: '• Project Details',
      briefDefaultDesc: 'Looking forward to discussing workflow details and getting a quote.',

      simScenarios: {
        bot: [
          { t: '00:01', tag: 'INIT', color: '#38bdf8', msg: 'Booting VTK Telegram Bot Engine v4.2 (24/7 Webhook Listener)...' },
          { t: '00:02', tag: 'EVENT', color: '#a78bfa', msg: 'Incoming command /start_order from @global_client (Locale: EN)' },
          { t: '00:03', tag: 'VERIFY', color: '#34d399', msg: 'Generating dynamic invoice & listening to real-time payment webhook...' },
          { t: '00:04', tag: 'DONE', color: '#10b981', msg: 'Payment verified in 1.2s! License key issued & VIP access granted automatically.' }
        ],
        auto: [
          { t: '00:01', tag: 'CORE', color: '#38bdf8', msg: 'Launching VTK Multi-Thread Engine · 12 Parallel Workers + Rotating Proxies...' },
          { t: '00:02', tag: 'WORK', color: '#f59e0b', msg: '[Threads #01–#12] Executing automated browser workflow & session sync...' },
          { t: '00:03', tag: 'EXPORT', color: '#a78bfa', msg: '250/250 tasks completed with 0 errors · Synced live report to Google Sheets.' },
          { t: '00:04', tag: 'SAVED', color: '#10b981', msg: 'Batch finished in 18.4s — saved ~4 hours of repetitive manual work!' }
        ],
        api: [
          { t: '00:01', tag: 'API', color: '#38bdf8', msg: 'Connecting high-frequency REST API & structured scraper pipeline...' },
          { t: '00:02', tag: 'SCAN', color: '#f59e0b', msg: 'Scanning 1,500 endpoints/min · 3 target price/status changes detected!' },
          { t: '00:03', tag: 'PUSH', color: '#a78bfa', msg: 'Pushed structured JSON to Dashboard + Instant Telegram alert in 85ms.' },
          { t: '00:04', tag: 'LIVE', color: '#10b981', msg: 'Monitoring active 24/7 · Average response latency: 64ms.' }
        ]
      },

      termHelp: `Available commands:<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">services</span> — View custom Tool & Bot services<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">skills</span> &nbsp;&nbsp;— Tech stack & automation capabilities<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">demo</span> &nbsp;&nbsp;&nbsp;&nbsp;— Replay live bot simulation<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">contact</span> &nbsp;— Direct contact channels<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">music</span> &nbsp;&nbsp;&nbsp;— Play / Pause background music<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">matrix</span> &nbsp;&nbsp;— Toggle Matrix code rain effect<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">clear</span> &nbsp;&nbsp;&nbsp;— Clear console output`,
      termServices: `<span style="color:#34d399;font-weight:700;">[CUSTOM TOOL & BOT DEVELOPMENT]</span><br>
  1. Telegram / Discord Bots (Auto-Sales, Moderation, Alerts, AI Agents)<br>
  2. Multi-Threaded Web & Desktop Automation Tools (Playwright, Proxies, GUI)<br>
  3. High-Speed Data Scrapers, Checkers & REST API / Sheets Integrations<br>
  4. 1-on-1 Bespoke Software with Trilingual Support (EN · VI · ZH)`,
      termContact: `<span style="color:#38bdf8;font-weight:700;">[CONTACT VAN TIEN KHANH]</span><br>
  • Telegram (Fastest): <a href="https://t.me/iamkyto" target="_blank" style="color:#34d399;text-decoration:underline;">https://t.me/iamkyto (@iamkyto)</a><br>
  • Facebook: <a href="https://www.facebook.com/khanhtinevna008" target="_blank" style="color:#34d399;text-decoration:underline;">fb.com/khanhtinevna008</a><br>
  • Website: vantienkhanh.id.vn`,
      termUnknown: 'Unknown command. Type <span style="color:#38bdf8;">help</span> to list available commands.'
    },

    /* ======================================================================
       简体中文 (ZH)
       ====================================================================== */
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: 'Văn Tiến Khánh — 定制自动化工具与机器人开发 | 个人主页',
      metaDesc: 'Văn Tiến Khánh — 承接专属自动化脚本工具、Telegram/Discord 机器人、数据采集与 API 接口定制开发（支持中文 · 越语 · 英语沟通）。',

      brandRole: '工具 · 机器人 · 网站定制',
      navIntro: '个人主页',
      navServices: '工具 · 机器人 · 网站',
      navStudio: '在线演示与定制',
      navVibe: '生活日常',
      navConnect: '联系与收款',
      mobNavHome: '主页',
      mobNavServices: '定制服务',
      mobNavVibe: '关于我',
      mobNavPay: '收款联系',
      clockCity: '河内 · 越南',
      musicLabel: '音乐',
      musicOn: '播放中',
      musicOff: '已暂停',
      themeTooltip: '切换深色 / 浅色模式',

      heroAvail: '正在承接新项目 · 按需定制工具、机器人与专属网站',
      heroGreeting: '你好，我是',
      heroName: 'Văn Tiến Khánh',
      heroRoles: [
        '按需定制高效自动化工具与桌面软件',
        'Telegram · Discord · 多平台智能机器人开发',
        '按需定制高端网站 · 品牌主页与在线业务系统',
        '多线程高并发优化 · 节省 90% 重复人工操作'
      ],
      heroBio: '专注于为客户量身开发 <strong>自动化脚本工具</strong>、<strong>智能机器人 (Bot)</strong> 与 <strong>定制专属网站</strong>，100% 贴合您的业务需求；同时这里也是我分享音乐与结交朋友的个人空间。',
      vibeTag1: '1对1 按需定制',
      vibeTag2: '自动化与 API 对接',
      vibeTag3: '支持中文 · 越 · 英沟通',
      vibeTag4: '越南 · 河内',
      ctaOrder: '立即定制工具 / 机器人',
      ctaTelegram: 'Telegram 在线咨询',
      ctaQr: 'USDT / 收款码',
      stat1Val: '100%',
      stat1Label: '纯按客户需求量身定制',
      stat2Val: '7×24h',
      stat2Label: '全天候稳定流畅运行',
      stat3Val: '三语无缝沟通',
      stat3Label: '简体中文 · Tiếng Việt · EN',

      passBadge: '开发者与创作者通行证',
      passLocation: '河内 · 支持全球远程合作',
      passVerifiedTitle: '官方认证 — Văn Tiến Khánh',
      passRoleLine: '自动化工具 · 智能机器人架构师',
      passVip1Val: '1对1',
      passVip1Lbl: '专属量身定制',
      passVip2Val: '100%',
      passVip2Lbl: '隐私严格保密',
      passVip3Val: '24/7',
      passVip3Lbl: '全天售后支持',
      passChipFb: 'Facebook',
      passChipTg: 'Telegram',
      passChipTiktok: 'TikTok',
      passChipLocket: 'Locket',
      passChipQr: 'USDT / 扫码',
      musicPlaying: '正在播放背景音乐',
      musicPaused: '背景音乐 · 点击播放',
      musicPlayHint: '点击播放轻松音乐',
      musicNextTitle: '切换下一首',

      marquee: [
        'Telegram 机器人与小程序开发',
        'Discord 社区与自动化机器人',
        '浏览器自动化与指纹环境控制',
        '多线程高并发与代理池管理',
        '按需定制高端网站与品牌落地页',
        'USDT · 银行二维码与 Webhook 自动回调',
        'AI 大模型客服接入 (GPT · Claude · Gemini)',
        'Windows 可视化桌面工具定制'
      ],

      srvBadge: '专属工具 · 机器人 · 网站定制服务',
      srvHeading: '按需定制 <span>最适合您业务的 Tool、Bot 与网站。</span>',
      srvSub: '将繁琐重复的人工操作转化为一键运行的自动化程序——架构清晰、安全私密、运行高速，无需懂代码也能轻松上手使用。',

      srv1Tag: '最受欢迎',
      srv1Title: 'Telegram · Discord · 智能聊天机器人',
      srv1Desc: '打造全天候自动运行的智能机器人，助力自动发货、社群管理、客户接待与实时监控提醒。',
      srv1Feat1: '自动发卡/发货、实时查账回调（支持二维码/USDT/API）与 VIP 自动拉群',
      srv1Feat2: '群组智能管理、新成员验证、防广告刷屏与自定义菜单指令',
      srv1Feat3: '订单状态、账户余额变动、行情价格异动 7×24 小时秒级推送',
      srv1Feat4: '接入 AI 智能客服自动回复及开发 Telegram Mini App 小程序',
      srv1Btn: '定制专属机器人',

      srv2Tag: '极速高效',
      srv2Title: '网页 · 桌面端 · 多线程自动化工具',
      srv2Desc: '自动化执行浏览器操作、批量账号管理与电脑端重复任务，支持多线程高并发极速处理。',
      srv2Feat1: '浏览器自动化控制（Playwright、Selenium、指纹浏览器接口对接）',
      srv2Feat2: '支持多线程并发、独立 IP 代理池轮换与多环境账号隔离管理',
      srv2Feat3: '自动发布、定时任务执行、批量填表与自定义脚本流程编排',
      srv2Feat4: '配备直观的中 / 英 / 越可视化界面，小白也能一键启动运行',
      srv2Btn: '定制自动化工具',

      srv3Tag: '高端视觉定制',
      srv3Title: '按需定制网站设计与开发',
      srv3Desc: '量身打造高颜值个人主页、品牌展示落地页与自动化在线业务网站，兼顾极致加载速度与手机/电脑全端适配。',
      srv3Feat1: '高端个人名片主页 (Portfolio)、工作室官网与高转化产品落地页',
      srv3Feat2: '在线业务与自助服务网站，支持接入 USDT / 银行二维码自动收款',
      srv3Feat3: '极速加载体验、SEO 友好架构，完美适配手机端与电脑端屏幕',
      srv3Feat4: '支持中 · 越 · 英多语言切换、便捷后台管理并协助绑定独立域名',
      srv3Btn: '定制专属网站',

      srv4Tag: '1对1 私密定制',
      srv4Title: '专属内部软件与个性化需求开发',
      srv4Desc: '有独特的工作流程或创意想法？只需告诉我您的逻辑，为您一对一打造专属私密软件。',
      srv4Feat1: '支持打包独立 Windows (.exe) 免安装运行，或部署云服务器 24 小时挂机',
      srv4Feat2: '严格保密客户商业逻辑与数据隐私，绝不外泄或二次售卖专属方案',
      srv4Feat3: '可按需求交付独立授权软件或完整源代码 (Full Source Code)',
      srv4Feat4: '附赠详细图文/视频使用教程 + 1对1 售后维护与功能升级支持',
      srv4Btn: '咨询专属定制方案',
      frag1Cmd: '/activate_vip · 订单 #VTK-842',
      frag1Paid: 'USDT +120.00 · 自动核销 (0.9s)',
      frag1Key: '已自动发送授权卡密并拉入 VIP 群',
      frag2In: '任务队列',
      frag2Core: '并发核心',
      frag2L1: '线程 #01 · 代理池',
      frag2L2: '线程 #02 · 浏览器',
      frag2L3: '250/250 完成 · 零报错',
      frag3Status: '99 性能评分 · 0.4秒加载',
      frag3Pay: '内置 USDT 与扫码收款',
      frag4Step1: '1对1 专属编码',
      frag4Step2: '打包 .EXE / 云端',
      frag4Step3: '源码 / 独立授权',

      wfStep1Num: '第 01 步',
      wfStep1Title: '沟通定制需求',
      wfStep1Desc: '通过 Telegram 或 Facebook 发送您的想法或操作流程，免费提供技术方案建议。',
      wfStep2Num: '第 02 步',
      wfStep2Title: '透明评估报价',
      wfStep2Desc: '开发前明确功能清单、合理报价与交付周期，绝无隐形收费。',
      wfStep3Num: '第 03 步',
      wfStep3Title: '编码与测试演示',
      wfStep3Desc: '高质量编写代码并优化性能，提供演示视频或测试版供您亲自验收确认。',
      wfStep4Num: '第 04 步',
      wfStep4Title: '完整交付与售后',
      wfStep4Desc: '交付成品与清晰使用指南，提供贴心的一对一技术售后与维护保障。',
      featuredRibbon: '王牌热门定制',
      ctaBannerTag: '1对1 免费方案评估与报价',
      ctaBannerTitle: '有专属的 <span>工具、机器人或网站</span> 定制想法？',
      ctaBannerSub: '欢迎直接通过 Telegram 私信沟通需求，免费为您提供最优技术实现方案与透明报价。',
      ctaBannerBtn: '立即通过 Telegram 咨询',

      studioBadge: '在线交互演示 & 快速提交需求',
      studioHeading: '直观体验运行效果，<span>30 秒快速发起定制咨询。</span>',
      studioSub: '在左侧切换场景查看机器人与工具的实时运行模拟，或在右侧勾选需求一键生成中文摘要发送给我。',

      simWindowTitle: 'vtk-engine — 机器人与自动化工具实时模拟器',
      simTab1: 'TG 智能机器人',
      simTab2: '多线程自动化',
      simTab3: 'API 实时监控',
      simRunBtn: '重新运行演示',
      simCmdHint: '提示：点击下方快捷指令按钮，或输入 help, skills, demo, contact, music, matrix 体验终端交互！',
      simInputPlaceholder: '输入终端指令 (如: help, skills, contact, matrix)...',

      formBadge: '1对1 快速评估报价',
      formTitle: '提交您的 Tool / Bot 定制需求',
      formSub: '勾选下方选项——系统将自动生成清晰的中文需求简报，一键跳转 Telegram 或复制发送给我。',
      formTypeLabel: '1. 您需要定制什么类型的项目？',
      formTypes: {
        bot: 'Telegram / Discord 机器人',
        auto: '自动化工具 (网页 / 电脑端)',
        web: '按需定制网站设计与开发',
        data: '按需定制网站设计与开发',
        custom: '专属定制软件 / 其他需求'
      },
      formPlatLabel: '2. 期望运行环境',
      formPlats: {
        win: 'Windows 电脑桌面 (.exe)',
        cloud: '云服务器 24 小时挂机 / 网页',
        chat: '在 Telegram / Discord 内运行',
        advise: '暂不确定 · 需要建议'
      },
      formTimeLabel: '3. 交付周期优先级',
      formTimes: {
        flex: '时间灵活 · 高性价比',
        std: '标准排期 (2–5 天)',
        urgent: '加急开发 · 优先安排'
      },
      formDescLabel: '4. 简单描述您的功能需求或流程',
      formDescPlaceholder: '例如：我需要定制一个 Telegram 机器人，自动监听收款回调并拉客户进 VIP 群；或者一个多线程网页自动化处理工具...',
      formSendTg: '通过 Telegram 发送 (@iamkyto)',
      formSendFb: '复制需求并打开 Facebook',
      formCopyOnly: '仅复制需求文本',
      formGuarantee: '极速响应 · 100% 严格保密您的项目创意与业务流程',

      vibeBadge: '代码之外的生活',
      vibeHeading: '在程序与效率背后——<span>年轻、真诚且充满活力。</span>',
      vibeSub: '除了为海内外客户开发实用的工具与机器人之外，这里也记录着我日常喜欢的音乐与生活态度。',
      vibeCard1Title: '热爱效率与创造',
      vibeCard1Desc: '喜欢把复杂繁琐的工作打磨成精致、流畅的一键式小工具，让科技真正帮人省下宝贵时间。',
      vibeCard2Title: '音乐与咖啡时光',
      vibeCard2Desc: '写代码时总少不了熟悉的好音乐相伴，闲暇时喜欢在河内街头喝杯咖啡，与朋友畅聊放松。',
      vibeCard3Title: '诚信合作 · 长期伙伴',
      vibeCard3Desc: '沟通坦诚、做事靠谱——无论是过来听歌交朋友，还是托付定制开发项目，都会认真对待每一份信任。',
      passSerial: 'NO. VTK-2026 // 官方认证工作室',
      vibe1Tag1: '精简高效架构',
      vibe1Tag2: '高并发极速处理',
      vibe1Tag3: '99.9% 稳定在线',
      vibe2Tag1: '深夜编码与音乐',
      vibe2Tag2: '河内街头咖啡',
      vibe2Tag3: '积极纯粹心态',
      vibe3Tag1: '100% 严格保密',
      vibe3Tag2: '准时守约交付',
      vibe3Tag3: '1对1 售后保障',
      tgLivePill: '最快响应',

      optProductsBadge: '精选现成工具与服务',
      optProductsHeading: '热门 <span>工具与服务方案</span>',
      optPostsBadge: '动态与分享',
      optPostsHeading: '最新 <span>文章与日常记录</span>',
      prodTagService: '优质服务',
      prodTagProduct: '成品工具',
      prodPriceContact: '联系咨询报价',
      prodOrderBtn: '立即购买 / 咨询',
      prodTgBtn: 'Telegram 联系',
      newsReadMore: '阅读全文',

      connBadge: '全天候直接联系',
      connHeading: '联系方式 &amp; <span>社交媒体</span>',
      connSub: '欢迎通过以下官方实名渠道联系我，洽谈 Tool / Bot 定制需求或添加好友交流。',
      shareRowTitle: '复制并分享个人网站链接',
      tgQuickNote: '推荐首选：定制工具与机器人沟通最快渠道',
      fbQuickNote: '个人实名主页 — 欢迎添加好友与私信',
      tiktokQuickNote: '官方 TikTok 账号 — 短视频与动态分享',
      locketQuickNote: '添加 Locket 好友 — 日常生活瞬间',

      payBadge: '支持全球 USDT 与本地银行收款',
      payHeading: 'USDT (BEP20) &amp; <span>银行卡收款</span>',
      paySub: '支持全球客户使用 USDT（BEP20 / 币安智能链）实时转账，同时支持越南本地银行 VietQR 扫码支付。',
      bankTierLabel: '实名认证收款账户',
      bankCopyBtn: '复制账号',
      bankHolderCaption: '账户持有人',
      bankQrBtn: 'VietQR 码',
      usdtTierLabel: '全球加密货币收款 · CRYPTO',
      usdtNetworkBadge: 'BEP20 · BSC',
      usdtCopyBtn: '复制地址',
      usdtQrBtn: 'USDT 二维码',
      usdtAddrCaption: 'USDT 收款地址（仅限 BEP20 / 币安智能链）',
      usdtWarning: '请认准 BEP20 (BNB Smart Chain) 网络转入 USDT',
      noPaymentConfigured: '暂未配置收款账户。',

      modalTabBank: '越南银行 VietQR',
      modalTabUsdt: 'USDT (BEP20)',
      qrModalTitle: 'VietQR 官方扫码支付',
      qrModalDesc: '请使用支持 VietQR 的银行 App 扫码快速转账',
      qrAccountPrefix: '银行账号',
      usdtModalTitle: 'USDT (BEP20) 扫码支付',
      usdtModalDesc: '请使用钱包或交易所扫码转账（仅限 BEP20 / BSC 网络）',
      usdtModalCopyBtn: '一键复制 USDT 地址',
      footerCopyright: '专属工具与机器人定制开发 · 个人空间。',
      footerTop: '返回顶部',
      footerServices: '定制开发服务',

      toastCopiedLink: '已复制网址 vantienkhanh.id.vn！',
      toastCopiedStk: '银行账号已复制到剪贴板！',
      toastCopiedUsdt: '已复制 USDT (BEP20) 收款钱包地址！',
      toastCopiedBrief: '定制需求已复制！可直接粘贴发送给我。',
      toastOpeningTg: '正在打开 Telegram @iamkyto...',
      toastLangChanged: '已切换语言：简体中文 🇨🇳',
      toastMusicPlaying: '正在播放：',

      briefHeader: '👋 你好 Văn Tiến Khánh！我想咨询定制开发项目：',
      briefTypeKey: '• 定制类型',
      briefPlatKey: '• 运行平台',
      briefTimeKey: '• 期望周期',
      briefDescKey: '• 需求详情',
      briefDefaultDesc: '希望进一步沟通具体功能方案与报价。',

      simScenarios: {
        bot: [
          { t: '00:01', tag: '启动', color: '#38bdf8', msg: '正在启动 VTK Telegram 机器人引擎 v4.2 (7×24h Webhook 监听)...' },
          { t: '00:02', tag: '消息', color: '#a78bfa', msg: '收到客户 @vip_client 指令 /custom_order（当前语言：简体中文）' },
          { t: '00:03', tag: '回调', color: '#34d399', msg: '自动生成专属收款订单并实时监听支付回调状态...' },
          { t: '00:04', tag: '完成', color: '#10b981', msg: '1.2 秒内确认收款成功！已自动发放授权卡密并推送通知至管理员。' }
        ],
        auto: [
          { t: '00:01', tag: '核心', color: '#38bdf8', msg: '启动 VTK 多线程自动化引擎 · 12 线程并发 + 动态独立代理池...' },
          { t: '00:02', tag: '执行', color: '#f59e0b', msg: '[线程 #01–#12] 自动登录环境、智能验证处理并批量执行预设脚本...' },
          { t: '00:03', tag: '同步', color: '#a78bfa', msg: '250/250 项任务零报错执行完毕 · 已自动将结果同步至云端表格。' },
          { t: '00:04', tag: '高效', color: '#10b981', msg: '总耗时仅 18.4 秒 —— 为客户节省约 4 小时重复人工操作！' }
        ],
        api: [
          { t: '00:01', tag: '接口', color: '#38bdf8', msg: '已连接高频 REST API 接口与结构化数据采集通道...' },
          { t: '00:02', tag: '扫描', color: '#f59e0b', msg: '每分钟扫描 1,500 条目标数据 · 精准捕捉到 3 条关键价格/状态变动！' },
          { t: '00:03', tag: '推送', color: '#a78bfa', msg: '实时同步 JSON 至管理面板 + 85ms 内秒级推送预警至 Telegram。' },
          { t: '00:04', tag: '在线', color: '#10b981', msg: '全天候监控稳定运行中 · 平均响应延迟：64ms。' }
        ]
      },

      termHelp: `可用终端指令：<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">services</span> — 查看工具与机器人定制服务范围<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">skills</span> &nbsp;&nbsp;— 查看技术栈与开发能力矩阵<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">demo</span> &nbsp;&nbsp;&nbsp;&nbsp;— 重新运行自动化模拟演示<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">contact</span> &nbsp;— 获取定制联系渠道<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">music</span> &nbsp;&nbsp;&nbsp;— 播放 / 暂停背景音乐<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">matrix</span> &nbsp;&nbsp;— 开启 / 关闭黑客帝国代码雨特效<br>
  &nbsp;&nbsp;<span style="color:#38bdf8;">clear</span> &nbsp;&nbsp;&nbsp;— 清空终端屏幕`,
      termServices: `<span style="color:#34d399;font-weight:700;">[专属工具与机器人定制范围]</span><br>
  1. Telegram / Discord 机器人（自动发货、查账回调、群管、AI 客服与小程序）<br>
  2. 多线程网页与桌面自动化工具（Playwright、指纹环境、代理池、可视化界面）<br>
  3. 高速数据采集爬虫、存活检测与 API / Google 表格自动同步<br>
  4. 1对1 私密定制软件，支持中 · 越 · 英三语界面与沟通`,
      termContact: `<span style="color:#38bdf8;font-weight:700;">[联系 Văn Tiến Khánh]</span><br>
  • Telegram (最快响应): <a href="https://t.me/iamkyto" target="_blank" style="color:#34d399;text-decoration:underline;">https://t.me/iamkyto (@iamkyto)</a><br>
  • Facebook: <a href="https://www.facebook.com/khanhtinevna008" target="_blank" style="color:#34d399;text-decoration:underline;">fb.com/khanhtinevna008</a><br>
  • 个人官网: vantienkhanh.id.vn`,
      termUnknown: '未知指令。请输入 <span style="color:#38bdf8;">help</span> 查看可用指令列表。'
    }
  };

  function detectInitialLanguage() {
    const saved = localStorage.getItem('vtk_lang');
    if (saved && SUPPORTED_LANGS.includes(saved)) return saved;

    const navLang = (navigator.language || navigator.userLanguage || 'vi').toLowerCase();
    if (navLang.startsWith('zh')) return 'zh';
    if (navLang.startsWith('en')) return 'en';
    return 'vi';
  }

  let currentLang = detectInitialLanguage();

  window.VTK_I18N = {
    SUPPORTED_LANGS,
    TRANSLATIONS,
    getLang: function () {
      return currentLang;
    },
    t: function (key) {
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.vi;
      return dict[key] !== undefined ? dict[key] : (TRANSLATIONS.vi[key] || '');
    },
    setLang: function (lang, silent) {
      if (!SUPPORTED_LANGS.includes(lang)) return;
      currentLang = lang;
      localStorage.setItem('vtk_lang', lang);
      window.VTK_I18N.applyTranslations(!!silent);
    },
    applyTranslations: function (silent) {
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.vi;

      // Update html lang & meta
      const htmlEl = document.documentElement;
      if (htmlEl) htmlEl.setAttribute('lang', dict.htmlLang);
      document.title = dict.pageTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', dict.metaDesc);

      // Active state on language buttons
      document.querySelectorAll('[data-lang-switch]').forEach(function (btn) {
        const isMatch = btn.getAttribute('data-lang-switch') === currentLang;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      });

      // Translate plain text nodes [data-i18n]
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
          el.textContent = dict[key];
        }
      });

      // Translate rich HTML nodes [data-i18n-html]
      document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
        const key = el.getAttribute('data-i18n-html');
        if (dict[key] !== undefined) {
          el.innerHTML = dict[key];
        }
      });

      // Translate placeholders [data-i18n-placeholder]
      document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) {
          el.setAttribute('placeholder', dict[key]);
        }
      });

      // Translate titles/tooltips [data-i18n-title]
      document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
        const key = el.getAttribute('data-i18n-title');
        if (dict[key] !== undefined) {
          el.setAttribute('title', dict[key]);
        }
      });

      // Update Brief Builder choice pills
      document.querySelectorAll('[data-brief-group="type"] [data-val]').forEach(function (pill) {
        const val = pill.getAttribute('data-val');
        if (dict.formTypes && dict.formTypes[val]) {
          const span = pill.querySelector('.pill-text');
          if (span) span.textContent = dict.formTypes[val];
        }
      });
      document.querySelectorAll('[data-brief-group="plat"] [data-val]').forEach(function (pill) {
        const val = pill.getAttribute('data-val');
        if (dict.formPlats && dict.formPlats[val]) {
          const span = pill.querySelector('.pill-text');
          if (span) span.textContent = dict.formPlats[val];
        }
      });
      document.querySelectorAll('[data-brief-group="time"] [data-val]').forEach(function (pill) {
        const val = pill.getAttribute('data-val');
        if (dict.formTimes && dict.formTimes[val]) {
          const span = pill.querySelector('.pill-text');
          if (span) span.textContent = dict.formTimes[val];
        }
      });

      // Rebuild infinite capability marquee
      const marqueeTrack = document.getElementById('capability-marquee-track');
      if (marqueeTrack && Array.isArray(dict.marquee)) {
        const itemsHtml = dict.marquee.map(function (item) {
          return `<span class="marquee-item"><i class="ri-sparkling-2-fill"></i> ${item}</span>`;
        }).join('');
        // Duplicate twice for seamless infinite loop
        marqueeTrack.innerHTML = itemsHtml + itemsHtml;
      }

      // Sync common.js dynamic profile/bank/music elements
      if (typeof window.updateProfileDOM === 'function') {
        window.updateProfileDOM();
      }
      if (typeof window.syncMusicLanguageUI === 'function') {
        window.syncMusicLanguageUI();
      }
      if (typeof window.refreshLiveSimulatorLanguage === 'function') {
        window.refreshLiveSimulatorLanguage();
      }
      if (typeof window.restartRoleTypewriter === 'function') {
        window.restartRoleTypewriter();
      }

      if (!silent && typeof window.showToast === 'function') {
        window.showToast(dict.toastLangChanged);
      }
    }
  };
})();
