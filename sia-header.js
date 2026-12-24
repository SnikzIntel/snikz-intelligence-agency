import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const supabase = createClient("https://xoxfzevmtfaqiwfmwfhr.supabase.co", "sb_publishable_4BNx9QH-ux-czASkKtSADw_b3nEQDHQ");
const pages = [
  ["index.html", "Home"],
  ["about.html", "About"],
  ["reports.html", "Reports"],
  ["lnx.html", "LNX Partnership"],
  ["dashboard.html", "Dashboard"],
  ["profile.html", "My Profile"],
  ["training.html", "Training"],
  ["admin.html", "Admin"]
];
const css = document.createElement("style");
css.textContent = `#sia-header{background:#102238;color:#f3faff;border-bottom:1px solid #426077;font:15px system-ui}#sia-header nav{max-width:1120px;margin:auto;padding:14px 22px;display:flex;justify-content:space-between;align-items:center;gap:15px;flex-wrap:wrap}#sia-header a{color:inherit;text-decoration:none}#sia-header a:hover{color:#83f2dc}#sia-header .links{display:flex;gap:16px;flex-wrap:wrap}#sia-header .brand{font-weight:850}`;
document.head.append(css);
if (document.readyState === "loading") await new Promise(resolve => document.addEventListener("DOMContentLoaded", resolve, { once: true }));
const header = document.createElement("header");
header.id = "sia-header";
const nav = document.createElement("nav");
const brand = document.createElement("a");
brand.className = "brand";
brand.href = "index.html";
brand.textContent = "🛡 SIA | SNIKZ INTELLIGENCE AGENCY";
const links = document.createElement("div");
links.className = "links";
for (const [url, label] of pages) {
  const a = document.createElement("a");
  a.href = url;
  a.textContent = label;
  links.append(a);
}
const account = document.createElement("a");
account.href = "login.html";
account.textContent = "Login";
links.append(account);
nav.append(brand, links);
header.append(nav);
document.body.prepend(header);
try {
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    account.textContent = "Sign out";
    account.href = "#";
    account.addEventListener("click", async event => {
      event.preventDefault();
      await supabase.auth.signOut();
      location.assign("login.html");
    });
  }
} catch (error) { console.warn("Unable to load account state", error); }
