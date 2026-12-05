// Common JS helper for personal profile data using LocalStorage
const DEFAULT_NEWS = [];
const DEFAULT_PRODUCTS = [];

const DEFAULT_SOCIALS = [
    {
        id: "soc-1",
        name: "Facebook",
        icon: "ri-facebook-fill",
        url: "https://www.facebook.com/khanhtinevna008"
    },
    {
        id: "soc-2",
        name: "Telegram",
        icon: "ri-telegram-fill",
        url: "https://t.me/iamkyto"
    }
];

const DEFAULT_PAYMENTS = [
    { id: "pay-1", bankName: "Vietcombank", accountNumber: "1064827480", accountName: "VAN TIEN KHANH", logoUrl: "https://api.vietqr.io/img/VCB.png" }
];


// Check if old owner values or empty localStorage to perform migration
const isOldOwner = !localStorage.getItem("profile_name") || localStorage.getItem("profile_name") === "Vuong Thanh Dieu" || localStorage.getItem("profile_name") === "Vương Thanh Diệu";

const DEFAULT_MUSIC = [
    { id: "music-1", title: "Nơi Này Có Anh - Sơn Tùng M-TP", url: "https://archive.org/download/y2meta.net_320kbps-noi-nay-co-anh-official-music-video-son-tung-m-tp/y2meta.net_320kbps-noi-nay-co-anh-official-music-video-son-tung-m-tp.mp3" }
];

const DEFAULT_BIO_VI = "Một góc nhỏ lưu giữ âm nhạc hay nghe, năng lượng tích cực mỗi ngày và nơi để bạn bè kết nối nhanh với mình.";

if (isOldOwner) {
    localStorage.clear(); // Clear old layout/owner state completely
    localStorage.setItem("profile_name", "Văn Tiến Khánh");
    localStorage.setItem("profile_avatar", "");
    localStorage.setItem("profile_bio", DEFAULT_BIO_VI);
    localStorage.setItem("profile_footer_text", "Văn Tiến Khánh");
    localStorage.setItem("profile_footer_url", "./");
    localStorage.setItem("support_link_text", "Liên hệ Telegram");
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
if (!localStorage.getItem("profile_bio")) {
    localStorage.setItem("profile_bio", DEFAULT_BIO_VI);
}
if (!localStorage.getItem("profile_footer_text")) {
    localStorage.setItem("profile_footer_text", "Văn Tiến Khánh");
}
if (!localStorage.getItem("profile_footer_url")) {
    localStorage.setItem("profile_footer_url", "./");
}
if (!localStorage.getItem("support_link_text")) {
    localStorage.setItem("support_link_text", "Liên hệ Telegram");
}
if (!localStorage.getItem("support_link_url") || localStorage.getItem("support_link_url") === "#") {
    localStorage.setItem("support_link_url", "https://t.me/iamkyto");
}
// One-time migration to youthful personal space bio
if (!localStorage.getItem("vtk_youthful_v4")) {
    localStorage.setItem("profile_bio", DEFAULT_BIO_VI);
    localStorage.setItem("profile_socials", JSON.stringify(DEFAULT_SOCIALS));
    localStorage.setItem("product_list", JSON.stringify(DEFAULT_PRODUCTS));
    localStorage.setItem("news_articles", JSON.stringify(DEFAULT_NEWS));
    localStorage.setItem("vtk_youthful_v4", "1");
}

if (!localStorage.getItem("profile_socials") || localStorage.getItem("profile_socials").includes("My Github")) {
    localStorage.setItem("profile_socials", JSON.stringify(DEFAULT_SOCIALS));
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

// Clear removed default avatar path if still cached in localStorage
if (localStorage.getItem("profile_avatar") === "./assets/img/avatar.jpg") {
    localStorage.setItem("profile_avatar", "");
}

// Function to update profile elements in DOM
function updateProfileDOM() {
    const name = localStorage.getItem("profile_name");
    const avatar = localStorage.getItem("profile_avatar");
    const bio = localStorage.getItem("profile_bio");
    const footerText = localStorage.getItem("profile_footer_text");
    const footerUrl = localStorage.getItem("profile_footer_url");
    const socials = JSON.parse(localStorage.getItem("profile_socials")) || [];
    const payments = JSON.parse(localStorage.getItem("payment_accounts")) || [];

    // Check layout type
    const isNewLayout = document.querySelector(".layout-grid") !== null;

    // Page title
    document.title = name + " — Không gian Cá nhân";
    const htmlTag = document.querySelector("html");
    if (htmlTag) {
        htmlTag.setAttribute("data-title-loader", name);
    }

    // Logo & 3D ID Card signature updates
    const logoTexts = document.querySelectorAll(".logo-text, .id-card-name-text");
    logoTexts.forEach(el => {
        if (el) {
            el.textContent = name;
        }
    });

    // Homepage name elements
    const nameElement = document.getElementById("profile-name-display");
    if (nameElement) {
        const tick = nameElement.querySelector(".blue-tick, .ri-checkbox-circle-fill, .verified-badge");
        if (tick) {
            nameElement.innerHTML = name + " " + tick.outerHTML;
        } else {
            nameElement.innerHTML = `${name} <svg class="verified-badge" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 22px; height: 22px; display: inline-block; vertical-align: middle; filter: drop-shadow(0 0 5px var(--secondary-glow));" title="Tài khoản chính chủ"><defs><linearGradient id="verified-gradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="var(--secondary)" /><stop offset="100%" stop-color="var(--primary)" /></linearGradient></defs><path d="M12 2.05a2 2 0 0 1 1.73 1l.5.86a2 2 0 0 0 1.73 1l1 .17a2 2 0 0 1 1.45 1.45l.17 1a2 2 0 0 0 1 1.73l.86.5a2 2 0 0 1 0 3.46l-.86.5a2 2 0 0 0-1 1.73l-.17 1a2 2 0 0 1-1.45 1.45l-1 .17a2 2 0 0 0-1.73 1l-.5.86a2 2 0 0 1-3.46 0l-.5-.86a2 2 0 0 0-1.73-1l-1-.17a2 2 0 0 1-1.45-1.45l-.17-1a2 2 0 0 0-1-1.73l-.86-.5a2 2 0 0 1 0-3.46l.86-.5a2 2 0 0 0 1 1.73l.17-1a2 2 0 0 1 1.45-1.45l1-.17a2 2 0 0 0 1.73-1l.5-.86A2 2 0 0 1 12 2.05z" fill="url(#verified-gradient)" /><path d="M9 11.5L11 13.5L15.5 9" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>`;
        }
    }

    const newProfileName = document.querySelector(".profile-name");
    if (newProfileName && newProfileName.getAttribute("data-editorial") === "youthful") {
        newProfileName.innerHTML = `<span class="ed-name-top">Mình là</span><span class="ed-name-bottom">${name}</span>`;
    } else if (newProfileName && newProfileName.getAttribute("data-editorial") === "true") {
        const words = (name || "Văn Tiến Khánh").trim().split(/\s+/);
        if (words.length >= 2) {
            const last = words.pop();
            newProfileName.innerHTML = `<span class="ed-name-top">${words.join(" ")}</span><span class="ed-name-bottom">${last}</span>`;
        } else {
            newProfileName.innerHTML = `<span class="ed-name-bottom">${name}</span>`;
        }
    } else if (newProfileName) {
        newProfileName.innerHTML = `<span class="profile-name-text">${name}</span> <svg class="verified-badge" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" title="Tài khoản chính chủ"><defs><linearGradient id="verified-gradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="var(--secondary)" /><stop offset="100%" stop-color="var(--primary)" /></linearGradient></defs><path d="M12 2.05a2 2 0 0 1 1.73 1l.5.86a2 2 0 0 0 1.73 1l1 .17a2 2 0 0 1 1.45 1.45l.17 1a2 2 0 0 0 1 1.73l.86.5a2 2 0 0 1 0 3.46l-.86.5a2 2 0 0 0-1 1.73l-.17 1a2 2 0 0 1-1.45 1.45l-1 .17a2 2 0 0 0-1.73 1l-.5.86a2 2 0 0 1-3.46 0l-.5-.86a2 2 0 0 0-1.73-1l-1-.17a2 2 0 0 1-1.45-1.45l-.17-1a2 2 0 0 0-1-1.73l-.86-.5a2 2 0 0 1 0-3.46l.86-.5a2 2 0 0 0 1-1.73l.17-1a2 2 0 0 1 1.45-1.45l1-.17a2 2 0 0 0 1.73-1l.5-.86A2 2 0 0 1 12 2.05z" fill="url(#verified-gradient)" /><path d="M9 11.5L11 13.5L15.5 9" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>`;
    }

    // Avatar updates
    const hasAvatar = !!(avatar && (avatar.startsWith("./") || avatar.startsWith("../") || avatar.startsWith("http") || avatar.startsWith("data:image")));
    const avatarElements = document.querySelectorAll(".author-avatar, .logo-ws, .avatar-img");
    avatarElements.forEach(el => {
        if (el) {
            if (hasAvatar) {
                el.src = avatar;
                el.style.display = "";
            } else {
                el.removeAttribute("src");
                el.style.display = "none";
            }
        }
    });

    // Bio update
    const bioElement = document.getElementById("profile-bio-display");
    if (bioElement) {
        bioElement.innerHTML = bio;
    }
    const newBioElement = document.querySelector(".profile-bio");
    if (newBioElement) {
        newBioElement.innerHTML = bio;
    }

    // Footer website link update
    const footerLink = document.getElementById("footer-website-link");
    if (footerLink) {
        footerLink.textContent = footerText;
        footerLink.href = footerUrl;
    }

    const footerTextEl = document.querySelector(".footer p");
    if (footerTextEl) {
        footerTextEl.innerHTML = `&copy; <span id="year-container">${new Date().getFullYear()}</span> ${footerText} · Góc nhỏ cá nhân.`;
    }

    // Footer links updates
    const footerLinksContainer = document.querySelector(".footer-links");
    if (footerLinksContainer) {
        const supportText = localStorage.getItem("support_link_text") || "Telegram";
        const supportUrl = localStorage.getItem("support_link_url") || "https://t.me/iamkyto";
        footerLinksContainer.innerHTML = `
            <a href="#top" class="footer-link">Đầu trang</a>
            <a href="https://www.facebook.com/khanhtinevna008" target="_blank" rel="noopener noreferrer" class="footer-link">Facebook</a>
            <a href="${supportUrl}" target="_blank" rel="noopener noreferrer" class="footer-link">${supportText}</a>
        `;
    }

    // Render social links
    const socialContainer = document.getElementById("profile-social-container");
    if (socialContainer) {
        // Keep the map pin element & music element
        const pinEl = socialContainer.querySelector(".ri-map-pin-line")?.parentElement;
        const musicEl = document.getElementById("music-display-container");
        socialContainer.innerHTML = "";
        if (pinEl) {
            socialContainer.appendChild(pinEl);
        }
        if (musicEl) {
            socialContainer.appendChild(musicEl);
        }
        
        socials.forEach(soc => {
            const a = document.createElement("a");
            a.className = "flex flex-row items-center justify-center gap-x-2 hover:opacity-75 transition-all text-muted-foreground hover:text-foreground";
            a.href = soc.url;
            a.target = "_blank";
            a.innerHTML = `
                <i class="${soc.icon}"></i>
                <p>${soc.name}</p>
            `;
            socialContainer.appendChild(a);
        });
    }

    const newSocialContainer = document.querySelector(".profile-socials");
    if (newSocialContainer) {
        newSocialContainer.innerHTML = "";
        socials.forEach(soc => {
            const a = document.createElement("a");
            a.className = "social-btn";
            a.href = soc.url;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.title = soc.name;
            a.innerHTML = `<i class="${soc.icon}"></i><span>${soc.name}</span>`;
            newSocialContainer.appendChild(a);
        });
    }

    const editorialSocialList = document.getElementById("editorial-social-list");
    if (editorialSocialList) {
        editorialSocialList.innerHTML = "";
        socials.forEach((soc) => {
            const prettyUrl = soc.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
            const iconClass = soc.icon || "ri-links-line";
            const a = document.createElement("a");
            a.className = "editorial-link-row";
            a.href = soc.url;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.innerHTML = `
                <span class="ed-row-num"><i class="${iconClass}"></i></span>
                <span class="ed-row-title">${soc.name}</span>
                <span class="ed-row-meta">${prettyUrl}</span>
                <span class="ed-row-arrow"><i class="ri-arrow-right-up-line"></i></span>
            `;
            editorialSocialList.appendChild(a);
        });
    }

    // Render payment accounts
    const paymentContainer = document.getElementById("payment-accounts-container");
    if (paymentContainer) {
        paymentContainer.innerHTML = "";
        if (payments.length === 0) {
            paymentContainer.innerHTML = `<p class="col-span-2 text-center text-muted-foreground">Chưa cấu hình tài khoản thanh toán.</p>`;
        } else {
            payments.forEach(pay => {
                const a = document.createElement("a");
                a.className = "group relative text-sm leading-normal no-underline hover:bg-transparent";
                a.innerHTML = `
                    <div class="relative flex flex-row items-center gap-x-4 px-2 py-1.5 transition-all">
                        <div class="absolute -inset-0 z-10 rounded-lg border border-border bg-muted opacity-0 transition-all group-hover:opacity-50"></div>
                        <img src="${pay.logoUrl || './assets/img/icon/acb.png'}" class="z-20 h-10 w-10 rounded-lg bg-muted p-2" alt="${pay.bankName}">
                        <div class="z-20 flex flex-col">
                            <div class="font-medium">
                                ${pay.accountName} <i data-ws-copy="${pay.accountName}" class="ri-file-copy-line text-muted-foreground cursor-pointer"></i>
                            </div>
                            <div class="font-normal text-muted-foreground">
                                ${pay.accountNumber} <i data-ws-copy="${pay.accountNumber}" class="ri-file-copy-line cursor-pointer"></i>
                            </div>
                        </div>
                    </div>
                `;
                paymentContainer.appendChild(a);
            });
        }
    }

    const portfolioPaymentGrid = document.getElementById("portfolio-payment-grid");
    if (portfolioPaymentGrid) {
        portfolioPaymentGrid.innerHTML = "";
        if (payments.length === 0) {
            portfolioPaymentGrid.innerHTML = `<p class="text-center text-muted-foreground" style="grid-column: 1/-1;">Chưa cấu hình tài khoản thanh toán.</p>`;
        } else {
            payments.forEach(pay => {
                // 3D Iridescent Personal Bank Card
                const bankCard = document.createElement("div");
                bankCard.className = "bank-card";
                bankCard.innerHTML = `
                    <div class="bank-header">
                      <div>
                        <div class="bank-tier-label">THẺ NGÂN HÀNG CÁ NHÂN</div>
                        <span class="bank-name">${pay.bankName}</span>
                      </div>
                      <i class="ri-bank-card-2-line bank-logo"></i>
                    </div>
                    <div class="bank-chip-row">
                      <div class="emv-chip"><span></span></div>
                      <i class="ri-wifi-line nfc-icon"></i>
                    </div>
                    <div class="bank-number">
                      <span class="card-num-text">${pay.accountNumber}</span>
                      <button class="copy-btn" onclick="copyCardNumText(this, '${pay.accountNumber}')" title="Sao chép số tài khoản">
                        <i class="ri-file-copy-line"></i> Chép STK
                      </button>
                    </div>
                    <div class="bank-holder-row">
                      <div>
                        <div class="bank-holder-caption">CHỦ TÀI KHOẢN</div>
                        <div class="bank-holder">${pay.accountName}</div>
                      </div>
                      <button class="qr-inline-btn" onclick="openQRModal({bankName:'${pay.bankName.replace(/'/g, "\\'")}', accountNumber:'${pay.accountNumber}', accountName:'${pay.accountName.replace(/'/g, "\\'")}', logoUrl:'${(pay.logoUrl || '').replace(/'/g, "\\'")}'})">
                        <i class="ri-qr-code-line"></i> Mã VietQR
                      </button>
                    </div>
                `;
                portfolioPaymentGrid.appendChild(bankCard);
            });
        }
    }

    // Render optional personal items if user added any in Admin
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
                card.className = "project-card";
                let category = "product";
                const lowerName = prod.name.toLowerCase();
                const lowerDesc = prod.description.toLowerCase();
                if (lowerName.includes("dịch vụ") || lowerName.includes("tư vấn") || lowerName.includes("gói") || lowerDesc.includes("dịch vụ")) {
                    category = "service";
                }
                card.setAttribute("data-category", category);

                const formattedPrice = typeof prod.price === 'string' ? prod.price : (prod.price > 0 ? formatVND(prod.price) : "Liên hệ báo giá");
                const productImg = prod.image && (prod.image.startsWith("http") || prod.image.startsWith("./") || prod.image.startsWith("data:image")) ? prod.image : "";

                const linksHTML = `
                  <a href="#" class="project-link primary-chip" onclick="event.preventDefault(); openProductContact('${prod.name.replace(/'/g, "\\'")}')"><i class="ri-shopping-bag-3-line"></i> Đặt mua / Tư vấn</a>
                  <a href="https://t.me/iamkyto" target="_blank" rel="noopener noreferrer" class="project-link"><i class="ri-telegram-line"></i> Nhắn Telegram</a>
                `;

                card.innerHTML = `
                    <div class="project-banner" style="height: 174px; overflow: hidden; position: relative;">
                      ${productImg ? `<img src="${productImg}" alt="${prod.name}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">` : ''}
                      <div class="project-banner-fallback" style="display: ${productImg ? 'none' : 'flex'}; width: 100%; height: 100%; align-items: center; justify-content: center; background: linear-gradient(135deg, var(--primary-glow), var(--secondary-glow));">
                        <i class="${category === 'service' ? 'ri-vip-diamond-line' : 'ri-box-3-line'}" style="font-size: 3rem; opacity: 0.65;"></i>
                      </div>
                      <div class="project-tags">
                        <span class="project-tag">${category === 'service' ? 'Dịch vụ uy tín' : 'Sản phẩm'}</span>
                        <span class="project-tag">${formattedPrice}</span>
                      </div>
                    </div>
                    <div class="project-content">
                      <h4 class="project-title">${prod.name}</h4>
                      <p class="project-desc">${prod.description}</p>
                      <div class="project-links">
                        ${linksHTML}
                      </div>
                    </div>
                `;
                projectsGrid.appendChild(card);
            });
        }
    }

    // Render optional personal posts if user added any in Admin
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
                card.className = "news-card";
                const newsImg = article.image && (article.image.startsWith("http") || article.image.startsWith("./") || article.image.startsWith("data:image")) ? article.image : "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600";
                card.innerHTML = `
                    <div class="news-image-wrapper">
                      <img src="${newsImg}" alt="${article.title}" class="news-image" onerror="this.style.display='none'">
                    </div>
                    <div class="news-card-content">
                      <div class="news-card-date"><i class="ri-calendar-line"></i> ${article.date}</div>
                      <h4 class="news-card-title">${article.title}</h4>
                      <p class="news-card-summary">${article.summary}</p>
                      <span class="news-card-link" onclick="openNewsDetail('${article.id}')">Đọc thêm <i class="ri-arrow-right-line"></i></span>
                    </div>
                `;
                newsGrid.appendChild(card);
            });
        }
    }
}

// Custom Music Player Hook with Autoplay, State Persistence, and Gestures
let customAudioInstance = null;
let customTrackIdx = parseInt(localStorage.getItem("music_track_idx") || "0", 10);
let hasAudioStarted = false;
let musicStarting = false;   // khoá: đang có lệnh phát chờ xử lý → không tạo luồng thứ hai

function updateMusicUI(trackTitle, isPlaying) {
    const musicContainer = document.getElementById("music-display-container");
    const musicTitle = document.getElementById("music-track-title");
    const musicIcon = musicContainer ? musicContainer.querySelector("i") : null;

    if (musicContainer && musicTitle) {
        musicContainer.style.display = "flex";
        musicTitle.textContent = trackTitle;
        if (isPlaying) {
            musicTitle.classList.remove("text-muted-foreground");
            musicTitle.classList.add("text-primary");
            if (musicIcon) {
                musicIcon.className = "ri-music-2-fill animate-bounce";
            }
        } else {
            musicTitle.classList.add("text-muted-foreground");
            musicTitle.classList.remove("text-primary");
            if (musicIcon) {
                musicIcon.className = "ri-music-2-line";
            }
            musicTitle.textContent = "[Tạm dừng] " + trackTitle;
        }
    }

    // New layout elements
    const musicWidget = document.getElementById("music-player");
    if (musicWidget) {
        const statusEl = musicWidget.querySelector(".music-status");
        const titleEl = musicWidget.querySelector(".music-title");
        if (isPlaying) {
            musicWidget.classList.remove("paused");
            if (statusEl) statusEl.textContent = "Đang phát";
            if (titleEl) titleEl.textContent = trackTitle;
        } else {
            musicWidget.classList.add("paused");
            if (statusEl) statusEl.textContent = "Nhạc nền · Tạm dừng";
            if (titleEl) titleEl.textContent = trackTitle || "Bấm để phát nhạc thư giãn";
        }
    }

    const navMusicToggle = document.getElementById("nav-music-toggle");
    const navMusicState = document.getElementById("nav-music-state");
    if (navMusicToggle) {
        navMusicToggle.classList.toggle("playing", !!isPlaying);
    }
    if (navMusicState) {
        navMusicState.textContent = isPlaying ? "BẬT" : "TẮT";
    }
}

/* ------------------------------------------------------------------
   Trình phát nhạc — DÙNG DUY NHẤT MỘT LUỒNG AUDIO
   Lỗi cũ: mỗi lần gọi playCustomMusic() lại tạo `new Audio()`. Chốt chặn
   dựa vào `.paused`, nhưng audio lúc đang tải cũng mang trạng thái paused,
   nên các lệnh gọi liên tiếp (tự phát khi tải trang + click đầu tiên +
   chạm màn khoá + lệnh terminal) đều lọt qua và đẻ thêm luồng mới. Luồng
   cũ bị gán null trong khi lệnh play() của nó vẫn đang chờ → nó vẫn phát
   nhưng không còn ai giữ tham chiếu để tắt → nhạc chồng lên nhau.
   Cách sửa: tái sử dụng một phần tử audio duy nhất + khoá chống gọi trùng.
   ------------------------------------------------------------------ */

function getMusicTracks() {
    let tracks = null;
    try {
        tracks = JSON.parse(localStorage.getItem("custom_music_tracks"));
    } catch (e) {
        tracks = null;
    }
    return (tracks && tracks.length) ? tracks : DEFAULT_MUSIC;
}

// Tạo (một lần duy nhất) phần tử audio dùng chung
function getAudioElement() {
    if (customAudioInstance) return customAudioInstance;

    customAudioInstance = new Audio();
    customAudioInstance.preload = "auto";

    // Lưu tiến độ nghe — giãn nhịp 1 giây/lần thay vì ~4 lần/giây
    let lastSaved = 0;
    customAudioInstance.addEventListener("timeupdate", () => {
        const now = Date.now();
        if (now - lastSaved < 1000) return;
        lastSaved = now;
        localStorage.setItem("music_current_time", customAudioInstance.currentTime.toString());
    });

    // Hết bài → sang bài kế tiếp
    customAudioInstance.addEventListener("ended", () => {
        localStorage.setItem("music_current_time", "0");
        const tracks = getMusicTracks();
        customTrackIdx = (customTrackIdx + 1) % tracks.length;
        playTrackAt(customTrackIdx, true);
    });

    return customAudioInstance;
}

// Phát bài theo chỉ số; force = true để phát lại/đổi bài kể cả khi đang phát
function playTrackAt(index, force) {
    const tracks = getMusicTracks();
    if (!tracks.length) return;

    const audio = getAudioElement();
    const track = tracks[index % tracks.length];
    customTrackIdx = index % tracks.length;

    const changingTrack = audio.src !== track.url;
    if (!force && !changingTrack && !audio.paused) return;   // đang phát đúng bài rồi

    if (changingTrack) {
        const savedIdx = parseInt(localStorage.getItem("music_track_idx") || "0", 10);
        const savedTime = parseFloat(localStorage.getItem("music_current_time") || "0");
        audio.src = track.url;
        // Nghe tiếp từ chỗ đang dở nếu vẫn là bài cũ
        if (savedIdx === customTrackIdx && savedTime > 0) {
            audio.addEventListener("loadedmetadata", function seek() {
                audio.removeEventListener("loadedmetadata", seek);
                try { audio.currentTime = savedTime; } catch (e) {}
            });
        }
    }
    localStorage.setItem("music_track_idx", customTrackIdx.toString());

    if (musicStarting) return;              // đã có lệnh phát đang chờ → không chồng thêm
    if (!audio.paused) {                    // đang phát sẵn
        updateMusicUI(track.title, true);
        return;
    }

    musicStarting = true;
    Promise.resolve(audio.play()).then(() => {
        musicStarting = false;
        hasAudioStarted = true;
        localStorage.setItem("music_is_playing", "true");
        if (window.FuiToast) {
            FuiToast.success("Đang phát: " + track.title, { isClose: true });
        } else {
            console.log("Đang phát: " + track.title);
        }
        updateMusicUI(track.title, true);
    }).catch(err => {
        musicStarting = false;              // thường do trình duyệt chặn tự phát
        console.warn("Autoplay blocked, waiting for user interaction.", err);
        updateMusicUI(track.title, false);
    });
}

function playCustomMusic() {
    playTrackAt(customTrackIdx, false);
}

function initMusicPlayer() {
    // Khởi tạo giao diện nhạc ở trạng thái tạm dừng gọn gàng (chỉ phát khi người dùng chủ động bấm)
    const tracks = getMusicTracks();
    if (tracks.length > 0) {
        updateMusicUI(tracks[customTrackIdx % tracks.length].title, false);
    }

    // Disable default prompts on Home Page
    $(document).ready(function() {
        $("body").off("click", ".confirm-btn");
        $("#toast-prompt").remove();

        // Bấm trực tiếp vào trình phát nhạc để bật / tạm dừng
        $("body").on("click", "#music-display-container, #music-player", function() {
            toggleMusic();
        });
    });
}

// Bật / tạm dừng — luôn thao tác trên đúng một luồng audio
function toggleMusic() {
    const tracks = getMusicTracks();
    const track = tracks[customTrackIdx % tracks.length];

    if (!customAudioInstance || !customAudioInstance.src) {
        playTrackAt(customTrackIdx, true);
        return;
    }
    if (customAudioInstance.paused) {
        if (musicStarting) return;             // đang chờ phát → khỏi bấm chồng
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
        customAudioInstance.pause();
        localStorage.setItem("music_is_playing", "false");
        updateMusicUI(track.title, false);
    }
}

// Format currency
function formatVND(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

// Global helpers for new layout page
window.nextCustomTrack = function(evt) {
    if (evt && evt.stopPropagation) evt.stopPropagation();
    const tracks = getMusicTracks();
    if (!tracks.length) return;
    localStorage.setItem("music_current_time", "0");
    playTrackAt((customTrackIdx + 1) % tracks.length, true);
};

window.copyCardNumText = function(btn, text) {
    navigator.clipboard.writeText(text).then(() => {
        if (window.showToast) {
            showToast('Đã sao chép số tài khoản thành công!');
        } else {
            alert('Đã sao chép: ' + text);
        }
    }).catch(err => {
        console.error('Lỗi khi sao chép: ', err);
    });
};

window.openQRModal = function(pay) {
    const modal = document.getElementById("qr-modal");
    if (!modal) return;
    
    const modalTitle = modal.querySelector(".qr-title") || modal.querySelector(".modal-title");
    if (modalTitle) modalTitle.textContent = `Mã QR ${pay.bankName}`;
    
    let bankCode = pay.bankName.toLowerCase().replace(/\s/g, '');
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
        qrUrl = `https://img.vietqr.io/image/${bankCode}-${pay.accountNumber}-compact2.png?amount=0&addInfo=Chuyen%20khoan%20VTK&accountName=${encodeURIComponent(pay.accountName)}`;
    }
    
    const qrImg = modal.querySelector(".qr-image-display img") || modal.querySelector(".modal-qr-img");
    if (qrImg) qrImg.src = qrUrl;
    
    const descP = modal.querySelector(".modal-content p:last-of-type") || modal.querySelector(".qr-desc-detail");
    if (descP) {
        descP.innerHTML = `Số tài khoản: <strong>${pay.accountNumber}</strong> - <strong>${pay.accountName}</strong>`;
    }
    toggleModal(true);
};

window.openProductContact = function(prodName) {
    const supportUrl = localStorage.getItem("support_link_url") || "https://t.me/iamkyto";
    const msg = encodeURIComponent(`Xin chào, tôi muốn mua sản phẩm: ${prodName}`);
    let url = supportUrl;
    if (url.includes("t.me")) {
        if (url.endsWith("/")) url = url.slice(0, -1);
        window.open(url, "_blank");
    } else {
        window.open(url, "_blank");
    }
    if (window.showToast) {
        showToast(`Đang kết nối tới hỗ trợ để mua: ${prodName}`);
    }
};

window.openNewsDetail = function(articleId) {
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
    if (imgEl) imgEl.src = article.image || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=600';
    
    const contentEl = modal.querySelector(".news-modal-content");
    if (contentEl) contentEl.innerHTML = article.content.replace(/\n/g, '<br>');
    
    toggleNewsModal(true);
};

window.toggleNewsModal = function(show) {
    const modal = document.getElementById('news-modal');
    if (!modal) return;
    if (show) {
        modal.classList.add('active');
    } else {
        modal.classList.remove('active');
    }
};

window.closeNewsModalOnOuterClick = function(evt) {
    const modal = document.getElementById('news-modal');
    if (evt.target === modal) {
        toggleNewsModal(false);
    }
};


// Load profile on start
document.addEventListener("DOMContentLoaded", () => {
    updateProfileDOM();
    initMusicPlayer();
    initTerminal();
    initTiltEffect();
});

// ==========================================
// FEATURE: TERMINAL CLI SYSTEM LOGIC
// ==========================================
let matrixInterval = null;
let commandHistory = [];
let historyIndex = -1;

function initTerminal() {
    const input = document.getElementById("terminal-input");
    const outputContainer = document.getElementById("terminal-output-container");

    if (!input || !outputContainer) return;

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const rawCommand = input.value.trim();
            input.value = "";
            
            if (rawCommand) {
                commandHistory.push(rawCommand);
                historyIndex = commandHistory.length;
            }

            // Print prompt & input
            const promptLine = document.createElement("div");
            promptLine.innerHTML = `<span style="color: #60a5fa;">guest@vtk.dev:~$</span> <span style="color: #ffffff;">${escapeHTML(rawCommand)}</span>`;
            outputContainer.appendChild(promptLine);

            // Execute command
            const reply = handleTerminalCommand(rawCommand);
            if (reply) {
                const replyDiv = document.createElement("div");
                replyDiv.innerHTML = reply;
                outputContainer.appendChild(replyDiv);
            }

            // Scroll to bottom
            const body = document.querySelector(".terminal-body");
            if (body) {
                body.scrollTop = body.scrollHeight;
            }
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

    // Handle auto-focus terminal input when clicking the terminal card
    const terminalPanel = document.getElementById("terminal-tab");
    if (terminalPanel) {
        terminalPanel.addEventListener("click", () => {
            input.focus();
        });
    }
}

function escapeHTML(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function handleTerminalCommand(rawCmd) {
    const parts = rawCmd.trim().split(" ");
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (!cmd) return "";

    switch (cmd) {
        case "help":
            return `
Các lệnh khả dụng:<br>
&nbsp;&nbsp;<span style="color: #10b981;">neofetch</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Hiển thị thông tin hệ thống và chủ sở hữu<br>
&nbsp;&nbsp;<span style="color: #10b981;">skills</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Danh sách các kỹ năng lập trình (biểu đồ)<br>
&nbsp;&nbsp;<span style="color: #10b981;">projects</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Xem danh sách sản phẩm & dự án cá nhân<br>
&nbsp;&nbsp;<span style="color: #10b981;">music [play/pause/next]</span> - Điều khiển trình phát nhạc<br>
&nbsp;&nbsp;<span style="color: #10b981;">clear</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Xóa sạch màn hình terminal<br>
&nbsp;&nbsp;<span style="color: #10b981;">contact</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Thông tin liên hệ nhanh<br>
&nbsp;&nbsp;<span style="color: #10b981;">matrix</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Bật/tắt hiệu ứng rơi mã độc đáo<br>
&nbsp;&nbsp;<span style="color: #10b981;">sudo rm -rf /</span>- Cảnh báo: Tự hủy hệ thống! 😉<br>
`;
        case "neofetch":
            const name = localStorage.getItem("profile_name") || "Văn Tiến Khánh";
            const uptime = Math.floor(performance.now() / 1000);
            return `
<pre style="font-family: inherit; line-height: 1.35; color: #34d399;">
          vtk.dev
       \`:oDFOkkOFDo:\`       <span style="color: #60a5fa; font-weight: bold;">${name}</span>
     \`+d00k+.  .+k00d+\`     --------------------
    .k00/.        ./00k.    OS: VTK-Core Custom OS v1.0.0
    d00/   \`++++\`   /00b    Host: vantienkhanh.com
   .00d    /0000/    d00.   Kernel: ES2026 Javascript Engine
   .00d    /0000/    d00.   Uptime: ${uptime}s (active session)
    d00/   \`++++\`   /00b    Shell: Antigravity bash v5.2
    .k00/.        ./00k.    Display: Glassmorphic Full-Responsive
     \`+d00k+.  .+k00d+\`     CPU: Intel Core i9-VTK-Gen
       \`:oDFOkkOFDo:\`       RAM: 64 GB / 64 GB
                            Theme: Cyan Dark Cyberpunk
</pre>
`;
        case "skills":
            return `
<pre style="font-family: inherit; line-height: 1.4; color: #a78bfa;">
======================================================
KỸ NĂNG & CÔNG CỤ (Tech Stack Matrix)
======================================================
- HTML5/CSS3 (Nâng cao)     [██████████████████░] 95%
- JavaScript (Chuyên nghiệp)[██████████████████░] 90%
- Python (Chuyên sâu/Bot)   [██████████████████░] 90%
- React.js/Vite (Thành thạo) [████████████████░░░] 80%
- Node.js/Express (Cơ bản)  [████████████░░░░░░░] 60%
- Git/Github/DevOps         [████████████████░░░] 80%
======================================================
</pre>
`;
        case "projects":
            const products = JSON.parse(localStorage.getItem("product_list")) || DEFAULT_PRODUCTS;
            let listStr = `======================================================<br>DANH SÁCH DỰ ÁN & SẢN PHẨM<br>======================================================<br>`;
            products.forEach((prod, index) => {
                listStr += `<span style="color: #60a5fa; font-weight: 600;">${index + 1}. ${prod.name}</span> (${typeof prod.price === 'string' ? prod.price : formatVND(prod.price)})<br>&nbsp;&nbsp;* ${prod.description}<br>`;
            });
            listStr += `======================================================<br>Muốn xem mã nguồn hoặc đặt hàng? Gõ 'contact' để nhận liên hệ nhanh.`;
            return listStr;

        case "contact":
            const supportUrl = localStorage.getItem("support_link_url") || "https://t.me/iamkyto";
            return `
======================================================<br>
THÔNG TIN LIÊN HỆ<br>
======================================================<br>
- Email: contact@vantienkhanh.com<br>
- Telegram: <a href="${supportUrl}" target="_blank" style="color: #10b981; text-decoration: underline;">${supportUrl}</a><br>
- GitHub: <a href="https://github.com/vantienkhanh" target="_blank" style="color: #10b981; text-decoration: underline;">https://github.com/vantienkhanh</a><br>
======================================================<br>
`;
        case "clear":
            const container = document.getElementById("terminal-output-container");
            if (container) {
                container.innerHTML = "";
            }
            return "";

        case "music":
            const sub = args[0] ? args[0].toLowerCase() : "";
            if (!customAudioInstance) {
                playCustomMusic();
                return "Đang khởi tạo trình phát nhạc...";
            }
            const tracks = JSON.parse(localStorage.getItem("custom_music_tracks")) || DEFAULT_MUSIC;
            const track = tracks[customTrackIdx % tracks.length];

            if (sub === "play" || sub === "resume") {
                if (customAudioInstance.paused) {
                    customAudioInstance.play();
                    updateMusicUI(track.title, true);
                    return `Đang phát nhạc: <span style="color: #10b981;">${track.title}</span>`;
                }
                return "Nhạc đang phát rồi.";
            } else if (sub === "pause" || sub === "stop") {
                if (!customAudioInstance.paused) {
                    customAudioInstance.pause();
                    updateMusicUI(track.title, false);
                    return "Đã tạm dừng nhạc nền.";
                }
                return "Nhạc đã dừng sẵn.";
            } else if (sub === "next") {
                localStorage.setItem("music_current_time", "0");
                // Đổi bài ngay trên luồng đang dùng — không tạo luồng mới
                playTrackAt((customTrackIdx + 1) % tracks.length, true);
                return "Đang chuyển bài tiếp theo...";
            } else {
                return "Cách dùng: music [play | pause | next]";
            }

        case "matrix":
            return toggleMatrixRain();

        case "sudo":
            if (args[0] === "rm" && args[1] === "-rf" && args[2] === "/") {
                return `
<span style="color: #ef4444; font-weight: bold;">WARNING: SYSTEM DESTROY INITIATED...</span><br>
[░░░░░░░░░░░░░░░░░░░░] 0%<br>
[████████░░░░░░░░░░░░] 40%<br>
[████████████████████] 100%<br>
<span style="color: #f59e0b;">ERROR: Permission denied. Nice try, hacker! 😉</span><br>
Hệ thống được bảo mật chặt chẽ bởi VTK Shield.
`;
            }
            return "Quyền lực tối cao bị thiếu. Gõ 'sudo rm -rf /' nếu bạn đủ can đảm.";

        default:
            return `Lệnh không hợp lệ: '<span style="color: #ef4444;">${escapeHTML(cmd)}</span>'. Gõ 'help' để xem các lệnh hợp lệ.`;
    }
}

function toggleMatrixRain() {
    let canvas = document.getElementById("matrix-rain-canvas");
    if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.id = "matrix-rain-canvas";
        canvas.style.position = "fixed";
        canvas.style.top = "0";
        canvas.style.left = "0";
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        canvas.style.zIndex = "9999";
        canvas.style.pointerEvents = "none";
        canvas.style.opacity = "0.35";
        document.body.appendChild(canvas);
    }

    if (matrixInterval) {
        clearInterval(matrixInterval);
        matrixInterval = null;
        canvas.remove();
        return "Đã tắt hiệu ứng Matrix rain.";
    }

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const katakana = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const alphabet = katakana.split("");

    const fontSize = 16;
    const columns = canvas.width / fontSize;

    const rainDrops = [];
    for (let x = 0; x < columns; x++) {
        rainDrops[x] = 1;
    }

    const draw = () => {
        ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#0F0";
        ctx.font = fontSize + "px monospace";

        for (let i = 0; i < rainDrops.length; i++) {
            const text = alphabet[Math.floor(Math.random() * alphabet.length)];
            ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

            if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                rainDrops[i] = 0;
            }
            rainDrops[i]++;
        }
    };

    window.addEventListener("resize", () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    matrixInterval = setInterval(draw, 30);
    return "Đã kích hoạt Matrix falling rain! Gõ 'matrix' lần nữa để tắt.";
}

// ==========================================
// FEATURE: 3D CARD TILT DYNAMIC EFFECT
// ==========================================
function initTiltEffect() {
    // Trang đã có bộ nghiêng 3D riêng (VTK 3D ENGINE trong index.html) thì
    // bộ cũ này phải đứng yên. Nó ghi transform trực tiếp vào thẻ (inline)
    // nên sẽ đè lên bộ mới, đồng thời reset ở mỗi sự kiện mouseout — mà
    // mouseout nổi bọt từ các phần tử con — gây giật/nháy liên tục.
    if (window.VTK_3D_ENGINE) return;

    // Tôn trọng lựa chọn giảm chuyển động của người dùng
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;
    if (isMobile) return;

    const selector = '.glass-card, .project-card, .skill-card, .bank-card, .qr-card, .terminal-card';
    
    // Add tilt event listeners
    document.addEventListener('mousemove', (e) => {
        const target = e.target.closest(selector);
        if (!target) return;

        const rect = target.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xc = rect.width / 2;
        const yc = rect.height / 2;
        const angleX = (yc - y) / 18; 
        const angleY = (x - xc) / 18;

        target.style.transform = `perspective(800px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-5px)`;
        target.style.boxShadow = `0 15px 35px rgba(99, 102, 241, 0.15)`;
        target.style.transition = 'none';
    });

    document.addEventListener('mouseout', (e) => {
        const target = e.target.closest(selector);
        if (!target) return;
        
        target.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        target.style.boxShadow = '';
        target.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease';
    });
}

// Cho phép người dùng bôi đen, sao chép thông tin liên hệ và kiểm tra trang bình thường.
