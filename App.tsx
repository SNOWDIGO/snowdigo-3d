import React, { useEffect, useRef, useState } from "react";

interface Platform {
  x: number;
  y: number;
  w: number;
  h: number;
  oneWay?: boolean;
}

interface House {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "HEAL" | "SHOP";
  label: string;
}

interface Enemy {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  minX: number;
  maxX: number;
  hp: number;
  alive: boolean;
  kind: "RED_EYE" | "GREEN_BRUTE" | "NIGHT_STALKER";
}

interface LootBox {
  id: number;
  x: number;
  y: number;
  opened: boolean;
  starsReward: number;
  shardsReward: number;
}

interface SignPost {
  x: number;
  y: number;
  text: string;
}

interface LevelData {
  index: number;
  title: string;
  subtitle: string;
  enemyLabel: string;
  enemyCountLabel: string;
  width: number;
  spawnX: number;
  portalX: number;
  platforms: Platform[];
  houses: House[];
  enemies: Enemy[];
  lootBoxes: LootBox[];
  signs: SignPost[];
  bgTop: string;
  bgBottom: string;
}

const LEVELS: LevelData[] = [
  {
    index: 1,
    title: "1. Mountain Trail",
    subtitle: "Cross the peaks, heal or shop at wooden houses, and open 3 secret loot boxes.",
    enemyLabel: "Corruptor",
    enemyCountLabel: "8/8",
    width: 2400,
    spawnX: 260,
    portalX: 2240,
    bgTop: "#091534",
    bgBottom: "#172d5c",
    platforms: [
      { x: 0, y: 430, w: 2500, h: 170 },
      { x: 560, y: 320, w: 320, h: 26, oneWay: true },
      { x: 960, y: 270, w: 260, h: 24, oneWay: true },
      { x: 1320, y: 310, w: 280, h: 24, oneWay: true },
      { x: 1760, y: 250, w: 340, h: 26, oneWay: true },
    ],
    houses: [
      { x: 210, y: 335, w: 150, h: 95, kind: "HEAL", label: "HEAL" },
      { x: 1520, y: 335, w: 150, h: 95, kind: "SHOP", label: "SHOP" },
    ],
    enemies: [
      { id: 1, x: 720, y: 286, w: 36, h: 34, vx: 1.4, minX: 575, maxX: 855, hp: 2, alive: true, kind: "RED_EYE" },
      { id: 2, x: 1120, y: 396, w: 36, h: 34, vx: -1.5, minX: 950, maxX: 1280, hp: 2, alive: true, kind: "RED_EYE" },
      { id: 3, x: 1860, y: 378, w: 54, h: 52, vx: 1.2, minX: 1720, maxX: 2050, hp: 4, alive: true, kind: "GREEN_BRUTE" },
    ],
    lootBoxes: [
      { id: 1, x: 640, y: 294, opened: false, starsReward: 1, shardsReward: 15 },
      { id: 2, x: 1890, y: 224, opened: false, starsReward: 1, shardsReward: 20 },
      { id: 3, x: 2110, y: 404, opened: false, starsReward: 1, shardsReward: 25 },
    ],
    signs: [
      { x: 420, y: 430, text: "Mountain Trail" },
      { x: 1020, y: 430, text: "Valley Descent" },
      { x: 1690, y: 430, text: "High Ridge" },
    ],
  },
  {
    index: 2,
    title: "2. The Dark Road",
    subtitle: "March along The Dark Road past cursed houses & ambushers.",
    enemyLabel: "Night Stalker",
    enemyCountLabel: "9/9",
    width: 2400,
    spawnX: 220,
    portalX: 2250,
    bgTop: "#0b0d17",
    bgBottom: "#1d1b2e",
    platforms: [
      { x: 0, y: 430, w: 2500, h: 170 },
      { x: 620, y: 315, w: 280, h: 24, oneWay: true },
      { x: 1120, y: 280, w: 300, h: 24, oneWay: true },
      { x: 1680, y: 310, w: 300, h: 24, oneWay: true },
    ],
    houses: [
      { x: 880, y: 335, w: 150, h: 95, kind: "HEAL", label: "HEAL" },
      { x: 1460, y: 335, w: 150, h: 95, kind: "SHOP", label: "SHOP" },
    ],
    enemies: [
      { id: 201, x: 740, y: 281, w: 38, h: 34, vx: 1.8, minX: 630, maxX: 870, hp: 3, alive: true, kind: "NIGHT_STALKER" },
      { id: 202, x: 1260, y: 378, w: 54, h: 52, vx: -1.6, minX: 1120, maxX: 1430, hp: 5, alive: true, kind: "GREEN_BRUTE" },
      { id: 203, x: 1820, y: 276, w: 38, h: 34, vx: 1.9, minX: 1690, maxX: 1950, hp: 3, alive: true, kind: "NIGHT_STALKER" },
    ],
    lootBoxes: [
      { id: 21, x: 750, y: 289, opened: false, starsReward: 1, shardsReward: 20 },
      { id: 22, x: 1260, y: 254, opened: false, starsReward: 1, shardsReward: 25 },
      { id: 23, x: 2050, y: 404, opened: false, starsReward: 1, shardsReward: 30 },
    ],
    signs: [
      { x: 380, y: 430, text: "The Dark Road" },
      { x: 1380, y: 430, text: "Cursed Crossing" },
    ],
  },
];

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spriteInputRef = useRef<HTMLInputElement | null>(null);
  const customSpriteRef = useRef<HTMLImageElement | null>(null);

  const [levelIdx, setLevelIdx] = useState(0);
  const [hearts, setHearts] = useState(10);
  const maxHearts = 10;
  const [potions, setPotions] = useState(1);
  const [coins, setCoins] = useState(8720);
  const [stars, setStars] = useState(0);
  const [shards, setShards] = useState(0);
  const [boxesOpenedCount, setBoxesOpenedCount] = useState(0);
  const [bannerText, setBannerText] = useState<string | null>(null);
  const [showMapModal, setShowMapModal] = useState(false);

  const bannerTimeoutRef = useRef<number | null>(null);

  const showBanner = (msg: string, duration = 2600) => {
    setBannerText(msg);
    if (bannerTimeoutRef.current) {
      window.clearTimeout(bannerTimeoutRef.current);
    }
    bannerTimeoutRef.current = window.setTimeout(() => {
      setBannerText(null);
    }, duration);
  };

  const stateRef = useRef({
    px: 260,
    py: 370,
    pw: 34,
    ph: 52,
    vx: 0,
    vy: 0,
    facing: 1 as 1 | -1,
    grounded: false,
    swordTimer: 0,
    invulnTimer: 0,
    camX: 0,
    keys: {
      left: false,
      right: false,
      jump: false,
    },
    bolts: [] as { x: number; y: number; vx: number; life: number }[],
    enemies: JSON.parse(JSON.stringify(LEVELS[0].enemies)) as Enemy[],
    lootBoxes: JSON.parse(JSON.stringify(LEVELS[0].lootBoxes)) as LootBox[],
    interactPrompt: null as string | null,
  });

  const loadLevel = (idx: number) => {
    const safeIdx = idx % LEVELS.length;
    const lvl = LEVELS[safeIdx];
    setLevelIdx(safeIdx);
    setBoxesOpenedCount(0);

    const s = stateRef.current;
    s.px = lvl.spawnX;
    s.py = 370;
    s.vx = 0;
    s.vy = 0;
    s.facing = 1;
    s.bolts = [];
    s.enemies = JSON.parse(JSON.stringify(lvl.enemies));
    s.lootBoxes = JSON.parse(JSON.stringify(lvl.lootBoxes));
    s.interactPrompt = null;

    showBanner(`${lvl.title} — ${lvl.subtitle}`, 3200);
  };

  const handleUsePotion = () => {
    if (potions <= 0 || hearts >= maxHearts) {
      showBanner(hearts >= maxHearts ? "Hearts already full!" : "No potions left!", 1600);
      return;
    }
    setPotions((p) => p - 1);
    setHearts((h) => Math.min(maxHearts, h + 4));
    showBanner("Potion used! +4 Hearts", 1800);
  };

  const handleCastBolt = () => {
    const s = stateRef.current;
    if (coins < 5) {
      showBanner("Need 5 coins for Bolt!", 1600);
      return;
    }
    setCoins((c) => c - 5);
    s.bolts.push({
      x: s.px + (s.facing === 1 ? s.pw : -12),
      y: s.py + 22,
      vx: s.facing * 9.5,
      life: 75,
    });
  };

  const handleSwordAttack = () => {
    stateRef.current.swordTimer = 14;
  };

  const handleJump = () => {
    const s = stateRef.current;
    if (s.grounded) {
      s.vy = -12.8;
      s.grounded = false;
    }
  };

  const handleInteract = () => {
    const lvl = LEVELS[levelIdx];
    const s = stateRef.current;
    for (const h of lvl.houses) {
      const centerPx = s.px + s.pw / 2;
      if (centerPx >= h.x - 10 && centerPx <= h.x + h.w + 10) {
        if (h.kind === "HEAL") {
          setHearts(maxHearts);
          showBanner("Healer restored all 10 Hearts!", 2200);
        } else if (h.kind === "SHOP") {
          if (coins >= 50) {
            setCoins((c) => c - 50);
            setPotions((p) => p + 1);
            showBanner("Bought 1 Potion (-50 Coins)", 2200);
          } else {
            showBanner("Need 50 Coins for Potion!", 2000);
          }
        }
        return;
      }
    }
  };

  const handleSpriteUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      customSpriteRef.current = img;
      showBanner("Custom sprite loaded!", 2000);
    };
    img.src = url;
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") stateRef.current.keys.left = true;
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") stateRef.current.keys.right = true;
      if (e.key === "ArrowUp" || e.key === " " || e.key.toLowerCase() === "w") {
        stateRef.current.keys.jump = true;
        handleJump();
      }
      if (e.key.toLowerCase() === "j") handleSwordAttack();
      if (e.key.toLowerCase() === "k") handleCastBolt();
      if (e.key.toLowerCase() === "h") handleUsePotion();
      if (e.key.toLowerCase() === "e" || e.key === "Enter") handleInteract();
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") stateRef.current.keys.left = false;
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") stateRef.current.keys.right = false;
      if (e.key === "ArrowUp" || e.key === " " || e.key.toLowerCase() === "w") stateRef.current.keys.jump = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [levelIdx, potions, hearts, coins]);

  useEffect(() => {
    let animId = 0;

    const loop = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const rectW = window.innerWidth;
      const rectH = window.innerHeight;
      if (canvas.width !== Math.floor(rectW * dpr) || canvas.height !== Math.floor(rectH * dpr)) {
        canvas.width = Math.floor(rectW * dpr);
        canvas.height = Math.floor(rectH * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const lvl = LEVELS[levelIdx];
      const s = stateRef.current;

      const speed = 4.6;
      if (s.keys.left) {
        s.vx = -speed;
        s.facing = -1;
      } else if (s.keys.right) {
        s.vx = speed;
        s.facing = 1;
      } else {
        s.vx = 0;
      }

      s.vy += 0.62;
      const prevBottom = s.py + s.ph;
      s.px += s.vx;
      s.py += s.vy;

      s.px = Math.max(20, Math.min(lvl.width - s.pw - 20, s.px));
      s.grounded = false;

      for (const plat of lvl.platforms) {
        const withinX = s.px + s.pw > plat.x && s.px < plat.x + plat.w;
        if (withinX) {
          if (!plat.oneWay) {
            if (s.py + s.ph > plat.y && prevBottom <= plat.y + 18 && s.vy >= 0) {
              s.py = plat.y - s.ph;
              s.vy = 0;
              s.grounded = true;
            }
          } else if (s.vy >= 0 && prevBottom <= plat.y + 12 && s.py + s.ph >= plat.y) {
            s.py = plat.y - s.ph;
            s.vy = 0;
            s.grounded = true;
          }
        }
      }

      if (s.py > 520) {
        s.px = lvl.spawnX;
        s.py = 350;
        s.vy = 0;
        setHearts((h) => Math.max(1, h - 1));
      }

      if (s.swordTimer > 0) s.swordTimer--;
      if (s.invulnTimer > 0) s.invulnTimer--;

      let prompt: string | null = null;
      for (const h of lvl.houses) {
        const centerPx = s.px + s.pw / 2;
        if (centerPx >= h.x - 10 && centerPx <= h.x + h.w + 10) {
          prompt = h.kind === "HEAL" ? "Tap HEAL / E to Restore Hearts" : "Tap SHOP / E (50 Coins = Potion)";
        }
      }
      if (prompt !== s.interactPrompt) {
        s.interactPrompt = prompt;
      }

      for (const box of s.lootBoxes) {
        if (!box.opened) {
          const hit =
            s.px < box.x + 36 &&
            s.px + s.pw > box.x - 10 &&
            s.py < box.y + 34 &&
            s.py + s.ph > box.y - 12;
          if (hit) {
            box.opened = true;
            setStars((st) => st + box.starsReward);
            setShards((sh) => sh + box.shardsReward);
            setCoins((c) => c + 35);
            setBoxesOpenedCount((cnt) => {
              const nextCnt = cnt + 1;
              showBanner(
                `Loot Box ${nextCnt}/${s.lootBoxes.length} Found! (+${box.starsReward} ★, +${box.shardsReward} Shards)`,
                2500
              );
              return nextCnt;
            });
          }
        }
      }

      const swordBox =
        s.swordTimer > 0
          ? {
              x: s.facing === 1 ? s.px + s.pw : s.px - 44,
              y: s.py + 6,
              w: 44,
              h: 40,
            }
          : null;

      for (const en of s.enemies) {
        if (!en.alive) continue;
        en.x += en.vx;
        if (en.x <= en.minX || en.x + en.w >= en.maxX) {
          en.vx *= -1;
        }

        if (
          swordBox &&
          swordBox.x < en.x + en.w &&
          swordBox.x + swordBox.w > en.x &&
          swordBox.y < en.y + en.h &&
          swordBox.y + swordBox.h > en.y
        ) {
          en.hp -= 1;
          en.x += s.facing * 18;
          s.swordTimer = 0;
          if (en.hp <= 0) {
            en.alive = false;
            setCoins((c) => c + 25);
          }
        }

        const touchingPlayer =
          s.px < en.x + en.w &&
          s.px + s.pw > en.x &&
          s.py < en.y + en.h &&
          s.py + s.ph > en.y;

        if (touchingPlayer && s.invulnTimer === 0 && s.swordTimer === 0) {
          s.invulnTimer = 55;
          setHearts((h) => {
            const nextH = Math.max(0, h - 1);
            if (nextH === 0) {
              showBanner("Defeated! Respawning with 10 Hearts...", 2200);
              s.px = lvl.spawnX;
              s.py = 350;
              s.enemies = JSON.parse(JSON.stringify(lvl.enemies));
              return maxHearts;
            }
            return nextH;
          });
        }
      }

      for (let i = s.bolts.length - 1; i >= 0; i--) {
        const b = s.bolts[i];
        b.x += b.vx;
        b.life--;
        let remove = b.life <= 0;

        for (const en of s.enemies) {
          if (!en.alive) continue;
          if (b.x > en.x && b.x < en.x + en.w && b.y > en.y && b.y < en.y + en.h) {
            en.hp -= 2;
            remove = true;
            if (en.hp <= 0) {
              en.alive = false;
              setCoins((c) => c + 25);
            }
            break;
          }
        }
        if (remove) s.bolts.splice(i, 1);
      }

      if (Math.abs(s.px + s.pw / 2 - lvl.portalX) < 38 && Math.abs(s.py + s.ph - 430) < 60) {
        loadLevel(levelIdx + 1);
      }

      const targetCam = Math.max(0, Math.min(lvl.width - rectW, s.px - rectW * 0.35));
      s.camX += (targetCam - s.camX) * 0.14;

      const grad = ctx.createLinearGradient(0, 0, 0, rectH);
      grad.addColorStop(0, lvl.bgTop);
      grad.addColorStop(1, lvl.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, rectW, rectH);

      ctx.save();
      ctx.translate(-s.camX, 0);

      ctx.fillStyle = "rgba(255,255,255,0.06)";
      for (let m = 0; m < 8; m++) {
        const mx = m * 360 + 80;
        ctx.beginPath();
        ctx.moveTo(mx, 430);
        ctx.lineTo(mx + 150, 170);
        ctx.lineTo(mx + 300, 430);
        ctx.closePath();
        ctx.fill();
      }

      for (const sg of lvl.signs) {
        ctx.fillStyle = "#5c3a21";
        ctx.fillRect(sg.x - 3, sg.y - 34, 6, 34);
        ctx.fillStyle = "#8b5a2b";
        ctx.fillRect(sg.x - 42, sg.y - 52, 84, 22);
        ctx.strokeStyle = "#2b190c";
        ctx.lineWidth = 2;
        ctx.strokeRect(sg.x - 42, sg.y - 52, 84, 22);
        ctx.fillStyle = "#fff7e6";
        ctx.font = "bold 10px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(sg.text, sg.x, sg.y - 38);
      }

      for (const h of lvl.houses) {
        ctx.fillStyle = "#4a2e1b";
        ctx.fillRect(h.x, h.y + 24, h.w, h.h - 24);
        ctx.fillStyle = h.kind === "HEAL" ? "#1e3a5f" : "#6b2d22";
        ctx.beginPath();
        ctx.moveTo(h.x - 10, h.y + 26);
        ctx.lineTo(h.x + h.w / 2, h.y - 8);
        ctx.lineTo(h.x + h.w + 10, h.y + 26);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#f5d061";
        ctx.fillRect(h.x + h.w / 2 - 26, h.y + 32, 52, 18);
        ctx.fillStyle = "#1c120b";
        ctx.font = "bold 11px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(h.label, h.x + h.w / 2, h.y + 45);
      }

      for (const plat of lvl.platforms) {
        ctx.fillStyle = plat.oneWay ? "#3b281c" : "#223b24";
        ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
        ctx.fillStyle = plat.oneWay ? "#7a5230" : "#3a6b35";
        ctx.fillRect(plat.x, plat.y, plat.w, 8);
      }

      for (const box of s.lootBoxes) {
        ctx.fillStyle = box.opened ? "#57534e" : "#d97706";
        ctx.fillRect(box.x, box.y, 34, 26);
        ctx.strokeStyle = "#fde68a";
        ctx.lineWidth = 2;
        ctx.strokeRect(box.x, box.y, 34, 26);
      }

      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(lvl.portalX, 396, 30, Math.PI, 0);
      ctx.lineTo(lvl.portalX + 30, 430);
      ctx.lineTo(lvl.portalX - 30, 430);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 10px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("NEXT MAP", lvl.portalX, 376);

      for (const en of s.enemies) {
        if (!en.alive) continue;
        ctx.fillStyle =
          en.kind === "GREEN_BRUTE" ? "#2e7d32" : en.kind === "NIGHT_STALKER" ? "#4c1d95" : "#991b1b";
        ctx.fillRect(en.x, en.y, en.w, en.h);
        ctx.fillStyle = "#ff4d4d";
        ctx.fillRect(en.x + 6, en.y + 10, 6, 6);
        ctx.fillRect(en.x + en.w - 12, en.y + 10, 6, 6);
      }

      ctx.fillStyle = "#67e8f9";
      for (const b of s.bolts) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      if (s.invulnTimer % 6 < 4) {
        if (customSpriteRef.current) {
          ctx.drawImage(customSpriteRef.current, s.px - 6, s.py - 4, s.pw + 12, s.ph + 4);
        } else {
          ctx.fillStyle = "#2563eb";
          ctx.fillRect(s.px, s.py, s.pw, s.ph);
          ctx.fillStyle = "#93c5fd";
          ctx.fillRect(s.px + 4, s.py - 8, s.pw - 8, 10);
        }

        if (s.swordTimer > 0) {
          ctx.strokeStyle = "#7dd3fc";
          ctx.lineWidth = 5;
          ctx.beginPath();
          const sx = s.facing === 1 ? s.px + s.pw + 6 : s.px - 6;
          ctx.moveTo(s.px + s.pw / 2, s.py + 24);
          ctx.lineTo(sx + s.facing * 28, s.py + 8);
          ctx.stroke();
        }
      }

      ctx.restore();
      ctx.restore();

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [levelIdx]);

  const currentLevel = LEVELS[levelIdx];

  return (
    <div className="relative h-screen w-screen overflow-hidden select-none bg-slate-950 text-white">
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Top HUD + Dedicated Non-Overlapping Banner */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-col items-center gap-2 px-3 pt-2.5">
        <div className="pointer-events-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/30 bg-slate-950/85 px-3 py-2 text-xs shadow-xl backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1" aria-label="Hearts">
              {Array.from({ length: maxHearts }).map((_, idx) => (
                <span
                  key={idx}
                  className={`text-sm leading-none ${
                    idx < hearts ? "text-rose-500" : "text-slate-600"
                  }`}
                >
                  ♥
                </span>
              ))}
            </div>

            <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-300">
              🧪 {potions}
            </span>

            <span className="rounded bg-amber-500/15 px-2 py-0.5 font-semibold text-amber-300">
              🪙 {coins}
            </span>

            <span className="rounded bg-yellow-400/15 px-2 py-0.5 font-semibold text-yellow-200">
              ★ {stars}
            </span>

            <span className="text-slate-300">
              Shards {shards} | Boxes {boxesOpenedCount}/{currentLevel.lootBoxes.length} | {currentLevel.enemyLabel}{" "}
              {currentLevel.enemyCountLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowMapModal((v) => !v)}
              className="rounded-lg border border-amber-500/40 bg-slate-900 px-3 py-1 font-semibold text-amber-200 hover:bg-slate-800 active:scale-95"
            >
              Map
            </button>
            <button
              type="button"
              onClick={() => spriteInputRef.current?.click()}
              className="rounded-lg border border-slate-600 bg-slate-900 px-3 py-1 font-semibold text-slate-200 hover:bg-slate-800 active:scale-95"
            >
              Load Sprite
            </button>
            <input
              ref={spriteInputRef}
              type="file"
              accept="image/*"
              onChange={handleSpriteUpload}
              className="hidden"
            />
          </div>
        </div>

        {bannerText && (
          <div className="rounded-full border border-amber-400/50 bg-slate-950/90 px-4 py-1 text-xs font-bold tracking-wide text-amber-200 shadow-lg">
            {bannerText}
          </div>
        )}

        {stateRef.current.interactPrompt && (
          <button
            type="button"
            onClick={handleInteract}
            className="pointer-events-auto rounded-lg border border-emerald-400/50 bg-emerald-950/90 px-3 py-1 text-xs font-semibold text-emerald-200 shadow"
          >
            {stateRef.current.interactPrompt}
          </button>
        )}
      </div>

      {/* Map Modal */}
      {showMapModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-amber-500/40 bg-slate-900 p-5 shadow-2xl">
            <h2 className="text-base font-bold text-amber-300">Select Map</h2>
            <div className="mt-3 flex flex-col gap-2">
              {LEVELS.map((lvl, idx) => (
                <button
                  key={lvl.index}
                  type="button"
                  onClick={() => {
                    setShowMapModal(false);
                    loadLevel(idx);
                  }}
                  className={`rounded-xl border px-4 py-2.5 text-left text-sm font-semibold ${
                    idx === levelIdx
                      ? "border-amber-400 bg-amber-500/20 text-amber-200"
                      : "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                  }`}
                >
                  {lvl.title}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowMapModal(false)}
              className="mt-4 w-full rounded-lg bg-slate-800 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Bottom Touch Controls */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-end justify-between p-4">
        <div className="pointer-events-auto flex items-center gap-3">
          <button
            type="button"
            onPointerDown={() => (stateRef.current.keys.left = true)}
            onPointerUp={() => (stateRef.current.keys.left = false)}
            onPointerLeave={() => (stateRef.current.keys.left = false)}
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-slate-900/75 text-xl font-bold active:scale-95"
            aria-label="Move Left"
          >
            ◀
          </button>
          <button
            type="button"
            onPointerDown={() => (stateRef.current.keys.right = true)}
            onPointerUp={() => (stateRef.current.keys.right = false)}
            onPointerLeave={() => (stateRef.current.keys.right = false)}
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-slate-900/75 text-xl font-bold active:scale-95"
            aria-label="Move Right"
          >
            ▶
          </button>
        </div>

        <div className="pointer-events-auto grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleUsePotion}
            className="rounded-xl border border-emerald-400/40 bg-slate-900/80 px-4 py-2.5 text-xs font-bold text-emerald-200 active:scale-95"
          >
            Potions
          </button>
          <button
            type="button"
            onClick={handleCastBolt}
            className="rounded-xl border border-cyan-400/40 bg-slate-900/80 px-4 py-2.5 text-xs font-bold text-cyan-200 active:scale-95"
          >
            Bolt
          </button>
          <button
            type="button"
            onClick={handleSwordAttack}
            className="rounded-xl border border-amber-400/40 bg-slate-900/80 px-4 py-2.5 text-xs font-bold text-amber-200 active:scale-95"
          >
            Sword
          </button>
          <button
            type="button"
            onClick={handleJump}
            className="rounded-xl border border-indigo-400/40 bg-slate-900/80 px-4 py-2.5 text-xs font-bold text-indigo-200 active:scale-95"
          >
            Jump
          </button>
        </div>
      </div>
    </div>
  );
}
