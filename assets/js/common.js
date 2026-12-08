// Common JS helper for personal profile, Custom Tool/Bot Studio & Admin sync using LocalStorage
const DEFAULT_NEWS = [];
const DEFAULT_PRODUCTS = [];

const DEFAULT_SOCIALS = [
    {
        id: "soc-1",
        name: "Telegram (@iamkyto)",
        icon: "ri-telegram-fill",
        url: "https://t.me/iamkyto"
    },
    {
        id: "soc-2",
        name: "Facebook",
        icon: "ri-facebook-circle-fill",
        url: "https://www.facebook.com/khanhtinevna008"
    },
    {
        id: "soc-3",
        name: "TikTok (@vkhanhday123)",
        icon: "ri-tiktok-fill",
        url: "https://www.tiktok.com/@vkhanhday123"
    },
    {
        id: "soc-4",
        name: "Locket",
        icon: "ri-heart-3-fill",
        url: "https://locket.cam/khanhtinevna008"
    }
];

const DEFAULT_PAYMENTS = [
    { id: "pay-1", bankName: "Vietcombank", accountNumber: "1064827480", accountName: "VAN TIEN KHANH", logoUrl: "https://api.vietqr.io/img/VCB.png" }
];

const DEFAULT_CRYPTO_USDT = {
    symbol: "USDT",
    network: "BEP20 (BNB Smart Chain)",
    address: "0x472f2f2c11ee086f0e6d2e6a213d589b6d759da9",
    qrUrl: "./assets/img/usdt_bep20_qr.png"
};

// Helper for i18n lookup with safe Vietnamese fallback (for admin.html compatibility)
function _t(key, fallback) {
    if (window.VTK_I18N && typeof window.VTK_I18N.t === "function") {
        const val = window.VTK_I18N.t(key);
        if (val !== undefined && val !== "") return val;
    }
    return fallback;
}

function _lang() {
    if (window.VTK_I18N && typeof window.VTK_I18N.getLang === "function") {
        return window.VTK_I18N.getLang();
    }
    return "vi";
}

// Check if old owner values or empty localStorage to perform migration
const isOldOwner = !localStorage.getItem("profile_name") ||
    localStorage.getItem("profile_name") === "Vuong Thanh Dieu" ||
    localStorage.getItem("profile_name") === "Vương Thanh Diệu";

const DEFAULT_MUSIC = [
    { id: "music-1", title: "Nơi Này Có Anh - Sơn Tùng M-TP", url: "https://archive.org/download/y2meta.net_320kbps-noi-nay-co-anh-official-music-video-son-tung-m-tp/y2meta.net_320kbps-noi-nay-co-anh-official-music-video-son-tung-m-tp.mp3" }
];

const LEGACY_BIOS = [
    "Một góc nhỏ lưu giữ âm nhạc hay nghe, năng lượng tích cực mỗi ngày và nơi để bạn bè kết nối nhanh với mình.",
    "Mình chuyên thiết kế & lập trình các loại <strong>Tool tự động hóa</strong>, <strong>Bot thông minh</strong> và công cụ phần mềm may đo theo đúng nhu cầu riêng của bạn — đồng thời đây cũng là góc nhỏ lưu giữ âm nhạc và kết nối bạn bè.",
    ""
];

const DEFAULT_BIO_VI = "Mình chuyên thiết kế & lập trình <strong>Tool tự động hóa</strong>, <strong>Bot thông minh</strong> và <strong>Website theo yêu cầu</strong> bám sát đúng nhu cầu riêng của bạn — đồng thời đây cũng là góc nhỏ lưu giữ âm nhạc và kết nối bạn bè.";

if (isOldOwner) {
    localStorage.clear();
    localStorage.setItem("profile_name", "Văn Tiến Khánh");
    localStorage.setItem("profile_avatar", "");
    localStorage.setItem("profile_bio", DEFAULT_BIO_VI);
    localStorage.setItem("profile_footer_text", "Văn Tiến Khánh");
    localStorage.setItem("profile_footer_url", "./");
    localStorage.setItem("support_link_text", "Telegram @iamkyto");
    localStorage.setItem("support_link_url", "https://t.me/iamkyto");
    localStorage.setItem("profile_socials", JSON.stringify(DEFAULT_SOCIALS));
    localStorage.setItem("payment_accounts", JSON.stringify(DEFAULT_PAYMENTS));
    localStorage.setItem("custom_music_tracks", JSON.stringify(DEFAULT_MUSIC));
}

// Initialize default data if not exists (fallback)
if (!localStorage.getItem("profile_name")) {
    localStorage.setItem("profile_name", "Văn Tiến Khánh");
}
if (localStorage.getItem("profile_avatar") === null) {
    localStorage.setItem("profile_avatar", "");
}
if (!localStorage.getItem("profile_bio") || LEGACY_BIOS.includes(localStorage.getItem("profile_bio").trim())) {
    localStorage.setItem("profile_bio", DEFAULT_BIO_VI);
}
if (!localStorage.getItem("profile_footer_text")) {
    localStorage.setItem("profile_footer_text", "Văn Tiến Khánh");
}
if (!localStorage.getItem("profile_footer_url")) {
    localStorage.setItem("profile_footer_url", "./");
}
if (!localStorage.getItem("support_link_text")) {
    localStorage.setItem("support_link_text", "Telegram @iamkyto");
}
if (!localStorage.getItem("support_link_url") || localStorage.getItem("support_link_url") === "#") {
    localStorage.setItem("support_link_url", "https://t.me/iamkyto");
}

// One-time upgrade to v5 studio social order while preserving user data
if (!localStorage.getItem("vtk_studio_v5")) {
    const existingSocs = localStorage.getItem("profile_socials") || "";
    if (!existingSocs || existingSocs.includes("My Github") || existingSocs.length < 10) {
        localStorage.setItem("profile_socials", JSON.stringify(DEFAULT_SOCIALS));
    }
    localStorage.setItem("vtk_studio_v5", "1");
}

if (!localStorage.getItem("profile_socials") || localStorage.getItem("profile_socials").includes("My Github")) {
    localStorage.setItem("profile_socials", JSON.stringify(DEFAULT_SOCIALS));
}

// Auto-upgrade existing browsers to include TikTok & Locket without overwriting custom socials
if (!localStorage.getItem("vtk_socials_v6")) {
    try {
        const currentSocs = JSON.parse(localStorage.getItem("profile_socials")) || [];
        let updated = false;
        if (!currentSocs.some(s => (s.url || "").toLowerCase().includes("tiktok.com"))) {
            currentSocs.push({
                id: "soc-3",
                name: "TikTok (@vkhanhday123)",
                icon: "ri-tiktok-fill",
                url: "https://www.tiktok.com/@vkhanhday123"
            });
            updated = true;
        }
        if (!currentSocs.some(s => (s.url || "").toLowerCase().includes("locket.cam"))) {
            currentSocs.push({
                id: "soc-4",
                name: "Locket",
                icon: "ri-heart-3-fill",
                url: "https://locket.cam/khanhtinevna008"
            });
            updated = true;
        }
        if (updated) {
            localStorage.setItem("profile_socials", JSON.stringify(currentSocs));
        }
    } catch (e) {
        localStorage.setItem("profile_socials", JSON.stringify(DEFAULT_SOCIALS));
    }
    localStorage.setItem("vtk_socials_v6", "1");
}
if (!localStorage.getItem("payment_accounts")) {
    localStorage.setItem("payment_accounts", JSON.stringify(DEFAULT_PAYMENTS));
}
if (localStorage.getItem("news_articles") === null) {
    localStorage.setItem("news_articles", JSON.stringify(DEFAULT_NEWS));
}
if (localStorage.getItem("product_list") === null) {
    localStorage.setItem("product_list", JSON.stringify(DEFAULT_PRODUCTS));
}
if (!localStorage.getItem("custom_music_tracks") || JSON.parse(localStorage.getItem("custom_music_tracks")).length === 0) {
    localStorage.setItem("custom_music_tracks", JSON.stringify(DEFAULT_MUSIC));
}

if (localStorage.getItem("profile_avatar") === "./assets/img/avatar.jpg") {
    localStorage.setItem("profile_avatar", "");
}

// Function to update profile elements in DOM (Trilingual-aware)
window.updateProfileDOM = function updateProfileDOM() {
    const rawName = localStorage.getItem("profile_name") || "Văn Tiến Khánh";
    const avatar = localStorage.getItem("profile_avatar");
    const storedBio = localStorage.getItem("profile_bio") || DEFAULT_BIO_VI;
    const footerText = localStorage.getItem("profile_footer_text") || rawName;
    const footerUrl = localStorage.getItem("profile_footer_url") || "./";
    const socials = JSON.parse(localStorage.getItem("profile_socials")) || DEFAULT_SOCIALS;
    const payments = JSON.parse(localStorage.getItem("payment_accounts")) || DEFAULT_PAYMENTS;
    const lang = _lang();

    // If owner kept default name "Văn Tiến Khánh", adapt English display gracefully if desired
    const isDefaultName = rawName.trim() === "Văn Tiến Khánh";
    const heroDisplayName = isDefaultName ? _t("heroName", rawName) : rawName;

    // Page title
    if (!window.VTK_I18N) {
        document.title = rawName + " — Không gian Cá nhân";
    }
    const htmlTag = document.querySelector("html");
    if (htmlTag) {
        htmlTag.setAttribute("data-title-loader", rawName);
    }

    // Logo & 3D ID Card signature updates
    const logoTexts = document.querySelectorAll(".logo-text, .id-card-name-text");
    logoTexts.forEach(el => {
        if (el) el.textContent = rawName;
    });

    // Hero Name
    const newProfileName = document.querySelector(".profile-name");
    if (newProfileName && newProfileName.getAttribute("data-editorial") === "youthful") {
        const greeting = _t("heroGreeting", "Xin chào, mình là");
        newProfileName.innerHTML = `<span class="ed-name-top">${greeting}</span><span class="ed-name-bottom">${heroDisplayName}</span>`;
    }

    // Avatar updates + sleek monogram fallback
    const hasAvatar = !!(avatar && (avatar.startsWith("./") || avatar.startsWith("../") || avatar.startsWith("http") || avatar.startsWith("data:image")));
    const avatarElements = document.querySelectorAll(".author-avatar, .logo-ws, .avatar-img");
    avatarElements.forEach(el => {
        if (el) {
            if (hasAvatar) {
                el.src = avatar;
                el.style.display = "block";
            } else {
                el.removeAttribute("src");
                el.style.display = "none";
            }
        }
    });
    document.querySelectorAll(".avatar-monogram").forEach(mono => {
        mono.style.display = hasAvatar ? "none" : "grid";
    });

    // Bio update (if default bio, use active language translation; if customized in Admin, respect custom VI bio)
    const isDefaultBio = storedBio.trim() === DEFAULT_BIO_VI.trim() || LEGACY_BIOS.includes(storedBio.trim());
    const activeBio = (isDefaultBio && window.VTK_I18N) ? _t("heroBio", storedBio) : (lang === "vi" ? storedBio : _t("heroBio", storedBio));

    const bioElement = document.getElementById("profile-bio-display");
    if (bioElement) bioElement.innerHTML = activeBio;
    const newBioElement = document.querySelector(".profile-bio");
    if (newBioElement) newBioElement.innerHTML = activeBio;

    // Admin footer link compatibility
    const footerLink = document.getElementById("footer-website-link");
    if (footerLink) {
        footerLink.textContent = footerText;
        footerLink.href = footerUrl;
    }

    const footerTextEl = document.querySelector(".footer-copy-text");
    if (footerTextEl) {
        footerTextEl.innerHTML = `&copy; ${new Date().getFullYear()} <strong>${footerText}</strong> · ${_t("footerCopyright", "Thiết kế Tool & Bot theo yêu cầu · Góc nhỏ cá nhân.")}`;
    }

    // Official full-colour brand SVG marks (tasteskill Rule 7 — zero CDN dependency, zero violet)
    function getOfficialBrandMark(lowerUrl, fallbackIcon) {
        if (lowerUrl.includes("t.me")) {
            return `<svg class="brand-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#24A1DE"/><path fill="#fff" d="M17.2 7.4L5.9 11.8c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 2.98c.3 0 .43-.14.6-.3l1.42-1.38 2.95 2.18c.54.3.93.15 1.07-.5l1.93-9.1c.2-.79-.3-1.15-.88-.91z"/></svg>`;
        }
        if (lowerUrl.includes("facebook.com")) {
            return `<svg class="brand-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M15.36 15.2l.48-3.15h-3.02v-2.04c0-.86.42-1.7 1.78-1.7h1.38V5.63s-1.25-.21-2.44-.21c-2.5 0-4.13 1.51-4.13 4.25v2.38H6.64v3.15h2.77v7.62a11.1 11.1 0 003.41 0V15.2h2.54z"/></svg>`;
        }
        if (lowerUrl.includes("tiktok.com")) {
            return `<svg class="brand-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="6.5" fill="#111214" stroke="rgba(255,255,255,0.12)"/><path fill="#25F4EE" d="M15.8 6.4h-2.1v8.05a1.95 1.95 0 11-1.4-1.87v-2.12a4.05 4.05 0 103.5 3.99V9.98c.82.58 1.82.92 2.9.92V8.83a2.96 2.96 0 01-2.9-2.43z" transform="translate(-0.45,-0.35)"/><path fill="#FE2C55" d="M15.8 6.4h-2.1v8.05a1.95 1.95 0 11-1.4-1.87v-2.12a4.05 4.05 0 103.5 3.99V9.98c.82.58 1.82.92 2.9.92V8.83a2.96 2.96 0 01-2.9-2.43z" transform="translate(0.45,0.35)"/><path fill="#fff" d="M15.8 6.4h-2.1v8.05a1.95 1.95 0 11-1.4-1.87v-2.12a4.05 4.05 0 103.5 3.99V9.98c.82.58 1.82.92 2.9.92V8.83a2.96 2.96 0 01-2.9-2.43z"/></svg>`;
        }
        if (lowerUrl.includes("locket.cam")) {
            return `<svg class="brand-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" rx="6.5" fill="#F5B82E"/><path fill="#171512" d="M12 17.65l-1.08-.98C7.1 13.2 4.6 10.94 4.6 8.15A3.95 3.95 0 018.58 4.2c1.26 0 2.47.59 3.42 1.52A4.68 4.68 0 0115.42 4.2a3.95 3.95 0 013.98 3.95c0 2.79-2.5 5.05-6.32 8.52L12 17.65z" transform="translate(0,1.2) scale(0.92)" transform-origin="12 12"/></svg>`;
        }
        return `<i class="${fallbackIcon}"></i>`;
    }

    // Editorial Social Rows
    const editorialSocialList = document.getElementById("editorial-social-list");
    if (editorialSocialList) {
        editorialSocialList.innerHTML = "";
        socials.forEach((soc) => {
            const rawUrl = (soc.url || "").trim();
            const safeHref = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
            const prettyUrl = safeHref.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
            const iconClass = soc.icon || "ri-links-line";
            const lowerUrl = safeHref.toLowerCase();
            let subNote = prettyUrl;
            if (lowerUrl.includes("t.me")) {
                subNote = `${prettyUrl} · ${_t("tgQuickNote", "Trao đổi nhanh nhất")}`;
            } else if (lowerUrl.includes("facebook.com")) {
                subNote = `${prettyUrl} · ${_t("fbQuickNote", "Trang cá nhân chính chủ")}`;
            } else if (lowerUrl.includes("tiktok.com")) {
                subNote = `${prettyUrl} · ${_t("tiktokQuickNote", "Kênh TikTok chính chủ")}`;
            } else if (lowerUrl.includes("locket.cam")) {
                subNote = `${prettyUrl} · ${_t("locketQuickNote", "Kết bạn Locket · Khoảnh khắc đời thường")}`;
            }

            const isPrimaryTg = lowerUrl.includes("t.me");
            const a = document.createElement("a");
            a.className = `editorial-link-row spotlight-card${isPrimaryTg ? " featured-social-row" : ""}`;
            a.href = safeHref;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.innerHTML = `
                <span class="ed-row-num ed-brand-tile">${getOfficialBrandMark(lowerUrl, iconClass)}</span>
                <span class="ed-row-body">
                    <span class="ed-row-title-wrap">
                        <span class="ed-row-title">${soc.name}</span>
                        ${isPrimaryTg ? `<span class="ed-live-pill"><span class="ed-live-dot"></span>${_t("tgLivePill", "NHANH NHẤT")}</span>` : ""}
                    </span>
                    <span class="ed-row-meta">${subNote}</span>
                </span>
                <span class="ed-row-arrow"><i class="ri-arrow-right-up-line"></i></span>
            `;
            editorialSocialList.appendChild(a);
        });
    }

    // 3D Centurion Bank Card + USDT (BEP20) Crypto Vault Card
    const portfolioPaymentGrid = document.getElementById("portfolio-payment-grid");
    if (portfolioPaymentGrid) {
        portfolioPaymentGrid.innerHTML = "";

        const buildBankCards = () => {
            const cards = [];
            payments.forEach(pay => {
                const rawAcc = String(pay.accountNumber || "").trim();
                const formattedAcc = rawAcc.length === 10
                    ? `${rawAcc.slice(0, 4)} ${rawAcc.slice(4, 7)} ${rawAcc.slice(7)}`
                    : rawAcc.replace(/(\d{4})(?=\d)/g, "$1 ");
                const bankCard = document.createElement("div");
                bankCard.className = "bank-card";
                bankCard.innerHTML = `
                    <div class="bank-header">
                      <div>
                        <div class="bank-tier-label">${_t("bankTierLabel", "THẺ THANH TOÁN CHÍNH CHỦ")}</div>
                        <span class="bank-name">${pay.bankName}</span>
                      </div>
                      <span class="card-holo-seal"><i class="ri-vip-crown-2-fill"></i> VTK</span>
                    </div>
                    <div class="bank-chip-row">
                      <div class="emv-chip"><span></span></div>
                      <div class="bank-contactless">
                        <span>VIETQR · NAPAS 247</span>
                        <i class="ri-wifi-line nfc-icon"></i>
                      </div>
                    </div>
                    <div class="bank-number">
                      <span class="card-num-text">${formattedAcc}</span>
                      <button type="button" class="copy-btn" onclick="copyCardNumText(this, '${rawAcc}')">
                        <i class="ri-file-copy-line"></i> ${_t("bankCopyBtn", "Chép STK")}
                      </button>
                    </div>
                    <div class="bank-holder-row">
                      <div>
                        <div class="bank-holder-caption">${_t("bankHolderCaption", "CHỦ TÀI KHOẢN")}</div>
                        <div class="bank-holder">${pay.accountName}</div>
                      </div>
                      <button type="button" class="qr-inline-btn" onclick="openQRModal({bankName:'${pay.bankName.replace(/'/g, "\\'")}', accountNumber:'${pay.accountNumber}', accountName:'${pay.accountName.replace(/'/g, "\\'")}', logoUrl:'${(pay.logoUrl || '').replace(/'/g, "\\'")}'})">
                        <i class="ri-qr-code-line"></i> ${_t("bankQrBtn", "Mã VietQR")}
                      </button>
                    </div>
                `;
                cards.push(bankCard);
            });
            return cards;
        };

        const buildUsdtCard = () => {
            const addr = DEFAULT_CRYPTO_USDT.address;
            const prefix = addr.slice(0, 6);
            const middle = addr.slice(6, -4);
            const suffix = addr.slice(-4);

            const cryptoCard = document.createElement("div");
            cryptoCard.className = "bank-card crypto-card";
            cryptoCard.innerHTML = `
                <div class="bank-header">
                  <div>
                    <div class="bank-tier-label">${_t("usdtTierLabel", "VÍ TIỀN MÃ HÓA · CRYPTO WALLET")}</div>
                    <div class="crypto-title-row">
                      <span class="bank-name">USDT</span>
                      <span class="crypto-net-badge"><span class="net-dot"></span> ${_t("usdtNetworkBadge", "BEP20 · BSC")}</span>
                    </div>
                  </div>
                  <span class="usdt-brand-badge" aria-hidden="true">
                    <svg class="brand-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#26A17B"/><path fill="#fff" d="M13.34 10.45V8.87h3.62V6.46H7.04v2.41h3.62v1.58c-2.94.14-5.15.72-5.15 1.42s2.21 1.28 5.15 1.42v5.08h2.68v-5.08c2.93-.14 5.14-.72 5.14-1.42s-2.21-1.28-5.14-1.42zm-1.34 2.41c-2.73 0-4.62-.43-4.62-.99 0-.47 1.54-.86 3.62-.96v1.54c.32.02.66.03 1 .03s.68-.01 1-.03v-1.54c2.08.1 3.62.49 3.62.96 0 .56-1.89.99-4.62.99z"/></svg>
                  </span>
                </div>

                <div class="crypto-addr-section">
                  <div class="bank-holder-caption">${_t("usdtAddrCaption", "ĐỊA CHỈ VÍ USDT (MẠNG BEP20 / BNB SMART CHAIN)")}</div>
                  <div class="crypto-addr-box" onclick="copyUsdtAddress(this)" title="Click to copy">
                    <span class="addr-hi">${prefix}</span><span class="addr-mid">${middle}</span><span class="addr-hi">${suffix}</span>
                  </div>
                </div>

                <div class="bank-holder-row crypto-footer-row">
                  <div class="crypto-warn-note">
                    <i class="ri-shield-check-line"></i>
                    <span>${_t("usdtWarning", "Chỉ gửi USDT đúng mạng BEP20 (BNB Smart Chain)")}</span>
                  </div>
                  <div class="crypto-btn-group">
                    <button type="button" class="copy-btn" onclick="copyUsdtAddress(this)">
                      <i class="ri-file-copy-line"></i> ${_t("usdtCopyBtn", "Chép Ví")}
                    </button>
                    <button type="button" class="qr-inline-btn" onclick="openUsdtModal()">
                      <i class="ri-qr-code-line"></i> ${_t("usdtQrBtn", "QR USDT")}
                    </button>
                  </div>
                </div>
            `;
            return cryptoCard;
        };

        const bankCards = buildBankCards();
        const usdtCard = buildUsdtCard();

        // Put USDT first for English & Chinese clients, Vietcombank first for Vietnamese clients
        if (lang === "en" || lang === "zh") {
            portfolioPaymentGrid.appendChild(usdtCard);
            bankCards.forEach(c => portfolioPaymentGrid.appendChild(c));
        } else {
            bankCards.forEach(c => portfolioPaymentGrid.appendChild(c));
            portfolioPaymentGrid.appendChild(usdtCard);
        }
    }

    // Optional Admin Products / Tools
    const projectsGrid = document.querySelector(".projects-grid");
    const itemsSection = document.getElementById("personal-items-section");
    if (projectsGrid) {
        projectsGrid.innerHTML = "";
        const products = JSON.parse(localStorage.getItem("product_list")) || [];
        if (itemsSection) {
            itemsSection.style.display = products.length > 0 ? "" : "none";
        }
        if (products.length > 0) {
            products.forEach(prod => {
                const card = document.createElement("div");
                card.className = "project-card spotlight-card";
                let category = "product";
                const lowerName = (prod.name || "").toLowerCase();
                const lowerDesc = (prod.description || "").toLowerCase();
                if (lowerName.includes("dịch vụ") || lowerName.includes("tư vấn") || lowerName.includes("gói") || lowerDesc.includes("dịch vụ")) {
                    category = "service";
                }

                const formattedPrice = typeof prod.price === "string"
                    ? prod.price
                    : (prod.price > 0 ? formatVND(prod.price) : _t("prodPriceContact", "Liên hệ báo giá"));
                const productImg = prod.image && (prod.image.startsWith("http") || prod.image.startsWith("./") || prod.image.startsWith("data:image")) ? prod.image : "";

                card.innerHTML = `
                    <div class="project-banner">
                      ${productImg ? `<img src="${productImg}" alt="${prod.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">` : ""}
                      <div class="project-banner-fallback" style="display: ${productImg ? "none" : "flex"};">
                        <i class="${category === "service" ? "ri-vip-diamond-line" : "ri-terminal-box-line"}"></i>
                      </div>
                      <div class="project-tags">
                        <span class="project-tag">${category === "service" ? _t("prodTagService", "Dịch vụ uy tín") : _t("prodTagProduct", "Sản phẩm / Tool")}</span>
                        <span class="project-tag price-pill">${formattedPrice}</span>
                      </div>
                    </div>
                    <div class="project-content">
                      <h4 class="project-title">${prod.name}</h4>
                      <p class="project-desc">${prod.description || ""}</p>
                      <div class="project-links">
                        <a href="#" class="btn-primary-youth btn-sm-chip" onclick="event.preventDefault(); openProductContact('${(prod.name || "").replace(/'/g, "\\'")}')">
                          <i class="ri-shopping-bag-3-line"></i> ${_t("prodOrderBtn", "Đặt mua / Tư vấn")}
                        </a>
                        <a href="https://t.me/iamkyto" target="_blank" rel="noopener noreferrer" class="btn-glass-youth btn-sm-chip">
                          <i class="ri-telegram-fill"></i> ${_t("prodTgBtn", "Nhắn Telegram")}
                        </a>
                      </div>
                    </div>
                `;
                projectsGrid.appendChild(card);
            });
        }
    }

    // Optional Admin Posts / News
    const newsGrid = document.getElementById("portfolio-news-grid");
    const newsSection = document.getElementById("personal-posts-section");
    if (newsGrid) {
        newsGrid.innerHTML = "";
        const newsArticles = JSON.parse(localStorage.getItem("news_articles")) || [];
        if (newsSection) {
            newsSection.style.display = newsArticles.length > 0 ? "" : "none";
        }
        if (newsArticles.length > 0) {
            newsArticles.forEach(article => {
                const card = document.createElement("div");
                card.className = "news-card spotlight-card";
                const newsImg = article.image && (article.image.startsWith("http") || article.image.startsWith("./") || article.image.startsWith("data:image"))
                    ? article.image
                    : "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600";
                card.innerHTML = `
                    <div class="news-image-wrapper">
                      <img src="${newsImg}" alt="${article.title}" class="news-image" onerror="this.style.display='none'">
                    </div>
                    <div class="news-card-content">
                      <div class="news-card-date"><i class="ri-calendar-line"></i> ${article.date}</div>
                      <h4 class="news-card-title">${article.title}</h4>
                      <p class="news-card-summary">${article.summary}</p>
                      <button type="button" class="news-card-link" onclick="openNewsDetail('${article.id}')">
                        ${_t("newsReadMore", "Đọc chi tiết")} <i class="ri-arrow-right-line"></i>
                      </button>
                    </div>
                `;
                newsGrid.appendChild(card);
            });
        }
    }
};

// ==========================================
// SINGLE-STREAM AUDIO MUSIC ENGINE
// ==========================================
let customAudioInstance = null;
let customTrackIdx = parseInt(localStorage.getItem("music_track_idx") || "0", 10);
let musicStarting = false;
let userManuallyPaused = false;
let autoplayUnlockBound = false;

function getMusicTracks() {
    let tracks = null;
    try {
        tracks = JSON.parse(localStorage.getItem("custom_music_tracks"));
    } catch (e) {
        tracks = null;
    }
    return (tracks && tracks.length) ? tracks : DEFAULT_MUSIC;
}

function isMusicCurrentlyPlaying() {
    return !!(customAudioInstance && customAudioInstance.src && !customAudioInstance.paused);
}

function updateMusicUI(trackTitle, isPlaying) {
    const musicWidget = document.getElementById("music-player");
    if (musicWidget) {
        const statusEl = musicWidget.querySelector(".music-status");
        const titleEl = musicWidget.querySelector(".music-title");
        if (isPlaying) {
            musicWidget.classList.remove("paused");
            if (statusEl) statusEl.textContent = _t("musicPlaying", "Đang phát nhạc nền");
            if (titleEl) titleEl.textContent = trackTitle;
        } else {
            musicWidget.classList.add("paused");
            if (statusEl) statusEl.textContent = _t("musicPaused", "Nhạc nền · Bấm để phát");
            if (titleEl) titleEl.textContent = trackTitle || _t("musicPlayHint", "Bấm để phát nhạc thư giãn");
        }
    }

    const navMusicToggle = document.getElementById("nav-music-toggle");
    const navMusicState = document.getElementById("nav-music-state");
    if (navMusicToggle) {
        navMusicToggle.classList.toggle("playing", !!isPlaying);
    }
    if (navMusicState) {
        navMusicState.textContent = isPlaying ? _t("musicOn", "BẬT") : _t("musicOff", "TẮT");
    }
}

window.syncMusicLanguageUI = function () {
    const tracks = getMusicTracks();
    const track = tracks.length ? tracks[customTrackIdx % tracks.length] : { title: "" };
    updateMusicUI(track.title, isMusicCurrentlyPlaying());
};

function getAudioElement() {
    if (customAudioInstance) return customAudioInstance;

    customAudioInstance = new Audio();
    customAudioInstance.preload = "auto";

    let lastSaved = 0;
    customAudioInstance.addEventListener("timeupdate", () => {
        const now = Date.now();
        if (now - lastSaved < 1000) return;
        lastSaved = now;
        localStorage.setItem("music_current_time", customAudioInstance.currentTime.toString());
    });

    customAudioInstance.addEventListener("ended", () => {
        localStorage.setItem("music_current_time", "0");
        const tracks = getMusicTracks();
        customTrackIdx = (customTrackIdx + 1) % tracks.length;
        playTrackAt(customTrackIdx, true);
    });

    return customAudioInstance;
}

function bindAutoplayGestureUnlock() {
    if (autoplayUnlockBound) return;
    autoplayUnlockBound = true;

    const unlockEvents = ["pointerdown", "pointerup", "touchstart", "touchend", "click", "keydown"];
    const unlockHandler = (e) => {
        if (userManuallyPaused) {
            cleanupUnlock();
            return;
        }
        // Avoid double-firing if user tapped directly on music toggle controls
        if (e && e.target && e.target.closest && e.target.closest("#nav-music-toggle, #music-player, .skip-link")) {
            cleanupUnlock();
            return;
        }
        if (isMusicCurrentlyPlaying()) {
            cleanupUnlock();
            return;
        }
        playTrackAt(customTrackIdx, true, true);
        setTimeout(() => {
            if (isMusicCurrentlyPlaying()) cleanupUnlock();
        }, 180);
    };

    function cleanupUnlock() {
        unlockEvents.forEach(evt => document.removeEventListener(evt, unlockHandler, true));
        autoplayUnlockBound = false;
    }

    unlockEvents.forEach(evt => document.addEventListener(evt, unlockHandler, { capture: true, passive: true }));
}

function playTrackAt(index, force, silentToast) {
    const tracks = getMusicTracks();
    if (!tracks.length) return;

    const audio = getAudioElement();
    const track = tracks[index % tracks.length];
    customTrackIdx = index % tracks.length;

    const changingTrack = audio.src !== track.url;
    if (!force && !changingTrack && !audio.paused) return;

    if (changingTrack) {
        const savedIdx = parseInt(localStorage.getItem("music_track_idx") || "0", 10);
        const savedTime = parseFloat(localStorage.getItem("music_current_time") || "0");
        audio.src = track.url;
        if (savedIdx === customTrackIdx && savedTime > 0) {
            audio.addEventListener("loadedmetadata", function seek() {
                audio.removeEventListener("loadedmetadata", seek);
                try { audio.currentTime = savedTime; } catch (e) {}
            });
        }
    }
    localStorage.setItem("music_track_idx", customTrackIdx.toString());

    if (musicStarting) return;
    if (!audio.paused) {
        updateMusicUI(track.title, true);
        return;
    }

    musicStarting = true;
    Promise.resolve(audio.play()).then(() => {
        musicStarting = false;
        localStorage.setItem("music_is_playing", "true");
        if (!silentToast) {
            if (window.showToast) {
                window.showToast(_t("toastMusicPlaying", "Đang phát: ") + track.title);
            } else if (window.FuiToast) {
                FuiToast.success(_t("toastMusicPlaying", "Đang phát: ") + track.title, { isClose: true });
            }
        }
        updateMusicUI(track.title, true);
    }).catch(() => {
        musicStarting = false;
        updateMusicUI(track.title, false);
        // Browser requires first touch/click on fresh session -> unlock automatically on first touch
        bindAutoplayGestureUnlock();
    });
}

function playCustomMusic() {
    playTrackAt(customTrackIdx, false, false);
}

function checkAndHookMusic() {
    window.syncMusicLanguageUI();
}

function initMusicPlayer() {
    const tracks = getMusicTracks();
    const isAdminPage = !!document.getElementById("admin-dashboard-container");

    if (tracks.length > 0) {
        updateMusicUI(tracks[customTrackIdx % tracks.length].title, false);
        // Auto-start music immediately upon entering main website
        if (!isAdminPage) {
            playTrackAt(customTrackIdx, true, true);
        }
    }

    if (window.jQuery) {
        $(document).ready(function () {
            $("body").off("click", ".confirm-btn");
            $("#toast-prompt").remove();

            $("body").on("click", "#music-display-container, #music-player", function (e) {
                if ($(e.target).closest(".skip-link").length) return;
                toggleMusic();
            });
        });
    }
}

window.toggleMusic = function toggleMusic() {
    const tracks = getMusicTracks();
    const track = tracks[customTrackIdx % tracks.length];

    if (!customAudioInstance || !customAudioInstance.src) {
        userManuallyPaused = false;
        playTrackAt(customTrackIdx, true, false);
        return;
    }
    if (customAudioInstance.paused) {
        if (musicStarting) return;
        userManuallyPaused = false;
        musicStarting = true;
        Promise.resolve(customAudioInstance.play()).then(() => {
            musicStarting = false;
            localStorage.setItem("music_is_playing", "true");
            updateMusicUI(track.title, true);
        }).catch(() => {
            musicStarting = false;
            updateMusicUI(track.title, false);
        });
    } else {
        userManuallyPaused = true;
        customAudioInstance.pause();
        localStorage.setItem("music_is_playing", "false");
        updateMusicUI(track.title, false);
    }
};

function formatVND(amount) {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(amount);
}

window.nextCustomTrack = function (evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    const tracks = getMusicTracks();
    if (!tracks.length) return;
    localStorage.setItem("music_current_time", "0");
    playTrackAt((customTrackIdx + 1) % tracks.length, true);
};

function flashCopyButtonGlyph(btn) {
    if (!btn || !btn.querySelector) return;
    const icon = btn.querySelector("i");
    if (!icon) return;
    if (!icon.dataset.origClass) {
        icon.dataset.origClass = icon.className;
    }
    icon.className = "ri-check-line";
    btn.classList.add("is-copied");
    clearTimeout(btn._copyResetTimer);
    btn._copyResetTimer = setTimeout(() => {
        icon.className = icon.dataset.origClass || "ri-file-copy-line";
        btn.classList.remove("is-copied");
    }, 1750);
}

window.flashCopyButtonGlyph = flashCopyButtonGlyph;

window.copyCardNumText = function (btn, text) {
    flashCopyButtonGlyph(btn);
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            if (window.showToast) {
                showToast(_t("toastCopiedStk", "Đã sao chép số tài khoản thành công!"));
            }
        });
    }
};

window.copyUsdtAddress = function (btn) {
    flashCopyButtonGlyph(btn);
    const addr = DEFAULT_CRYPTO_USDT.address;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr).then(() => {
            if (window.showToast) {
                showToast(_t("toastCopiedUsdt", "Đã sao chép địa chỉ ví USDT (BEP20)!"));
            }
        });
    }
};

window.switchPaymentModalTab = function (tab) {
    const modal = document.getElementById("qr-modal");
    if (!modal) return;

    modal.querySelectorAll("[data-pay-tab]").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-pay-tab") === tab);
    });

    const bankPane = document.getElementById("modal-pane-bank");
    const usdtPane = document.getElementById("modal-pane-usdt");
    if (bankPane) bankPane.style.display = tab === "bank" ? "block" : "none";
    if (usdtPane) usdtPane.style.display = tab === "usdt" ? "block" : "none";
};

window.openUsdtModal = function () {
    window.switchPaymentModalTab("usdt");
    if (typeof window.toggleModal === "function") {
        window.toggleModal(true, "usdt");
    }
};

window.openQRModal = function (pay) {
    const modal = document.getElementById("qr-modal");
    if (!modal) return;

    const modalTitle = modal.querySelector("#bank-qr-title");
    if (modalTitle) modalTitle.textContent = `${_t("qrModalTitle", "Mã QR")} · ${pay.bankName}`;

    let bankCode = pay.bankName.toLowerCase().replace(/\s/g, "");
    if (bankCode.includes("vietcombank")) bankCode = "vcb";
    else if (bankCode.includes("techcombank")) bankCode = "tcb";
    else if (bankCode.includes("mbbank") || bankCode.includes("mb")) bankCode = "mb";
    else if (bankCode.includes("vietinbank")) bankCode = "vietinbank";
    else if (bankCode.includes("bidv")) bankCode = "bidv";
    else if (bankCode.includes("acb")) bankCode = "acb";
    else if (bankCode.includes("momo")) bankCode = "momo";

    let qrUrl = "";
    if (bankCode === "momo") {
        qrUrl = pay.logoUrl || `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(pay.accountNumber)}`;
    } else {
        qrUrl = `https://img.vietqr.io/image/${bankCode}-${pay.accountNumber}-compact2.png?amount=0&addInfo=VTK%20Project&accountName=${encodeURIComponent(pay.accountName)}`;
    }

    const qrImg = modal.querySelector("#bank-qr-img");
    if (qrImg) qrImg.src = qrUrl;

    const descP = modal.querySelector("#bank-qr-detail");
    if (descP) {
        descP.innerHTML = `${_t("qrAccountPrefix", "Số tài khoản")}: <strong>${pay.accountNumber}</strong> · <strong>${pay.accountName}</strong>`;
    }

    window.switchPaymentModalTab("bank");
    if (typeof window.toggleModal === "function") {
        window.toggleModal(true, "bank");
    }
};

window.openProductContact = function (prodName) {
    const supportUrl = localStorage.getItem("support_link_url") || "https://t.me/iamkyto";
    let url = supportUrl.replace(/\/$/, "");
    const text = encodeURIComponent(`Hello Văn Tiến Khánh, I'm interested in: ${prodName}`);
    if (url.includes("t.me/")) {
        window.open(`${url}?text=${text}`, "_blank");
    } else {
        window.open(url, "_blank");
    }
};

window.openNewsDetail = function (articleId) {
    const newsArticles = JSON.parse(localStorage.getItem("news_articles")) || [];
    const article = newsArticles.find(a => a.id === articleId);
    if (!article) return;

    const modal = document.getElementById("news-modal");
    if (!modal) return;

    const dateEl = modal.querySelector(".news-modal-date");
    if (dateEl) dateEl.innerHTML = `<i class="ri-calendar-line"></i> ${article.date}`;

    const titleEl = modal.querySelector(".news-modal-title");
    if (titleEl) titleEl.textContent = article.title;

    const imgEl = modal.querySelector(".news-modal-img");
    if (imgEl) imgEl.src = article.image || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=600";

    const contentEl = modal.querySelector(".news-modal-content");
    if (contentEl) contentEl.innerHTML = (article.content || "").replace(/\n/g, "<br>");

    window.toggleNewsModal(true);
};

window.toggleNewsModal = function (show) {
    const modal = document.getElementById("news-modal");
    if (modal) modal.classList.toggle("active", !!show);
};

// ==========================================
// INTERACTIVE CONSOLE & MATRIX RAIN
// ==========================================
let matrixInterval = null;
let commandHistory = [];
let historyIndex = -1;

function escapeHTML(str) {
    return (str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

window.runTerminalCommandExternal = function (rawCommand) {
    const outputContainer = document.getElementById("terminal-output-container");
    if (!outputContainer) return;

    const promptLine = document.createElement("div");
    promptLine.className = "sim-log-line cmd-echo";
    promptLine.innerHTML = `<span class="sim-prompt-tag">vtk@studio:~$</span> <span style="color:#f8fafc;">${escapeHTML(rawCommand)}</span>`;
    outputContainer.appendChild(promptLine);

    const reply = handleTerminalCommand(rawCommand);
    if (reply) {
        const replyDiv = document.createElement("div");
        replyDiv.className = "sim-log-reply";
        replyDiv.innerHTML = reply;
        outputContainer.appendChild(replyDiv);
    }

    const body = document.getElementById("sim-console-scroll");
    if (body) body.scrollTop = body.scrollHeight;
};

function initTerminal() {
    const input = document.getElementById("terminal-input");
    const outputContainer = document.getElementById("terminal-output-container");
    if (!input || !outputContainer) return;

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const rawCommand = input.value.trim();
            input.value = "";
            if (!rawCommand) return;

            commandHistory.push(rawCommand);
            historyIndex = commandHistory.length;
            window.runTerminalCommandExternal(rawCommand);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                input.value = commandHistory[historyIndex];
            }
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                input.value = commandHistory[historyIndex];
            } else {
                historyIndex = commandHistory.length;
                input.value = "";
            }
        }
    });
}

function handleTerminalCommand(rawCmd) {
    const parts = rawCmd.trim().split(/\s+/);
    const cmd = (parts[0] || "").toLowerCase();

    if (!cmd) return "";

    switch (cmd) {
        case "help":
            return _t("termHelp", "Gõ services, skills, demo, contact, music, matrix, clear.");
        case "services":
            return _t("termServices", "1. Bot Telegram/Discord | 2. Tool Automation | 3. Data & API | 4. Custom Software");
        case "skills":
            return `<pre style="font-family:var(--font-mono);font-size:0.76rem;line-height:1.5;color:#a78bfa;margin:0.25rem 0;white-space:pre-wrap;">
Python · Playwright   [███████████░] 96%
TG / Discord Bot API  [███████████░] 98%
Node.js · REST · Hook [███████████░] 92%
Multi-Thread & Proxy  [███████████░] 95%
AI Agents (GPT/Gem)   [██████████░░] 90%</pre>`;
        case "demo":
            if (typeof window.replayActiveScenario === "function") {
                setTimeout(() => window.replayActiveScenario(), 80);
            }
            return `<span style="color:#34d399;">↻ Starting live automation scenario...</span>`;
        case "contact":
            return _t("termContact", "Telegram: https://t.me/iamkyto");
        case "music":
            window.toggleMusic();
            return `<span style="color:#38bdf8;">♪ Toggled ambient music stream.</span>`;
        case "matrix":
            return toggleMatrixRain();
        case "clear":
            const container = document.getElementById("terminal-output-container");
            if (container) container.innerHTML = "";
            return "";
        default:
            return _t("termUnknown", "Unknown command. Type help.");
    }
}

function toggleMatrixRain() {
    let canvas = document.getElementById("matrix-rain-canvas");
    if (matrixInterval) {
        clearInterval(matrixInterval);
        matrixInterval = null;
        if (canvas) canvas.remove();
        return `<span style="color:#f59e0b;">Matrix rain deactivated.</span>`;
    }

    if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.id = "matrix-rain-canvas";
        canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:9998;pointer-events:none;opacity:0.28;";
        document.body.appendChild(canvas);
    }

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = "01VTKBOTAIｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const fontSize = 15;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = new Array(columns).fill(1);

    const draw = () => {
        ctx.save();
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();

        ctx.fillStyle = "#38bdf8";
        ctx.font = fontSize + "px monospace";
        for (let i = 0; i < drops.length; i++) {
            const ch = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    };

    matrixInterval = setInterval(draw, 33);
    return `<span style="color:#34d399;">Matrix cyber rain activated! Type 'matrix' again to stop.</span>`;
}

// Initialize on DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
    if (window.VTK_I18N && typeof window.VTK_I18N.applyTranslations === "function") {
        window.VTK_I18N.applyTranslations(true);
    } else {
        window.updateProfileDOM();
    }
    initMusicPlayer();
    initTerminal();
});
