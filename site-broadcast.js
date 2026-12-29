import { createClient } from
    "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL =
    "https://xoxfzevmtfaqiwfmwfhr.supabase.co";
const SUPABASE_KEY =
    "sb_publishable_4BNx9QH-ux-czASkKtSADw_b3nEQDHQ";
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const style = document.createElement("style");
style.textContent = `
    #sia-site-broadcast {
        position: sticky;
        top: 0;
        z-index: 1000;
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 14px max(20px, calc((100vw - 1200px) / 2));
        background: #563b16;
        border-bottom: 2px solid #ffc96b;
        color: #fff4d6;
        font: 15px/1.5 system-ui, Arial, sans-serif;
        overflow-wrap: anywhere;
    }

    #sia-site-broadcast strong {
        flex: 0 0 auto;
        color: #ffd98e;
        letter-spacing: 1px;
        font-size: 12px;
    }
`;
document.head.appendChild(style);

function renderBroadcast(message) {
    let banner = document.getElementById("sia-site-broadcast");

    if (!message) {
        banner?.remove();
        return;
    }

    if (!banner) {
        banner = document.createElement("aside");
        banner.id = "sia-site-broadcast";
        banner.setAttribute("role", "alert");
        banner.setAttribute("aria-live", "assertive");

        const label = document.createElement("strong");
        label.textContent = "SITE BROADCAST";
        const content = document.createElement("span");
        content.dataset.broadcastMessage = "";
        banner.append(label, content);
    }

    banner.querySelector("[data-broadcast-message]").textContent = message;
    document.body.prepend(banner);
}

async function refreshBroadcast() {
    const { data, error } = await supabase
        .from("sia_site_broadcasts")
        .select("message")
        .eq("id", 1)
        .maybeSingle();

    if (error) {
        console.error("Site broadcast load failed:", error);
        return;
    }

    renderBroadcast(data?.message || "");
}

const { data: { user }, error } = await supabase.auth.getUser();

if (error) {
    console.error("Site broadcast authentication check failed:", error);
} else if (user) {
    refreshBroadcast();
    supabase
        .channel("sia-site-broadcasts")
        .on(
            "postgres_changes",
            {
                event: "*",
                schema: "public",
                table: "sia_site_broadcasts"
            },
            refreshBroadcast
        )
        .subscribe();

    window.setInterval(refreshBroadcast, 30000);
}
