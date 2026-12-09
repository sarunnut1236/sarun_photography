import { settings } from "../_lib/settings";

const DEFAULT_OG_IMAGE =
  "https://res.cloudinary.com/dkjleico2/image/upload/v1773089164/IMG_5668_p1cuxr.jpg";

const PORTRAIT_OG_IMAGE =
  "https://res.cloudinary.com/dkjleico2/image/upload/v1796829227/BJ_and_Ly_%E0%B8%96%E0%B9%88%E0%B8%B2%E0%B8%A2%E0%B8%99%E0%B8%AD%E0%B8%81%E0%B8%A3%E0%B8%AD%E0%B8%9A_486_xtjsun.jpg";

const LANDSCAPE_OG_IMAGE =
  "https://res.cloudinary.com/dkjleico2/image/upload/v1773085054/%E0%B9%84%E0%B8%9F%E0%B8%A5%E0%B8%B2%E0%B8%81%E0%B8%AD%E0%B8%99%E0%B8%B8%E0%B8%AF%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%8A%E0%B8%B2%E0%B8%98%E0%B8%B4%E0%B8%9B%E0%B9%84%E0%B8%95%E0%B8%A2%E0%B9%81%E0%B8%AA%E0%B8%87%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%9A%E0%B8%B4%E0%B8%942_vmhazp.jpg";

const { halfDayThb } = settings.rates;

type LocalizedSeo = {
  title: { en: string; th: string };
  description: { en: string; th: string };
  ogImage?: string;
};

export const seoPages = {
  home: {
    title: {
      en: "Sarun Photography",
      th: "ซารัน โฟโตกราฟฟี",
    },
    description: {
      en: `Portrait sessions in Bangkok from ${halfDayThb} THB. Graduation, university, and lifestyle photography by Sarun Photography.`,
      th: `รับถ่ายภาพบุคคลในกรุงเทพฯ เริ่ม ${halfDayThb} บาท ถ่ายรับปริญญา มหาวิทยาลัย และภาพไลฟ์สไตล์ โดย Sarun Photography`,
    },
    ogImage: DEFAULT_OG_IMAGE,
  },
  portrait: {
    title: {
      en: "Portrait Photography Bangkok",
      th: "ถ่ายภาพบุคคล กรุงเทพ",
    },
    description: {
      en: "Graduation, university, and city portrait sessions in Bangkok. View albums and book via LINE or email.",
      th: "ผลงานถ่ายรูปรับปริญญา มหาวิทยาลัย และพอร์ตเทรตในเมือง กรุงเทพฯ จองผ่าน LINE หรืออีเมล",
    },
    ogImage: PORTRAIT_OG_IMAGE,
  },
  landscape: {
    title: {
      en: "Landscape Photography Thailand",
      th: "ภาพภูมิทัศน์ ประเทศไทย",
    },
    description: {
      en: "Architecture, cityscape, nature, and night sky photography across Thailand by Sarun Photography.",
      th: "ภาพสถาปัตยกรรม ซิตี้สเคป ธรรมชาติ และท้องฟ้ายามค่ำ ทั่วประเทศไทย โดย Sarun Photography",
    },
    ogImage: LANDSCAPE_OG_IMAGE,
  },
  hire: {
    title: {
      en: "Book a Portrait Session",
      th: "จองถ่ายภาพบุคคล",
    },
    description: {
      en: `Bangkok portrait packages from ${halfDayThb} THB half day. Graduation and lifestyle sessions. Book via LINE or email.`,
      th: `แพ็กเกจถ่ายภาพบุคคลกรุงเทพฯ ครึ่งวัน ${halfDayThb} บาท รับปริญญาและไลฟ์สไตล์ จองผ่าน LINE หรืออีเมล`,
    },
    ogImage: DEFAULT_OG_IMAGE,
  },
} satisfies Record<string, LocalizedSeo>;

export type SeoPageKey = keyof typeof seoPages;
