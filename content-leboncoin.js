// content-leboncoin.js - v1.8.4 (catégorie, adresse, poids, marque, état)
// Pré-remplit le formulaire "Déposer une annonce" avec les données envoyées
// depuis une fiche Vinted. Ne publie JAMAIS automatiquement.
//
// Le flow Leboncoin est un wizard multi-étapes (catégorie -> photos ->
// titre/description générés par IA -> prix -> livraison -> localisation).
// On ne peut pas deviner à quelle étape l'utilisateur se trouve, donc on
// surveille le DOM en continu (au lieu d'un essai limité dans le temps) et
// on remplit chaque champ dès qu'il apparaît, une seule fois par champ pour
// ne jamais écraser une modification manuelle de l'utilisateur.

function sendToBackground(type, payload) {
  return new Promise((resolve) => {
    try {
      chrome.runtime.sendMessage({ type, payload }, (response) => {
        if (chrome.runtime.lastError) {
          resolve({ success: false, error: chrome.runtime.lastError.message });
          return;
        }
        resolve(response || { success: false, error: "Pas de réponse" });
      });
    } catch (err) {
      resolve({ success: false, error: err.message || String(err) });
    }
  });
}

function getNativeValueSetter(element) {
  let proto = Object.getPrototypeOf(element);
  while (proto) {
    const descriptor = Object.getOwnPropertyDescriptor(proto, "value");
    if (descriptor && descriptor.set) return descriptor.set;
    proto = Object.getPrototypeOf(proto);
  }
  return null;
}

function setFieldValue(element, value) {
  if (!element || value === undefined || value === null || value === "") return false;

  const setter = getNativeValueSetter(element);
  if (setter) {
    setter.call(element, value);
  } else {
    element.value = value;
  }

  element.dispatchEvent(new Event("input", { bubbles: true }));
  element.dispatchEvent(new Event("change", { bubbles: true }));
  element.dispatchEvent(new Event("blur", { bubbles: true }));
  return true;
}

function findField(selectors) {
  for (const sel of selectors) {
    try {
      const el = document.querySelector(sel);
      if (el) return el;
    } catch (e) {
      // sélecteur invalide sur cette page, on continue
    }
  }
  return null;
}

const state = {
  data: null,
  filledTitle: false,
  filledDescription: false,
  filledPrice: false,
  filledImages: false,
  imagesAttemptFailed: false,
  pickedCategory: false,
  filledAddress: false,
  addressTypedAt: 0,
  filledWeight: false,
  weightOpenedAt: 0,
  choice: {}, // suivi par champ : { done, typedAt, openedAt }
};

// --- Champs "Marque" et "État" : trouvés par leur libellé ---
function findFieldBox(labelText) {
  const want = plain(labelText);
  const labels = Array.from(document.querySelectorAll("label, legend, p, span, div, h2, h3")).filter(
    (el) => el.children.length <= 1 && plain(el.textContent).replace(/\*/g, "").trim() === want
  );
  const CTRL = '[role="combobox"], select, input:not([type="hidden"]), button[aria-haspopup], [role="radio"], [role="radiogroup"]';
  for (const lab of labels) {
    if (lab.htmlFor) {
      const direct = document.getElementById(lab.htmlFor);
      if (direct) return direct.parentElement;
    }
    let box = lab.parentElement;
    for (let i = 0; i < 4 && box; i++, box = box.parentElement) {
      if (box.querySelector(CTRL)) return box;
    }
  }
  return null;
}

function visibleOptions() {
  return Array.from(document.querySelectorAll('[role="option"], [role="listbox"] li')).filter((o) => o.offsetParent !== null);
}

// pick(texts) -> index de l'option à choisir, ou -1
async function fillChoice(key, labelText, value, pick, typeToSearch) {
  const st = (state.choice[key] = state.choice[key] || {});
  if (st.done || !value) return;
  const box = findFieldBox(labelText);
  if (!box) return;
  const finish = (how) => {
    st.done = true;
    st.ok = !/^(aucune|pas de)/.test(how);
    console.log(`[vinted2leboncoin] ${labelText} : ${how}`);
    notifyProgress();
  };

  // 1) Boutons radio / pastilles
  const radios = Array.from(box.querySelectorAll('input[type="radio"], [role="radio"]'));
  if (radios.length) {
    if (radios.some((r) => r.checked || r.getAttribute("aria-checked") === "true")) return finish("déjà choisi, inchangé");
    const texts = radios.map((r) => plain(r.getAttribute("aria-label") || (r.closest("label") || r.parentElement).textContent));
    const i = pick(texts);
    if (i >= 0) { radios[i].click(); return finish(texts[i]); }
    return finish("aucune option ne correspond à « " + value + " »");
  }

  // 2) Liste déroulante native
  const sel = box.querySelector("select");
  if (sel) {
    if (sel.value) return finish("déjà choisi, inchangé");
    const opts = Array.from(sel.options);
    const i = pick(opts.map((o) => plain(o.textContent)));
    if (i >= 0) { setFieldValue(sel, opts[i].value); return finish(opts[i].textContent.trim()); }
    return finish("aucune option ne correspond à « " + value + " »");
  }

  // 3) Liste personnalisée / champ avec suggestions
  const trig = box.querySelector('[role="combobox"], input:not([type="hidden"]):not([type="radio"]):not([type="checkbox"]), button[aria-haspopup]');
  if (!trig) return;
  if (!st.typedAt && !st.openedAt) {
    const cur = plain(trig.value || (trig.tagName !== "INPUT" ? trig.textContent : ""));
    if (cur && cur !== "choisissez" && cur !== "selectionnez") return finish("déjà rempli, inchangé");
  }
  const opts = visibleOptions();
  if (opts.length) {
    const i = pick(opts.map((o) => plain(o.textContent)));
    if (i >= 0) { opts[i].click(); return finish(opts[i].textContent.trim()); }
  }
  const now = Date.now();
  if (typeToSearch && trig.tagName === "INPUT" && !st.typedAt) {
    trig.focus();
    trig.click();
    setFieldValue(trig, value);
    trig.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true, key: "a" }));
    st.typedAt = now;
    return;
  }
  if (!typeToSearch && now - (st.openedAt || 0) > 3000) {
    st.openedAt = now;
    trig.focus();
    trig.click();
  }
  if (now - (st.typedAt || st.openedAt || now) > 8000) finish("pas de correspondance trouvée en 8 s, à faire à la main");
}

function pickBrand(texts) {
  const b = plain(state.data.brand);
  let i = texts.findIndex((t) => t === b);
  if (i < 0) i = texts.findIndex((t) => t.startsWith(b));
  if (i < 0) i = texts.findIndex((t) => t.replace(/[^a-z0-9]/g, "") === b.replace(/[^a-z0-9]/g, ""));
  return i;
}

function conditionKey(v) {
  const t = plain(v);
  if (t.includes("neuf") && t.includes("avec")) return "neuf_avec";
  if (t.includes("neuf")) return "neuf_sans";
  if (t.includes("tres bon")) return "tres_bon";
  if (t.includes("bon")) return "bon";
  if (t.includes("satisf")) return "satisf";
  return null;
}

function pickCondition(texts) {
  const order = {
    neuf_avec: ["neuf_avec", "neuf_sans"],
    neuf_sans: ["neuf_sans", "neuf_avec", "tres_bon"],
    tres_bon: ["tres_bon", "bon"],
    bon: ["bon", "satisf"],
    satisf: ["satisf", "bon"],
  }[conditionKey(state.data.condition)] || [];
  const keys = texts.map(conditionKey);
  for (const k of order) {
    const i = keys.indexOf(k);
    if (i >= 0) return i;
  }
  return -1;
}

async function tryFillBrandAndCondition() {
  if (!state.data) return;
  await fillChoice("brand", "Marque", state.data.brand, pickBrand, true);
  await fillChoice("condition", "État", state.data.condition, pickCondition, false);
}

// --- Poids du colis : règle simple selon le type de vêtement ---
// Poids emballage compris. On lit le type dans le titre (partie avant le 1er " - ",
// ex. "T-shirt vert - The North Face - femme" -> "t-shirt vert").
// Ordre important : la 1re règle qui correspond gagne (du plus lourd au plus léger).
const WEIGHT_RULES = [
  { label: "De 1 kg à 2 kg", words: ["manteau", "doudoune", "parka", "trench", "blouson", "anorak", "chaussure", "basket", "sneaker", "botte", "bottine", "boots", "mocassin", "sac"] },
  { label: "De 500 g à 1 kg", words: ["jean", "jeans", "sweat", "hoodie", "pull", "veste", "blazer", "gilet", "cardigan", "polaire", "jogging", "survetement", "combinaison", "salopette", "costume"] },
  { label: "De 250 g à 500 g", words: ["chemise", "polo", "robe", "pantalon", "chino", "jupe", "short", "bermuda", "legging", "maillot", "pyjama", "tunique"] },
  { label: "De 100 g à 250 g", words: ["t-shirt", "tshirt", "tee", "top", "debardeur", "blouse", "chemisier", "body", "brassiere", "culotte", "slip", "boxer", "chaussette", "collant", "foulard", "echarpe", "bonnet", "casquette", "ceinture", "cravate"] },
];
const DEFAULT_WEIGHT = "De 500 g à 1 kg"; // type non reconnu : on prend large

function plain(s) {
  return (s || "").replace(/\s+/g, " ").trim().toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "'");
}

function chooseWeight() {
  const title = (state.data && state.data.title) || "";
  const typePart = title.split(" - ")[0];
  for (const text of [typePart, title]) {
    const t = plain(text);
    for (const rule of WEIGHT_RULES) {
      if (rule.words.some((w) => new RegExp("(^|[^a-z])" + w + "s?($|[^a-z])").test(t))) return rule.label;
    }
  }
  return DEFAULT_WEIGHT;
}

function findWeightTrigger() {
  const labels = Array.from(document.querySelectorAll("label, p, span, div")).filter(
    (el) => el.children.length <= 1 && plain(el.textContent).replace("*", "").trim() === "poids du colis"
  );
  for (const lab of labels) {
    let box = lab.parentElement;
    for (let i = 0; i < 4 && box; i++, box = box.parentElement) {
      const trig = box.querySelector('[role="combobox"], input:not([type="radio"]):not([type="checkbox"]), button[aria-haspopup]');
      if (trig) return trig;
    }
  }
  return null;
}

async function tryFillWeight() {
  if (state.filledWeight || !state.data) return;
  const trigger = findWeightTrigger();
  if (!trigger) return;

  const current = plain(trigger.value || (trigger.tagName !== "INPUT" ? trigger.textContent : ""));
  if (current && current !== "choisissez") {
    state.filledWeight = true; // déjà choisi à la main : on ne touche à rien
    return;
  }

  const target = plain(chooseWeight());
  const options = Array.from(document.querySelectorAll('[role="option"], [role="listbox"] li'));
  const match = options.find((o) => plain(o.textContent) === target);
  if (match) {
    match.click();
    state.filledWeight = true;
    console.log("[vinted2leboncoin] Poids du colis :", chooseWeight());
    notifyProgress();
    return;
  }

  // Liste fermée : on l'ouvre (au plus une fois toutes les 3 s pour ne pas la refermer).
  if (Date.now() - state.weightOpenedAt > 3000) {
    state.weightOpenedAt = Date.now();
    trigger.focus();
    trigger.click();
  }
}

// --- Adresse : toujours la même (usage Valofrip) ---
const FIXED_ADDRESS = "7 RUE DE WALDWISSE 69440 MORNANT";

async function tryFillAddress() {
  if (state.filledAddress) return;

  // Étape 2 : on a déjà tapé l'adresse, on clique la suggestion qui contient Mornant.
  if (state.addressTypedAt) {
    const options = document.querySelectorAll(
      '[role="option"], [role="listbox"] li, ul[id*="listbox"] li, [data-qa-id*="suggestion"], [data-testid*="suggestion"]'
    );
    const match = Array.from(options).find((o) => normText(o.textContent).includes("mornant"));
    if (match) {
      match.click();
      state.filledAddress = true;
      console.log("[vinted2leboncoin] Adresse sélectionnée :", match.textContent.trim());
      notifyProgress();
    } else if (Date.now() - state.addressTypedAt > 8000) {
      // Pas de suggestion au bout de 8 s : on laisse l'adresse tapée, à valider à la main.
      state.filledAddress = true;
      notifyProgress();
    } else {
      setTimeout(attemptFill, 700);
    }
    return;
  }

  // Étape 1 : trouver le champ adresse et taper l'adresse.
  const el = findField([
    'input[name="location"]',
    'input[name="address"]',
    'input[id*="location" i]',
    'input[id*="address" i]',
    'input[placeholder*="adresse" i]',
    'input[placeholder*="ville" i]',
    'input[placeholder*="code postal" i]',
    '[data-qa-id*="location"] input',
    '[data-testid*="location"] input',
    'input[aria-label*="adresse" i]',
    'input[aria-label*="localisation" i]',
  ]);
  if (!el) return;
  if (el.value && el.value.trim() !== "") {
    // Déjà rempli (par Leboncoin ou à la main) : on ne touche à rien.
    state.filledAddress = true;
    return;
  }
  el.focus();
  setFieldValue(el, FIXED_ADDRESS);
  el.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true, key: "t" }));
  state.addressTypedAt = Date.now();
  setTimeout(attemptFill, 1200);
}

// --- Catégorie : toujours "Mode > Vêtements" (usage Valofrip) ---
function normText(s) {
  return (s || "").replace(/\s+/g, " ").trim().toLowerCase();
}

async function tryPickCategory() {
  if (state.pickedCategory) return;

  // Si l'utilisateur a déjà coché une catégorie, on ne touche à rien.
  if (document.querySelector('input[type="radio"]:checked')) {
    state.pickedCategory = true;
    return;
  }

  // 1) Catégories suggérées (boutons radio) : on vise "Mode > Vêtements",
  //    en excluant "Vêtements bébé".
  const radios = document.querySelectorAll('input[type="radio"], [role="radio"]');
  for (const radio of radios) {
    const container = radio.closest("label") || radio.parentElement;
    const txt = normText(container && container.textContent);
    if (txt.length < 60 && txt.includes("mode") && txt.includes("vêtements") && !txt.includes("bébé")) {
      radio.click();
      state.pickedCategory = true;
      console.log("[vinted2leboncoin] Catégorie suggérée 'Mode > Vêtements' sélectionnée");
      notifyProgress();
      return;
    }
  }

  // 2) Liste déroulante native, si Leboncoin en utilise une.
  for (const select of document.querySelectorAll("select")) {
    const opt = Array.from(select.options).find((o) => normText(o.textContent) === "vêtements");
    if (opt) {
      setFieldValue(select, opt.value);
      state.pickedCategory = true;
      console.log("[vinted2leboncoin] Catégorie 'Vêtements' sélectionnée dans la liste");
      notifyProgress();
      return;
    }
  }
}

async function tryFillTitle() {
  if (state.filledTitle || !state.data.title) return;
  const el = findField([
    'input[name="subject"]',
    'input[name="title"]',
    'input[id*="title"]',
    'input[placeholder*="titre" i]',
    '[data-testid*="title"] input',
    '[data-qa-id*="title"] input',
  ]);
  if (el && setFieldValue(el, state.data.title)) {
    state.filledTitle = true;
    notifyProgress();
  }
}

async function tryFillDescription() {
  if (state.filledDescription || !state.data.description) return;
  const el = findField([
    'textarea[name="body"]',
    'textarea[name="description"]',
    'textarea[id*="description"]',
    'textarea[placeholder*="description" i]',
    '[data-testid*="description"] textarea',
    '[data-qa-id*="description"] textarea',
  ]);
  if (el && setFieldValue(el, state.data.description)) {
    state.filledDescription = true;
    notifyProgress();
  }
}

async function tryFillPrice() {
  if (state.filledPrice || !state.data.price) return;
  const el = findField([
    'input[name="price"]',
    'input[id*="price"]',
    'input[placeholder*="prix" i]',
    '[data-testid*="price"] input',
    '[data-qa-id*="price"] input',
  ]);
  if (el && setFieldValue(el, state.data.price)) {
    state.filledPrice = true;
    notifyProgress();
  }
}

async function tryFillImages() {
  if (state.filledImages || state.imagesAttemptFailed || !state.data.images || state.data.images.length === 0) return;

  const fileInput = document.querySelector(
    'input[type="file"][accept*="image"][multiple], input[type="file"][multiple], input[type="file"][accept*="image"], input[type="file"]'
  );
  if (!fileInput) return; // pas encore monté, on réessaiera au prochain mutation event

  console.log(`[vinted2leboncoin] Champ photo trouvé, ${state.data.images.length} image(s) déjà récupérées par le background`);

  const files = [];
  for (const img of state.data.images) {
    if (!img || !img.dataUrl) continue; // le fetch a échoué côté background pour celle-ci
    try {
      // fetch() sur une data: URL ne fait aucune requête réseau, donc jamais de CORS ici.
      const res = await fetch(img.dataUrl);
      const blob = await res.blob();
      files.push(new File([blob], img.filename || `photo-${Date.now()}.jpg`, { type: blob.type || "image/jpeg" }));
    } catch (err) {
      console.warn(`[vinted2leboncoin] Échec reconstruction fichier pour ${img.filename}:`, err.message);
    }
  }

  if (files.length === 0) {
    state.imagesAttemptFailed = true;
    console.warn(
      "[vinted2leboncoin] 0 photo disponible (le background n'a pas réussi à les récupérer). Réimporte-les manuellement."
    );
    notifyProgress();
    return;
  }

  try {
    const dataTransfer = new DataTransfer();
    files.forEach((f) => dataTransfer.items.add(f));
    fileInput.files = dataTransfer.files;
    fileInput.dispatchEvent(new Event("change", { bubbles: true }));
    state.filledImages = true;
    console.log(`[vinted2leboncoin] ${files.length} photo(s) injectée(s) dans le champ upload`);
  } catch (err) {
    state.imagesAttemptFailed = true;
    console.warn("[vinted2leboncoin] Impossible d'injecter les fichiers dans l'input photo:", err.message);
  }

  notifyProgress();
}

function showBanner(message) {
  let banner = document.getElementById("vc-lbc-banner");
  if (!banner) {
    banner = document.createElement("div");
    banner.id = "vc-lbc-banner";
    banner.style.cssText = `
      position:fixed;top:12px;right:12px;z-index:999999;
      background:#1a3a8f;color:#fff;padding:12px 16px;border-radius:8px;
      font-size:13px;font-family:sans-serif;max-width:320px;box-shadow:0 4px 12px rgba(0,0,0,.2);
    `;
    const textSpan = document.createElement("span");
    textSpan.id = "vc-lbc-banner-text";
    const closeBtn = document.createElement("button");
    closeBtn.textContent = "✕";
    closeBtn.style.cssText = "margin-left:10px;background:none;border:none;color:#fff;cursor:pointer;font-weight:bold;";
    closeBtn.addEventListener("click", () => banner.remove());
    banner.appendChild(textSpan);
    banner.appendChild(closeBtn);
    document.body.appendChild(banner);
  }
  document.getElementById("vc-lbc-banner-text").textContent = message;
}

function notifyProgress() {
  const parts = [];
  if (state.pickedCategory) parts.push("catégorie Vêtements");
  if (state.filledTitle) parts.push("titre");
  if (state.filledDescription) parts.push("description");
  if (state.filledPrice) parts.push("prix");
  if (state.filledImages) parts.push("photos");
  if (state.filledAddress) parts.push("adresse");
  if (state.filledWeight) parts.push("poids " + chooseWeight());
  if (state.choice.brand && state.choice.brand.ok) parts.push("marque");
  if (state.choice.condition && state.choice.condition.ok) parts.push("état");

  if (parts.length === 0 && !state.imagesAttemptFailed) return;

  let message = parts.length > 0 ? `Pré-rempli depuis Vinted : ${parts.join(", ")}.` : "Pré-remplissage en cours...";
  if (state.imagesAttemptFailed) {
    message += " Photos non importées automatiquement (upload manuel requis).";
  }
  message += " Vérifie avant de publier.";

  showBanner(message);

  const allDone = state.filledTitle && state.filledDescription && (state.filledImages || state.imagesAttemptFailed);
  if (allDone) {
    sendToBackground("LBC_CLEAR_PENDING");
  }
}

async function attemptFill() {
  // Catégorie et adresse sont fixes : remplies même sans données Vinted.
  await tryPickCategory();
  await tryFillAddress();
  if (!state.data) return;
  await tryFillTitle();
  await tryFillImages();
  await tryFillDescription();
  await tryFillPrice();
  await tryFillWeight();
  await tryFillBrandAndCondition();
}

async function init() {
  const pendingRes = await sendToBackground("LBC_GET_PENDING");
  if (pendingRes.success && pendingRes.data) {
    state.data = pendingRes.data;
    showBanner("Données Vinted prêtes — en attente du formulaire...");
  }
  // Sinon : pas de données Vinted, mais on remplit quand même catégorie + adresse.

  attemptFill();

  // Surveillance continue : le wizard Leboncoin charge ses champs à des
  // moments différents selon l'étape (catégorie, sous-catégorie, photos...).
  const observer = new MutationObserver(() => {
    clearTimeout(init._debounce);
    init._debounce = setTimeout(attemptFill, 500);
  });
  observer.observe(document.body, { childList: true, subtree: true });

  // Relance régulière tant que l'adresse n'est pas validée (les suggestions
  // d'adresse arrivent parfois sans changement DOM détecté au bon moment).
  const addrPoll = setInterval(() => {
    const choicesDone = ["brand", "condition"].every((k) => state.choice[k] && state.choice[k].done);
    if (state.filledAddress && state.filledWeight && choicesDone) return clearInterval(addrPoll);
    tryFillAddress();
    tryFillWeight();
    tryFillBrandAndCondition();
  }, 1000);

  // Filet de sécurité : on arrête la surveillance après 10 minutes pour ne
  // pas laisser tourner l'observer indéfiniment si l'utilisateur abandonne.
  setTimeout(() => {
    observer.disconnect();
    clearInterval(addrPoll);
  }, 10 * 60 * 1000);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
