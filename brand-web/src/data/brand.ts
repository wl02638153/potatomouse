/** 內容皆整理自「2027 鼠泥寶寶畫博」；公開前請品牌方確認。 */

export interface Collab {
  id: string
  partner: string
  kind: string
  page: number
  image?: { src: string; alt: string; w: number; h: number }
}

export const collabs: Collab[] = [
  { id: 'line', partner: 'LINE 購物', kind: '貼圖', page: 8, image: { src: '/images/collab/line-stickers.webp', alt: 'LINE 購物 × 鼠泥寶寶貼圖，圓滾滾的鼠泥有各種表情與動作', w: 713, h: 800 } },
  { id: 'toyselect', partner: 'Toyselec 拓伊', kind: '3C 周邊', page: 8, image: { src: '/images/collab/toyselect-phone-cases.webp', alt: '拓伊 Toyselect × 鼠泥寶寶手機殼與耳機收納', w: 533, h: 800 } },
  { id: 'honhui', partner: '宏匯廣場', kind: '滿額禮', page: 9, image: { src: '/images/collab/honhui-fan.webp', alt: '宏匯廣場 × 鼠泥寶寶造型扇', w: 720, h: 505 } },
  { id: 'hayaichi', partner: '林市製衣', kind: '服飾', page: 9, image: { src: '/images/collab/hayaichi-apparel.webp', alt: '林市製衣 × 鼠泥寶寶刺繡上衣', w: 800, h: 533 } },
  { id: 'smile', partner: 'Smile 韓式拍貼 中山店', kind: '店面主視覺、拍貼框', page: 10, image: { src: '/images/collab/smile-storefront.webp', alt: 'Smile 韓式拍貼中山店鼠泥寶寶店面主視覺', w: 533, h: 711 } },
  { id: 'rain', partner: '雨之情', kind: '自動傘', page: 10, image: { src: '/images/collab/rain-umbrella.webp', alt: '雨之情 × 鼠泥寶寶自動傘', w: 600, h: 600 } },
]

/** 其他於品牌經歷頁列出、但簡報未附圖的合作（僅列名稱）。 */
export const otherCollabs = ['UNICORN（3C 周邊）', 'SNAPPP 拍貼機', 'MORESHOT 拍貼（拍貼框）', 'LINORY（銀飾）']

export const timeline = [
  { year: '2021', items: ['鼠泥寶寶品牌創立', '玩美相機動態貼圖比賽｜第一名', '開發 20 多種鼠泥寶寶造型立體公仔'], photo: { src: '/images/story/figure-3d.webp', alt: '鼠泥寶寶立體公仔，粉黃漸層色彩帶著小翅膀', w: 640, h: 640 } },
  { year: '2023', items: ['鼠泥寶寶首次公仔個展', '參與 2 場大型展覽（例：台北世貿文具展）', '新莊「宏匯廣場」滿額禮｜授權合作', '「UNICORN」3C 周邊｜授權合作'], photo: { src: '/images/story/solo-exhibition.webp', alt: '鼠泥寶寶首次公仔個展的店面櫥窗', w: 600, h: 800 } },
  { year: '2024', items: ['參與 3 場大型展覽（例：台北插畫博覽會、台灣文博會、首爾插畫博覽會 SIFV18）', '「雨之情」雨具｜授權合作', '「林市製衣」服飾｜授權合作', '「SNAPPP 拍貼機」｜授權合作'], photo: { src: '/images/collab/hayaichi-apparel.webp', alt: '穿著鼠泥寶寶刺繡上衣的情侶', w: 800, h: 533 } },
  { year: '2025', items: ['參與 4 場大型展覽（例：台中插畫博覽會、台灣文博會…等）', '「LINE 購物」貼圖｜授權合作', '「SMILE 拍貼」店面主視覺、拍貼框｜授權合作', '「MORESHOT 拍貼」拍貼框｜授權合作'], photo: { src: '/images/story/expo-crowd.webp', alt: '展覽現場擠滿參觀民眾的鼠泥寶寶展位', w: 640, h: 480 } },
  { year: '2026', items: ['參與 3 場大型展覽（例：台中插畫博覽會、台灣文博會…等）', '「Toyselec 拓伊」3C 周邊｜授權合作', '「LINORY」銀飾｜授權合作', '持續創作中'], photo: null },
]

export const pillars = [
  { title: '藝術性', text: '以圓潤童趣的倉鼠角色、柔和配色與療癒系插畫風格，建立鮮明且具辨識度的視覺語言，傳遞溫暖陪伴的創作理念。' },
  { title: '原創力', text: '結合日常生活及趣味元素，持續發展不同主題的插畫與商品設計，展現角色故事性、創意多樣性及長期發展潛力。' },
  { title: '品牌發展', text: '透過社群經營、實體展覽及系列商品開發，建立消費者情感連結，並積極拓展品牌聯名、圖像授權及商業合作機會。' },
  { title: '圖像應用', text: '將原創角色延伸應用於絨毛娃娃、髮飾、服飾及生活雜貨，結合圖像特色、材質與實用功能。' },
]

/** 首頁用的四條短句（全文見品牌故事頁 pillars）。 */
export const pillarsShort = [
  { title: '藝術性', text: '圓潤童趣、柔和配色的療癒插畫風格。' },
  { title: '原創力', text: '結合日常與趣味，持續發展不同主題的插畫與商品。' },
  { title: '品牌發展', text: '社群、展覽與系列商品，拓展聯名與授權合作。' },
  { title: '圖像應用', text: '延伸到絨毛娃娃、髮飾、服飾與生活雜貨。' },
]

/** 色票取樣自簡報（天空藍條紋底、咖啡色線稿、奶油色、腮紅粉）。 */
export const palette = [
  { name: '天空藍', hex: '#B9D9EF', note: '簡報主背景條紋' },
  { name: '鼠泥咖啡', hex: '#6B4535', note: '線稿與標題字' },
  { name: '奶油', hex: '#FFF6E0', note: '角色身體與內頁底色' },
  { name: '腮紅粉', hex: '#F7B6C8', note: '臉頰與小熊娃娃' },
  { name: '幸運草綠', hex: '#9BD08A', note: '四葉草配件' },
]

export const characterPoses = [
  { src: '/images/characters/sleepy.webp', alt: '戴著藍色睡帽、托著臉頰的鼠泥寶寶，腳邊有一隻粉紅小熊娃娃', w: 574, h: 471, caption: '晚安睡帽' },
  { src: '/images/characters/clover.webp', alt: '抱著四葉草的鼠泥寶寶，周圍有小小的四葉草', w: 512, h: 417, caption: '幸運四葉草' },
  { src: '/images/characters/climbing.webp', alt: '鼠泥寶寶騎在棕色小人身上，頭頂著大大的四葉草', w: 495, h: 583, caption: '一起出發' },
  { src: '/images/characters/face-clover.webp', alt: '鼠泥寶寶的圓圓大臉特寫，抱著一片四葉草', w: 316, h: 260, caption: '圓圓大臉' },
]
