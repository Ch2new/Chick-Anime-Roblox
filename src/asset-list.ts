/** Art shown on the asset page. Each name is a PNG in public/images/assets/ and its thumbs/ folder. */
export const assetGroups = {
  chickens: [
    { name: 'chicken-layer', label: 'ไก่ไข่ (Layer)' },
    { name: 'chicken-guard', label: 'ไก่ยาม (Guard)' },
    { name: 'chicken-bantam', label: 'ไก่แจ้ (Bantam)' },
    { name: 'chicken-support', label: 'ไก่ซัพพอร์ต (Support)' },
  ],
  threats: [
    { name: 'threat-snake', label: 'งู' },
    { name: 'threat-monitor-lizard', label: 'ตะกวด' },
    { name: 'threat-thief', label: 'โจร' },
    { name: 'threat-ghost', label: 'ผี' },
  ],
  hatching: [
    { name: 'egg-common', label: 'ไข่ทั่วไป' },
    { name: 'egg-rare', label: 'ไข่หายาก' },
    { name: 'incubator', label: 'เครื่องฟัก (Incubator)' },
  ],
  items: [
    { name: 'item-chicken-feed', label: 'อาหารไก่' },
    { name: 'item-seed-bag', label: 'เมล็ดพันธุ์' },
    { name: 'item-vegetable', label: 'ผักที่เก็บเกี่ยวแล้ว' },
    { name: 'item-stick', label: 'ไม้ป้องกันฟาร์ม' },
    { name: 'item-coin', label: 'เงินในเกม' },
  ],
  weather: [
    { name: 'weather-sunny', label: 'แดดออก' },
    { name: 'weather-rain', label: 'ฝนตก' },
    { name: 'weather-storm', label: 'พายุ' },
    { name: 'weather-night', label: 'กลางคืน' },
  ],
  areas: [
    { name: 'area-house', label: 'บ้าน (House)' },
    { name: 'area-chicken-coop', label: 'เล้าไก่ (Chicken Farm)' },
    { name: 'area-hatchery', label: 'โรงฟัก (Hatchery)' },
    { name: 'area-shop', label: 'ร้านค้า (Shop)' },
  ],
}

export type AssetGroup = keyof typeof assetGroups
