/**
 * Every interface string the site shows or announces. Page content lives in
 * content/; the game name and document label live in site.config.ts.
 */
import type { Status } from './content'

export const t = {
  /** Thai month names with Gregorian years. */
  dateLocale: 'th-TH-u-ca-gregory',
  skipLink: 'ข้ามไปยังเนื้อหา',
  home: 'หน้าแรก',

  topBar: {
    openNav: 'เปิดเมนูนำทาง',
    search: 'ค้นหา',
    searchDoc: 'ค้นหาในเอกสารออกแบบ',
  },

  nav: {
    sections: 'หมวดในเอกสารออกแบบ',
    drawer: 'เมนูนำทาง',
    close: 'ปิดเมนูนำทาง',
  },

  mobileBar: {
    label: 'แถบเครื่องมือ',
    menu: 'เมนู',
    search: 'ค้นหา',
    toTop: 'กลับขึ้นบนสุด',
    closeSections: 'ปิดรายการหัวข้อ',
  },

  theme: {
    system: 'ธีมตามระบบ',
    light: 'ธีมสว่าง',
    dark: 'ธีมมืด',
    switchTo: (current: string, next: string) => `${current} สลับเป็น${next}`,
  },

  status: {
    locked: { label: 'ยืนยันแล้ว', hint: 'ตัดสินใจแล้ว สร้างตามได้เลย' },
    draft: { label: 'ฉบับร่าง', hint: 'กำลังออกแบบ ตัวเลขอาจเปลี่ยน' },
    idea: { label: 'แนวคิด', hint: 'ยังไม่ตัดสินใจ' },
  } satisfies Record<Status, { label: string; hint: string }>,

  page: {
    updated: 'อัปเดตเมื่อ',
    onThisPage: 'ในหน้านี้',
    sectionCount: (n: number) => `${n} หัวข้อ`,
    linkTo: (heading: string) => `ลิงก์ไปยัง ${heading}`,
  },

  pager: {
    label: 'หน้าก่อนหน้าและหน้าถัดไป',
    previous: 'ก่อนหน้า',
    next: 'ถัดไป',
    edit: 'แก้ไขหน้านี้',
  },

  search: {
    label: 'ค้นหา',
    inputLabel: 'ค้นหาในเอกสารออกแบบ',
    placeholder: 'ค้นหาระบบ ไอเทม ตัวเลข…',
    pages: 'หน้าทั้งหมด',
    close: 'ปิดการค้นหา',
    empty: (query: string) => `ไม่พบ “${query}” ลองใช้คำที่สั้นลงหรือคำอื่น`,
  },

  notFound: {
    documentTitle: 'ไม่พบหน้า',
    heading: 'ไม่พบหน้านี้',
    lede: 'ไม่มีหน้าออกแบบอยู่ที่ที่อยู่นี้ หน้าอาจถูกเปลี่ยนชื่อหรือย้ายไปหมวดอื่น',
    homeLink: 'กลับหน้าแรก',
    /** Split around the keyboard shortcut. */
    orPress: 'หรือกด',
    toSearch: 'เพื่อค้นหา',
  },

  callout: {
    note: 'หมายเหตุ',
    tip: 'เคล็ดลับ',
    warning: 'ข้อควรระวัง',
    todo: 'สิ่งที่ต้องทำ',
  },

  code: {
    plainText: 'ข้อความ',
    copy: 'คัดลอก',
    copyCode: 'คัดลอกโค้ด',
    copied: 'คัดลอกแล้ว',
  },

  table: 'ตาราง',

  asset: {
    download: 'ดาวน์โหลด',
    downloadFile: (name: string) => `ดาวน์โหลดรูป ${name}`,
  },

  /** Sidebar group titles, keyed by content folder name without its number prefix. */
  groups: {
    overview: 'ภาพรวม',
    gameplay: 'การเล่น',
    world: 'โลกและภัย',
    economy: 'เศรษฐกิจ',
    production: 'การผลิต',
    reference: 'อ้างอิง',
  } as Record<string, string>,
}
