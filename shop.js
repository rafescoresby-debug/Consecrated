(() => {
  const SHOP_ANIMATED_BGS = [
    { id: "scene-night",  name: "Night Sky",       rarity: "rare",      desc: "Soft moonlight & drifting mist." },
    { id: "scene-winter", name: "Winter Snowfall", rarity: "rare",      desc: "Cool alpine sky & gentle haze." },
    { id: "scene-island", name: "Island Paradise", rarity: "epic",      desc: "Warm coastal horizon glow." },
    { id: "scene-storm",  name: "Stormy Rain",     rarity: "epic",      desc: "Deep slate storm clouds." },
    { id: "scene-autumn", name: "Autumn Breeze",   rarity: "legendary", desc: "Golden amber atmospheric drift." }
  ];

  // 1-25 one-at-a-time rarity ladder (uses your exact filenames)
  const SHOP_AVATARS = [
    { id: "beaver",    name: "Beaver",       file: "beaver.png",    category: "river",   rarity: "common",    unlockLevel: 1  },
    { id: "seal",      name: "Seal",         file: "seal.png",      category: "river",   rarity: "uncommon",  unlockLevel: 6  },
    { id: "otter",     name: "Otter",        file: "otter.png",     category: "river",   rarity: "rare",      unlockLevel: 11 },
    { id: "penguin",   name: "Penguin",      file: "penguin.png",   category: "river",   rarity: "epic",      unlockLevel: 16 },
    { id: "turtle",    name: "Sea Turtle",   file: "turtle.png",    category: "river",   rarity: "legendary", unlockLevel: 21 },

    { id: "tiger",     name: "Tiger",        file: "tiger.png",     category: "cats",    rarity: "common",    unlockLevel: 2  },
    { id: "cheetah",   name: "Cheetah",      file: "cheetah.png",   category: "cats",    rarity: "uncommon",  unlockLevel: 7  },
    { id: "panther",   name: "Panther",      file: "panther.png",   category: "cats",    rarity: "rare",      unlockLevel: 12 },
    { id: "leopard",   name: "Snow Leopard", file: "leopard.png",   category: "cats",    rarity: "epic",      unlockLevel: 17 },
    { id: "lion",      name: "Lion",         file: "lion.png",      category: "cats",    rarity: "legendary", unlockLevel: 22 },

    { id: "coyote",    name: "Coyote",       file: "coyote.png",    category: "canines", rarity: "common",    unlockLevel: 3  },
    { id: "fox",       name: "Fox",          file: "fox.png",       category: "canines", rarity: "uncommon",  unlockLevel: 8  },
    { id: "wolf",      name: "Wolf",         file: "wolf.png",      category: "canines", rarity: "rare",      unlockLevel: 13 },
    { id: "arcticfox", name: "Arctic Fox",   file: "arcticfox.png", category: "canines", rarity: "epic",      unlockLevel: 18 },
    { id: "fennecfox", name: "Fennec Fox",   file: "fennecfox.png", category: "canines", rarity: "legendary", unlockLevel: 23 },

    { id: "bear",      name: "Grizzly Bear", file: "bear.png",      category: "bears",   rarity: "common",    unlockLevel: 4  },
    { id: "blackbear", name: "Black Bear",   file: "blackbear.png", category: "bears",   rarity: "uncommon",  unlockLevel: 9  },
    { id: "polarbear", name: "Polar Bear",   file: "polarbear.png", category: "bears",   rarity: "rare",      unlockLevel: 14 },
    { id: "panda",     name: "Panda",        file: "panda.png",     category: "bears",   rarity: "epic",      unlockLevel: 19 },
    { id: "redpanda",  name: "Red Panda",    file: "redpanda.png",  category: "bears",   rarity: "legendary", unlockLevel: 24 },

    { id: "raven",     name: "Raven",        file: "raven.png",     category: "birds",   rarity: "common",    unlockLevel: 5  },
    { id: "owl",       name: "Owl",          file: "owl.png",       category: "birds",   rarity: "uncommon",  unlockLevel: 10 },
    { id: "falcon",    name: "Falcon",       file: "falcon.png",    category: "birds",   rarity: "rare",      unlockLevel: 15 },
    { id: "eagle",     name: "Eagle",        file: "eagle.png",     category: "birds",   rarity: "epic",      unlockLevel: 20 },
    { id: "phoenix",   name: "Phoenix",      file: "phoenix.png",   category: "birds",   rarity: "legendary", unlockLevel: 25 }
  ];

  const SHOP_THEMES = [
    { id: "midnight", name: "Midnight",         icon: "🌙", rarity: "common",    desc: "Deep midnight navy." },
    { id: "daylight", name: "Daylight",         icon: "☀️", rarity: "common",    desc: "Warm ivory light base." },
    { id: "winter",   name: "Winter",           icon: "❄️", rarity: "uncommon",  desc: "Crisp frosty blue." },
    { id: "fall",     name: "Fall",             icon: "🍂", rarity: "uncommon",  desc: "Warm autumn amber." },
    { id: "summer",   name: "Summer",           icon: "🏖️", rarity: "rare",      desc: "Coastal teal & gold." },
    { id: "spring",   name: "Spring",           icon: "🌸", rarity: "rare",      desc: "Pastel green & pink." },
    { id: "sunrise",  name: "Sunrise",          icon: "🌅", rarity: "epic",      desc: "Glowing coral sunset." },
    { id: "dusk",     name: "Dusk",             icon: "🌆", rarity: "legendary", desc: "Twilight indigo & violet." }
  ];

  let storePage = "progression";
  let storeAvatarFilter = "river";
  let selectedShopCardKey = null;
  let pendingUnlockKeys = new Set();
  let unlockingKeys = new Set();

  function getSceneLayerHtml(bgId) {
    if (typeof window.getSceneInnerHtml === "function") {
      return window.getSceneInnerHtml(bgId);
    }
    return "";
  }

  function showToast(msg) {
    const el = document.getElementById("store-toast");
    if (!el) return;
    el.textContent = msg;
    setTimeout(() => { if (el.textContent === msg) el.textContent = ""; }, 3200);
  }

  function switchStorePage(page) {
    storePage = page;
    document.querySelectorAll(".store-tab-btn").forEach(b => b.classList.toggle("active", b.dataset.storePage === page));
    document.querySelectorAll(".store-page").forEach(p => p.classList.toggle("active", p.id === `store-page-${page}`));
  }

  function toggleCardSelection(key) {
    selectedShopCardKey = selectedShopCardKey === key ? null : key;
    renderShop();
  }

  function renderShop() {
    const state = window.appState;
    if (!state) return;

    const lvl = typeof window.getCurrentLevel === "function" ? window.getCurrentLevel() : 1;
    const freezeMax = window.FREEZE_MAX || 3;
    const multMax = window.MULTIPLIER_MAX || 10;

    document.getElementById("store-level").textContent = `LVL ${lvl}`;
    document.getElementById("store-balance").textContent = `${Number(state.totalPoints || 0).toFixed(2)} pts`;
    document.getElementById("store-freezes").textContent = `${state.inventory.streakFreezes} / ${freezeMax}`;
    document.getElementById("store-multipliers").textContent = `${state.inventory.pointMultipliers} / ${multMax}`;

    const nextSlot = state.maxHabitSlots + 1;
    const slotLocked = lvl < nextSlot;
    const slotUnlocking = unlockingKeys.has("prog:slot");
    const progGrid = document.getElementById("store-upgrades-grid");
    progGrid.innerHTML = `
      <div class="shop-card rarity-legendary ${slotLocked ? "is-locked" : ""} ${selectedShopCardKey === "prog:slot" ? "is-selected" : ""} ${slotUnlocking ? "is-unlocking" : ""}" data-key="prog:slot">
        ${slotUnlocking ? `<span class="shop-burst-ring"></span>` : ""}
        <div class="shop-card-badges"><span class="rarity-tag">Legendary</span><span class="lvl-tag">${slotLocked ? `🔒 LVL ${nextSlot}` : `OWNED: ${state.maxHabitSlots}`}</span></div>
        <div class="shop-card-stage"><span class="shop-hero-icon">➕</span>${slotLocked ? `<div class="shop-lock-overlay"><span class="shop-lock-glyph">🔒</span></div>` : ""}</div>
        <div class="shop-card-footer">
          <div class="shop-card-title">Habit Slot #${nextSlot}</div>
          <div class="shop-card-sub">${slotLocked ? `Reach LVL ${nextSlot}` : "Expand daily routine"}</div>
          <button type="button" class="buy-btn" id="shop-buy-slot" ${slotLocked ? "disabled" : ""}>${slotLocked ? `LOCKED · LVL ${nextSlot}` : "FREE · 0 PTS"}</button>
        </div>
      </div>
      <div class="shop-card rarity-rare ${selectedShopCardKey === "prog:freeze" ? "is-selected" : ""}" data-key="prog:freeze">
        <div class="shop-card-badges"><span class="rarity-tag">Rare</span><span class="lvl-tag">${state.inventory.streakFreezes}/${freezeMax}</span></div>
        <div class="shop-card-stage"><span class="shop-hero-icon">❄️</span></div>
        <div class="shop-card-footer">
          <div class="shop-card-title">Streak Freeze</div>
          <div class="shop-card-sub">Protects streak on missed days</div>
          <button type="button" class="buy-btn" id="shop-buy-freeze" ${state.inventory.streakFreezes >= freezeMax ? "disabled" : ""}>FREE · 0 PTS</button>
        </div>
      </div>
      <div class="shop-card rarity-epic ${selectedShopCardKey === "prog:mult" ? "is-selected" : ""}" data-key="prog:mult">
        <div class="shop-card-badges"><span class="rarity-tag">Epic</span><span class="lvl-tag">${state.inventory.pointMultipliers}/${multMax}</span></div>
        <div class="shop-card-stage"><span class="shop-hero-icon">⚡</span></div>
        <div class="shop-card-footer">
          <div class="shop-card-title">2× Multiplier</div>
          <div class="shop-card-sub">Doubles next completed habit</div>
          <button type="button" class="buy-btn" id="shop-buy-mult" ${state.inventory.pointMultipliers >= multMax ? "disabled" : ""}>FREE · 0 PTS</button>
        </div>
      </div>`;

    document.getElementById("shop-buy-slot")?.addEventListener("click", e => {
      e.stopPropagation();
      if (lvl < nextSlot) return;
      state.maxHabitSlots += 1;
      state.storePurchases = (state.storePurchases || 0) + 1;
      window.saveState?.(state);
      window.renderAll?.();
      showToast(`Unlocked Habit Slot #${state.maxHabitSlots}!`);
    });
    document.getElementById("shop-buy-freeze")?.addEventListener("click", e => {
      e.stopPropagation();
      if (state.inventory.streakFreezes >= freezeMax) return;
      state.inventory.streakFreezes += 1;
      state.storePurchases = (state.storePurchases || 0) + 1;
      window.saveState?.(state);
      window.renderAll?.();
      showToast("Added 1 Streak Freeze!");
    });
    document.getElementById("shop-buy-mult")?.addEventListener("click", e => {
      e.stopPropagation();
      if (state.inventory.pointMultipliers >= multMax) return;
      state.inventory.pointMultipliers += 1;
      state.storePurchases = (state.storePurchases || 0) + 1;
      window.saveState?.(state);
      window.renderAll?.();
      showToast("Added 1 Point Multiplier!");
    });

    const avGrid = document.getElementById("store-avatars-grid");
    avGrid.classList.remove("has-habitat-bg", "habitat-river", "habitat-cats", "habitat-canines", "habitat-bears", "habitat-birds");
    if (storeAvatarFilter !== "bgs") {
      avGrid.classList.add("has-habitat-bg", `habitat-${storeAvatarFilter}`);
    }

    if (storeAvatarFilter === "bgs") {
      avGrid.innerHTML = SHOP_ANIMATED_BGS.map(bg => {
        const owned = state.unlockedAvatarBgs.includes(bg.id);
        const eq = state.activeAvatarBg === bg.id;
        const key = `bg:${bg.id}`;
        return `<div class="shop-card rarity-${bg.rarity} ${selectedShopCardKey === key ? "is-selected" : ""}" data-key="${key}">
          <div class="shop-card-badges"><span class="rarity-tag">${bg.rarity}</span><span class="lvl-tag">${eq ? "ACTIVE" : owned ? "OWNED" : "OPEN"}</span></div>
          <div class="shop-card-stage"><div class="shop-bg-scene-wrap bg-${bg.id}">${getSceneLayerHtml(bg.id)}</div></div>
          <div class="shop-card-footer">
            <div class="shop-card-title">${bg.name}</div>
            <div class="shop-card-sub">${bg.desc}</div>
            <button type="button" class="buy-btn ${eq ? "equipped" : owned ? "equip" : ""}" data-bg="${bg.id}" ${eq ? "disabled" : ""}>${eq ? "EQUIPPED" : owned ? "EQUIP" : "FREE · 0 PTS"}</button>
          </div>
        </div>`;
      }).join("");
      avGrid.querySelectorAll("[data-bg]").forEach(btn => btn.addEventListener("click", e => {
        e.stopPropagation();
        const id = btn.dataset.bg;
        if (!state.unlockedAvatarBgs.includes(id)) state.unlockedAvatarBgs.push(id);
        state.activeAvatarBg = id;
        window.saveState?.(state);
        window.renderAll?.();
        showToast("Equipped background!");
      }));
    } else {
      avGrid.innerHTML = SHOP_AVATARS.filter(a => a.category === storeAvatarFilter).map(a => {
        const locked = lvl < a.unlockLevel;
        const owned = state.unlockedAnimals.includes(a.id);
        const eq = state.activeAvatar === a.id;
        const key = `av:${a.id}`;
        const isUnlocking = unlockingKeys.has(key);
        return `<div class="shop-card rarity-${a.rarity} ${locked ? "is-locked" : ""} ${selectedShopCardKey === key ? "is-selected" : ""} ${isUnlocking ? "is-unlocking" : ""}" data-key="${key}">
          ${isUnlocking ? `<span class="shop-burst-ring"></span>` : ""}
          <div class="shop-card-badges"><span class="rarity-tag">${a.rarity}</span><span class="lvl-tag">${locked ? `🔒 LVL ${a.unlockLevel}` : `LVL ${a.unlockLevel}`}</span></div>
          <div class="shop-card-stage">
            <img class="shop-hero-art" src="${a.file}" alt="${a.name}" />
            ${locked || isUnlocking ? `<div class="shop-lock-overlay"><span class="shop-lock-glyph">🔒</span></div>` : ""}
          </div>
          <div class="shop-card-footer">
            <div class="shop-card-title">${a.name}</div>
            <div class="shop-card-sub">${locked ? `Unlocks at LVL ${a.unlockLevel}` : isUnlocking ? "Unlocked!" : owned ? "Owned" : "Ready"}</div>
            <button type="button" class="buy-btn ${eq ? "equipped" : owned ? "equip" : ""}" data-animal="${a.id}" ${locked || eq ? "disabled" : ""}>${eq ? "EQUIPPED" : locked ? `🔒 LVL ${a.unlockLevel}` : owned ? "EQUIP" : "FREE · 0 PTS"}</button>
          </div>
        </div>`;
      }).join("");
      avGrid.querySelectorAll("[data-animal]").forEach(btn => btn.addEventListener("click", e => {
        e.stopPropagation();
        const id = btn.dataset.animal;
        if (!state.unlockedAnimals.includes(id)) state.unlockedAnimals.push(id);
        state.activeAvatar = id;
        window.saveState?.(state);
        window.renderAll?.();
        showToast("Equipped avatar!");
      }));
    }

    const themeGrid = document.getElementById("store-themes-grid");
    themeGrid.innerHTML = SHOP_THEMES.map(t => {
      const owned = state.unlockedThemes.includes(t.id);
      const eq = state.activeTheme === t.id;
      const key = `theme:${t.id}`;
      return `<div class="shop-card rarity-${t.rarity} ${selectedShopCardKey === key ? "is-selected" : ""}" data-key="${key}">
        <div class="shop-card-badges"><span class="rarity-tag">${t.rarity}</span><span class="lvl-tag">${eq ? "ACTIVE" : owned ? "OWNED" : "OPEN"}</span></div>
        <div class="shop-card-stage"><span class="shop-hero-icon">${t.icon}</span></div>
        <div class="shop-card-footer">
          <div class="shop-card-title">${t.name}</div>
          <div class="shop-card-sub">${t.desc}</div>
          ${eq ? `<button type="button" class="buy-btn equipped" disabled>EQUIPPED</button>` : `<div class="shop-btn-row"><button type="button" class="preview-btn" data-prev="${t.id}">Preview</button><button type="button" class="buy-btn" data-theme="${t.id}">${owned ? "EQUIP" : "FREE"}</button></div>`}
        </div>
      </div>`;
    }).join("");
    themeGrid.querySelectorAll("[data-theme]").forEach(btn => btn.addEventListener("click", e => {
      e.stopPropagation();
      const id = btn.dataset.theme;
      if (!state.unlockedThemes.includes(id)) state.unlockedThemes.push(id);
      state.activeTheme = id;
      window.exitThemePreview?.();
      window.saveState?.(state);
      window.renderAll?.();
      showToast("Equipped theme!");
    }));
    themeGrid.querySelectorAll("[data-prev]").forEach(btn => btn.addEventListener("click", e => {
      e.stopPropagation();
      window.startThemePreview?.(btn.dataset.prev);
    }));

    document.querySelectorAll("#store .shop-card").forEach(card => {
      card.addEventListener("click", () => toggleCardSelection(card.dataset.key));
    });
  }

  window.ShopUI = {
    render: renderShop,
    switchPage: switchStorePage,
    setAvatarCategory(category) {
      storeAvatarFilter = category;
      document.querySelectorAll("#store-avatar-filters .store-filter-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.avFilter === category);
      });
    },
    queueUnlock(key) { pendingUnlockKeys.add(key); },
    playPendingReveal() {
      if (!pendingUnlockKeys.size) return;
      unlockingKeys = new Set(pendingUnlockKeys);
      pendingUnlockKeys.clear();
      renderShop();
      setTimeout(() => { unlockingKeys.clear(); renderShop(); }, 860);
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".store-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        selectedShopCardKey = null;
        switchStorePage(btn.dataset.storePage);
        renderShop();
      });
    });
    document.querySelectorAll("#store-avatar-filters .store-filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        storeAvatarFilter = btn.dataset.avFilter;
        selectedShopCardKey = null;
        document.querySelectorAll("#store-avatar-filters .store-filter-btn").forEach(b => b.classList.toggle("active", b === btn));
        renderShop();
      });
    });
  });
})();
