const COMPANIES = [
  {
    id: "dnes",
    name: "대학내일ES",
    accentColor: "#00B1CC",
    address: "서울 마포구 독막로 331 마스터즈타워 0층",
    tel: "02-735-0000",
    website: "unives.kr",
    emailExample: "mail@unives.kr",
    logoUrl: "logo/ci_dnes.png",
    logoWidth: 150,
  },
  {
    id: "nhr",
    name: "NHR",
    accentColor: "#9169FF",
    address: "서울 강서구 까치산로 23 NHR타워 0층",
    tel: "02-735-0000",
    website: "nhr.kr",
    emailExample: "mail@nhr.kr",
    logoUrl: "logo/ci_nhr.png",
    logoWidth: 150,
  },
  {
    id: "51p",
    name: "51percent",
    accentColor: "#000000",
    address: "서울 마포구 독막로 331 마스터즈타워 0층",
    tel: "02-735-0000",
    website: "51percent.kr",
    emailExample: "mail@51percent.kr",
    logoUrl: "logo/ci_51p.png",
    logoWidth: 150,
  },
  {
    id: "oobc",
    name: "OOBC",
    accentColor: "#0000FF",
    address: "서울 용산구 서빙고로 17, 용산센트럴파크타워 17층",
    tel: "02-735-0000",
    website: "oobc.kr",
    emailExample: "mail@oobc.kr",
    logoUrl: "logo/ci_oob.png",
    logoWidth: 150,
  },
  {
    id: "po",
    name: "더포지티브",
    accentColor: "#01491E",
    address: "서울 마포구 독막로 331 마스터즈타워 6층",
    tel: "02-735-0000",
    website: "thepositive.kr",
    emailExample: "mail@thepositive.kr",
    logoUrl: "logo/ci_po.png",
    logoWidth: 150,
  },
  {
    id: "wb",
    name: "위베러",
    accentColor: "#646F7C",
    address: "서울 마포구 독막로 331 마스터즈타워 6층",
    tel: "02-735-0000",
    website: "webetter.kr",
    emailExample: "mail@webetter.kr",
    logoUrl: "logo/ci_wb.png",
    logoWidth: 150,
  },
  {
    id: "cp",
    name: "컨셉추얼",
    accentColor: "#6E5B4A",
    address: "서울 마포구 독막로 331 마스터즈타워 6층",
    tel: "02-735-0000",
    website: "conceptual.kr",
    emailExample: "mail@conceptual.kr",
    logoUrl: "logo/ci_ct.png",
    logoWidth: 150,
  },
  {
    id: "dn",
    name: "대학내일",
    accentColor: "#FF622C",
    address: "서울 마포구 독막로 331 마스터즈타워 6층",
    tel: "02-735-0000",
    website: "corp.univ20.com",
    emailExample: "mail@univ20.com",
    logoUrl: "logo/ci_dn.png",
    logoWidth: 150,
  },
  {
    id: "oneul",
    name: "사단법인오늘은",
    accentColor: "#007BC7",
    address: "서울 마포구 독막로 331 마스터즈타워 4층",
    tel: "02-735-0000",
    website: "oneul.or.kr",
    emailExample: "mail@unives.kr",
    logoUrl: "logo/ci_one.png",
    logoWidth: 150,
  },
];

const FONT = "Pretendard, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif";
const TEXT = "#1e292d";
const MUTED = "#646f7c";
const NAME_SIZE = "12pt";
const BODY_SIZE = "9pt";
const STROKE_WIDTH = "1.2px";
const DEFAULT_LOGO_WIDTH = 150;

const state = {
  companyId: COMPANIES[0].id,
  overrides: {},
};

const els = {
  chips: document.getElementById("companyChips"),
  name: document.getElementById("name"),
  title: document.getElementById("title"),
  team: document.getElementById("team"),
  mobile: document.getElementById("mobile"),
  email: document.getElementById("email"),
  tel: document.getElementById("tel"),
  address: document.getElementById("address"),
  website: document.getElementById("website"),
  preview: document.getElementById("signaturePreview"),
  previewCompany: document.getElementById("previewCompany"),
  copyBtn: document.getElementById("copyBtn"),
  copyStatus: document.getElementById("copyStatus"),
  toast: document.getElementById("toast"),
  testColor: document.getElementById("testColor"),
  testColorText: document.getElementById("testColorText"),
  testLogoUrl: document.getElementById("testLogoUrl"),
  testLogoWidth: document.getElementById("testLogoWidth"),
  resetCompanyTest: document.getElementById("resetCompanyTest"),
};

function getCompany(id = state.companyId) {
  return COMPANIES.find((company) => company.id === id) || COMPANIES[0];
}

function getActiveCompany() {
  const company = getCompany();
  return { ...company, ...(state.overrides[company.id] || {}) };
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function normalizeWebsite(url) {
  const trimmed = url.trim();
  if (!trimmed) return { href: "", label: "" };
  const href = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const label = trimmed.replace(/^https?:\/\//i, "");
  return { href, label };
}

function contactRow(label, value, isLast) {
  if (!value.trim()) return "";
  const padding = isLast ? "0" : "0 0 8px 0";
  return `
    <tr>
      <td style="padding:${padding}; font-family:${FONT}; font-size:${BODY_SIZE}; line-height:${BODY_SIZE}; mso-line-height-rule:exactly; color:${TEXT};">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
          <tr>
            <td style="padding:0 5px 0 0; font-family:${FONT}; font-size:${BODY_SIZE}; line-height:${BODY_SIZE}; mso-line-height-rule:exactly; font-weight:600; color:${TEXT};">${escapeHtml(label)}</td>
            <td style="padding:0; font-family:${FONT}; font-size:${BODY_SIZE}; line-height:${BODY_SIZE}; mso-line-height-rule:exactly; font-weight:400; color:${TEXT};">${escapeHtml(value.trim())}</td>
          </tr>
        </table>
      </td>
    </tr>`;
}

function buildSignatureHtml(logoSrc) {
  const company = getActiveCompany();
  const name = els.name.value.trim();
  const title = els.title.value.trim();
  const team = els.team.value.trim();
  const mobile = els.mobile.value.trim();
  const email = els.email.value.trim();
  const tel = els.tel.value.trim();
  const address = els.address.value.trim();
  const website = normalizeWebsite(els.website.value);
  const logoWidth = Number(company.logoWidth) || DEFAULT_LOGO_WIDTH;
  const resolvedLogoSrc = logoSrc || company.logoUrl;

  const nameHtml = name
    ? `<td style="padding:0 ${title ? "5px" : "0"} 0 0; font-family:${FONT}; font-size:${NAME_SIZE}; line-height:${NAME_SIZE}; mso-line-height-rule:exactly; font-weight:700; color:${TEXT}; vertical-align:middle;">${escapeHtml(name)}</td>`
    : "";
  const titleHtml = title
    ? `<td style="padding:0; font-family:${FONT}; font-size:${BODY_SIZE}; line-height:${NAME_SIZE}; mso-line-height-rule:exactly; font-weight:400; color:${TEXT}; vertical-align:middle;">${escapeHtml(title)}</td>`
    : "";
  const nameRowHtml =
    nameHtml || titleHtml
      ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>${nameHtml}${titleHtml}</tr></table>`
      : "";
  const teamHtml = team
    ? `<tr><td style="padding:7px 0 0 0; font-family:${FONT}; font-size:${BODY_SIZE}; line-height:${BODY_SIZE}; mso-line-height-rule:exactly; font-weight:400; color:${TEXT};">${escapeHtml(team)}</td></tr>`
    : "";

  const contactItems = [
    ["M", mobile],
    ["E", email],
    ["T", tel],
  ].filter(([, value]) => value.trim());
  const contacts = contactItems
    .map(([label, value], index) => contactRow(label, value, index === contactItems.length - 1))
    .join("");
  const contactBlock = contacts
    ? `<tr><td style="padding:16px 0 0 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">${contacts}</table></td></tr>`
    : "";

  const addressHtml = address
    ? `<tr><td style="padding:0; font-family:${FONT}; font-size:${BODY_SIZE}; line-height:${BODY_SIZE}; mso-line-height-rule:exactly; font-weight:400; color:${TEXT};">${escapeHtml(address)}</td></tr>`
    : "";
  const websiteHtml = website.label
    ? `<tr><td style="padding:${address ? "5px" : "0"} 0 0 0; font-family:${FONT}; font-size:${BODY_SIZE}; line-height:${BODY_SIZE}; mso-line-height-rule:exactly;"><a href="${escapeHtml(website.href)}" style="font-family:${FONT}; font-size:${BODY_SIZE}; line-height:${BODY_SIZE}; mso-line-height-rule:exactly; color:${MUTED}; text-decoration:underline;">${escapeHtml(website.label)}</a></td></tr>`
    : "";
  const addressBlock =
    addressHtml || websiteHtml
      ? `<tr><td style="padding:16px 0 0 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse; width:100%;">${addressHtml}${websiteHtml}</table></td></tr>`
      : "";

  const logoHtml = resolvedLogoSrc
    ? `<tr><td style="padding:22px 0 0 0;"><img src="${escapeHtml(resolvedLogoSrc)}" width="${logoWidth}" alt="${escapeHtml(company.name)}" style="width:${logoWidth}px; height:auto; display:block; border:0;" /></td></tr>`
    : "";

  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse; width:100%;">
  <tr>
    <td style="border-top:${STROKE_WIDTH} solid ${escapeHtml(company.accentColor)}; padding:12px 0 0 0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse; width:100%;">
        <tr>
          <td style="padding:0; font-family:${FONT}; color:${TEXT};">${nameRowHtml}</td>
        </tr>
        ${teamHtml}
        ${contactBlock}
        ${addressBlock}
        ${logoHtml}
      </table>
    </td>
  </tr>
</table>`;
}

function buildSignatureText() {
  const company = getActiveCompany();
  const website = normalizeWebsite(els.website.value);
  const lines = [];
  const headline = [els.name.value.trim(), els.title.value.trim()].filter(Boolean).join(" ");
  if (headline) lines.push(headline);
  if (els.team.value.trim()) lines.push(els.team.value.trim());
  if (els.mobile.value.trim()) lines.push(`M ${els.mobile.value.trim()}`);
  if (els.email.value.trim()) lines.push(`E ${els.email.value.trim()}`);
  if (els.tel.value.trim()) lines.push(`T ${els.tel.value.trim()}`);
  if (els.address.value.trim()) lines.push(els.address.value.trim());
  if (website.label) lines.push(website.label);
  if (company.name) lines.push(company.name);
  return lines.join("\n");
}

function renderChips() {
  els.chips.innerHTML = COMPANIES.map((company) => {
    const selected = company.id === state.companyId;
    return `<button type="button" class="chip" role="option" aria-selected="${selected}" data-id="${company.id}" style="--chip-color:${company.accentColor}">${escapeHtml(company.name)}</button>`;
  }).join("");
}

function fillCompanyFields(company, { overwriteEmail = false } = {}) {
  els.tel.value = company.tel;
  els.address.value = company.address;
  els.website.value = company.website;
  if (overwriteEmail || !els.email.value.trim()) {
    els.email.value = company.emailExample;
  }
}

function syncTestFields() {
  const company = getActiveCompany();
  els.testColor.value = company.accentColor;
  els.testColorText.value = company.accentColor;
  els.testLogoUrl.value = company.logoUrl;
  els.testLogoWidth.value = company.logoWidth;
}

function renderPreview() {
  const company = getActiveCompany();
  els.preview.innerHTML = buildSignatureHtml();
  els.previewCompany.textContent = company.name;
  document.documentElement.style.setProperty("--accent", company.accentColor);
}

function render() {
  renderChips();
  syncTestFields();
  renderPreview();
}

function applyCompany(id) {
  const prev = getCompany();
  state.companyId = id;
  const next = getCompany();
  const emailLooksDefault =
    !els.email.value.trim() || els.email.value.trim() === prev.emailExample;
  fillCompanyFields(next, { overwriteEmail: emailLooksDefault });
  render();
}

function updateOverride(partial) {
  const current = state.overrides[state.companyId] || {};
  state.overrides[state.companyId] = { ...current, ...partial };
  renderPreview();
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  els.copyStatus.textContent = message;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2200);
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function imageToDataUrl(img) {
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0);
  return canvas.toDataURL("image/png");
}

async function resolveLogoForCopy() {
  const company = getActiveCompany();
  if (!company.logoUrl) return "";

  const previewImg = els.preview.querySelector("img");
  if (previewImg && previewImg.complete && previewImg.naturalWidth) {
    try {
      return imageToDataUrl(previewImg);
    } catch (error) {
      // Fall through to fetch when canvas export is blocked.
    }
  }

  const absoluteUrl = new URL(company.logoUrl, window.location.href).href;
  try {
    const response = await fetch(absoluteUrl);
    if (!response.ok) throw new Error("logo fetch failed");
    return await blobToDataUrl(await response.blob());
  } catch (error) {
    return absoluteUrl;
  }
}

function wrapClipboardHtml(html) {
  return `<html><body><!--StartFragment-->${html}<!--EndFragment--></body></html>`;
}

async function waitForImages(root) {
  const images = [...root.querySelectorAll("img")];
  await Promise.all(
    images.map(
      (img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((resolve) => {
              img.onload = resolve;
              img.onerror = resolve;
            })
    )
  );
}

async function copySignature() {
  const logoSrc = await resolveLogoForCopy();
  const html = wrapClipboardHtml(buildSignatureHtml(logoSrc));
  const text = buildSignatureText();

  try {
    if (navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([text], { type: "text/plain" }),
        }),
      ]);
      showToast("서명이 클립보드에 복사되었습니다.");
      return;
    }
    throw new Error("clipboard.write unavailable");
  } catch (error) {
    const holder = document.createElement("div");
    holder.setAttribute("contenteditable", "true");
    holder.style.position = "fixed";
    holder.style.left = "-9999px";
    holder.innerHTML = html;
    document.body.appendChild(holder);
    await waitForImages(holder);

    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(holder);
    selection.removeAllRanges();
    selection.addRange(range);

    const copied = document.execCommand("copy");
    selection.removeAllRanges();
    holder.remove();

    if (copied) {
      showToast("서명이 클립보드에 복사되었습니다.");
    } else {
      els.copyStatus.textContent = "복사에 실패했습니다. 미리보기 영역을 직접 선택해 복사해 주세요.";
    }
  }
}

function bindInputs() {
  ["name", "title", "team", "mobile", "email", "tel", "address", "website"].forEach((id) => {
    els[id].addEventListener("input", renderPreview);
  });

  els.chips.addEventListener("click", (event) => {
    const button = event.target.closest("[data-id]");
    if (button) applyCompany(button.dataset.id);
  });

  els.testColor.addEventListener("input", () => {
    els.testColorText.value = els.testColor.value.toUpperCase();
    updateOverride({ accentColor: els.testColor.value });
    renderChips();
  });

  els.testColorText.addEventListener("input", () => {
    const value = els.testColorText.value.trim();
    if (/^#([0-9a-fA-F]{6})$/.test(value)) {
      els.testColor.value = value;
      updateOverride({ accentColor: value });
      renderChips();
    }
  });

  els.testLogoUrl.addEventListener("input", () => {
    updateOverride({ logoUrl: els.testLogoUrl.value.trim() });
  });

  els.testLogoWidth.addEventListener("input", () => {
    updateOverride({ logoWidth: Number(els.testLogoWidth.value) || DEFAULT_LOGO_WIDTH });
  });

  els.resetCompanyTest.addEventListener("click", () => {
    delete state.overrides[state.companyId];
    render();
  });

  els.copyBtn.addEventListener("click", copySignature);
}

fillCompanyFields(getCompany(), { overwriteEmail: true });
bindInputs();
render();
