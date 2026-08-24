// Centralized bilingual copy. Thai and English are written independently
// (not translated line-by-line) so each reads naturally to native speakers.
// Edit this file to reskin the site for a different coach.

export type Lang = "th" | "en";

export const languageLabels: Record<Lang, string> = {
  th: "TH",
  en: "EN",
};

export const content = {
  th: {
    seo: {
      title: "โค้ชนัท | เทรนเนอร์ส่วนตัวและโค้ชออนไลน์ กรุงเทพฯ",
      description:
        "โค้ชนัท เทรนเนอร์ส่วนตัวที่ผ่านการรับรอง NASM ช่วยคุณลดไขมัน สร้างกล้ามเนื้อ และสร้างนิสัยสุขภาพดีอย่างยั่งยืน ด้วยโปรแกรมที่ออกแบบเฉพาะบุคคล ทั้งแบบตัวต่อตัวและออนไลน์",
      ogTitle: "โค้ชนัท | เปลี่ยนร่างกายของคุณอย่างมืออาชีพ",
      ogDescription:
        "ปรึกษาฟรีวันนี้ เริ่มต้นเส้นทางเปลี่ยนแปลงร่างกายกับโค้ชส่วนตัวที่เข้าใจเป้าหมายของคุณ",
    },
    nav: {
      home: "หน้าแรก",
      about: "เกี่ยวกับโค้ช",
      programs: "โปรแกรม",
      results: "ผลลัพธ์",
      testimonials: "รีวิว",
      faq: "คำถามที่พบบ่อย",
      contact: "ติดต่อ",
      cta: "ปรึกษาฟรี",
    },
    hero: {
      label: "เทรนเนอร์ส่วนตัว & โค้ชชิ่งออนไลน์",
      title: "เปลี่ยนร่างกาย เปลี่ยนวินัย เปลี่ยนชีวิตคุณ",
      description:
        "โปรแกรมฝึกและโภชนาการที่ออกแบบเฉพาะสำหรับคุณ พร้อมการดูแลใกล้ชิดทุกขั้นตอน ไม่ว่าคุณจะเพิ่งเริ่มต้นหรือเทรนมานาน เราจะวางแผนที่เข้ากับชีวิตจริงของคุณ ไม่ใช่แค่ตารางในกระดาษ",
      primaryCta: "ปรึกษาโค้ชฟรี",
      secondaryCta: "ดูโปรแกรมทั้งหมด",
      trust: {
        certified: "เทรนเนอร์ที่ผ่านการรับรอง",
        experience: "ปีประสบการณ์",
        clients: "ลูกค้าที่ผ่านการโค้ช",
      },
      imageAlt: "โค้ชนัทกำลังฝึกซ้อมในยิม",
    },
    about: {
      label: "รู้จักโค้ช",
      title: "โค้ชที่เข้าใจว่าชีวิตจริงไม่ได้มีแค่ยิม",
      paragraphs: [
        "ผมเริ่มเป็นเทรนเนอร์เพราะเคยเป็นคนที่ลองผิดลองถูกกับการลดน้ำหนักมาหลายปีโดยไม่มีใครแนะนำอย่างถูกวิธี กว่าจะเข้าใจว่าการเปลี่ยนร่างกายที่ยั่งยืนต้องมาจากระบบที่เหมาะกับตัวเอง ไม่ใช่สูตรสำเร็จที่ใช้ได้กับทุกคน",
        "ตลอด 7 ปีที่ผ่านมา ผมโค้ชลูกค้ามากกว่า 200 คน ตั้งแต่มือใหม่ที่ไม่เคยเข้ายิม ไปจนถึงคนที่อยากกลับมาฟิตอีกครั้งหลังห่างหายไปนาน สิ่งที่ผมให้ความสำคัญที่สุดคือความสม่ำเสมอที่ทำได้จริง ไม่ใช่ความเข้มข้นที่ทำได้แค่สัปดาห์เดียว",
        "งานของผมคือออกแบบแผนที่เข้ากับตารางชีวิต อาหารที่คุณกินจริง และระดับความฟิตปัจจุบันของคุณ แล้วปรับไปเรื่อย ๆ ตามผลลัพธ์ที่เกิดขึ้นจริง",
      ],
      certifications: [
        "NASM Certified Personal Trainer",
        "Precision Nutrition Level 1",
        "First Aid & CPR Certified",
      ],
      specialtiesTitle: "ความเชี่ยวชาญ",
      specialties: [
        "ลดไขมันและปรับสัดส่วนร่างกาย",
        "เพิ่มกล้ามเนื้อสำหรับมือใหม่และระดับกลาง",
        "โภชนาการเพื่อผลลัพธ์ระยะยาว",
        "โปรแกรมออนไลน์สำหรับคนตารางแน่น",
      ],
      imageAlt: "โค้ชนัทถ่ายภาพในสตูดิโอฝึกซ้อม",
    },
    programs: {
      label: "โปรแกรมโค้ชชิ่ง",
      title: "เลือกรูปแบบที่เหมาะกับไลฟ์สไตล์ของคุณ",
      description: "ทุกโปรแกรมเริ่มต้นด้วยการพูดคุยเป้าหมายก่อนวางแผนจริง",
      priceLabel: "เริ่มต้นที่",
      priceFrom: "฿3,500 / เดือน",
      items: [
        {
          name: "Personal Training",
          description:
            "เทรนตัวต่อตัวในยิม พร้อมโค้ชคอยดูฟอร์มและปรับโปรแกรมสดทุกครั้งที่ฝึก เหมาะกับคนที่ต้องการความใกล้ชิดและแรงผลักดันแบบตัวต่อตัว",
          benefits: [
            "ดูแลฟอร์มการเคลื่อนไหวแบบเรียลไทม์",
            "ปรับน้ำหนักและโปรแกรมทุกเซสชัน",
            "วางแผนตารางฝึกร่วมกัน",
          ],
          forWho: "เหมาะสำหรับคนที่อยากมีคนคอยประกบและกระตุ้นระหว่างฝึก",
          price: "เริ่มต้นที่ ฿3,500 / เดือน",
          cta: "สนใจโปรแกรมนี้",
        },
        {
          name: "Online Coaching",
          description:
            "โปรแกรมฝึกและแผนโภชนาการที่ออกแบบเฉพาะคุณ พร้อมติดตามผลผ่านแอปและแชทได้ตลอดสัปดาห์ เหมาะกับคนที่มีอุปกรณ์ฝึกอยู่แล้วหรือฝึกที่บ้าน/ยิมของตัวเอง",
          benefits: [
            "โปรแกรมฝึกอัปเดตทุกสัปดาห์",
            "แผนโภชนาการที่ปรับได้ตามชีวิตจริง",
            "ทักถามได้ตลอดผ่านแชท",
          ],
          forWho: "เหมาะสำหรับคนตารางแน่นหรืออยู่ต่างจังหวัด/ต่างประเทศ",
          price: "เริ่มต้นที่ ฿2,900 / เดือน",
          cta: "สนใจโปรแกรมนี้",
        },
        {
          name: "Transformation Program",
          description:
            "โปรแกรมระยะยาวแบบเข้มข้น รวมการฝึก โภชนาการ และการติดตามผลอย่างใกล้ชิด ออกแบบมาเพื่อการเปลี่ยนแปลงรูปร่างที่เห็นผลจริงและอยู่ได้นาน",
          benefits: [
            "วางแผนระยะยาวตามช่วงเวลา 12 สัปดาห์ขึ้นไป",
            "ประเมินผลและถ่ายภาพความคืบหน้าเป็นระยะ",
            "ปรับกลยุทธ์ตามผลลัพธ์จริงทุกเดือน",
          ],
          forWho: "เหมาะสำหรับคนที่พร้อมทุ่มเทและอยากเห็นการเปลี่ยนแปลงชัดเจน",
          price: "เริ่มต้นที่ ฿4,900 / เดือน",
          cta: "สนใจโปรแกรมนี้",
        },
      ],
    },
    benefits: {
      label: "ทำไมต้องเทรนกับผม",
      title: "สิ่งที่คุณจะได้รับตลอดการโค้ช",
      items: [
        {
          title: "แผนที่ออกแบบเฉพาะคุณ",
          description:
            "ไม่มีโปรแกรมสำเร็จรูป ทุกแผนเริ่มจากเป้าหมาย ตารางชีวิต และข้อจำกัดของร่างกายคุณ",
        },
        {
          title: "อ้างอิงหลักการที่พิสูจน์ได้",
          description:
            "ทุกการตัดสินใจในโปรแกรมมาจากหลักการฝึกและโภชนาการที่มีงานวิจัยรองรับ ไม่ใช่กระแสลัดที่มาไวไปไว",
        },
        {
          title: "คำแนะนำโภชนาการที่ทำได้จริง",
          description:
            "ไม่ต้องงดอาหารที่ชอบทั้งหมด เราวางแผนกินที่เข้ากับชีวิตประจำวันและยั่งยืนในระยะยาว",
        },
        {
          title: "ติดตามความคืบหน้าอย่างเป็นระบบ",
          description:
            "บันทึกน้ำหนัก สัดส่วน และภาพถ่าย เพื่อให้เห็นความเปลี่ยนแปลงที่ตาเปล่าอาจมองไม่ทัน",
        },
        {
          title: "มีคนคอยกระตุ้นเสมอ",
          description:
            "วันที่ขาดแรงจูงใจคือวันที่คุณต้องการโค้ชมากที่สุด เราจะคอยผลักดันให้คุณไปต่อ",
        },
        {
          title: "ซัพพอร์ตต่อเนื่อง ไม่ทิ้งกลางทาง",
          description:
            "ทักถามได้ระหว่างสัปดาห์ ไม่ต้องรอถึงเซสชันถัดไปเมื่อมีคำถามหรือความกังวล",
        },
      ],
    },
    transformations: {
      label: "ผลลัพธ์จากลูกค้าจริง",
      title: "การเปลี่ยนแปลงที่เกิดขึ้นจริง",
      description:
        "ผลลัพธ์แต่ละคนแตกต่างกันตามร่างกาย ความสม่ำเสมอ และเป้าหมาย ภาพด้านล่างคือตัวอย่างจากลูกค้าที่ยินยอมให้เผยแพร่",
      beforeLabel: "ก่อน",
      afterLabel: "หลัง",
      disclaimer:
        "ผลลัพธ์อาจแตกต่างกันในแต่ละบุคคล ขึ้นอยู่กับความสม่ำเสมอ พันธุกรรม และปัจจัยด้านสุขภาพส่วนตัว",
      items: [
        {
          name: "คุณเอ็ม",
          duration: "12 สัปดาห์",
          goal: "ลดไขมัน + กระชับสัดส่วน",
          result: "ลดไขมันได้อย่างต่อเนื่องพร้อมคงกล้ามเนื้อเดิมไว้ได้ดี",
        },
        {
          name: "คุณบิว",
          duration: "16 สัปดาห์",
          goal: "เพิ่มกล้ามเนื้อ",
          result: "น้ำหนักตัวและความแข็งแรงเพิ่มขึ้นอย่างเป็นระบบทุกเดือน",
        },
        {
          name: "คุณพลอย",
          duration: "20 สัปดาห์",
          goal: "ปรับรูปร่างหลังคลอด",
          result: "กลับมาแข็งแรงและมั่นใจในร่างกายตัวเองอีกครั้ง",
        },
      ],
    },
    process: {
      label: "ขั้นตอนการโค้ช",
      title: "เริ่มต้นง่าย ๆ ใน 4 ขั้นตอน",
      steps: [
        {
          number: "01",
          title: "ปรึกษาฟรี",
          description: "คุยเป้าหมาย ไลฟ์สไตล์ และข้อจำกัดของคุณแบบไม่มีค่าใช้จ่าย",
        },
        {
          number: "02",
          title: "ประเมินและตั้งเป้าหมาย",
          description: "ประเมินระดับความฟิตปัจจุบันและตั้งเป้าหมายที่วัดผลได้จริง",
        },
        {
          number: "03",
          title: "วางแผนเฉพาะบุคคล",
          description: "ออกแบบโปรแกรมฝึกและโภชนาการที่เหมาะกับคุณโดยเฉพาะ",
        },
        {
          number: "04",
          title: "ฝึก ติดตาม และปรับแผน",
          description: "ลงมือฝึกจริง ติดตามผล และปรับกลยุทธ์ตามความคืบหน้า",
        },
      ],
    },
    testimonials: {
      label: "เสียงจากลูกค้า",
      title: "ลูกค้าพูดถึงเราอย่างไร",
      demoNotice:
        "ตัวอย่างรีวิวสำหรับสาธิตเทมเพลต — โปรดแทนที่ด้วยรีวิวจริงจากลูกค้าก่อนใช้งานจริง",
      items: [
        {
          name: "คุณนภัส",
          program: "Online Coaching",
          quote:
            "โค้ชปรับโปรแกรมให้เข้ากับตารางงานที่ยุ่งมากของฉันได้จริง ไม่รู้สึกว่าถูกบังคับให้ทำตามสูตรตายตัว",
          rating: 5,
        },
        {
          name: "คุณธนกร",
          program: "Personal Training",
          quote:
            "สิ่งที่ชอบที่สุดคือการที่โค้ชอธิบายเหตุผลของทุกท่า ทำให้เข้าใจร่างกายตัวเองมากขึ้น ไม่ใช่แค่ทำตาม",
          rating: 5,
        },
        {
          name: "คุณกมลชนก",
          program: "Transformation Program",
          quote:
            "ตลอด 20 สัปดาห์มีคนคอยติดตามและให้กำลังใจตลอด ทำให้ไม่ล้มเลิกกลางทางเหมือนที่เคยเป็นมา",
          rating: 5,
        },
      ],
    },
    faq: {
      label: "คำถามที่พบบ่อย",
      title: "ยังมีคำถามอยู่ใช่ไหม",
      items: [
        {
          question: "ฉันเป็นมือใหม่สามารถเริ่มได้ไหม",
          answer:
            "ได้แน่นอน โปรแกรมส่วนใหญ่ของเราออกแบบมาให้เริ่มได้ตั้งแต่ระดับพื้นฐาน เราจะสอนฟอร์มและหลักการที่ถูกต้องตั้งแต่วันแรก",
        },
        {
          question: "ต้องเข้าฟิตเนสหรือไม่",
          answer:
            "ไม่จำเป็นเสมอไป โปรแกรม Personal Training จะฝึกในยิม แต่ Online Coaching สามารถปรับให้ฝึกที่บ้านด้วยอุปกรณ์เท่าที่มีได้",
        },
        {
          question: "Online Coaching ทำงานอย่างไร",
          answer:
            "หลังปรึกษาและวางแผนแล้ว คุณจะได้รับโปรแกรมฝึกและแผนโภชนาการผ่านแอป พร้อมทักคุยกับโค้ชได้ตลอดสัปดาห์เพื่อปรับแผนตามความคืบหน้า",
        },
        {
          question: "มีคำแนะนำเรื่องโภชนาการหรือไม่",
          answer:
            "มีครับ ทุกโปรแกรมรวมคำแนะนำโภชนาการเบื้องต้นที่ปรับตามชีวิตประจำวันของคุณ ไม่ใช่การควบคุมอาหารแบบเข้มงวดที่ทำตามไม่ไหว",
        },
        {
          question: "ต้องใช้เวลานานแค่ไหนถึงจะเห็นผล",
          answer:
            "ขึ้นอยู่กับเป้าหมายและความสม่ำเสมอของแต่ละคน โดยทั่วไปลูกค้าจะเริ่มสังเกตความเปลี่ยนแปลงได้ในช่วง 6-8 สัปดาห์แรกหากฝึกและกินตามแผนอย่างสม่ำเสมอ",
        },
        {
          question: "เริ่มต้นอย่างไร",
          answer:
            'กดปุ่ม "ปรึกษาโค้ชฟรี" เพื่อจองเวลาคุยกับเราแบบไม่มีค่าใช้จ่าย เราจะคุยเป้าหมายและแนะนำโปรแกรมที่เหมาะกับคุณที่สุด',
        },
      ],
    },
    finalCta: {
      title: "พร้อมเริ่มต้นการเปลี่ยนแปลงของคุณแล้วหรือยัง",
      description:
        "ไม่ต้องรอให้พร้อม 100% เริ่มจากการคุยกันก่อน แล้วเราจะวางแผนที่เหมาะกับจุดที่คุณยืนอยู่ตอนนี้",
      primaryCta: "ปรึกษาโค้ชฟรี",
      secondaryCta: "ทักไลน์คุยกับโค้ช",
    },
    contact: {
      label: "ติดต่อเรา",
      title: "เริ่มต้นด้วยการปรึกษาฟรี",
      description:
        "กรอกฟอร์มด้านล่าง หรือทักหาเราโดยตรงผ่านช่องทางที่คุณสะดวก เราจะติดต่อกลับภายใน 24 ชั่วโมง",
      formNote:
        "หมายเหตุสำหรับนักพัฒนา: ฟอร์มนี้ยังไม่เชื่อมต่อกับระบบส่งข้อมูลจริง โปรดเชื่อมต่อ API หรือบริการอีเมลก่อนเปิดใช้งานจริง",
      form: {
        name: "ชื่อ",
        namePlaceholder: "ชื่อของคุณ",
        contactMethod: "อีเมลหรือเบอร์โทร",
        contactPlaceholder: "อีเมลหรือเบอร์โทรศัพท์",
        goal: "เป้าหมายของคุณ",
        goalPlaceholder: "เช่น ลดไขมัน เพิ่มกล้ามเนื้อ ปรับสัดส่วน",
        program: "โปรแกรมที่สนใจ",
        programPlaceholder: "เลือกโปรแกรม",
        message: "ข้อความเพิ่มเติม",
        messagePlaceholder: "เล่าเป้าหมายหรือคำถามของคุณให้เราฟังเพิ่มเติม",
        submit: "ส่งข้อมูลปรึกษาฟรี",
        submitting: "กำลังส่ง...",
        successTitle: "ส่งข้อมูลเรียบร้อยแล้ว",
        successMessage: "ขอบคุณที่ติดต่อเรา! เราจะติดต่อกลับภายใน 24 ชั่วโมง",
        errorTitle: "เกิดข้อผิดพลาด",
        errorMessage: "กรุณากรอกข้อมูลในช่องที่จำเป็นให้ครบถ้วนก่อนส่ง",
        required: "กรุณากรอกข้อมูลนี้",
      },
      directTitle: "ช่องทางติดต่อโดยตรง",
      channels: {
        line: "LINE",
        instagram: "Instagram",
        email: "อีเมล",
        phone: "โทรศัพท์",
      },
    },
    footer: {
      tagline: "เทรนเนอร์ส่วนตัวและโค้ชออนไลน์ ช่วยให้คุณเปลี่ยนร่างกายอย่างยั่งยืน",
      quickLinks: "ลิงก์ด่วน",
      contactTitle: "ติดต่อ",
      legal: "ข้อมูลกฎหมาย",
      privacy: "นโยบายความเป็นส่วนตัว",
      terms: "ข้อกำหนดการใช้งาน",
      rights: "สงวนลิขสิทธิ์",
    },
    stickyCta: "ปรึกษาฟรี",
  },
  en: {
    seo: {
      title: "Coach Nat | Personal Trainer & Online Coach in Bangkok",
      description:
        "Coach Nat is a NASM-certified personal trainer helping clients lose fat, build muscle, and build lasting habits through personalized in-person and online coaching programs.",
      ogTitle: "Coach Nat | Real Coaching. Real Results.",
      ogDescription:
        "Book a free consultation today and start a training program built around your goals, schedule, and life.",
    },
    nav: {
      home: "Home",
      about: "About",
      programs: "Programs",
      results: "Results",
      testimonials: "Testimonials",
      faq: "FAQ",
      contact: "Contact",
      cta: "Free Consultation",
    },
    hero: {
      label: "Personal Training & Online Coaching",
      title: "Train With Purpose. Transform For Good.",
      description:
        "Personalized training and nutrition coaching built around your real life — not a generic plan copied from someone else's routine. Whether you're just starting out or getting back on track, we'll build a program that actually fits.",
      primaryCta: "Book a Free Consultation",
      secondaryCta: "Explore Programs",
      trust: {
        certified: "Certified Personal Trainer",
        experience: "Years of Experience",
        clients: "Clients Coached",
      },
      imageAlt: "Coach Nat training in the gym",
    },
    about: {
      label: "About the Coach",
      title: "A Coach Who Understands Real Life Gets in the Way",
      paragraphs: [
        "I got into coaching after years of trial and error with my own body — figuring things out the hard way with no one to guide me. What finally clicked was realizing that lasting change comes from a system built around you, not a one-size-fits-all plan.",
        "Over the past 7 years I've coached more than 200 clients, from complete beginners who'd never set foot in a gym to people getting back in shape after a long break. What I care about most is consistency you can actually maintain — not intensity that burns out in a week.",
        "My job is to build a plan around your schedule, the food you actually eat, and where your fitness stands today, then keep adjusting it based on real results.",
      ],
      certifications: [
        "NASM Certified Personal Trainer",
        "Precision Nutrition Level 1",
        "First Aid & CPR Certified",
      ],
      specialtiesTitle: "Specialties",
      specialties: [
        "Fat loss and body recomposition",
        "Muscle building for beginners and intermediates",
        "Nutrition coaching for long-term results",
        "Online programming for busy schedules",
      ],
      imageAlt: "Coach Nat in the training studio",
    },
    programs: {
      label: "Coaching Programs",
      title: "Choose the Format That Fits Your Life",
      description: "Every program starts with a conversation about your goals before we build a plan.",
      priceLabel: "Starting from",
      priceFrom: "$99 / month",
      items: [
        {
          name: "Personal Training",
          description:
            "One-on-one sessions in the gym with hands-on coaching every rep of the way. Best for clients who want close guidance and real-time feedback on form.",
          benefits: [
            "Real-time form correction and coaching cues",
            "Program adjusted live, every session",
            "Training schedule planned together",
          ],
          forWho: "Best for clients who want a coach by their side and accountability in the room",
          price: "Starting from $99 / month",
          cta: "I'm Interested",
        },
        {
          name: "Online Coaching",
          description:
            "A fully customized training and nutrition plan with ongoing check-ins through an app and direct messaging. Ideal for clients who already train at home or their own gym.",
          benefits: [
            "Training program updated weekly",
            "Nutrition guidance that fits your real life",
            "Direct messaging support all week",
          ],
          forWho: "Best for busy schedules, remote clients, or frequent travelers",
          price: "Starting from $79 / month",
          cta: "I'm Interested",
        },
        {
          name: "Transformation Program",
          description:
            "An intensive, longer-term program combining training, nutrition, and close progress tracking — built for real, lasting body composition change.",
          benefits: [
            "Structured 12+ week roadmap",
            "Regular check-ins and progress photos",
            "Strategy adjusted monthly based on real results",
          ],
          forWho: "Best for clients ready to commit and see a clear transformation",
          price: "Starting from $139 / month",
          cta: "I'm Interested",
        },
      ],
    },
    benefits: {
      label: "Why Train With Me",
      title: "What You Get Throughout Coaching",
      items: [
        {
          title: "A Plan Built Around You",
          description:
            "No templates. Every plan starts from your goals, your schedule, and what your body can currently handle.",
        },
        {
          title: "Evidence-Based Programming",
          description:
            "Every decision in your program is grounded in proven training and nutrition principles — not trends that disappear in a month.",
        },
        {
          title: "Nutrition Guidance You Can Follow",
          description:
            "No need to cut out every food you love. We build an eating pattern that fits your life and that you can sustain.",
        },
        {
          title: "Structured Progress Tracking",
          description:
            "Weight, measurements, and photos logged consistently, so you can see changes that are easy to miss day to day.",
        },
        {
          title: "Accountability When It Matters",
          description:
            "The days you lack motivation are exactly when coaching matters most. I'll be there to keep you moving forward.",
        },
        {
          title: "Ongoing Support, Not Just Sessions",
          description:
            "Message me anytime during the week — you don't have to wait for the next session to get a question answered.",
        },
      ],
    },
    transformations: {
      label: "Real Client Results",
      title: "Transformations That Actually Happened",
      description:
        "Results vary by individual, consistency, and starting point. The examples below are from clients who agreed to share their progress.",
      beforeLabel: "Before",
      afterLabel: "After",
      disclaimer:
        "Individual results vary based on consistency, genetics, and personal health factors.",
      items: [
        {
          name: "M.",
          duration: "12 Weeks",
          goal: "Fat Loss + Body Recomposition",
          result: "Steady fat loss while maintaining existing muscle mass.",
        },
        {
          name: "B.",
          duration: "16 Weeks",
          goal: "Muscle Building",
          result: "Consistent monthly strength gains and visible muscle growth.",
        },
        {
          name: "P.",
          duration: "20 Weeks",
          goal: "Postpartum Body Recomposition",
          result: "Regained strength and confidence in her body after childbirth.",
        },
      ],
    },
    process: {
      label: "How Coaching Works",
      title: "Getting Started Takes 4 Simple Steps",
      steps: [
        {
          number: "01",
          title: "Free Consultation",
          description: "We talk through your goals, lifestyle, and any limitations — no cost, no pressure.",
        },
        {
          number: "02",
          title: "Assessment & Goal Setting",
          description: "We assess your current fitness level and set clear, measurable goals.",
        },
        {
          number: "03",
          title: "Personalized Plan",
          description: "You get a training and nutrition plan built specifically around you.",
        },
        {
          number: "04",
          title: "Training, Tracking & Optimization",
          description: "You train, we track progress, and the plan gets refined as you go.",
        },
      ],
    },
    testimonials: {
      label: "Client Testimonials",
      title: "What Clients Say",
      demoNotice: "Demo testimonials for template purposes — replace with real client reviews before launch.",
      items: [
        {
          name: "Napas T.",
          program: "Online Coaching",
          quote:
            "The plan actually worked around my chaotic work schedule. I never felt boxed into a rigid routine I couldn't keep up with.",
          rating: 5,
        },
        {
          name: "Thanakorn C.",
          program: "Personal Training",
          quote:
            "What I appreciated most was that every exercise came with a reason. I finally understand my own body instead of just following instructions.",
          rating: 5,
        },
        {
          name: "Kamonchanok W.",
          program: "Transformation Program",
          quote:
            "Having someone track my progress and check in over 20 weeks kept me from quitting the way I always used to before.",
          rating: 5,
        },
      ],
    },
    faq: {
      label: "Frequently Asked Questions",
      title: "Still Have Questions?",
      items: [
        {
          question: "I'm a complete beginner — can I start?",
          answer:
            "Absolutely. Most of our programs are built to start from the ground up, and we'll teach proper form and fundamentals from day one.",
        },
        {
          question: "Do I need a gym membership?",
          answer:
            "Not necessarily. Personal Training happens in the gym, but Online Coaching can be adapted to train at home with whatever equipment you have.",
        },
        {
          question: "How does Online Coaching actually work?",
          answer:
            "After your consultation and planning session, you'll receive your training and nutrition program through an app, plus direct messaging access all week to adjust things as you progress.",
        },
        {
          question: "Do you provide nutrition guidance?",
          answer:
            "Yes — every program includes nutrition guidance tailored to your daily life, not a strict diet plan that's impossible to sustain.",
        },
        {
          question: "How long until I see results?",
          answer:
            "It depends on your goals and consistency. Most clients start noticing changes within 6–8 weeks of consistent training and nutrition.",
        },
        {
          question: "How do I get started?",
          answer:
            "Tap \"Book a Free Consultation\" to schedule a no-cost call. We'll talk through your goals and recommend the program that fits best.",
        },
      ],
    },
    finalCta: {
      title: "Ready to Start Your Transformation?",
      description:
        "You don't need to feel 100% ready — you just need to start the conversation. We'll build a plan around exactly where you are right now.",
      primaryCta: "Book a Free Consultation",
      secondaryCta: "Message on LINE",
    },
    contact: {
      label: "Get in Touch",
      title: "Start With a Free Consultation",
      description:
        "Fill out the form below, or reach out directly through whichever channel works best for you. We reply within 24 hours.",
      formNote:
        "Developer note: this form is not yet wired to a backend. Connect an API route or email service before using in production.",
      form: {
        name: "Name",
        namePlaceholder: "Your name",
        contactMethod: "Email or Phone",
        contactPlaceholder: "Email address or phone number",
        goal: "Your Goal",
        goalPlaceholder: "e.g. fat loss, muscle gain, recomposition",
        program: "Program of Interest",
        programPlaceholder: "Select a program",
        message: "Message",
        messagePlaceholder: "Tell us more about your goals or questions",
        submit: "Send Free Consultation Request",
        submitting: "Sending...",
        successTitle: "Message Sent",
        successMessage: "Thanks for reaching out! We'll get back to you within 24 hours.",
        errorTitle: "Something's Missing",
        errorMessage: "Please fill in all required fields before submitting.",
        required: "This field is required",
      },
      directTitle: "Direct Contact",
      channels: {
        line: "LINE",
        instagram: "Instagram",
        email: "Email",
        phone: "Phone",
      },
    },
    footer: {
      tagline: "Personal trainer and online coach helping you build a stronger, healthier body — for good.",
      quickLinks: "Quick Links",
      contactTitle: "Contact",
      legal: "Legal",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      rights: "All rights reserved.",
    },
    stickyCta: "Free Consultation",
  },
} as const;

export type ContentShape = typeof content.en;
