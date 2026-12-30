// ==========================================
// SNIKZ INTELLIGENCE AGENCY
// GLOBAL WEBSITE HEADER
// ==========================================

// SUPABASE CONFIGURATION

import { createClient } from
    "https://esm.sh/@supabase/supabase-js@2";
import "./site-broadcast.js";

const SUPABASE_URL =
    "https://xoxfzevmtfaqiwfmwfhr.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_4BNx9QH-ux-czASkKtSADw_b3nEQDHQ";

const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// ==========================================
// PAGE CONFIGURATION
// ==========================================

const pages = [
    ["index.html", "Home"],
    ["reports.html", "Reports"],
    ["lnx.html", "LNX Industries"],
    ["dashboard.html", "Dashboard"],
    ["agent-chat.html", "Agent Chat"],
    ["profile.html", "My Profile"],
    ["training.html", "Training"],
    ["admin.html", "Administration"]
];

const publicPages = [
    "login.html",
    "signup.html"
];


// ==========================================
// GLOBAL FAVICON
// ==========================================

function setupFavicon() {

    document.querySelectorAll(
        'link[rel="icon"], link[rel="shortcut icon"]'
    ).forEach(icon => icon.remove());

    const favicon = document.createElement("link");

    favicon.rel = "icon";
    favicon.type = "image/png";
    favicon.href = "favicon.png?v=10";

    document.head.appendChild(favicon);
}

setupFavicon();


// ==========================================
// HEADER STYLING
// ==========================================

const headerStyle = document.createElement("style");

headerStyle.textContent = `

    #sia-header {
        width: 100%;
        background: #102238;
        border-bottom: 1px solid #34536b;
        box-sizing: border-box;
        position: relative;
        z-index: 100;
    }

    #sia-header * {
        box-sizing: border-box;
    }

    .sia-header-inner {
        max-width: 1400px;
        margin: auto;
        padding: 16px 24px;

        display: flex;
        align-items: center;
        gap: 24px;
    }

    .sia-brand {
        display: flex;
        align-items: center;
        gap: 13px;
        flex-shrink: 0;
        text-decoration: none;
    }

    .sia-logo {
        width: 52px;
        height: 52px;
        min-width: 52px;
        aspect-ratio: 1 / 1;
        object-fit: contain;
        flex-shrink: 0;
    }

    .sia-brand-text {
        display: flex;
        flex-direction: column;
        line-height: 1.25;
    }

    .sia-brand-text strong {
        color: #83f2dc;
        font-size: 16px;
        letter-spacing: 2px;
    }

    .sia-brand-text span {
        color: #a7bfd0;
        font-size: 10px;
        letter-spacing: 1px;
    }

    .sia-navigation {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
        margin-left: auto;
    }

    .sia-navigation a,
    .sia-navigation button {
        display: inline-flex;
        align-items: center;
        justify-content: center;

        padding: 11px 15px;

        background: #19354d;
        border: 1px solid #355b72;
        border-radius: 10px;

        color: #e8faff;
        text-decoration: none;

        font-size: 13px;
        font-weight: 600;
        font-family: inherit;

        white-space: nowrap;
        cursor: pointer;

        transition:
            background 0.2s,
            border-color 0.2s;
    }

    .sia-navigation a:hover,
    .sia-navigation button:hover {
        background: #24536b;
        border-color: #70f0df;
    }

    .sia-navigation a.active {
        background: #16483f;
        border-color: #70f0df;
        color: #83f2dc;
    }

    .sia-logout {
        background: #4a2431 !important;
        border-color: #925064 !important;
    }

    .sia-menu-toggle {
        display: none;
        background: #19354d;
        border: 1px solid #355b72;
        border-radius: 10px;
        color: white;
        padding: 10px 15px;
        font-size: 18px;
        cursor: pointer;
        margin-left: auto;
    }

    @media (max-width: 1150px) {

        .sia-header-inner {
            flex-wrap: wrap;
        }

        .sia-navigation {
            width: 100%;
            margin-left: 0;
        }

    }

    @media (max-width: 700px) {

        .sia-header-inner {
            padding: 13px 16px;
            gap: 12px;
        }

        .sia-logo {
            width: 43px;
            height: 43px;
            min-width: 43px;
        }

        .sia-brand-text strong {
            font-size: 13px;
        }

        .sia-brand-text span {
            font-size: 9px;
        }

        .sia-menu-toggle {
            display: block;
        }

        .sia-navigation {
            display: none;
            width: 100%;
            flex-direction: column;
            align-items: stretch;
            gap: 9px;
            padding-top: 12px;
        }

        .sia-navigation.open {
            display: flex;
        }

        .sia-navigation a,
        .sia-navigation button {
            width: 100%;
            padding: 13px;
        }

    }

`;

document.head.appendChild(headerStyle);


// ==========================================
// CREATE HEADER
// ==========================================

function createHeader() {

    // Prevent duplicate headers

    if (document.getElementById("sia-header")) {
        return;
    }

    const header = document.createElement("header");
    header.id = "sia-header";

    const inner = document.createElement("div");
    inner.className = "sia-header-inner";

    // BRAND

    const brand = document.createElement("a");
    brand.className = "sia-brand";
    brand.href = "index.html";

    const logo = document.createElement("img");
    logo.src = "sia-logo.png";
    logo.alt = "SIA Logo";
    logo.className = "sia-logo";

    const brandText = document.createElement("div");
    brandText.className = "sia-brand-text";

    const title = document.createElement("strong");
    title.textContent = "SIA";

    const subtitle = document.createElement("span");
    subtitle.textContent = "SNIKZ INTELLIGENCE AGENCY";

    brandText.append(title, subtitle);
    brand.append(logo, brandText);

    // MOBILE MENU BUTTON

    const menuToggle = document.createElement("button");
    menuToggle.className = "sia-menu-toggle";
    menuToggle.type = "button";
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-label", "Toggle navigation");
    menuToggle.setAttribute("aria-expanded", "false");

    // NAVIGATION

    const navigation = document.createElement("nav");
    navigation.className = "sia-navigation";
    navigation.id = "sia-navigation";

    menuToggle.setAttribute(
        "aria-controls",
        "sia-navigation"
    );

    menuToggle.addEventListener("click", () => {

        const isOpen =
            navigation.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // CREATE PAGE LINKS

    const currentPage =
        window.location.pathname.split("/").pop()
        || "index.html";

    pages.forEach(([url, label]) => {

        const link = document.createElement("a");

        link.href = url;
        link.textContent = label;

        if (currentPage === url) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }

        navigation.appendChild(link);

    });

    // AUTHENTICATION BUTTON

    const authButton = document.createElement("button");
    authButton.type = "button";
    authButton.textContent = "Checking login...";
    authButton.disabled = true;

    navigation.appendChild(authButton);

    // ASSEMBLE HEADER

    inner.append(
        brand,
        menuToggle,
        navigation
    );

    header.appendChild(inner);

    document.body.prepend(header);

    return authButton;
}


// ==========================================
// CHECK AUTHENTICATION
// ==========================================

async function checkAuthentication(authButton) {

    const currentPage =
        window.location.pathname.split("/").pop()
        || "index.html";

    try {

        const {
            data: { user },
            error
        } = await supabase.auth.getUser();

        if (error) {
            console.error("Authentication check:", error);
        }

        if (!user) {

            authButton.textContent = "Sign In";
            authButton.disabled = false;

            authButton.addEventListener("click", () => {
                window.location.href = "login.html";
            });

            if (!publicPages.includes(currentPage)) {

                window.location.replace("login.html");

            }

            return;
        }

        authButton.textContent = "Sign Out";
        authButton.disabled = false;
        authButton.classList.add("sia-logout");

        authButton.addEventListener("click", async () => {

            authButton.disabled = true;

            const { error: signOutError } =
                await supabase.auth.signOut();

            if (signOutError) {

                console.error(signOutError);
                authButton.disabled = false;
                return;

            }

            window.location.href = "login.html";

        });

    } catch (error) {

        console.error("SIA authentication error:", error);

        authButton.textContent = "Sign In";
        authButton.disabled = false;

        authButton.addEventListener("click", () => {
            window.location.href = "login.html";
        });

    }

}

// ==========================================
// INITIALISE HEADER
// ==========================================

function initialiseSIAHeader() {

    const authButton = createHeader();

    if (authButton) {
        checkAuthentication(authButton);
    }

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initialiseSIAHeader,
        { once: true }
    );

} else {

    initialiseSIAHeader();

}
