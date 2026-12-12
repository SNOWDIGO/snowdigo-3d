import React, { useEffect, useRef, useState } from "react";

interface Platform {
  x: number;
  y: number;
  w: number;
  h: number;
  oneWay?: boolean;
  isStairs?: boolean;
  isBridge?: boolean;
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
  maxHp: number;
  alive: boolean;
  kind: "RED_EYE" | "GREEN_BRUTE" | "NIGHT_STALKER" | "BOSS";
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

interface NpcItem {
  x: number;
  y: number;
  text: string;
  hairColor: string;
  shirtColor: string;
}

interface ShardItem {
  x: number;
  y: number;
  collected: boolean;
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
  npcs: NpcItem[];
  shardsList: ShardItem[];
  bgTop: string;
  bgBottom: string;
}

const LEVELS: LevelData[] = [
  {
    index: 1,
    title: "1. World's End Keep",
    subtitle: "Explore the mountain trail, visit Healer & Store, find 3 loot boxes & enter the portal.",
    enemyLabel: "Corruptor",
    enemyCountLabel: "8/8",
    width: 3100,
    spawnX: 250,
    portalX: 2940,
    bgTop: "#061b5c",
    bgBottom: "#123482",
    platforms: [
      { x: 0, y: 430, w: 3200, h: 170 },
      { x: 560, y: 315, w: 260, h: 24, oneWay: true },
      { x: 930, y: 275, w: 250, h: 24, oneWay: true },
      { x: 1180, y: 418, w: 170, h: 14, isBridge: true },
      { x: 1560, y: 285, w: 260, h: 24, oneWay: true },
      { x: 2060, y: 350, w: 260, h: 80, isStairs: true },
      { x: 2420, y: 265, w: 290, h: 24, oneWay: true },
    ],
    houses: [
      { x: 260, y: 335, w: 156, h: 95, kind: "HEAL", label: "HEAL" },
      { x: 1860, y: 335, w: 156, h: 95, kind: "SHOP", label: "SHOP" },
    ],
    enemies: [
      { id: 1, x: 680, y: 281, w: 36, h: 34, vx: 1.3, minX: 575, maxX: 795, hp: 2, maxHp: 2, alive: true, kind: "RED_EYE" },
      { id: 2, x: 1050, y: 241, w: 36, h: 34, vx: -1.4, minX: 945, maxX: 1155, hp: 2, maxHp: 2, alive: true, kind: "RED_EYE" },
      { id: 3, x: 1680, y: 251, w: 38, h: 34, vx: 1.5, minX: 1575, maxX: 1795, hp: 3, maxHp: 3, alive: true, kind: "RED_EYE" },
      { id: 4, x: 2440, y: 366, w: 72, h: 64, vx: 1.1, minX: 2340, maxX: 2740, hp: 8, maxHp: 8, alive: true, kind: "BOSS" },
    ],
    lootBoxes: [
      { id: 1, x: 1030, y: 249, opened: false, starsReward: 1, shardsReward: 1 },
      { id: 2, x: 2545, y: 239, opened: false, starsReward: 1, shardsReward: 1 },
      { id: 3, x: 2810, y: 404, opened: false, starsReward: 1, shardsReward: 1 },
    ],
    signs: [
      { x: 470, y: 430, text: "Mountain Trail" },
      { x: 1390, y: 430, text: "Valley Descent" },
      { x: 1770, y: 430, text: "High Ridge" },
      { x: 2220, y: 430, text: "Keep Summit" },
    ],
    npcs: [
      { x: 1470, y: 430, text: "3 Secret Loot Boxes are hidden in tricky spots!", hairColor: "#4b2c17", shirtColor: "#2d6a36" },
      { x: 1660, y: 285, text: "Check behind waterfalls & high peaks!", hairColor: "#3b2314", shirtColor: "#28588a" },
    ],
    shardsList: [
      { x: 760, y: 275, collected: false },
      { x: 1690, y: 245, collected: false },
      { x: 2630, y: 225, collected: false },
    ],
  },
  {
    index: 2,
    title: "2. The Dark Road",
    subtitle: "March along The Dark Road past cursed houses & ambushers.",
    enemyLabel: "Night Stalker",
    enemyCountLabel: "9/9",
    width: 3000,
    spawnX: 240,
    portalX: 2840,
    bgTop: "#0a0814",
    bgBottom: "#231538",
    platforms: [
      { x: 0, y: 430, w: 3100, h: 170 },
      { x: 640, y: 315, w: 280, h: 24, oneWay: true },
      { x: 1140, y: 275, w: 300, h: 24, oneWay: true },
      { x: 1720, y: 305, w: 300, h: 24, oneWay: true },
      { x: 2250, y: 350, w: 250, h: 80, isStairs: true },
    ],
    houses: [
      { x: 890, y: 335, w: 156, h: 95, kind: "HEAL", label: "HEAL" },
      { x: 1500, y: 335, w: 156, h: 95, kind: "SHOP", label: "SHOP" },
    ],
    enemies: [
      { id: 201, x: 760, y: 281, w: 38, h: 34, vx: 1.7, minX: 650, maxX: 890, hp: 3, maxHp: 3, alive: true, kind: "NIGHT_STALKER" },
      { id: 202, x: 1270, y: 241, w: 46, h: 42, vx: -1.5, minX: 1150, maxX: 1410, hp: 4, maxHp: 4, alive: true, kind: "GREEN_BRUTE" },
      { id: 203, x: 1850, y: 271, w: 38, h: 34, vx: 1.8, minX: 1730, maxX: 1990, hp: 3, maxHp: 3, alive: true, kind: "NIGHT_STALKER" },
      { id: 204, x: 2550, y: 366, w: 72, h: 64, vx: 1.3, minX: 2480, maxX: 2760, hp: 9, maxHp: 9, alive: true, kind: "BOSS" },
    ],
    lootBoxes: [
      { id: 21, x: 770, y: 289, opened: false, starsReward: 1, shardsReward: 1 },
      { id: 22, x: 1280, y: 249, opened: false, starsReward: 1, shardsReward: 1 },
      { id: 23, x: 2660, y: 404, opened: false, starsReward: 1, shardsReward: 1 },
    ],
    signs: [
      { x: 430, y: 430, text: "The Dark Road" },
      { x: 1430, y: 430, text: "Cursed Crossing" },
      { x: 2150, y: 430, text: "Shadow Ridge" },
    ],
    npcs: [
      { x: 560, y: 430, text: "Night Stalkers strike fast in the dark!", hairColor: "#2d193c", shirtColor: "#6e2b7a" },
    ],
    shardsList: [
      { x: 820, y: 275, collected: false },
      { x: 1860, y: 265, collected: false },
      { x: 2380, y: 310, collected: false },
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
  const [coins, setCoins] = useState(8580);
  const [stars, setStars] = useState(2);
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
    px: 146,
    py: 376,
    pw: 34,
    ph: 54,
    vx: 0,
    vy: 0,
    facing: 1 as 1 | -1,
    grounded: false,
    swordTimer: 0,
    invulnTimer: 0,
    camX: 0,
    walkFrame: 0,
    keys: {
      left: false,
      right: false,
      jump: false,
    },
    bolts: [] as { x: number; y: number; vx: number; life: number }[],
    enemies: JSON.parse(JSON.stringify(LEVELS[0].enemies)) as Enemy[],
    lootBoxes: JSON.parse(JSON.stringify(LEVELS[0].lootBoxes)) as LootBox[],
    shardsList: JSON.parse(JSON.stringify(LEVELS[0].shardsList)) as ShardItem[],
    interactPrompt: null as string | null,
  });

  const loadLevel = (idx: number) => {
    const safeIdx = idx % LEVELS.length;
    const lvl = LEVELS[safeIdx];
    setLevelIdx(safeIdx);
    setBoxesOpenedCount(0);

    const s = stateRef.current;
    s.px = safeIdx === 0 ? 146 : lvl.spawnX;
    s.py = 376;
    s.vx = 0;
    s.vy = 0;
    s.facing = 1;
    s.camX = 0;
    s.bolts = [];
    s.enemies = JSON.parse(JSON.stringify(lvl.enemies));
    s.lootBoxes = JSON.parse(JSON.stringify(lvl.lootBoxes));
    s.shardsList = JSON.parse(JSON.stringify(lvl.shardsList));
    s.interactPrompt = null;

    showBanner(`${lvl.title}\n${lvl.subtitle}`, 3200);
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
      x: s.px + (s.facing === 1 ? s.pw + 4 : -14),
      y: s.py + 24,
      vx: s.facing * 10.5,
      life: 80,
    });
  };

  const handleSwordAttack = () => {
    stateRef.current.swordTimer = 15;
  };

  const handleJump = () => {
    const s = stateRef.current;
    if (s.grounded) {
      s.vy = -13.2;
      s.grounded = false;
    }
  };

  const handleInteract = () => {
    const lvl = LEVELS[levelIdx];
    const s = stateRef.current;
    for (const h of lvl.houses) {
      const centerPx = s.px + s.pw / 2;
      if (centerPx >= h.x - 16 && centerPx <= h.x + h.w + 16) {
        if (h.kind === "HEAL") {
          setHearts(maxHearts);
          showBanner("Healer restored all 10 Hearts!", 2200);
        } else if (h.kind === "SHOP") {
          if (coins >= 50) {
            setCoins((c) => c - 50);
            setPotions((p) => p + 1);
            showBanner("Bought 1 Healing Potion (-50 Coins)", 2200);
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

    // Starting rocky mountain cliff on the left side
    const drawRockyLeftWall = (ctx: CanvasRenderingContext2D, camX: number, groundY: number, viewH: number) => {
      const leftBound = -camX - 16;
      const wallX = (xWorld: number) => xWorld - camX;
      if (wallX(156) < -50) return;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(leftBound, -16);
      ctx.lineTo(wallX(108), -16);
      ctx.lineTo(wallX(126), 62);
      ctx.lineTo(wallX(102), 138);
      ctx.lineTo(wallX(132), 216);
      ctx.lineTo(wallX(114), 295);
      ctx.lineTo(wallX(148), groundY + 4);
      ctx.lineTo(leftBound, viewH + 24);
      ctx.closePath();

      const cliffGrad = ctx.createLinearGradient(leftBound, 0, wallX(152), 0);
      cliffGrad.addColorStop(0, "#191513");
      cliffGrad.addColorStop(0.55, "#423934");
      cliffGrad.addColorStop(1, "#6b5c52");
      ctx.fillStyle = cliffGrad;
      ctx.fill();
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = "#0e0b09";
      ctx.stroke();

      // Faceted angular rock blocks along the cliff face
      const blocks: { pts: [number, number][]; fill: string; shade: string }[] = [
        {
          pts: [
            [leftBound + 4, -6],
            [wallX(106), -6],
            [wallX(120), 56],
            [leftBound + 4, 64],
          ],
          fill: "#574b43",
          shade: "#3b322d",
        },
        {
          pts: [
            [wallX(68), 8],
            [wallX(112), 4],
            [wallX(125), 62],
            [wallX(78), 68],
          ],
          fill: "#706055",
          shade: "#4a3f38",
        },
        {
          pts: [
            [leftBound + 4, 64],
            [wallX(118), 58],
            [wallX(102), 136],
            [leftBound + 4, 142],
          ],
          fill: "#3b322d",
          shade: "#26201d",
        },
        {
          pts: [
            [wallX(74), 72],
            [wallX(118), 64],
            [wallX(104), 136],
            [wallX(68), 132],
          ],
          fill: "#5e5047",
          shade: "#3f3630",
        },
        {
          pts: [
            [leftBound + 4, 142],
            [wallX(104), 136],
            [wallX(130), 214],
            [leftBound + 4, 222],
          ],
          fill: "#4c413a",
          shade: "#2e2723",
        },
        {
          pts: [
            [wallX(78), 146],
            [wallX(118), 142],
            [wallX(132), 214],
            [wallX(82), 218],
          ],
          fill: "#695a50",
          shade: "#453b35",
        },
        {
          pts: [
            [leftBound + 4, 222],
            [wallX(130), 214],
            [wallX(144), groundY],
            [leftBound + 4, groundY],
          ],
          fill: "#332b27",
          shade: "#1f1a18",
        },
        {
          pts: [
            [wallX(80), 224],
            [wallX(124), 218],
            [wallX(142), groundY - 8],
            [wallX(84), groundY - 4],
          ],
          fill: "#574a42",
          shade: "#38302b",
        },
      ];

      for (const blk of blocks) {
        ctx.beginPath();
        blk.pts.forEach(([px, py], i) => {
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fillStyle = blk.fill;
        ctx.fill();

        // Inner shadow bevel on lower-right edge
        ctx.save();
        ctx.clip();
        ctx.fillStyle = blk.shade;
        ctx.fillRect(leftBound, (blk.pts[0][1] + blk.pts[2][1]) * 0.5, 220, 120);
        ctx.restore();

        ctx.strokeStyle = "#100c0a";
        ctx.lineWidth = 2.4;
        ctx.stroke();
      }

      // Base boulders at the bottom of the starting wall
      const baseRocks: [number, number, number, number, string][] = [
        [wallX(24), groundY - 5, 24, 15, "#4d423b"],
        [wallX(56), groundY - 3, 25, 16, "#5e5047"],
        [wallX(88), groundY - 3, 22, 14, "#453b35"],
        [wallX(118), groundY - 2, 20, 13, "#66574d"],
        [wallX(142), groundY - 1, 14, 9, "#52463e"],
      ];

      for (const [bx, by, rx, ry, col] of baseRocks) {
        ctx.fillStyle = col;
        ctx.strokeStyle = "#100c0a";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(bx - rx, by + ry * 0.45);
        ctx.lineTo(bx - rx * 0.75, by - ry * 0.85);
        ctx.lineTo(bx + rx * 0.1, by - ry);
        ctx.lineTo(bx + rx * 0.88, by - ry * 0.5);
        ctx.lineTo(bx + rx, by + ry * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
    };

    const drawWoodenHouse = (ctx: CanvasRenderingContext2D, h: House) => {
      ctx.save();
      ctx.fillStyle = "rgba(0,0,0,0.38)";
      ctx.beginPath();
      ctx.ellipse(h.x + h.w / 2, h.y + h.h + 2, h.w * 0.56, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#5c6270";
      ctx.strokeStyle = "#140c06";
      ctx.lineWidth = 2;
      ctx.fillRect(h.x + 28, h.y - 26, 20, 34);
      ctx.strokeRect(h.x + 28, h.y - 26, 20, 34);

      ctx.fillStyle = "#6e3916";
      ctx.fillRect(h.x + 8, h.y + 28, h.w - 16, h.h - 28);
      for (let py = h.y + 34; py < h.y + h.h - 4; py += 9) {
        ctx.fillStyle = py % 18 === 0 ? "#82451c" : "#5c2e10";
        ctx.fillRect(h.x + 10, py, h.w - 20, 7);
      }
      ctx.strokeStyle = "#160b04";
      ctx.lineWidth = 2.2;
      ctx.strokeRect(h.x + 8, h.y + 28, h.w - 16, h.h - 28);

      ctx.fillStyle = h.kind === "HEAL" ? "#264882" : "#2d4875";
      ctx.beginPath();
      ctx.moveTo(h.x - 4, h.y + 30);
      ctx.lineTo(h.x + 28, h.y - 6);
      ctx.lineTo(h.x + h.w - 28, h.y - 6);
      ctx.lineTo(h.x + h.w + 4, h.y + 30);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = "#152545";
      ctx.lineWidth = 1.6;
      for (let ry = h.y + 4; ry <= h.y + 22; ry += 6) {
        ctx.beginPath();
        ctx.moveTo(h.x + 8, ry);
        ctx.lineTo(h.x + h.w - 8, ry);
        ctx.stroke();
      }

      const doorX = h.x + h.w / 2 - 16;
      const doorY = h.y + h.h - 42;
      ctx.fillStyle = "#1c0e06";
      ctx.beginPath();
      ctx.roundRect(doorX, doorY, 32, 42, [12, 12, 0, 0]);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = h.kind === "HEAL" ? "#ff6b81" : "#f5c242";
      ctx.beginPath();
      ctx.roundRect(h.x + 16, h.y + 38, 34, 14, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#1a0d04";
      ctx.font = "bold 8px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(h.label, h.x + 33, h.y + 48);

      const winX = h.x + h.w - 42;
      const winY = h.y + 42;
      ctx.fillStyle = "#fff1c2";
      ctx.fillRect(winX, winY, 22, 18);
      ctx.strokeRect(winX, winY, 22, 18);
      ctx.beginPath();
      ctx.moveTo(winX + 11, winY);
      ctx.lineTo(winX + 11, winY + 18);
      ctx.moveTo(winX, winY + 9);
      ctx.lineTo(winX + 22, winY + 9);
      ctx.stroke();

      ctx.fillStyle = "#d93848";
      ctx.fillRect(winX + 5, winY + 23, 12, 6);
      ctx.fillStyle = "#39b54a";
      ctx.beginPath();
      ctx.arc(winX + 11, winY + 20, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawTree = (ctx: CanvasRenderingContext2D, tx: number, ty: number, scale = 1) => {
      ctx.save();
      ctx.translate(tx, ty);
      ctx.scale(scale, scale);

      ctx.fillStyle = "rgba(0,0,0,0.32)";
      ctx.beginPath();
      ctx.ellipse(0, 2, 26, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#593114";
      ctx.strokeStyle = "#140902";
      ctx.lineWidth = 2;
      ctx.fillRect(-7, -56, 14, 56);
      ctx.strokeRect(-7, -56, 14, 56);

      const canopy: [number, number, number, string][] = [
        [-16, -58, 18, "#2e591d"],
        [16, -58, 18, "#2e591d"],
        [0, -72, 24, "#3e7326"],
        [-8, -80, 17, "#4d8730"],
        [10, -78, 17, "#3e7326"],
      ];
      for (const [cxOff, cyOff, r, col] of canopy) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(cxOff, cyOff, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    };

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
      const groundY = Math.min(430, rectH - 115);

      const speed = 4.6;
      if (s.keys.left) {
        s.vx = -speed;
        s.facing = -1;
        s.walkFrame += 0.22;
      } else if (s.keys.right) {
        s.vx = speed;
        s.facing = 1;
        s.walkFrame += 0.22;
      } else {
        s.vx = 0;
        s.walkFrame = 0;
      }

      s.vy += 0.62;
      const prevBottom = s.py + s.ph;
      s.px += s.vx;
      s.py += s.vy;

      const minWorldX = levelIdx === 0 ? 144 : 20;
      s.px = Math.max(minWorldX, Math.min(lvl.width - s.pw - 20, s.px));
      s.grounded = false;

      for (const plat of lvl.platforms) {
        const pyTop = plat.y === 430 ? groundY : plat.y - (430 - groundY);
        const withinX = s.px + s.pw > plat.x && s.px < plat.x + plat.w;
        if (withinX) {
          if (!plat.oneWay) {
            if (s.py + s.ph > pyTop && prevBottom <= pyTop + 18 && s.vy >= 0) {
              s.py = pyTop - s.ph;
              s.vy = 0;
              s.grounded = true;
            }
          } else if (s.vy >= 0 && prevBottom <= pyTop + 12 && s.py + s.ph >= pyTop) {
            s.py = pyTop - s.ph;
            s.vy = 0;
            s.grounded = true;
          }
        }
      }

      if (s.py > rectH + 80) {
        s.px = lvl.spawnX;
        s.py = groundY - s.ph;
        s.vy = 0;
        setHearts((h) => Math.max(1, h - 1));
      }

      if (s.swordTimer > 0) s.swordTimer--;
      if (s.invulnTimer > 0) s.invulnTimer--;

      let prompt: string | null = null;
      for (const h of lvl.houses) {
        const centerPx = s.px + s.pw / 2;
        if (centerPx >= h.x - 16 && centerPx <= h.x + h.w + 16) {
          prompt = h.kind === "HEAL" ? "Tap to Enter (Healer)" : "Tap to Enter (Store)";
        }
      }
      if (prompt !== s.interactPrompt) {
        s.interactPrompt = prompt;
      }

      for (const shItem of s.shardsList) {
        if (!shItem.collected) {
          const sy = shItem.y - (430 - groundY);
          if (Math.hypot(s.px + s.pw / 2 - shItem.x, s.py + s.ph / 2 - sy) < 34) {
            shItem.collected = true;
            setShards((v) => v + 1);
            setCoins((c) => c + 25);
            showBanner("Collected Shard! +25 Coins", 1700);
          }
        }
      }

      for (const box of s.lootBoxes) {
        if (!box.opened) {
          const by = box.y - (430 - groundY);
          const hit =
            s.px < box.x + 38 &&
            s.px + s.pw > box.x - 10 &&
            s.py < by + 34 &&
            s.py + s.ph > by - 14;
          if (hit) {
            box.opened = true;
            setStars((st) => Math.min(3, st + box.starsReward));
            setShards((sh) => sh + box.shardsReward);
            setCoins((c) => c + 35);
            setBoxesOpenedCount((cnt) => {
              const nextCnt = cnt + 1;
              showBanner(
                `Loot Box ${nextCnt}/${s.lootBoxes.length} Found! (+${box.starsReward} ★, +${box.shardsReward} Shard)`,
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
              x: s.facing === 1 ? s.px + s.pw : s.px - 46,
              y: s.py + 4,
              w: 46,
              h: 44,
            }
          : null;

      for (const en of s.enemies) {
        if (!en.alive) continue;
        en.x += en.vx;
        if (en.x <= en.minX || en.x + en.w >= en.maxX) {
          en.vx *= -1;
        }
        const ey = en.y - (430 - groundY);

        if (
          swordBox &&
          swordBox.x < en.x + en.w &&
          swordBox.x + swordBox.w > en.x &&
          swordBox.y < ey + en.h &&
          swordBox.y + swordBox.h > ey
        ) {
          en.hp -= 1;
          en.x += s.facing * 20;
          s.swordTimer = 0;
          if (en.hp <= 0) {
            en.alive = false;
            setCoins((c) => c + 40);
          }
        }

        const touchingPlayer =
          s.px < en.x + en.w &&
          s.px + s.pw > en.x &&
          s.py < ey + en.h &&
          s.py + s.ph > ey;

        if (touchingPlayer && s.invulnTimer === 0 && s.swordTimer === 0) {
          s.invulnTimer = 55;
          setHearts((h) => {
            const nextH = Math.max(0, h - 1);
            if (nextH === 0) {
              showBanner("Defeated! Respawning with 10 Hearts...", 2200);
              s.px = lvl.spawnX;
              s.py = groundY - s.ph;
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
          const ey = en.y - (430 - groundY);
          if (b.x > en.x && b.x < en.x + en.w && b.y > ey && b.y < ey + en.h) {
            en.hp -= 2;
            remove = true;
            if (en.hp <= 0) {
              en.alive = false;
              setCoins((c) => c + 40);
            }
            break;
          }
        }
        if (remove) s.bolts.splice(i, 1);
      }

      if (Math.abs(s.px + s.pw / 2 - lvl.portalX) < 42 && Math.abs(s.py + s.ph - groundY) < 65) {
        loadLevel(levelIdx + 1);
      }

      const targetCam = Math.max(0, Math.min(lvl.width - rectW, s.px - rectW * 0.35));
      s.camX += (targetCam - s.camX) * 0.14;

      const grad = ctx.createLinearGradient(0, 0, 0, groundY);
      grad.addColorStop(0, lvl.bgTop);
      grad.addColorStop(1, lvl.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, rectW, rectH);

      for (let m = 0; m < 10; m++) {
        const mx = m * 320 - (s.camX * 0.25) % 320 - 80;
        const peakTop = 95 + (m % 2) * 35;
        ctx.fillStyle = levelIdx === 0 ? "#183978" : "#221538";
        ctx.beginPath();
        ctx.moveTo(mx, groundY);
        ctx.lineTo(mx + 145, peakTop);
        ctx.lineTo(mx + 290, groundY);
        ctx.closePath();
        ctx.fill();

        if (levelIdx === 0) {
          ctx.fillStyle = "#eef6ff";
          ctx.beginPath();
          ctx.moveTo(mx + 145, peakTop);
          ctx.lineTo(mx + 114, peakTop + 42);
          ctx.lineTo(mx + 136, peakTop + 34);
          ctx.lineTo(mx + 148, peakTop + 45);
          ctx.lineTo(mx + 176, peakTop + 40);
          ctx.closePath();
          ctx.fill();
        }
      }

      ctx.fillStyle = "rgba(255,255,255,0.88)";
      for (let c = 0; c < 6; c++) {
        const cxCloud = (((c * 380 - s.camX * 0.12) % (rectW + 240)) + (rectW + 240)) % (rectW + 240) - 80;
        const cyCloud = 68 + (c % 3) * 28;
        ctx.beginPath();
        ctx.arc(cxCloud, cyCloud, 22, 0, Math.PI * 2);
        ctx.arc(cxCloud + 20, cyCloud - 5, 27, 0, Math.PI * 2);
        ctx.arc(cxCloud + 42, cyCloud, 21, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.translate(-s.camX, 0);

      [530, 860, 1480, 2030, 2360, 2730].forEach((tx, idx) => {
        drawTree(ctx, tx, groundY, idx % 2 === 0 ? 1.05 : 0.9);
      });

      for (const sg of lvl.signs) {
        const sy = sg.y - (430 - groundY);
        ctx.fillStyle = "#593215";
        ctx.fillRect(sg.x - 3, sy - 34, 6, 34);
        ctx.fillStyle = "#965d2a";
        ctx.fillRect(sg.x - 44, sy - 52, 88, 22);
        ctx.strokeStyle = "#241307";
        ctx.lineWidth = 2;
        ctx.strokeRect(sg.x - 44, sy - 52, 88, 22);
        ctx.fillStyle = "#fff6df";
        ctx.font = "bold 10px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(sg.text, sg.x, sy - 38);
      }

      for (const npc of lvl.npcs) {
        const ny = npc.y - (430 - groundY);
        ctx.fillStyle = "#24344d";
        ctx.fillRect(npc.x - 7, ny - 14, 6, 14);
        ctx.fillRect(npc.x + 1, ny - 14, 6, 14);
        ctx.fillStyle = npc.shirtColor;
        ctx.fillRect(npc.x - 10, ny - 34, 20, 22);
        ctx.fillStyle = "#f2c29b";
        ctx.beginPath();
        ctx.arc(npc.x, ny - 42, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = npc.hairColor;
        ctx.beginPath();
        ctx.arc(npc.x, ny - 44, 8.5, Math.PI, 0);
        ctx.fill();

        if (Math.abs(s.px - npc.x) < 120) {
          ctx.fillStyle = "rgba(18, 14, 12, 0.92)";
          ctx.strokeStyle = "#d9b37c";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(npc.x - 125, ny - 82, 250, 26, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#fff4dc";
          ctx.font = "bold 10px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(npc.text, npc.x, ny - 65);
        }
      }

      for (const h of lvl.houses) {
        const adjustedHouse = { ...h, y: h.y - (430 - groundY) };
        drawWoodenHouse(ctx, adjustedHouse);
      }

      for (const plat of lvl.platforms) {
        const pyTop = plat.y === 430 ? groundY : plat.y - (430 - groundY);
        if (plat.isBridge) {
          ctx.fillStyle = "#7d461d";
          ctx.strokeStyle = "#1c0e05";
          ctx.lineWidth = 2;
          for (let bx = plat.x; bx < plat.x + plat.w; bx += 22) {
            ctx.fillRect(bx, pyTop, 18, 10);
            ctx.strokeRect(bx, pyTop, 18, 10);
          }
        } else if (plat.isStairs) {
          const steps = 6;
          const sw = plat.w / steps;
          const sh = plat.h / steps;
          for (let stp = 0; stp < steps; stp++) {
            const sx = plat.x + stp * sw;
            const sy = pyTop + plat.h - (stp + 1) * sh;
            ctx.fillStyle = "#6c7280";
            ctx.fillRect(sx, sy, sw + 1, plat.h - (sy - pyTop));
            ctx.fillStyle = "#9c5726";
            ctx.fillRect(sx, sy, sw + 1, 7);
            ctx.strokeStyle = "#17120e";
            ctx.lineWidth = 1.6;
            ctx.strokeRect(sx, sy, sw + 1, 7);
          }
        } else if (plat.oneWay) {
          ctx.fillStyle = "#47352c";
          ctx.strokeStyle = "#140e0b";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(plat.x, pyTop, plat.w, plat.h, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#3b6e24";
          ctx.fillRect(plat.x + 4, pyTop, plat.w - 8, 7);
        } else {
          ctx.fillStyle = "#2b272e";
          ctx.fillRect(plat.x, pyTop, plat.w, rectH - pyTop + 40);
          ctx.fillStyle = "#543319";
          ctx.fillRect(plat.x, pyTop + 8, plat.w, 10);
          ctx.fillStyle = "#3f7525";
          ctx.fillRect(plat.x, pyTop, plat.w, 9);

          for (let rx = plat.x + 45; rx < plat.x + plat.w; rx += 115) {
            ctx.fillStyle = "#3f3b45";
            ctx.strokeStyle = "#141117";
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.ellipse(rx, pyTop + 42, 16, 10, -0.1, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
      }

      for (const shItem of s.shardsList) {
        if (shItem.collected) continue;
        const sy = shItem.y - (430 - groundY);
        ctx.fillStyle = "#38e8ff";
        ctx.beginPath();
        ctx.moveTo(shItem.x, sy - 11);
        ctx.lineTo(shItem.x + 8, sy);
        ctx.lineTo(shItem.x, sy + 11);
        ctx.lineTo(shItem.x - 8, sy);
        ctx.closePath();
        ctx.fill();
      }

      for (const box of s.lootBoxes) {
        const by = box.y - (430 - groundY);
        ctx.fillStyle = box.opened ? "#5c534a" : "#b85d19";
        ctx.strokeStyle = "#1c1006";
        ctx.lineWidth = 2;
        ctx.fillRect(box.x, by, 34, 24);
        ctx.strokeRect(box.x, by, 34, 24);
        ctx.fillStyle = box.opened ? "#8a7f74" : "#f5c242";
        ctx.fillRect(box.x, by + 8, 34, 4);
        ctx.fillRect(box.x + 14, by + 6, 6, 8);
      }

      ctx.save();
      ctx.fillStyle = "#6c7585";
      ctx.strokeStyle = "#151a24";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(lvl.portalX, groundY - 46, 36, Math.PI, 0);
      ctx.lineTo(lvl.portalX + 36, groundY);
      ctx.lineTo(lvl.portalX - 36, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const portalGlow = ctx.createLinearGradient(lvl.portalX, groundY - 78, lvl.portalX, groundY);
      portalGlow.addColorStop(0, "#a5f3fc");
      portalGlow.addColorStop(0.5, "#22d3ee");
      portalGlow.addColorStop(1, "#0284c7");
      ctx.fillStyle = portalGlow;
      ctx.beginPath();
      ctx.arc(lvl.portalX, groundY - 46, 24, Math.PI, 0);
      ctx.lineTo(lvl.portalX + 24, groundY);
      ctx.lineTo(lvl.portalX - 24, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "#fef3c7";
      ctx.font = "bold 10px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("NEXT MAP →", lvl.portalX - 52, groundY - 34);

      for (const en of s.enemies) {
        if (!en.alive) continue;
        const ey = en.y - (430 - groundY);
        ctx.fillStyle =
          en.kind === "BOSS"
            ? "#265924"
            : en.kind === "GREEN_BRUTE"
            ? "#2e7d32"
            : en.kind === "NIGHT_STALKER"
            ? "#3f1d6e"
            : "#422026";
        ctx.strokeStyle = "#110a0c";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(en.x, ey, en.w, en.h, 8);
        ctx.fill();
        ctx.stroke();

        if (en.kind === "BOSS") {
          ctx.fillStyle = "#4d2b14";
          ctx.beginPath();
          ctx.moveTo(en.x + 12, ey);
          ctx.lineTo(en.x + 4, ey - 16);
          ctx.lineTo(en.x + 22, ey);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(en.x + en.w - 12, ey);
          ctx.lineTo(en.x + en.w - 4, ey - 16);
          ctx.lineTo(en.x + en.w - 22, ey);
          ctx.fill();
        }

        ctx.fillStyle = "#ff3b30";
        ctx.fillRect(en.x + en.w * 0.22, ey + en.h * 0.3, 6, 6);
        ctx.fillRect(en.x + en.w * 0.62, ey + en.h * 0.3, 6, 6);
      }

      ctx.fillStyle = "#67e8f9";
      for (const b of s.bolts) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      if (s.invulnTimer % 6 < 4) {
        if (customSpriteRef.current) {
          ctx.drawImage(customSpriteRef.current, s.px - 6, s.py - 4, s.pw + 12, s.ph + 4);
        } else {
          const legSwing = Math.sin(s.walkFrame) * 6;
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(s.px + 6 + legSwing * 0.4, s.py + 36, 8, 18);
          ctx.fillRect(s.px + 20 - legSwing * 0.4, s.py + 36, 8, 18);
          ctx.fillStyle = "#334155";
          ctx.fillRect(s.px + 5, s.py + 16, 24, 22);
          ctx.fillStyle = "#e2a679";
          ctx.beginPath();
          ctx.arc(s.px + 17, s.py + 10, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#2563eb";
          ctx.beginPath();
          ctx.moveTo(s.px + 5, s.py + 10);
          ctx.lineTo(s.px + 2, s.py - 2);
          ctx.lineTo(s.px + 13, s.py + 2);
          ctx.lineTo(s.px + 18, s.py - 5);
          ctx.lineTo(s.px + 24, s.py + 2);
          ctx.lineTo(s.px + 30, s.py - 1);
          ctx.lineTo(s.px + 27, s.py + 10);
          ctx.closePath();
          ctx.fill();

          const bladeAngle = s.swordTimer > 0 ? s.facing * -0.75 : s.facing * 0.25;
          ctx.save();
          ctx.translate(s.px + (s.facing === 1 ? s.pw - 2 : 2), s.py + 28);
          ctx.rotate(bladeAngle);
          ctx.strokeStyle = "#7dd3fc";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(s.facing * 26, -6);
          ctx.stroke();
          ctx.restore();
        }
      }

      ctx.restore();

      // Starting rocky cliff wall rendered on top-left
      drawRockyLeftWall(ctx, s.camX, groundY, rectH);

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

      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-col items-center gap-1.5 px-3 pt-2">
        <div className="pointer-events-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-400/30 bg-slate-950/85 px-3 py-1.5 text-xs shadow-xl backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-0.5" aria-label="Hearts">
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
              {"★".repeat(stars)}
              {"☆".repeat(Math.max(0, 3 - stars))}
            </span>

            <span className="text-slate-200 font-medium">
              Shards {shards}/3 | Boxes {boxesOpenedCount}/{currentLevel.lootBoxes.length} | {currentLevel.enemyLabel}{" "}
              {currentLevel.enemyCountLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowMapModal((v) => !v)}
              className="rounded-lg border border-amber-400/50 bg-slate-900 px-3 py-1 font-semibold text-amber-200 hover:bg-slate-800 active:scale-95"
            >
              Map
            </button>
            <button
              type="button"
              onClick={() => spriteInputRef.current?.click()}
              className="rounded-lg border border-cyan-400/40 bg-slate-900 px-3 py-1 font-semibold text-cyan-200 hover:bg-slate-800 active:scale-95"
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
          <div className="whitespace-pre-line rounded-xl border border-amber-400/50 bg-slate-950/90 px-4 py-1 text-center text-xs font-bold tracking-wide text-amber-200 shadow-lg">
            {bannerText}
          </div>
        )}

        {stateRef.current.interactPrompt && (
          <button
            type="button"
            onClick={handleInteract}
            className="pointer-events-auto rounded-full border border-amber-300/60 bg-slate-950/90 px-3.5 py-1 text-xs font-bold text-amber-200 shadow"
          >
            {stateRef.current.interactPrompt}
          </button>
        )}
      </div>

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

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-end justify-between p-4">
        <div className="pointer-events-auto flex items-center gap-3">
          <button
            type="button"
            onPointerDown={() => (stateRef.current.keys.left = true)}
            onPointerUp={() => (stateRef.current.keys.left = false)}
            onPointerLeave={() => (stateRef.current.keys.left = false)}
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/40 bg-slate-900/75 text-xl font-bold active:scale-95"
            aria-label="Move Left"
          >
            ◀
          </button>
          <button
            type="button"
            onPointerDown={() => (stateRef.current.keys.right = true)}
            onPointerUp={() => (stateRef.current.keys.right = false)}
            onPointerLeave={() => (stateRef.current.keys.right = false)}
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/40 bg-slate-900/75 text-xl font-bold active:scale-95"
            aria-label="Move Right"
          >
            ▶
          </button>
        </div>

        <div className="pointer-events-auto grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleUsePotion}
            className="rounded-2xl border border-cyan-400/40 bg-sky-900/70 px-4 py-3 text-xs font-bold text-sky-100 active:scale-95"
          >
            Potions
          </button>
          <button
            type="button"
            onClick={handleCastBolt}
            className="rounded-2xl border border-amber-400/50 bg-amber-900/70 px-4 py-3 text-xs font-bold text-amber-100 active:scale-95"
          >
            Bolt
          </button>
          <button
            type="button"
            onClick={handleSwordAttack}
            className="rounded-2xl border border-cyan-400/50 bg-slate-900/75 px-4 py-3 text-xs font-bold text-cyan-100 active:scale-95"
          >
            Sword
          </button>
          <button
            type="button"
            onClick={handleJump}
            className="rounded-2xl border border-cyan-400/40 bg-slate-900/75 px-4 py-3 text-xs font-bold text-slate-100 active:scale-95"
          >
            Jump
          </button>
        </div>
      </div>
    </div>
  );
}
```[cite: 5, 6]

Isko run karke dekho bhai — ab starting left rocky wall aur boulders clear dikhne chahiye. Agla kya badalna hai?
