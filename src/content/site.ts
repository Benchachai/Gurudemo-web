// เนื้อหาทั้งหมดของหน้าแรก (ดึงมาจากเว็บเดิม guru-itsolution.com)
// แก้ข้อความที่ไฟล์นี้ไฟล์เดียว

export const contact = {
  phone: "02 114 7328",
  phoneHref: "tel:021147328",
  email: "support@guru-itsolution.com",
  line: "@guruitsupport",
  lineHref: "https://line.me/ti/p/@guruitsupport",
  facebook: "https://www.facebook.com/GuruITSolution",
  instagram: "https://www.instagram.com/guruitsupport",
  address:
    "206/120 หมู่บ้าน เมโทรพาร์ค สาทร-กัลปพฤกษ์ แขวงบางหว้า เขตภาษีเจริญ กรุงเทพฯ 10160",
  // แผนที่: ค้นจากชื่อรายการสถานที่บน Google Maps "Guru IT-Solution" (ปักหมุดตรงสำนักงาน ตรวจแล้วตรงกับตำแหน่งจริงที่เจ้าของเว็บยืนยัน)
  mapEmbed: "https://maps.google.com/maps?q=Guru%20IT-Solution%20Metro%20Park%20Sathorn%20Bangkok&t=&z=17&ie=UTF8&iwloc=&output=embed",
  mapHref: "https://www.google.com/maps/search/?api=1&query=Guru%20IT-Solution%20Metro%20Park%20Sathorn%20Bangkok",
};

export const promo = "ทำสัญญาแพ็กเกจรายปี ลดทันที 10%";

export const nav = [
  { label: "บริการ", href: "#services" },
  { label: "Cloud", href: "#cloud" },
  { label: "เช่าอุปกรณ์", href: "#rental" },
  { label: "แพ็กเกจ", href: "#packages" },
  { label: "เกี่ยวกับเรา", href: "#about" },
  { label: "ติดต่อเรา", href: "#contact" },
];

/** Hero: ข้อความคงที่ + รูปพื้นหลังสุ่มสลับทุก 3 วินาที (ใช้รูปที่มีอยู่ในเว็บ) */
export const hero = {
  eyebrow: "บริการซัพพอร์ตไอทีอันดับ 1",
  title: "บริการไอที\nแบบครบวงจร",
  subtitle: "ลดต้นทุนค่าใช้จ่ายจ้างไอทีประจำ ด้วยทีมผู้เชี่ยวชาญ One-Stop IT Service",
  primary: { label: "ขอใบเสนอราคา", href: "#packages" },
  secondary: { label: "ดูบริการทั้งหมด", href: "#services" },
  intervalMs: 3000,
  // รูปทีมงานจริงจาก Google Drive ของบริษัท (public/banner/) — ใช้ร่วมกับแบนเนอร์ในส่วนบริการด้วย
  // alt = "" เพราะเป็นพื้นหลังตกแต่ง (ข้อความอยู่ใน h1) · TODO: ยืนยันสิทธิ์ใช้รูปที่เห็นใบหน้าบุคคล
  images: [
    { src: "/banner/team-3.jpg", position: "55% 45%", caption: "ติดตั้งและตั้งค่าโน้ตบุ๊กให้องค์กร" }, // ทีมงานติดตั้งโน้ตบุ๊กในห้องประชุม (2048px)
    { src: "/banner/team-1.jpg", position: "50% 40%", caption: "ส่งมอบคอมพิวเตอร์ Dell ให้หน่วยงานลูกค้า" }, // ส่งมอบเครื่อง Dell ให้หน่วยงานลูกค้า (2016px)
    { src: "/banner/team-4.jpg", position: "40% 30%", caption: "เดินสาย LAN เข้าตู้ Rack" }, // ช่างเดินสาย LAN เข้าตู้ Rack (2048px)
    { src: "/banner/team-2.jpg", position: "70% 40%", caption: "ตั้งค่าระบบเครือข่ายหน้างาน" }, // ช่างตั้งค่าระบบที่คอมพิวเตอร์ข้างสาย LAN (1568px)
    { src: "/banner/team-5.jpg", position: "50% 45%", caption: "อบรม Microsoft 365 for Business" }, // อบรม Microsoft 365 for Business (1280px)
  ],
};

export const services = [
  {
    tab: "เครือข่าย",
    title: "ระบบเครือข่ายอินเทอร์เน็ต",
    desc: "แก้ไขปัญหา Network, Config Router, NAT, ตั้งค่า Access Lists และบริหารจัดการระบบ Wi-Fi ภายในองค์กร",
    image: "/images/image1.jpg",
    features: [
      "ออกแบบและติดตั้งระบบ LAN/WAN และ Wi-Fi ภายในองค์กร",
      "ตั้งค่า Router, Firewall, VPN และระบบป้องกันภัยคุกคาม",
      "ตรวจสอบและแก้ไขปัญหาสัญญาณอินเทอร์เน็ตคอขวด (Bottleneck)",
    ],
  },
  {
    tab: "ฮาร์ดแวร์",
    title: "อัปเกรดและซ่อมฮาร์ดแวร์",
    desc: "วิเคราะห์อาการเสีย อัปเกรดสเปคเครื่อง จอมอนิเตอร์ และระบบระบายความร้อนให้ทำงานได้เต็มประสิทธิภาพ",
    image: "/images/image2.jpg",
    features: [
      "ซ่อมบำรุงและอัปเกรดอะไหล่ (RAM, SSD, VGA) เพื่อเพิ่มประสิทธิภาพ",
      "ทำความสะอาดระบบระบายความร้อน เปลี่ยนซิลิโคน CPU/GPU",
      "กู้คืนข้อมูล (Data Recovery) จากฮาร์ดดิสก์ที่เสียหาย",
    ],
  },
  {
    tab: "ซอฟต์แวร์",
    title: "ซอฟต์แวร์และฐานข้อมูล",
    desc: "แก้ไขปัญหา Web Application, ดูแลระบบเซิร์ฟเวอร์, บริหารจัดการฐานข้อมูล และเชื่อมต่อ API ต่างๆ",
    image: "/images/image3.jpg",
    features: [
      "รับพัฒนาและแก้ไขบั๊ก Web Application ทุกรูปแบบ",
      "ดูแลและบำรุงรักษาระบบฐานข้อมูลให้มีความเสถียรและปลอดภัยสูงสุด",
      "ติดตั้งโปรแกรมองค์กร ลิขสิทธิ์ซอฟต์แวร์ และแอนตี้ไวรัส",
    ],
  },
  {
    tab: "IoT & CCTV",
    title: "ระบบ IoT และอุปกรณ์เฉพาะทาง",
    desc: "ซัพพอร์ตระบบ Hardware เฉพาะทาง เช่น เครื่องอ่าน NFC, กล้องวงจรปิด (CCTV) และระบบ Smart Office",
    image: "/images/image4.jpg",
    features: [
      "ติดตั้งและวางระบบกล้องวงจรปิด (CCTV) ภายในองค์กร",
      "ซัพพอร์ตอุปกรณ์เฉพาะทาง เช่น เครื่องสแกนลายนิ้วมือ และ NFC",
      "วางระบบและแก้ไขปัญหาอุปกรณ์ Smart Office และ IoT",
    ],
  },
];

export const painPoints = [
  {
    title: "ต้นทุนบุคลากรสูง",
    desc: "การจ้างพนักงาน IT ประจำ 1 คน มีค่าใช้จ่ายรวมที่สูง ไม่เพียงเฉพาะเงินเดือน แต่ยังรวมถึงประกันสังคม สวัสดิการ และโบนัสประจำปี",
  },
  {
    title: "ขาดความเชี่ยวชาญแบบรอบด้าน",
    desc: "พนักงาน IT เพียง 1 คน มักไม่สามารถเชี่ยวชาญได้ครบทุกด้าน เช่น Network, Server, Cloud Solution, Cyber Security, Firewall หรือ Wi-Fi System",
  },
  {
    title: "ความเสี่ยงจากการเปลี่ยนงานบ่อย",
    desc: "การลาออกของพนักงาน IT ส่งผลกระทบโดยตรงต่อความต่อเนื่องของระบบ และทำให้เกิดความเสี่ยงต่อข้อมูลและการดำเนินธุรกิจ",
  },
  {
    title: "ขาดการวางแผนระยะยาว",
    desc: "องค์กรมักแก้ปัญหาเฉพาะหน้า (Reactive) มากกว่าวางแผนเชิงป้องกัน (Proactive) เช่น ระบบสำรองข้อมูล หรือการป้องกันภัยไซเบอร์",
  },
  {
    title: "ภาระงานไม่คุ้มค่าต้นทุน",
    desc: "องค์กรที่มีคอมพิวเตอร์ไม่มาก (เช่น 10-20 เครื่อง) ปริมาณงาน IT อาจไม่เพียงพอต่อการจ้างพนักงานประจำแบบเต็มเวลา",
  },
];

export const about = {
  eyebrow: "เกี่ยวกับ Guru IT Solution",
  title: "พาร์ตเนอร์ไอทีที่ช่วยให้ธุรกิจ SME ทำงานได้อย่างมั่นใจ",
  intro:
    "Guru IT Solution ให้บริการดูแลและวางระบบไอทีสำหรับองค์กร ตั้งแต่ Network, Server, Wi‑Fi, Cloud, Firewall, Cyber Security ไปจนถึง CCTV พร้อมบริการ IT Maintenance เพื่อช่วยให้ระบบพร้อมใช้งานและทีมงานของคุณทำงานได้ต่อเนื่อง",
  strengths: [
    { title: "ดูแลระบบไอทีได้หลายด้าน", desc: "ประสานงานบริการด้านเครือข่าย เซิร์ฟเวอร์ คลาวด์ ความปลอดภัย และ CCTV" },
    { title: "มีบริการดูแลต่อเนื่อง", desc: "รองรับการดูแลระบบไอทีรายเดือนสำหรับองค์กร SME" },
    { title: "มีประสบการณ์ในสายงานไอทีกว่า 20 ปี", desc: "ตามข้อมูลที่มีอยู่บนเว็บไซต์ปัจจุบัน" },
  ],
  motto: "ระบบไอทีที่พร้อมใช้งาน ช่วยให้ธุรกิจเดินหน้าต่อได้",
  stats: [
    { value: "20+", label: "ปีประสบการณ์" },
    { value: "24 ชม.", label: "ตอบกลับใบเสนอราคา" },
    { value: "One-Stop", label: "ดูแลครบวงจร" },
  ],
};

export const cloud = {
  eyebrow: "ระบบคลาวด์",
  title: "บริการ Cloud Solution",
  subtitle: "ยกระดับการทำงานและปกป้องข้อมูลขององค์กร ด้วยระบบคลาวด์ที่ปลอดภัยและมีประสิทธิภาพ",
  items: [
    { title: "Cloud Security", desc: "ปกป้องข้อมูลองค์กรด้วยระบบป้องกันไวรัสและภัยคุกคามบนคลาวด์ ที่อัปเดตแบบเรียลไทม์" },
    { title: "Google Workspace", desc: "ระบบอีเมลและเครื่องมือทำงานร่วมกันระดับองค์กร (Gmail Workspace)" },
    { title: "Cloud Server", desc: "เซิร์ฟเวอร์เสมือนบนคลาวด์ ประสิทธิภาพสูง ยืดหยุ่น ปรับขนาดได้ตามความต้องการ" },
    { title: "Cloud Backup", desc: "ระบบสำรองข้อมูลบนคลาวด์ ปลอดภัยขั้นสุด ป้องกันข้อมูลสูญหายจากเหตุไม่คาดฝัน" },
  ],
};

export const rental = {
  eyebrow: "บริการให้เช่าอุปกรณ์",
  title: "บริการให้เช่า IT Equipments",
  subtitle: "ลดต้นทุนการซื้อขาด ด้วยอุปกรณ์เครือข่ายและเซิร์ฟเวอร์ระดับ Enterprise แบบรายเดือนและรายปี",
  banner: {
    badge: "พร้อมติดตั้งใช้งาน",
    title: "อุปกรณ์ระดับ Enterprise",
    desc: "อุปกรณ์เครือข่ายและเซิร์ฟเวอร์สเปคสูง พร้อมติดตั้งเพื่อขับเคลื่อนธุรกิจคุณได้ทันที",
  },
  items: [
    { title: "Server, UPS Server", desc: "เซิร์ฟเวอร์ประสิทธิภาพสูง พร้อมระบบเครื่องสำรองไฟ (UPS) ระดับองค์กร" },
    { title: "Firewall, Router", desc: "อุปกรณ์รักษาความปลอดภัยทางไซเบอร์และเราเตอร์สำหรับจัดการเครือข่าย" },
    { title: "Switch Cisco L3, POE", desc: "สวิตช์จัดการเครือข่ายความเร็วสูง รองรับการจ่ายไฟผ่านสายแลน (POE)" },
    { title: "IP Camera CCTV", desc: "ระบบกล้องวงจรปิดความละเอียดสูง พร้อมระบบบันทึกและดูผ่านออนไลน์" },
  ],
};

export const packages = {
  eyebrow: "IT Maintenance Monthly",
  title: "แพ็กเกจดูแลระบบไอทีรายเดือน",
  subtitle: "บริการดูแลระบบไอทีรายเดือนแบบครบวงจร พร้อมดูแลองค์กรของคุณ",
  discount: "ทำสัญญารายปี ลดทันที 10%",
  plans: [
    {
      name: "SMALL BUSINESS",
      price: "ประเมินราคาตามสเกลองค์กร",
      badge: null,
      features: [
        "สำหรับคอมพิวเตอร์ ไม่เกิน 10 เครื่อง",
        "ทีมช่างออนไซต์ 1 ครั้ง/เดือน",
        "ทีมงานรีโมทแก้ปัญหา 9:00 - 18:00",
        "ช่างเข้าหน้างานฉุกเฉิน 1 ครั้ง",
        "มีคอมพิวเตอร์สำรองใช้ชั่วคราว",
        "รีพอร์ตสรุปงานรายเดือน",
      ],
    },
    {
      name: "BUSINESS STANDARD",
      price: "ประเมินราคาตามสเกลองค์กร",
      badge: "ยอดนิยม",
      features: [
        "สำหรับคอมพิวเตอร์ 20-30 เครื่อง",
        "ทีมช่างออนไซต์ 1 ครั้ง/เดือน",
        "ทีมงานรีโมทแก้ปัญหา 9:00 - 18:00",
        "ช่างเข้าหน้างานฉุกเฉิน 2 ครั้ง",
        "มีคอมพิวเตอร์สำรองใช้ชั่วคราว",
        "รีพอร์ตสรุปงานรายเดือน",
      ],
    },
    {
      name: "BUSINESS PRO",
      price: "ประเมินราคาตามสเกลองค์กร",
      badge: "แนะนำ",
      features: [
        "สำหรับคอมพิวเตอร์ 40-50 เครื่อง",
        "ทีมช่างออนไซต์ 2 ครั้ง/เดือน",
        "ทีมงานรีโมทแก้ปัญหา 9:00 - 18:00",
        "ช่างเข้าหน้างานฉุกเฉิน 2 ครั้ง",
        "มีคอมพิวเตอร์สำรองใช้ชั่วคราว",
        "รีพอร์ตสรุปงานรายเดือน",
      ],
    },
    {
      name: "BUSINESS ENTERPRISE",
      price: "ติดต่อประเมินราคา",
      badge: null,
      features: [
        "สำหรับคอมพิวเตอร์ 80-100 เครื่อง",
        "ทีมช่างออนไซต์ (ตามตกลง)",
        "ทีมงานรีโมทแก้ปัญหา 9:00 - 18:00",
        "ช่างเข้าหน้างานฉุกเฉิน (ไม่จำกัด)",
        "คอมพิวเตอร์และอุปกรณ์สำรองครบชุด",
        "รีพอร์ตและประเมินระบบรายเดือน",
      ],
    },
  ],
};

export const footerColumns = [
  {
    title: "บริการ",
    links: [
      { label: "ระบบเครือข่าย", href: "#services" },
      { label: "ซ่อม/อัปเกรดฮาร์ดแวร์", href: "#services" },
      { label: "ซอฟต์แวร์และฐานข้อมูล", href: "#services" },
      { label: "IoT และ CCTV", href: "#services" },
    ],
  },
  {
    title: "Cloud & เช่าอุปกรณ์",
    links: [
      { label: "Cloud Solution", href: "#cloud" },
      { label: "เช่า Server / UPS", href: "#rental" },
      { label: "เช่า Firewall / Switch", href: "#rental" },
      { label: "เช่ากล้อง CCTV", href: "#rental" },
    ],
  },
  {
    title: "บริษัท",
    links: [
      { label: "เกี่ยวกับเรา", href: "#about" },
      { label: "แพ็กเกจรายเดือน", href: "#packages" },
      { label: "ขอใบเสนอราคา", href: "#packages" },
      { label: "ติดต่อเรา", href: "#contact" },
    ],
  },
];

/**
 * ผลงานจากหน้างาน — ข้อมูลทั้งหมดมาจากโพสต์ Facebook ของเพจตามที่ระบุเท่านั้น (ห้ามเดาเพิ่ม)
 *
 * รูปภาพ:
 *  - `photo`    = ภาพจริงของงานนั้น (ต้องเป็นไฟล์ที่บริษัทอนุญาตให้ใช้ วางที่ public/portfolio/…)
 *                 ตั้งค่านี้แล้วต้องใส่ `photoAlt` เป็นคำบรรยายภาพตามจริงด้วย
 *  - `fallback` = ภาพประกอบทั่วไป (ไม่ใช่ภาพจากโครงการจริง) — การ์ดจะติดป้าย "ภาพประกอบ" ให้อัตโนมัติ
 *  ห้ามดาวน์โหลด/hotlink ภาพจาก Facebook และห้ามระบุว่าภาพทั่วไปเป็นภาพโครงการจริง
 */
export type WorkItem = {
  title: string;
  desc: string;
  date: string; // แสดงผล
  iso: string; // สำหรับ <time>
  href: string;
  fallback: { src: string; alt: string };
  photo?: { src: string; alt: string; position?: string };
};

export const works = {
  eyebrow: "ผลงานจากหน้างาน",
  title: "ผลงานจากหน้างาน",
  subtitle: "ตัวอย่างงานติดตั้งและดูแลระบบไอทีของ Guru IT Solution ดูรายละเอียดจากโพสต์ต้นฉบับได้",
  cta: "ดูโพสต์ต้นฉบับบน Facebook",
  illustration: "ภาพประกอบ",
  items: [
    {
      title: "ติดตั้งระบบ Network และ CCTV ในโรงงาน",
      desc: "เดินสายและติดตั้งอุปกรณ์ระบบเครือข่ายและกล้อง พร้อมทดสอบการทำงานตามรายละเอียดในโพสต์",
      date: "7 ตุลาคม 2025",
      iso: "2025-10-07",
      href: "https://www.facebook.com/GuruITSolution/posts/pfbid0rLCLFvgRwe2cG8RNviRcez3e125ngoRfvkuLHELAYF5VeJcAUVB1tBbTUfRTCUQ1l",
      photo: { src: "/portfolio/work-1.jpg", alt: "ชายเสื้อโปโลสีน้ำเงินที่มีโลโก้ Guru IT ยกนิ้วโป้งยืนข้างจอแสดงภาพกล้องวงจรปิดและตู้แร็คอุปกรณ์ในห้องควบคุม", position: "85% 50%" },
      fallback: { src: "/images/image1.jpg", alt: "ภาพประกอบ: ทางเดินห้องเซิร์ฟเวอร์ที่มีตู้แร็คเรียงสองข้าง แสงสีน้ำเงิน" },
    },
    {
      title: "ติดตั้งและอบรม Microsoft 365 / Office 365",
      desc: "แนะนำการใช้งานอีเมล ไฟล์บนคลาวด์ และ Microsoft Teams ตามรายละเอียดในโพสต์",
      date: "9 สิงหาคม 2024",
      iso: "2024-08-09",
      href: "https://www.facebook.com/GuruITSolution/posts/pfbid0apjyUkgbtXg57uXgKjCJrJuucErxD8vvTkE35Deq5g2KnoKkxW5RdqTj85w7PQaWl",
      photo: { src: "/portfolio/work-2.jpg", alt: "ห้องอบรมที่มีผู้เข้าร่วมนั่งหน้าจอฉายสไลด์ Microsoft 365 for Business และวิทยากรยืนอธิบายอยู่ด้านขวา", position: "center 55%" },
      fallback: { src: "/images/image3.jpg", alt: "ภาพประกอบ: มือกำลังพิมพ์งานบนแล็ปท็อปที่แสดงหน้าจอโค้ด" },
    },
    {
      title: "ติดตั้ง CCTV และ Wi‑Fi ร้านเป็ดย่างไวกิ้ง สาขาเลียบด่วนรามอินทรา",
      // TODO: โพสต์ยังไม่มีรายละเอียดที่ยืนยันได้ในไฟล์ต้นทาง — เติมคำอธิบายจากโพสต์จริง
      desc: "ดูรายละเอียดงานติดตั้งจากโพสต์ต้นฉบับ",
      date: "19 มีนาคม 2024",
      iso: "2024-03-19",
      href: "https://www.facebook.com/GuruITSolution/posts/pfbid0CiHdCpqA3YoExFKbgkYcwrPmexCCVfSCWBKTq6m68KJLordibJMDAmXmz3BaCREWl",
      photo: { src: "/portfolio/work-3.jpg", alt: "ชายเสื้อโปโลสีน้ำเงินและหญิงเสื้อเชิ้ตสีขาวยืนข้างกล่องเครื่องบันทึกกล้อง Hikvision กล้องวงจรปิด และเราเตอร์ TP-Link 4G ที่วางบนโต๊ะในร้านอาหารผนังสีแดง", position: "center 45%" },
      fallback: { src: "/images/image4.jpg", alt: "ภาพประกอบ: กล้องวงจรปิดพร้อมไอคอนเครือข่ายและสัญลักษณ์ Wi-Fi" },
    },
    {
      title: "แก้ไขระบบหลังเหตุ Ransomware ที่นนทบุรี",
      desc: "ช่วยตรวจสอบและกู้คืนการใช้งาน NAS และคอมพิวเตอร์ พร้อมแนะนำแนวทางป้องกันตามรายละเอียดในโพสต์",
      date: "23 กุมภาพันธ์ 2024",
      iso: "2024-02-23",
      href: "https://www.facebook.com/GuruITSolution/posts/pfbid02iBRZC7tokskvbtLMvwq3ZcRBM69cNAZvPxKsSzJgAv2bSwVp2n9r3cnv8Pyg9heYl",
      photo: { src: "/portfolio/work-4.jpg", alt: "ช่างสามคนในห้องทำงานกำลังตรวจเครื่องคอมพิวเตอร์ออลอินวันและโน้ตบุ๊กที่วางเรียงบนโต๊ะยาว", position: "center 50%" },
      fallback: { src: "/images/image2.jpg", alt: "ภาพประกอบ: แผงวงจรอิเล็กทรอนิกส์ใกล้ชิดในโทนสีน้ำเงินเข้ม" },
    },
  ] as WorkItem[],
};

/** แกลเลอรีภาพทีมงานจริง (จาก Google Drive ของบริษัท) — แสดงในหน้า /portfolio */
export const gallery = {
  eyebrow: "บรรยากาศการทำงาน",
  title: "ทีมงานของเราที่หน้างาน",
  subtitle: "ภาพจริงจากการติดตั้ง ดูแลระบบ และอบรมให้ลูกค้าของ Guru IT Solution",
  images: [
    { src: "/banner/team-3.jpg", width: 2048, height: 1537, alt: "ทีมงานสี่คนติดตั้งและตั้งค่าโน้ตบุ๊กบนโต๊ะยาวในห้องประชุม" },
    { src: "/gallery/poster-2.jpg", width: 2048, height: 1448, alt: "โปสเตอร์โปรเจ็คย้าย Data Center: ทีมงานย้ายและติดตั้งเซิร์ฟเวอร์ในตู้ Rack" },
    { src: "/banner/team-1.jpg", width: 2016, height: 1512, alt: "ทีมงานส่งมอบเครื่องคอมพิวเตอร์ Dell ให้เจ้าหน้าที่หน่วยงานลูกค้าในสำนักงาน" },
    { src: "/banner/team-4.jpg", width: 2048, height: 1537, alt: "ช่างสองคนเดินสาย LAN สีฟ้าเข้าชั้นวางอุปกรณ์" },
    { src: "/gallery/poster-3.jpg", width: 1080, height: 1080, alt: "เจ้าหน้าที่ยืนข้างจอกล้องวงจรปิดและตู้ Rack และช่างกำลังตรวจตู้อุปกรณ์เครือข่าย" },
    { src: "/banner/team-2.jpg", width: 1568, height: 1046, alt: "ช่างสองคนตั้งค่าระบบที่คอมพิวเตอร์ข้างชุดสาย LAN" },
    { src: "/gallery/poster-1.jpg", width: 1640, height: 924, alt: "โปสเตอร์บรรยากาศการทำงาน: ทีมงานวางระบบอีเมลใหม่ด้วย Microsoft ให้ลูกค้า" },
    { src: "/banner/team-5.jpg", width: 1280, height: 960, alt: "วิทยากรอบรม Microsoft 365 for Business ให้พนักงานลูกค้าในห้องอบรม" },
  ],
};
