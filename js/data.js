'use strict';

// ===== Rarity Constants =====
const RARITY = { COMMON: 0, UNCOMMON: 1, RARE: 2, EPIC: 3, LEGENDARY: 4, MYTHIC: 5 };
const RARITY_NAMES = ['普通', '罕见', '稀有', '史诗', '传说', '神话'];
const RARITY_COLORS = ['#9e9e9e', '#4caf50', '#2196f3', '#9c27b0', '#ff9800', '#f44336'];

// ===== Fish Data =====
// bodyType options: standard, fancy, shark, ray, eel, sunfish, seahorse, whale, narwhal, squid, turtle, dragon, hammerhead, lionfish
const FISH_DATA = [
    // ── COMMON ──────────────────────────────────────────────
    {
        id: 'clownfish', name: '小丑鱼', englishName: 'Clownfish',
        rarity: 0, cost: 50, energyPerClick: 1, energyPerSecond: 0.05,
        description: '活泼可爱的珊瑚礁居民，橙白条纹格外醒目，能与海葵和平共处。',
        visual: { bodyType: 'standard', bodyColor: '#FF6035', finColor: '#FF8C42', tailColor: '#E84000',
            markingColor: '#FFFFFF', pattern: 'stripes', size: 0.7, glowColor: null },
        movement: { speed: 1.2, turnRate: 0.04, wobbleSpeed: 0.15, changeInterval: 120 }
    },
    {
        id: 'guppy', name: '孔雀鱼', englishName: 'Guppy',
        rarity: 0, cost: 150, energyPerClick: 2, energyPerSecond: 0.1,
        description: '色彩缤纷的小型鱼，雄鱼尾鳍如孔雀开屏般华丽，每一条都独一无二。',
        visual: { bodyType: 'fancy', bodyColor: '#29B6F6', finColor: '#E040FB', tailColor: '#AB47BC',
            markingColor: '#FDD835', pattern: 'gradient', size: 0.5, glowColor: null },
        movement: { speed: 1.6, turnRate: 0.06, wobbleSpeed: 0.18, changeInterval: 80 }
    },
    {
        id: 'goldfish', name: '金鱼', englishName: 'Goldfish',
        rarity: 0, cost: 300, energyPerClick: 3, energyPerSecond: 0.2,
        description: '华夏传统观赏鱼，金橙色身体在水中如黄金般闪耀，寓意财富与好运。',
        visual: { bodyType: 'fancy', bodyColor: '#FFB300', finColor: '#FF8F00', tailColor: '#FF6F00',
            markingColor: '#FFF8E1', pattern: 'plain', size: 0.85, glowColor: 'rgba(255,179,0,0.2)' },
        movement: { speed: 0.8, turnRate: 0.03, wobbleSpeed: 0.1, changeInterval: 200 }
    },
    {
        id: 'betta', name: '斗鱼', englishName: 'Betta Fish',
        rarity: 0, cost: 600, energyPerClick: 4, energyPerSecond: 0.3,
        description: '又称暹罗斗鱼，鳍如丝绸般飘逸，蓝紫色彩极为艳丽，性情高傲而独特。',
        visual: { bodyType: 'fancy', bodyColor: '#3F51B5', finColor: '#E91E63', tailColor: '#9C27B0',
            markingColor: '#00BCD4', pattern: 'gradient', size: 0.75, glowColor: 'rgba(156,39,176,0.25)' },
        movement: { speed: 1.0, turnRate: 0.05, wobbleSpeed: 0.08, changeInterval: 180 }
    },
    {
        id: 'neontetra', name: '霓虹灯鱼', englishName: 'Neon Tetra',
        rarity: 0, cost: 1200, energyPerClick: 5, energyPerSecond: 0.5,
        description: '透明身体中一道蓝红荧光条纹如霓虹灯般璀璨夺目，成群游动时美不胜收。',
        visual: { bodyType: 'standard', bodyColor: '#B0BEC5', finColor: '#90A4AE', tailColor: '#78909C',
            markingColor: '#E53935', neonColor: '#1E88E5', pattern: 'neon', size: 0.45, glowColor: 'rgba(30,136,229,0.4)' },
        movement: { speed: 1.8, turnRate: 0.07, wobbleSpeed: 0.2, changeInterval: 60 }
    },

    // ── UNCOMMON ─────────────────────────────────────────────
    {
        id: 'bluetang', name: '蓝唐鱼', englishName: 'Blue Tang',
        rarity: 1, cost: 5000, energyPerClick: 15, energyPerSecond: 1.5,
        description: '皇家蓝色的扁平身体，以优雅的姿态穿梭于珊瑚礁间，因某电影而家喻户晓。',
        visual: { bodyType: 'standard', bodyColor: '#1565C0', finColor: '#FDD835', tailColor: '#F9A825',
            markingColor: '#000000', pattern: 'plain', size: 0.9, glowColor: 'rgba(21,101,192,0.3)' },
        movement: { speed: 1.4, turnRate: 0.05, wobbleSpeed: 0.12, changeInterval: 150 }
    },
    {
        id: 'angelfish', name: '神仙鱼', englishName: 'Angelfish',
        rarity: 1, cost: 15000, energyPerClick: 25, energyPerSecond: 2.5,
        description: '三角形身体配上细长背腹鳍，如天使般在水中飘动，是淡水水族箱的明星。',
        visual: { bodyType: 'fancy', bodyColor: '#78909C', finColor: '#546E7A', tailColor: '#455A64',
            markingColor: '#212121', pattern: 'stripes', size: 1.0, glowColor: null },
        movement: { speed: 1.0, turnRate: 0.04, wobbleSpeed: 0.09, changeInterval: 160 }
    },
    {
        id: 'koi', name: '锦鲤', englishName: 'Koi',
        rarity: 1, cost: 40000, energyPerClick: 40, energyPerSecond: 4,
        description: '寓意吉祥如意，橙白相间的花纹如锦缎般华美，是东方文化中好运的象征。',
        visual: { bodyType: 'standard', bodyColor: '#FF7043', finColor: '#FF8A65', tailColor: '#E64A19',
            markingColor: '#FFFFFF', pattern: 'spots', size: 1.2, glowColor: 'rgba(255,112,67,0.25)' },
        movement: { speed: 0.9, turnRate: 0.03, wobbleSpeed: 0.1, changeInterval: 200 }
    },
    {
        id: 'butterflyfish', name: '蝴蝶鱼', englishName: 'Butterflyfish',
        rarity: 1, cost: 100000, energyPerClick: 60, energyPerSecond: 6,
        description: '明黄色身体配上黑色条纹，如蝴蝶翩翩于珊瑚礁之间，色彩对比鲜明夺目。',
        visual: { bodyType: 'standard', bodyColor: '#FDD835', finColor: '#F9A825', tailColor: '#F57F17',
            markingColor: '#212121', pattern: 'butterfly', size: 0.85, glowColor: 'rgba(253,216,53,0.3)' },
        movement: { speed: 1.2, turnRate: 0.05, wobbleSpeed: 0.12, changeInterval: 130 }
    },
    {
        id: 'seahorse', name: '海马', englishName: 'Seahorse',
        rarity: 1, cost: 250000, energyPerClick: 80, energyPerSecond: 8,
        description: '唯一由雄性负责育儿的鱼类，直立游动如骑士，用尾巴缠绕珊瑚静憩。',
        visual: { bodyType: 'seahorse', bodyColor: '#FF8F00', finColor: '#FFB300', tailColor: '#E65100',
            markingColor: '#FFF3E0', pattern: 'plain', size: 0.9, glowColor: 'rgba(255,143,0,0.2)' },
        movement: { speed: 0.5, turnRate: 0.02, wobbleSpeed: 0.15, changeInterval: 250 }
    },

    // ── RARE ─────────────────────────────────────────────────
    {
        id: 'lionfish', name: '狮子鱼', englishName: 'Lionfish',
        rarity: 2, cost: 800000, energyPerClick: 200, energyPerSecond: 20,
        description: '红白相间身体配上如皇冠般展开的毒刺，是珊瑚礁中最华美的猎手，美丽而危险。',
        visual: { bodyType: 'lionfish', bodyColor: '#C62828', finColor: '#FFCDD2', tailColor: '#B71C1C',
            markingColor: '#FFFFFF', pattern: 'stripes', size: 1.1, glowColor: 'rgba(198,40,40,0.3)' },
        movement: { speed: 0.7, turnRate: 0.03, wobbleSpeed: 0.07, changeInterval: 300 }
    },
    {
        id: 'morayeel', name: '海鳗', englishName: 'Moray Eel',
        rarity: 2, cost: 2500000, energyPerClick: 350, energyPerSecond: 35,
        description: '细长蜿蜒的身体穿梭于礁石缝隙，绿色斑纹充满迷幻感，是礁石间的隐秘猎手。',
        visual: { bodyType: 'eel', bodyColor: '#558B2F', finColor: '#33691E', tailColor: '#1B5E20',
            markingColor: '#8BC34A', pattern: 'spots', size: 1.4, glowColor: null },
        movement: { speed: 1.3, turnRate: 0.04, wobbleSpeed: 0.1, changeInterval: 120 }
    },
    {
        id: 'sailfish', name: '旗鱼', englishName: 'Sailfish',
        rarity: 2, cost: 8000000, energyPerClick: 500, energyPerSecond: 50,
        description: '海中速度最快的鱼类之一，蓝色身体和高耸的背鳍如旗帜展开，矫健无比。',
        visual: { bodyType: 'shark', bodyColor: '#1565C0', finColor: '#0D47A1', tailColor: '#1A237E',
            markingColor: '#64B5F6', pattern: 'gradient', size: 1.5, glowColor: 'rgba(21,101,192,0.3)' },
        movement: { speed: 2.5, turnRate: 0.06, wobbleSpeed: 0.14, changeInterval: 80 }
    },
    {
        id: 'anglerfish', name: '灯笼鱼', englishName: 'Deep Sea Anglerfish',
        rarity: 2, cost: 25000000, energyPerClick: 700, energyPerSecond: 70,
        description: '深海中用额头生物发光灯笼诱捕猎物，充满神秘的深渊魅力，令人着迷。',
        visual: { bodyType: 'standard', bodyColor: '#1A237E', finColor: '#311B92', tailColor: '#0D1B8E',
            markingColor: '#00E5FF', pattern: 'glow', size: 1.0, glowColor: 'rgba(0,229,255,0.5)' },
        movement: { speed: 0.6, turnRate: 0.02, wobbleSpeed: 0.06, changeInterval: 350 }
    },
    {
        id: 'sunfish', name: '翻车鱼', englishName: 'Ocean Sunfish',
        rarity: 2, cost: 80000000, energyPerClick: 1000, energyPerSecond: 100,
        description: '世界最重的硬骨鱼，巨大的圆盘形身体悠然漂浮于海面，如漂浮的活化石。',
        visual: { bodyType: 'sunfish', bodyColor: '#78909C', finColor: '#546E7A', tailColor: '#607D8B',
            markingColor: '#CFD8DC', pattern: 'plain', size: 1.6, glowColor: null },
        movement: { speed: 0.5, turnRate: 0.02, wobbleSpeed: 0.05, changeInterval: 400 }
    },

    // ── EPIC ─────────────────────────────────────────────────
    {
        id: 'mantaray', name: '蝠鲼', englishName: 'Manta Ray',
        rarity: 3, cost: 300000000, energyPerClick: 3000, energyPerSecond: 300,
        description: '巨大的翅膀如同海中的鹰隼，优雅地滑翔于深蓝之中，展翼可达7米，令人叹为观止。',
        visual: { bodyType: 'ray', bodyColor: '#1A1A2E', finColor: '#16213E', tailColor: '#0F3460',
            markingColor: '#FFFFFF', pattern: 'plain', size: 2.2, glowColor: 'rgba(60,100,200,0.2)' },
        movement: { speed: 1.0, turnRate: 0.025, wobbleSpeed: 0.06, changeInterval: 300 }
    },
    {
        id: 'blueshark', name: '大青鲨', englishName: 'Blue Shark',
        rarity: 3, cost: 1000000000, energyPerClick: 5000, energyPerSecond: 500,
        description: '深蓝色的流线型身体，大洋中最优雅的掠食者，速度与美感的完美结合。',
        visual: { bodyType: 'shark', bodyColor: '#1E3A5F', finColor: '#16294A', tailColor: '#0F1E35',
            markingColor: '#E3F2FD', pattern: 'plain', size: 1.9, glowColor: 'rgba(30,58,95,0.35)' },
        movement: { speed: 2.0, turnRate: 0.04, wobbleSpeed: 0.1, changeInterval: 100 }
    },
    {
        id: 'hammerhead', name: '锤头鲨', englishName: 'Hammerhead Shark',
        rarity: 3, cost: 3500000000, energyPerClick: 8000, energyPerSecond: 800,
        description: '独特的T形头部赋予超广角立体视觉，是进化的奇迹与力量的完美象征。',
        visual: { bodyType: 'hammerhead', bodyColor: '#455A64', finColor: '#37474F', tailColor: '#263238',
            markingColor: '#B0BEC5', pattern: 'plain', size: 1.9, glowColor: null },
        movement: { speed: 1.8, turnRate: 0.035, wobbleSpeed: 0.09, changeInterval: 120 }
    },
    {
        id: 'narwhal', name: '独角鲸', englishName: 'Narwhal',
        rarity: 3, cost: 12000000000, energyPerClick: 12000, energyPerSecond: 1200,
        description: '北极的神秘独角兽，长达3米的螺旋长牙是自然界中最神奇的存在，充满魔幻色彩。',
        visual: { bodyType: 'narwhal', bodyColor: '#D7E3F0', finColor: '#B0C4DE', tailColor: '#9FB5D0',
            markingColor: '#6B8CAE', pattern: 'spots', size: 1.8, glowColor: 'rgba(180,210,255,0.3)' },
        movement: { speed: 1.2, turnRate: 0.03, wobbleSpeed: 0.08, changeInterval: 180 }
    },
    {
        id: 'spermwhale', name: '抹香鲸', englishName: 'Sperm Whale',
        rarity: 3, cost: 50000000000, energyPerClick: 20000, energyPerSecond: 2000,
        description: '世界上最大的有牙齿的动物，方头巨体蕴含无穷力量，能潜入3000米深渊。',
        visual: { bodyType: 'whale', bodyColor: '#2C3E50', finColor: '#1A2530', tailColor: '#1A2530',
            markingColor: '#7F8C8D', pattern: 'plain', size: 2.4, glowColor: null },
        movement: { speed: 0.9, turnRate: 0.02, wobbleSpeed: 0.06, changeInterval: 280 }
    },

    // ── LEGENDARY ────────────────────────────────────────────
    {
        id: 'greatwhite', name: '大白鲨', englishName: 'Great White Shark',
        rarity: 4, cost: 200000000000, energyPerClick: 60000, energyPerSecond: 6000,
        description: '海洋之王，白色腹部与深灰色背部完美融入深海，是数百万年进化的巅峰之作。',
        visual: { bodyType: 'shark', bodyColor: '#546E7A', finColor: '#455A64', tailColor: '#37474F',
            markingColor: '#F5F5F5', pattern: 'plain', size: 2.4, glowColor: 'rgba(84,110,122,0.4)' },
        movement: { speed: 2.2, turnRate: 0.04, wobbleSpeed: 0.1, changeInterval: 100 }
    },
    {
        id: 'orca', name: '虎鲸', englishName: 'Orca',
        rarity: 4, cost: 800000000000, energyPerClick: 100000, energyPerSecond: 10000,
        description: '黑白相间的配色如精心裁制的礼服，集智慧与力量于一身的真正海洋霸主。',
        visual: { bodyType: 'whale', bodyColor: '#1A1A1A', finColor: '#000000', tailColor: '#0D0D0D',
            markingColor: '#FFFFFF', pattern: 'orca', size: 2.3, glowColor: 'rgba(255,255,255,0.08)' },
        movement: { speed: 2.0, turnRate: 0.035, wobbleSpeed: 0.09, changeInterval: 120 }
    },
    {
        id: 'humpback', name: '座头鲸', englishName: 'Humpback Whale',
        rarity: 4, cost: 3000000000000, energyPerClick: 180000, energyPerSecond: 18000,
        description: '会唱歌的海洋诗人，优美歌声传遍数千海里，长鳍如翅膀般托起庞大的身躯。',
        visual: { bodyType: 'whale', bodyColor: '#1A237E', finColor: '#0D47A1', tailColor: '#1565C0',
            markingColor: '#BBDEFB', pattern: 'plain', size: 2.6, glowColor: 'rgba(26,35,126,0.35)' },
        movement: { speed: 0.8, turnRate: 0.02, wobbleSpeed: 0.06, changeInterval: 300 }
    },
    {
        id: 'giantsquid', name: '大王乌贼', englishName: 'Giant Squid',
        rarity: 4, cost: 12000000000000, energyPerClick: 300000, energyPerSecond: 30000,
        description: '神秘的深海巨人，拥有动物界最大的眼睛，曾是水手传说中的海怪原型。',
        visual: { bodyType: 'squid', bodyColor: '#880E4F', finColor: '#AD1457', tailColor: '#C2185B',
            markingColor: '#F8BBD0', pattern: 'gradient', size: 2.1, glowColor: 'rgba(136,14,79,0.4)' },
        movement: { speed: 1.2, turnRate: 0.04, wobbleSpeed: 0.1, changeInterval: 150 }
    },
    {
        id: 'coelacanth', name: '腔棘鱼', englishName: 'Coelacanth',
        rarity: 4, cost: 50000000000000, energyPerClick: 500000, energyPerSecond: 50000,
        description: '曾被认为已灭绝的活化石，4亿年前就已存在，蓝色鳞片在深海中熠熠生辉。',
        visual: { bodyType: 'standard', bodyColor: '#1A237E', finColor: '#283593', tailColor: '#3949AB',
            markingColor: '#9FA8DA', pattern: 'spots', size: 1.6, glowColor: 'rgba(26,35,126,0.5)' },
        movement: { speed: 0.7, turnRate: 0.025, wobbleSpeed: 0.07, changeInterval: 280 }
    },

    // ── MYTHIC ───────────────────────────────────────────────
    {
        id: 'bluewhale', name: '蓝鲸', englishName: 'Blue Whale',
        rarity: 5, cost: 200000000000000, energyPerClick: 1500000, energyPerSecond: 150000,
        description: '地球上有史以来体型最大的动物，心脏大如小汽车，喷出的水柱高达9米。',
        visual: { bodyType: 'whale', bodyColor: '#1565C0', finColor: '#0D47A1', tailColor: '#1A237E',
            markingColor: '#90CAF9', pattern: 'gradient', size: 3.2, glowColor: 'rgba(21,101,192,0.4)' },
        movement: { speed: 0.7, turnRate: 0.015, wobbleSpeed: 0.05, changeInterval: 400 }
    },
    {
        id: 'megalodon', name: '巨齿鲨', englishName: 'Megalodon',
        rarity: 5, cost: 1000000000000000, energyPerClick: 3000000, energyPerSecond: 300000,
        description: '史前最强大的海洋掠食者，牙齿如匕首般巨大，体长超过20米，统治了海洋数百万年。',
        visual: { bodyType: 'shark', bodyColor: '#3D3D3D', finColor: '#2A2A2A', tailColor: '#1A1A1A',
            markingColor: '#BDBDBD', pattern: 'plain', size: 2.9, glowColor: 'rgba(80,80,80,0.4)' },
        movement: { speed: 2.5, turnRate: 0.035, wobbleSpeed: 0.1, changeInterval: 90 }
    },
    {
        id: 'oarfish', name: '皇带鱼', englishName: 'Oarfish',
        rarity: 5, cost: 5000000000000000, energyPerClick: 6000000, energyPerSecond: 600000,
        description: '世界上最长的硬骨鱼，银色身体如丝带在水中蜿蜒，传说中的"地震鱼"，神秘而美丽。',
        visual: { bodyType: 'eel', bodyColor: '#ECEFF1', finColor: '#EF5350', tailColor: '#CFD8DC',
            markingColor: '#EF5350', pattern: 'gradient', size: 2.6, glowColor: 'rgba(220,240,255,0.5)' },
        movement: { speed: 1.0, turnRate: 0.03, wobbleSpeed: 0.08, changeInterval: 200 }
    },
    {
        id: 'seaturtleancient', name: '上古灵龟', englishName: 'Ancient Sea Turtle',
        rarity: 5, cost: 25000000000000000, energyPerClick: 12000000, energyPerSecond: 1200000,
        description: '亿万年的岁月赋予它无尽智慧，翡翠色龟甲上刻满上古印记，见证了海洋的沧桑变迁。',
        visual: { bodyType: 'turtle', bodyColor: '#2E7D32', finColor: '#1B5E20', tailColor: '#1A3A20',
            markingColor: '#A5D6A7', pattern: 'shell', size: 2.1, glowColor: 'rgba(46,125,50,0.5)' },
        movement: { speed: 0.6, turnRate: 0.02, wobbleSpeed: 0.06, changeInterval: 350 }
    },
    {
        id: 'dragonking', name: '龙王', englishName: 'Dragon King',
        rarity: 5, cost: 100000000000000000, energyPerClick: 30000000, energyPerSecond: 3000000,
        description: '传说中统治四海的神龙之王，金色鳞片如日光耀眼，一身帝王之气震慑整片海洋。',
        visual: { bodyType: 'dragon', bodyColor: '#F9A825', finColor: '#F57F17', tailColor: '#E65100',
            markingColor: '#FFF9C4', pattern: 'gradient', size: 3.0, glowColor: 'rgba(249,168,37,0.6)' },
        movement: { speed: 1.5, turnRate: 0.03, wobbleSpeed: 0.08, changeInterval: 150 }
    },
];

// ===== Item Data =====
const ITEM_DATA = [
    {
        id: 'energy_storm', name: '能量风暴', icon: '⚡',
        description: '召唤能量风暴！点击能量获得3倍加成，持续30秒',
        rarity: 0, effect: { type: 'click_multi', multiplier: 3, duration: 30 }, dropWeight: 30
    },
    {
        id: 'golden_tide', name: '黄金潮汐', icon: '🌊',
        description: '黄金潮汐涌来，自动获取能量速度提升5倍，持续60秒',
        rarity: 0, effect: { type: 'passive_multi', multiplier: 5, duration: 60 }, dropWeight: 25
    },
    {
        id: 'sea_blessing', name: '海神祝福', icon: '🔱',
        description: '获得海神祝福，所有能量获取提升4倍，持续45秒',
        rarity: 1, effect: { type: 'all_multi', multiplier: 4, duration: 45 }, dropWeight: 15
    },
    {
        id: 'deep_treasure', name: '深海宝藏', icon: '💰',
        description: '发现深海宝藏！一次性获得大量能量',
        rarity: 1, effect: { type: 'instant_energy', multiplier: 300, duration: 0 }, dropWeight: 20
    },
    {
        id: 'fish_frenzy', name: '鱼群狂欢', icon: '🐟',
        description: '鱼群狂欢！所有鱼类额外能量加成提升10倍，持续30秒',
        rarity: 2, effect: { type: 'fish_multi', multiplier: 10, duration: 30 }, dropWeight: 10
    },
    {
        id: 'time_crystal', name: '时间水晶', icon: '🔮',
        description: '时间水晶爆裂！能量流速加快，所有获取提升8倍，持续20秒',
        rarity: 2, effect: { type: 'all_multi', multiplier: 8, duration: 20 }, dropWeight: 7
    },
    {
        id: 'legendary_pearl', name: '传说珍珠', icon: '⚪',
        description: '传说中的深海珍珠，蕴含巨大能量，立即获得超大量能量',
        rarity: 3, effect: { type: 'instant_energy', multiplier: 3000, duration: 0 }, dropWeight: 4
    },
    {
        id: 'poseidon_trident', name: '波塞冬三叉戟', icon: '🔱',
        description: '海神的三叉戟降临！点击能量获得20倍加成，持续15秒',
        rarity: 3, effect: { type: 'click_multi', multiplier: 20, duration: 15 }, dropWeight: 2
    },
];

// ===== Achievement Data =====
const ACHIEVE_DATA = [
    { id: 'first_fish', name: '初入海洋', icon: '🐠', desc: '解锁第一条鱼', condition: { type: 'fish_count', value: 1 } },
    { id: 'fish_5', name: '小型水族', icon: '🐡', desc: '解锁5条鱼', condition: { type: 'fish_count', value: 5 } },
    { id: 'fish_10', name: '水族收藏家', icon: '🐙', desc: '解锁10条鱼', condition: { type: 'fish_count', value: 10 } },
    { id: 'fish_20', name: '海洋博物馆', icon: '🦈', desc: '解锁20条鱼', condition: { type: 'fish_count', value: 20 } },
    { id: 'fish_30', name: '深海传说', icon: '🐉', desc: '解锁全部30条鱼', condition: { type: 'fish_count', value: 30 } },
    { id: 'click_10', name: '初级点击手', icon: '👆', desc: '点击能量石10次', condition: { type: 'click_count', value: 10 } },
    { id: 'click_100', name: '点击达人', icon: '✊', desc: '点击能量石100次', condition: { type: 'click_count', value: 100 } },
    { id: 'click_1000', name: '疯狂点击', icon: '🔥', desc: '点击能量石1000次', condition: { type: 'click_count', value: 1000 } },
    { id: 'energy_1k', name: '能量新手', icon: '⚡', desc: '累计获得1,000能量', condition: { type: 'total_energy', value: 1000 } },
    { id: 'energy_1m', name: '能量大师', icon: '💎', desc: '累计获得1,000,000能量', condition: { type: 'total_energy', value: 1000000 } },
    { id: 'energy_1b', name: '能量之神', icon: '🌟', desc: '累计获得10亿能量', condition: { type: 'total_energy', value: 1000000000 } },
    { id: 'unlock_rare', name: '稀有收藏', icon: '💙', desc: '解锁一条稀有鱼类', condition: { type: 'rarity_unlock', value: 2 } },
    { id: 'unlock_epic', name: '史诗成就', icon: '💜', desc: '解锁一条史诗鱼类', condition: { type: 'rarity_unlock', value: 3 } },
    { id: 'unlock_legendary', name: '传说级别', icon: '🧡', desc: '解锁一条传说鱼类', condition: { type: 'rarity_unlock', value: 4 } },
    { id: 'unlock_mythic', name: '神话之境', icon: '❤️', desc: '解锁一条神话鱼类', condition: { type: 'rarity_unlock', value: 5 } },
    { id: 'event_first', name: '奇遇者', icon: '🎉', desc: '第一次触发特殊事件', condition: { type: 'event_count', value: 1 } },
    { id: 'item_collect', name: '道具收藏家', icon: '🎁', desc: '收集5个道具', condition: { type: 'item_count', value: 5 } },
];

// ===== Utility Functions =====
function formatNum(n) {
    if (n < 1e3) return Math.floor(n).toString();
    if (n < 1e6) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
    if (n < 1e9) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
    if (n < 1e12) return (n / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
    if (n < 1e15) return (n / 1e12).toFixed(1).replace(/\.0$/, '') + 'T';
    if (n < 1e18) return (n / 1e15).toFixed(1).replace(/\.0$/, '') + 'Q';
    return n.toExponential(2);
}

function lightenColor(hex, amt) {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.min(255, (num >> 16) + amt);
    const g = Math.min(255, ((num >> 8) & 0xFF) + amt);
    const b = Math.min(255, (num & 0xFF) + amt);
    return `rgb(${r},${g},${b})`;
}

function darkenColor(hex, amt) {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.max(0, (num >> 16) - amt);
    const g = Math.max(0, ((num >> 8) & 0xFF) - amt);
    const b = Math.max(0, (num & 0xFF) - amt);
    return `rgb(${r},${g},${b})`;
}

function hexToRgba(hex, a) {
    const num = parseInt(hex.replace('#', ''), 16);
    return `rgba(${(num >> 16) & 0xFF},${(num >> 8) & 0xFF},${num & 0xFF},${a})`;
}
