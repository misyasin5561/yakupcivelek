/**
 * Akademik veriler - Yayınlar, ödüller, konferanslar ve testimonial'lar
 */

/**
 * Akademik yayınlar
 */
export const publications = [
  {
    id: 1,
    title: "Modern Arap Edebiyatında Belağat Sanatlarının Yeri",
    authors: ["Yakup Civelek"],
    journal: "Ankara Üniversitesi İlahiyat Fakültesi Dergisi",
    year: 2023,
    volume: "64",
    issue: "2",
    pages: "123-145",
    doi: "10.1501/Ilhfak_0000001234",
    type: "makale",
    language: "tr",
    abstract: "Bu çalışmada modern Arap edebiyatında geleneksel belağat sanatlarının nasıl dönüştüğü incelenmiştir.",
    keywords: ["Belağat", "Modern Arap Edebiyatı", "Dil Sanatları"],
    downloadUrl: "https://example.com/publication1.pdf"
  },
  {
    id: 2,
    title: "Arap Dili Öğretiminde Teknoloji Kullanımı",
    authors: ["Yakup Civelek", "Mehmet Özkan"],
    journal: "Dil Eğitimi ve Araştırmaları Dergisi",
    year: 2023,
    volume: "9",
    issue: "1",
    pages: "67-89",
    doi: "10.1234/dear.2023.5678",
    type: "makale",
    language: "tr",
    abstract: "Dijital çağda Arap dili öğretiminde teknoloji entegrasyonu üzerine kapsamlı analiz.",
    keywords: ["Arap Dili", "Teknoloji", "Dil Öğretimi"],
    downloadUrl: "https://example.com/publication2.pdf"
  },
  {
    id: 3,
    title: "Classical Arabic Literature in Digital Age",
    authors: ["Yakup Civelek"],
    journal: "International Journal of Arabic Literature",
    year: 2022,
    volume: "15",
    issue: "3",
    pages: "234-256",
    doi: "10.1080/ijal.2022.1234567",
    type: "makale",
    language: "en",
    abstract: "Exploration of how classical Arabic literature adapts to digital preservation and study methods.",
    keywords: ["Arabic Literature", "Digital Humanities", "Classical Texts"],
    downloadUrl: "https://example.com/publication3.pdf"
  },
  {
    id: 4,
    title: "Çeviri Teorisi ve Arapça-Türkçe Çeviri Sorunları",
    authors: ["Yakup Civelek"],
    publisher: "Ankara Üniversitesi Yayınları",
    year: 2021,
    pages: "298",
    isbn: "978-605-123-456-7",
    type: "kitap",
    language: "tr",
    abstract: "Arapça-Türkçe çeviri sürecinde karşılaşılan sorunlar ve çözüm önerileri.",
    keywords: ["Çeviri", "Arapça", "Türkçe"]
  },
  {
    id: 5,
    title: "Arap Belağat Sanatlarında Mecaz Kullanımı",
    authors: ["Yakup Civelek"],
    conference: "Uluslararası Arap Dili ve Edebiyatı Kongresi",
    year: 2022,
    location: "İstanbul",
    type: "bildiri",
    language: "tr",
    abstract: "Klasik ve modern dönem Arap edebiyatında mecaz kullanımının karşılaştırmalı analizi.",
    keywords: ["Belağat", "Mecaz", "Arap Edebiyatı"]
  }
]

/**
 * Akademik ödüller ve başarılar
 */
export const awards = [
  {
    id: 1,
    title: "Yılın En İyi Akademik Çalışması Ödülü",
    institution: "Türkiye İlahiyat Derneği",
    year: 2023,
    category: "Akademik Başarı",
    description: "Arap dili ve edebiyatı alanındaki katkılarından dolayı verilen prestijli ödül.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/91d8fa5a-e7d0-460e-b9bd-939a7361da5c.jpg"
  },
  {
    id: 2,
    title: "Üstün Başarı Ödülü",
    institution: "Ankara Hacı Bayram Veli Üniversitesi",
    year: 2022,
    category: "Öğretim Üyesi",
    description: "Eğitim ve öğretimde gösterilen üstün performans nedeniyle alınan ödül.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/96da0645-dd13-41a7-91c6-8f8f0e45468f.jpg"
  },
  {
    id: 3,
    title: "Bilim İnsanı Ödülü",
    institution: "Türkiye Bilimler Akademisi",
    year: 2021,
    category: "Bilimsel Araştırma",
    description: "Arap dili araştırmalarındaki yenilikçi yaklaşımlar için verilen ödül.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/53e0e0d6-3cca-40f2-9ac4-515bd19a0ce5.jpg"
  },
  {
    id: 4,
    title: "En İyi Çeviri Ödülü",
    institution: "Çeviri Derneği",
    year: 2020,
    category: "Çeviri",
    description: "Arapça-Türkçe çeviri alanındaki üstün başarılardan dolayı alınan ödül.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/2cc0fafb-db2e-4e46-9c36-5769e4eab3b0.jpg"
  },
  {
    id: 5,
    title: "Hayırseverlik Ödülü",
    institution: "Eğitim Gönüllüleri Derneği",
    year: 2019,
    category: "Sosyal Sorumluluk",
    description: "Ücretsiz Arapça dersleri ve eğitim materyalleri paylaşımı için alınan ödül.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/bca8888f-53fe-4646-af9b-b3a7e70f9d93.jpg"
  }
]

/**
 * Konferans sunumları
 */
export const conferences = [
  {
    id: 1,
    title: "Dijital Çağda Arap Dili Öğretimi",
    conference: "Uluslararası Dil Eğitimi Kongresi",
    location: "Ankara, Türkiye",
    date: "2023-10-15",
    type: "Keynote",
    language: "tr",
    abstract: "Modern teknolojilerin Arap dili öğretiminde kullanımı ve etkileri üzerine kapsamlı sunum.",
    slides: "https://example.com/slides1.pdf",
    video: "https://example.com/video1.mp4"
  },
  {
    id: 2,
    title: "Translation Challenges in Arabic-Turkish Literature",
    conference: "International Conference on Translation Studies",
    location: "İstanbul, Türkiye",
    date: "2023-09-20",
    type: "Panel",
    language: "en",
    abstract: "Addressing the complexities of translating literary works between Arabic and Turkish.",
    slides: "https://example.com/slides2.pdf",
    video: "https://example.com/video2.mp4"
  },
  {
    id: 3,
    title: "Belağat Sanatlarının Güncel Yorumları",
    conference: "Klasik İslam Bilimleri Sempozyumu",
    location: "İzmir, Türkiye",
    date: "2023-07-12",
    type: "Bildiri",
    language: "tr",
    abstract: "Geleneksel belağat sanatlarının çağdaş edebiyat anlayışı çerçevesinde değerlendirilmesi.",
    slides: "https://example.com/slides3.pdf"
  },
  {
    id: 4,
    title: "Arabic Literature in the Digital Humanities",
    conference: "Digital Humanities Conference",
    location: "Berlin, Germany",
    date: "2022-11-25",
    type: "Workshop",
    language: "en",
    abstract: "How digital tools are transforming the study and preservation of Arabic literature.",
    slides: "https://example.com/slides4.pdf",
    video: "https://example.com/video4.mp4"
  },
  {
    id: 5,
    title: "40 Yıllık Öğretmenlik Deneyiminden Notlar",
    conference: "Eğitim Bilimleri Kongresi",
    location: "Konya, Türkiye",
    date: "2022-05-18",
    type: "Davetli Konuşma",
    language: "tr",
    abstract: "Uzun yıllık öğretmenlik deneyiminden çıkarılan dersler ve genç öğretmenlere tavsiyeler.",
    slides: "https://example.com/slides5.pdf"
  }
]

/**
 * Öğrenci testimonial'ları
 */
export const testimonials = [
  {
    id: 1,
    name: "Ahmet Yılmaz",
    role: "Yüksek Lisans Öğrencisi",
    university: "Ankara Hacı Bayram Veli Üniversitesi",
    year: 2023,
    rating: 5,
    text: "Prof. Dr. Yakup Civelek'in 40 yıllık deneyimi ve modern öğretim teknikleri sayesinde Arap dili öğrenmek çok keyifli hale geldi. Karmaşık belağat konularını bile anlaşılır şekilde anlatıyor.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/a4a4d5a4-1f61-48d9-a920-5dc9c3089fda.jpg",
    course: "Arap Belağatı"
  },
  {
    id: 2,
    name: "Fatma Özkan",
    role: "Doktora Öğrencisi",
    university: "Ankara Hacı Bayram Veli Üniversitesi",
    year: 2023,
    rating: 5,
    text: "Tez danışmanım olarak hem akademik hem de kişisel gelişimimde çok destek oldu. Araştırma metodolojisi konusunda çok değerli bilgiler paylaştı.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/037db71a-c8f9-4add-9deb-0158de997c4f.jpg",
    course: "Doktora Tez Danışmanlığı"
  },
  {
    id: 3,
    name: "Ömer Kaya",
    role: "Lisans Öğrencisi",
    university: "Ankara Hacı Bayram Veli Üniversitesi",
    year: 2022,
    rating: 5,
    text: "Arap edebiyatı derslerini o kadar güzel anlatıyor ki, sanki bir hikaye dinliyormuş gibi hissediyorum. Dersleri kaçırmak istemiyorum.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/54ecfffb-4def-4b9b-b7f2-97a6ecee02e3.jpg",
    course: "Arap Edebiyatı"
  },
  {
    id: 4,
    name: "Zeynep Demir",
    role: "Mezun Öğrenci",
    university: "Ankara Hacı Bayram Veli Üniversitesi",
    year: 2021,
    rating: 5,
    text: "Çeviri dersleri sayesinde profesyonel bir çevirmen oldum. Pratik örnekler ve gerçek hayat deneyimleri dersleri çok verimli kılıyor.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/190fde52-9a4e-4b02-b5e6-f59a24bd1116.jpg",
    course: "Çeviri Teknikleri"
  },
  {
    id: 5,
    name: "Mustafa Arslan",
    role: "Araştırma Görevlisi",
    university: "Gazi Üniversitesi",
    year: 2020,
    rating: 5,
    text: "Akademik yazım konusunda bana çok yardımcı oldu. Makale yazma sürecinde gösterdiği sabır ve rehberlik unutulmaz.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/dbd20867-3d7b-4299-b1ae-4e6157a8fd67.jpg",
    course: "Akademik Yazım"
  },
  {
    id: 6,
    name: "Ayşe Bulut",
    role: "Öğretmen",
    university: "Ankara Üniversitesi",
    year: 2019,
    rating: 5,
    text: "Kendisinden aldığım eğitim sayesinde şu an başarılı bir Arapça öğretmeniyim. Öğretmenlik tekniklerini mükemmel şekilde aktardı.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/aa9b5012-3755-42be-91f1-dda8707f01ec.jpg",
    course: "Dil Öğretimi"
  }
]

/**
 * Üniversite profil bilgileri
 */
export const universityProfile = {
  currentPosition: {
    title: "Profesör Doktor",
    department: "Arap Dili ve Edebiyatı Anabilim Dalı",
    faculty: "İlahiyat Fakültesi",
    university: "Ankara Hacı Bayram Veli Üniversitesi",
    startDate: "2010",
    profileUrl: "https://avesis.hacibayram.edu.tr/yakup.civelek",
    email: "yakup.civelek@gmail.com",
    universityEmail: "yakup.civelek@hbv.edu.tr",
    officePhone: "+90 312 546 15 33",
    officeAddress: "Ankara Hacı Bayram Veli Üniversitesi, İlahiyat Fakültesi, Arap Dili ve Edebiyatı ABD"
  },
  previousPositions: [
    {
      title: "Doçent Doktor",
      university: "Gazi Üniversitesi İlahiyat Fakültesi",
      period: "2000-2010"
    },
    {
      title: "Yardımcı Doçent Doktor",
      university: "Ankara Üniversitesi İlahiyat Fakültesi",
      period: "1995-2000"
    },
    {
      title: "Arapça Öğretmeni",
      institution: "Milli Eğitim Bakanlığı",
      period: "1985-1995"
    }
  ],
  courses: [
    "Arap Dili Grameri",
    "Arap Belağatı",
    "Arap Edebiyatı",
    "Çeviri Teknikleri",
    "Akademik Yazım",
    "Dil Öğretimi Yöntemleri"
  ],
  researchInterests: [
    "Arap Dili ve Edebiyatı",
    "Belağat Sanatları",
    "Çeviri Teorisi",
    "Dil Öğretimi",
    "Dijital Beşeri Bilimler",
    "Karşılaştırmalı Edebiyat"
  ]
}
