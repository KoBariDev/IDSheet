/* IDSheet — 证件照排版
   单文件脚本：规格定义 / 排版核心 / 界面生成 / 应用逻辑，依次合并 */

/* ===== 照片/纸张规格定义（原 phototypes.js） ===== */
// Photo types data - converted from phototype.txt with multi-language support
const PHOTO_TYPES = [
    // ID Photos
    { 
        name_zh: "1寸", 
        name_en: "1 Inch", 
        name_es: "1 Pulgada",
        name_fr: "1 Pouce",
        name_de: "1 Zoll",
        name_ja: "1インチ",
        name_ko: "1인치",
        name_ru: "1 Дюйм",
        name_ar: "1 بوصة",
        name_pt: "1 Polegada",
        width: 2.5, height: 3.5, category: "id" 
    },
    { 
        name_zh: "大一寸", 
        name_en: "Large 1 Inch", 
        name_es: "1 Pulgada Grande",
        name_fr: "1 Pouce Grand",
        name_de: "Großer 1 Zoll",
        name_ja: "大1インチ",
        name_ko: "대1인치",
        name_ru: "Большой 1 Дюйм",
        name_ar: "1 بوصة كبيرة",
        name_pt: "1 Polegada Grande",
        width: 3.3, height: 4.8, category: "id" 
    },
    { 
        name_zh: "小一寸", 
        name_en: "Small 1 Inch", 
        name_es: "1 Pulgada Pequeña",
        name_fr: "1 Pouce Petit",
        name_de: "Kleiner 1 Zoll",
        name_ja: "小1インチ",
        name_ko: "소1인치",
        name_ru: "Малый 1 Дюйм",
        name_ar: "1 بوصة صغيرة",
        name_pt: "1 Polegada Pequena",
        width: 2.2, height: 3.2, category: "id" 
    },
    { 
        name_zh: "彩色大一寸", 
        name_en: "Large 1 Inch (Color)", 
        name_es: "1 Pulgada Grande (Color)",
        name_fr: "1 Pouce Grand (Couleur)",
        name_de: "Großer 1 Zoll (Farbe)",
        name_ja: "大1インチ（カラー）",
        name_ko: "대1인치 (컬러)",
        name_ru: "Большой 1 Дюйм (Цвет)",
        name_ar: "1 بوصة كبيرة (ملون)",
        name_pt: "1 Polegada Grande (Cor)",
        width: 4.0, height: 5.5, category: "id" 
    },
    { 
        name_zh: "彩色小一寸", 
        name_en: "Small 1 Inch (Color)", 
        name_es: "1 Pulgada Pequeña (Color)",
        name_fr: "1 Pouce Petit (Couleur)",
        name_de: "Kleiner 1 Zoll (Farbe)",
        name_ja: "小1インチ（カラー）",
        name_ko: "소1인치 (컬러)",
        name_ru: "Малый 1 Дюйм (Цвет)",
        name_ar: "1 بوصة صغيرة (ملون)",
        name_pt: "1 Polegada Pequena (Cor)",
        width: 2.7, height: 3.8, category: "id" 
    },
    { 
        name_zh: "黑白大一寸", 
        name_en: "Large 1 Inch (B&W)", 
        name_es: "1 Pulgada Grande (B&N)",
        name_fr: "1 Pouce Grand (N&B)",
        name_de: "Großer 1 Zoll (S/W)",
        name_ja: "大1インチ（白黒）",
        name_ko: "대1인치 (흑백)",
        name_ru: "Большой 1 Дюйм (Ч/Б)",
        name_ar: "1 بوصة كبيرة (أبيض وأسود)",
        name_pt: "1 Polegada Grande (P&B)",
        width: 3.3, height: 4.8, category: "id" 
    },
    { 
        name_zh: "黑白小一寸", 
        name_en: "Small 1 Inch (B&W)", 
        name_es: "1 Pulgada Pequeña (B&N)",
        name_fr: "1 Pouce Petit (N&B)",
        name_de: "Kleiner 1 Zoll (S/W)",
        name_ja: "小1インチ（白黒）",
        name_ko: "소1인치 (흑백)",
        name_ru: "Малый 1 Дюйм (Ч/Б)",
        name_ar: "1 بوصة صغيرة (أبيض وأسود)",
        name_pt: "1 Polegada Pequena (P&B)",
        width: 2.2, height: 3.2, category: "id" 
    },
    { 
        name_zh: "2寸", 
        name_en: "2 Inch", 
        name_es: "2 Pulgadas",
        name_fr: "2 Pouces",
        name_de: "2 Zoll",
        name_ja: "2インチ",
        name_ko: "2인치",
        name_ru: "2 Дюйма",
        name_ar: "2 بوصة",
        name_pt: "2 Polegadas",
        width: 3.8, height: 5.1, category: "id" 
    },
    { 
        name_zh: "大二寸", 
        name_en: "Large 2 Inch", 
        name_es: "2 Pulgadas Grande",
        name_fr: "2 Pouces Grand",
        name_de: "Großer 2 Zoll",
        name_ja: "大2インチ",
        name_ko: "대2인치",
        name_ru: "Большой 2 Дюйма",
        name_ar: "2 بوصة كبيرة",
        name_pt: "2 Polegadas Grande",
        width: 3.5, height: 5.0, category: "id" 
    },
    { 
        name_zh: "小二寸", 
        name_en: "Small 2 Inch", 
        name_es: "2 Pulgadas Pequeña",
        name_fr: "2 Pouces Petit",
        name_de: "Kleiner 2 Zoll",
        name_ja: "小2インチ",
        name_ko: "소2인치",
        name_ru: "Малый 2 Дюйма",
        name_ar: "2 بوصة صغيرة",
        name_pt: "2 Polegadas Pequena",
        width: 3.5, height: 4.5, category: "id" 
    },
    
    // Documents
    { 
        name_zh: "身份证", 
        name_en: "Chinese ID Card", 
        name_es: "Carné de Identidad Chino",
        name_fr: "Carte d'Identité Chinoise",
        name_de: "Chinesischer Personalausweis",
        name_ja: "中国身分証",
        name_ko: "중국 신분증",
        name_ru: "Китайская ID Карта",
        name_ar: "بطاقة هوية صينية",
        name_pt: "Carteira de Identidade Chinesa",
        width: 2.2, height: 3.2, category: "document" 
    },
    { 
        name_zh: "第二代身份证", 
        name_en: "2nd Gen Chinese ID Card", 
        name_es: "Carné de Identidad Chino 2da Gen",
        name_fr: "Carte d'Identité Chinoise 2e Gén",
        name_de: "Chinesischer Personalausweis 2. Gen",
        name_ja: "中国身分証第2世代",
        name_ko: "중국 신분증 2세대",
        name_ru: "Китайская ID Карта 2-го Поколения",
        name_ar: "بطاقة هوية صينية الجيل الثاني",
        name_pt: "Carteira de Identidade Chinesa 2ª Geração",
        width: 2.6, height: 3.2, category: "document" 
    },
    { 
        name_zh: "驾驶证", 
        name_en: "Driver's License", 
        name_es: "Licencia de Conducir",
        name_fr: "Permis de Conduire",
        name_de: "Führerschein",
        name_ja: "運転免許証",
        name_ko: "운전면허증",
        name_ru: "Водительские Права",
        name_ar: "رخصة قيادة",
        name_pt: "Carteira de Motorista",
        width: 2.2, height: 3.2, category: "document" 
    },
    { 
        name_zh: "中国护照", 
        name_en: "Chinese Passport", 
        name_es: "Pasaporte Chino",
        name_fr: "Passeport Chinois",
        name_de: "Chinesischer Reisepass",
        name_ja: "中国パスポート",
        name_ko: "중국 여권",
        name_ru: "Китайский Паспорт",
        name_ar: "جواز سفر صيني",
        name_pt: "Passaporte Chinês",
        width: 3.3, height: 4.8, category: "document" 
    },
    { 
        name_zh: "赴美非移民签证", 
        name_en: "US Non-Immigrant Visa", 
        name_es: "Visa No Inmigrante EE.UU.",
        name_fr: "Visa Non-Immigrant US",
        name_de: "US Nicht-Einwanderer Visum",
        name_ja: "米国非移民ビザ",
        name_ko: "미국 비이민 비자",
        name_ru: "Виза США Неиммигранта",
        name_ar: "تأشيرة غير مهاجر أمريكية",
        name_pt: "Visto Não Imigrante EUA",
        width: 5.1, height: 5.1, category: "document" 
    },
    { 
        name_zh: "赴美移民签证", 
        name_en: "US Immigrant Visa", 
        name_es: "Visa Inmigrante EE.UU.",
        name_fr: "Visa Immigrant US",
        name_de: "US Einwanderer Visum",
        name_ja: "米国移民ビザ",
        name_ko: "미국 이민 비자",
        name_ru: "Виза США Иммигранта",
        name_ar: "تأشيرة مهاجر أمريكية",
        name_pt: "Visto Imigrante EUA",
        width: 3.5, height: 4.0, category: "document" 
    },
    { 
        name_zh: "加拿大签证", 
        name_en: "Canada Visa", 
        name_es: "Visa Canadiense",
        name_fr: "Visa Canadien",
        name_de: "Kanadisches Visum",
        name_ja: "カナダビザ",
        name_ko: "캐나다 비자",
        name_ru: "Канадская Виза",
        name_ar: "تأشيرة كندية",
        name_pt: "Visto Canadense",
        width: 3.5, height: 4.5, category: "document" 
    },
    { 
        name_zh: "英国签证", 
        name_en: "UK Visa", 
        name_es: "Visa Británica",
        name_fr: "Visa Britannique",
        name_de: "Britisches Visum",
        name_ja: "英国ビザ",
        name_ko: "영국 비자",
        name_ru: "Британская Виза",
        name_ar: "تأشيرة بريطانية",
        name_pt: "Visto Britânico",
        width: 3.5, height: 4.5, category: "document" 
    },
    { 
        name_zh: "澳大利亚签证", 
        name_en: "Australia Visa", 
        name_es: "Visa Australiana",
        name_fr: "Visa Australien",
        name_de: "Australisches Visum",
        name_ja: "オーストラリアビザ",
        name_ko: "호주 비자",
        name_ru: "Австралийская Виза",
        name_ar: "تأشيرة أسترالية",
        name_pt: "Visto Australiano",
        width: 3.5, height: 4.5, category: "document" 
    },
    { 
        name_zh: "日本签证", 
        name_en: "Japan Visa", 
        name_es: "Visa Japonesa",
        name_fr: "Visa Japonais",
        name_de: "Japanisches Visum",
        name_ja: "日本ビザ",
        name_ko: "일본 비자",
        name_ru: "Японская Виза",
        name_ar: "تأشيرة يابانية",
        name_pt: "Visto Japonês",
        width: 4.5, height: 4.5, category: "document" 
    },
    { 
        name_zh: "港澳通行证", 
        name_en: "HK/Macau Permit", 
        name_es: "Permiso HK/Macao",
        name_fr: "Permis HK/Macao",
        name_de: "HK/Macau Erlaubnis",
        name_ja: "香港・マカオ通行証",
        name_ko: "홍콩/마카오 통행증",
        name_ru: "Разрешение Гонконг/Макао",
        name_ar: "تصريح هونغ كونغ/ماكاو",
        name_pt: "Permissão HK/Macau",
        width: 3.3, height: 4.8, category: "document" 
    },
    { 
        name_zh: "香港特区护照", 
        name_en: "HK SAR Passport", 
        name_es: "Pasaporte RAE Hong Kong",
        name_fr: "Passeport RAE Hong Kong",
        name_de: "Hong Kong SAR Reisepass",
        name_ja: "香港特別行政区パスポート",
        name_ko: "홍콩 특별행정구 여권",
        name_ru: "Паспорт Гонконг САР",
        name_ar: "جواز سفر هونغ كونغ الخاص",
        name_pt: "Passaporte RAE Hong Kong",
        width: 4.0, height: 5.0, category: "document" 
    },
    { 
        name_zh: "普通证件照", 
        name_en: "Standard Document Photo", 
        name_es: "Foto de Documento Estándar",
        name_fr: "Photo de Document Standard",
        name_de: "Standard Dokumentfoto",
        name_ja: "標準身分証明書写真",
        name_ko: "표준 신분증 사진",
        name_ru: "Стандартное Фото Документа",
        name_ar: "صورة وثيقة قياسية",
        name_pt: "Foto de Documento Padrão",
        width: 3.3, height: 4.8, category: "document" 
    },
    { 
        name_zh: "机动车行驶证", 
        name_en: "Vehicle License", 
        name_es: "Licencia de Vehículo",
        name_fr: "Permis de Véhicule",
        name_de: "Fahrzeuglizenz",
        name_ja: "車両免許証",
        name_ko: "차량 면허증",
        name_ru: "Лицензия Транспортного Средства",
        name_ar: "رخصة مركبة",
        name_pt: "Licença de Veículo",
        width: 6.0, height: 8.8, category: "document" 
    },
    { 
        name_zh: "毕业生照", 
        name_en: "Graduate Photo", 
        name_es: "Foto de Graduado",
        name_fr: "Photo de Diplômé",
        name_de: "Absolventenfoto",
        name_ja: "卒業写真",
        name_ko: "졸업 사진",
        name_ru: "Фото Выпускника",
        name_ar: "صورة خريج",
        name_pt: "Foto de Formando",
        width: 3.3, height: 4.8, category: "document" 
    },
    { 
        name_zh: "在美申请申根签证", 
        name_en: "Schengen Visa (in US)", 
        name_es: "Visa Schengen (en EE.UU.)",
        name_fr: "Visa Schengen (aux US)",
        name_de: "Schengen Visum (in USA)",
        name_ja: "米国でのシェンゲンビザ申請",
        name_ko: "미국에서 신청하는 셍겐 비자",
        name_ru: "Шенгенская Виза (в США)",
        name_ar: "تأشيرة شنغن (في الولايات المتحدة)",
        name_pt: "Visto Schengen (nos EUA)",
        width: 3.0, height: 4.0, category: "document" 
    },
    { 
        name_zh: "国家司法考试报名2寸", 
        name_en: "National Judicial Exam 2 Inch", 
        name_es: "Examen Judicial Nacional 2 Pulgadas",
        name_fr: "Examen Judiciaire National 2 Pouces",
        name_de: "Nationale Justizprüfung 2 Zoll",
        name_ja: "国家司法試験申込2インチ",
        name_ko: "국가사법시험 신청 2인치",
        name_ru: "Национальный Судебный Экзамен 2 Дюйма",
        name_ar: "امتحان قضائي وطني 2 بوصة",
        name_pt: "Exame Judicial Nacional 2 Polegadas",
        width: 3.2, height: 4.6, category: "document" 
    },
    
    // Photo Paper Sizes
    { 
        name_zh: "5寸(3R)", 
        name_en: "5 Inch (3R)", 
        name_es: "5 Pulgadas (3R)",
        name_fr: "5 Pouces (3R)",
        name_de: "5 Zoll (3R)",
        name_ja: "5インチ (3R)",
        name_ko: "5인치 (3R)",
        name_ru: "5 Дюймов (3R)",
        name_ar: "5 بوصة (3R)",
        name_pt: "5 Polegadas (3R)",
        width: 12.7, height: 8.9, category: "paper" 
    },
    { 
        name_zh: "6寸(4R)", 
        name_en: "6 Inch (4R)", 
        name_es: "6 Pulgadas (4R)",
        name_fr: "6 Pouces (4R)",
        name_de: "6 Zoll (4R)",
        name_ja: "6インチ (4R)",
        name_ko: "6인치 (4R)",
        name_ru: "6 Дюймов (4R)",
        name_ar: "6 بوصة (4R)",
        name_pt: "6 Polegadas (4R)",
        width: 15.2, height: 10.2, category: "paper" 
    },
    { 
        name_zh: "7寸(5R)", 
        name_en: "7 Inch (5R)", 
        name_es: "7 Pulgadas (5R)",
        name_fr: "7 Pouces (5R)",
        name_de: "7 Zoll (5R)",
        name_ja: "7インチ (5R)",
        name_ko: "7인치 (5R)",
        name_ru: "7 Дюймов (5R)",
        name_ar: "7 بوصة (5R)",
        name_pt: "7 Polegadas (5R)",
        width: 17.8, height: 12.7, category: "paper" 
    },
    { 
        name_zh: "8寸(6R)", 
        name_en: "8 Inch (6R)", 
        name_es: "8 Pulgadas (6R)",
        name_fr: "8 Pouces (6R)",
        name_de: "8 Zoll (6R)",
        name_ja: "8インチ (6R)",
        name_ko: "8인치 (6R)",
        name_ru: "8 Дюймов (6R)",
        name_ar: "8 بوصة (6R)",
        name_pt: "8 Polegadas (6R)",
        width: 20.3, height: 15.2, category: "paper" 
    },
    { 
        name_zh: "10寸(8R)", 
        name_en: "10 Inch (8R)", 
        name_es: "10 Pulgadas (8R)",
        name_fr: "10 Pouces (8R)",
        name_de: "10 Zoll (8R)",
        name_ja: "10インチ (8R)",
        name_ko: "10인치 (8R)",
        name_ru: "10 Дюймов (8R)",
        name_ar: "10 بوصة (8R)",
        name_pt: "10 Polegadas (8R)",
        width: 25.4, height: 20.3, category: "paper" 
    },
    { 
        name_zh: "12寸", 
        name_en: "12 Inch", 
        name_es: "12 Pulgadas",
        name_fr: "12 Pouces",
        name_de: "12 Zoll",
        name_ja: "12インチ",
        name_ko: "12인치",
        name_ru: "12 Дюймов",
        name_ar: "12 بوصة",
        name_pt: "12 Polegadas",
        width: 25.40, height: 30.48, category: "paper" 
    },
    
    // Other Documents
    { 
        name_zh: "阿根廷签证", 
        name_en: "Argentina Visa", 
        name_es: "Visa Argentina",
        name_fr: "Visa Argentin",
        name_de: "Argentinisches Visum",
        name_ja: "アルゼンチンビザ",
        name_ko: "아르헨티나 비자",
        name_ru: "Аргентинская Виза",
        name_ar: "تأشيرة أرجنتينية",
        name_pt: "Visto Argentino",
        width: 4.0, height: 4.0, category: "document" 
    },
    { 
        name_zh: "意大利签证", 
        name_en: "Italy Visa", 
        name_es: "Visa Italiana",
        name_fr: "Visa Italien",
        name_de: "Italienisches Visum",
        name_ja: "イタリアビザ",
        name_ko: "이탈리아 비자",
        name_ru: "Итальянская Виза",
        name_ar: "تأشيرة إيطالية",
        name_pt: "Visto Italiano",
        width: 3.4, height: 4.0, category: "document" 
    },
    
    // Standard Paper Sizes
    { 
        name_zh: "A3", 
        name_en: "A3", 
        name_es: "A3",
        name_fr: "A3",
        name_de: "A3",
        name_ja: "A3",
        name_ko: "A3",
        name_ru: "A3",
        name_ar: "A3",
        name_pt: "A3",
        width: 29.7, height: 42.0, category: "paper" 
    },
    { 
        name_zh: "A4", 
        name_en: "A4", 
        name_es: "A4",
        name_fr: "A4",
        name_de: "A4",
        name_ja: "A4",
        name_ko: "A4",
        name_ru: "A4",
        name_ar: "A4",
        name_pt: "A4",
        width: 21.0, height: 29.7, category: "paper" 
    },
    { 
        name_zh: "A5", 
        name_en: "A5", 
        name_es: "A5",
        name_fr: "A5",
        name_de: "A5",
        name_ja: "A5",
        name_ko: "A5",
        name_ru: "A5",
        name_ar: "A5",
        name_pt: "A5",
        width: 14.8, height: 21.0, category: "paper" 
    },
    { 
        name_zh: "A6", 
        name_en: "A6", 
        name_es: "A6",
        name_fr: "A6",
        name_de: "A6",
        name_ja: "A6",
        name_ko: "A6",
        name_ru: "A6",
        name_ar: "A6",
        name_pt: "A6",
        width: 10.5, height: 14.8, category: "paper" 
    },
    { 
        name_zh: "B3", 
        name_en: "B3", 
        name_es: "B3",
        name_fr: "B3",
        name_de: "B3",
        name_ja: "B3",
        name_ko: "B3",
        name_ru: "B3",
        name_ar: "B3",
        name_pt: "B3",
        width: 50.0, height: 70.7, category: "paper" 
    },
    { 
        name_zh: "B4", 
        name_en: "B4", 
        name_es: "B4",
        name_fr: "B4",
        name_de: "B4",
        name_ja: "B4",
        name_ko: "B4",
        name_ru: "B4",
        name_ar: "B4",
        name_pt: "B4",
        width: 25.0, height: 35.3, category: "paper" 
    },
    { 
        name_zh: "B5", 
        name_en: "B5", 
        name_es: "B5",
        name_fr: "B5",
        name_de: "B5",
        name_ja: "B5",
        name_ko: "B5",
        name_ru: "B5",
        name_ar: "B5",
        name_pt: "B5",
        width: 17.6, height: 25.0, category: "paper" 
    },
    { 
        name_zh: "Letter", 
        name_en: "Letter", 
        name_es: "Carta",
        name_fr: "Lettre",
        name_de: "Letter",
        name_ja: "レター",
        name_ko: "레터",
        name_ru: "Letter",
        name_ar: "Letter",
        name_pt: "Carta",
        width: 21.59, height: 27.94, category: "paper" 
    },
    
    // Additional Types
    { 
        name_zh: "日本资格考试报名", 
        name_en: "Japan Exam Registration", 
        name_es: "Registro de Examen Japonés",
        name_fr: "Inscription d'Examen Japonais",
        name_de: "Japanische Prüfungsanmeldung",
        name_ja: "日本資格試験申込",
        name_ko: "일본 자격시험 신청",
        name_ru: "Регистрация на Японский Экзамен",
        name_ar: "تسجيل امتحان ياباني",
        name_pt: "Registro de Exame Japonês",
        width: 2.4, height: 3.0, category: "document" 
    },
    { 
        name_zh: "加拿大签证B", 
        name_en: "Canada Visa B", 
        name_es: "Visa Canadiense B",
        name_fr: "Visa Canadien B",
        name_de: "Kanadisches Visum B",
        name_ja: "カナダビザB",
        name_ko: "캐나다 비자 B",
        name_ru: "Канадская Виза B",
        name_ar: "تأشيرة كندية ب",
        name_pt: "Visto Canadense B",
        width: 5.0, height: 7.0, category: "document" 
    },
    { 
        name_zh: "结婚证照片", 
        name_en: "Marriage Certificate Photo", 
        name_es: "Foto de Certificado de Matrimonio",
        name_fr: "Photo de Certificat de Mariage",
        name_de: "Heiratsurkunde Foto",
        name_ja: "結婚証明書写真",
        name_ko: "결혼증명서 사진",
        name_ru: "Фото Свидетельства о Браке",
        name_ar: "صورة شهادة زواج",
        name_pt: "Foto de Certidão de Casamento",
        width: 6.0, height: 4.0, category: "document" 
    },
    { 
        name_zh: "赴美非移民签证(备选）", 
        name_en: "US Non-Immigrant Visa (Alt)", 
        name_es: "Visa No Inmigrante EE.UU. (Alt)",
        name_fr: "Visa Non-Immigrant US (Alt)",
        name_de: "US Nicht-Einwanderer Visum (Alt)",
        name_ja: "米国非移民ビザ（代替）",
        name_ko: "미국 비이민 비자 (대안)",
        name_ru: "Виза США Неиммигранта (Альт)",
        name_ar: "تأشيرة غير مهاجر أمريكية (بديل)",
        name_pt: "Visto Não Imigrante EUA (Alt)",
        width: 5.0, height: 5.0, category: "document" 
    },
    { 
        name_zh: "3.5x3.0", 
        name_en: "3.5x3.0", 
        name_es: "3.5x3.0",
        name_fr: "3.5x3.0",
        name_de: "3.5x3.0",
        name_ja: "3.5x3.0",
        name_ko: "3.5x3.0",
        name_ru: "3.5x3.0",
        name_ar: "3.5x3.0",
        name_pt: "3.5x3.0",
        width: 3.5, height: 3.0, category: "id" 
    },
    { 
        name_zh: "明信片", 
        name_en: "Postcard", 
        name_es: "Postal",
        name_fr: "Carte Postale",
        name_de: "Postkarte",
        name_ja: "はがき",
        name_ko: "엽서",
        name_ru: "Открытка",
        name_ar: "بطاقة بريدية",
        name_pt: "Cartão Postal",
        width: 14.8, height: 10.0, category: "paper" 
    },
    { 
        name_zh: "佳能4x6相纸", 
        name_en: "Canon 4x6 Photo Paper", 
        name_es: "Papel Fotográfico Canon 4x6",
        name_fr: "Papier Photo Canon 4x6",
        name_de: "Canon 4x6 Fotopapier",
        name_ja: "キヤノン4x6写真用紙",
        name_ko: "캐논 4x6 사진용지",
        name_ru: "Фотобумага Canon 4x6",
        name_ar: "ورق صور كانون 4x6",
        name_pt: "Papel Fotográfico Canon 4x6",
        width: 13.35, height: 8.9, category: "paper" 
    },
    { 
        name_zh: "2吋半身照", 
        name_en: "2 Inch Half Body", 
        name_es: "2 Pulgadas Medio Cuerpo",
        name_fr: "2 Pouces Demi Corps",
        name_de: "2 Zoll Halbkörper",
        name_ja: "2インチ半身",
        name_ko: "2인치 반신",
        name_ru: "2 Дюйма Полуфигура",
        name_ar: "2 بوصة نصف الجسم",
        name_pt: "2 Polegadas Meio Corpo",
        width: 4.2, height: 4.7, category: "id" 
    },
    { 
        name_zh: "某结婚照片", 
        name_en: "Some Marriage Photo", 
        name_es: "Alguna Foto de Boda",
        name_fr: "Quelque Photo de Mariage",
        name_de: "Irgendein Hochzeitsfoto",
        name_ja: "ある結婚写真",
        name_ko: "어떤 결혼 사진",
        name_ru: "Какое-то Свадебное Фото",
        name_ar: "صورة زواج ما",
        name_pt: "Alguma Foto de Casamento",
        width: 5.0, height: 4.0, category: "document" 
    },
    { 
        name_zh: "Hagaki", 
        name_en: "Hagaki", 
        name_es: "Hagaki",
        name_fr: "Hagaki",
        name_de: "Hagaki",
        name_ja: "はがき",
        name_ko: "하가키",
        name_ru: "Хагаки",
        name_ar: "هاغاكي",
        name_pt: "Hagaki",
        width: 10.0, height: 14.8, category: "paper" 
    },
    { 
        name_zh: "大二寸v2", 
        name_en: "Large 2 Inch v2", 
        name_es: "2 Pulgadas Grande v2",
        name_fr: "2 Pouces Grand v2",
        name_de: "Großer 2 Zoll v2",
        name_ja: "大2インチv2",
        name_ko: "대2인치v2",
        name_ru: "Большой 2 Дюйма v2",
        name_ar: "2 بوصة كبيرة v2",
        name_pt: "2 Polegadas Grande v2",
        width: 3.5, height: 5.3, category: "id" 
    },
    { 
        name_zh: "结婚登记照2022", 
        name_en: "Marriage Registration Photo 2022", 
        name_es: "Foto de Registro de Matrimonio 2022",
        name_fr: "Photo d'Enregistrement de Mariage 2022",
        name_de: "Heiratsregistrierung Foto 2022",
        name_ja: "結婚登録写真2022",
        name_ko: "결혼등록 사진 2022",
        name_ru: "Фото Регистрации Брака 2022",
        name_ar: "صورة تسجيل زواج 2022",
        name_pt: "Foto de Registro de Casamento 2022",
        width: 5.3, height: 3.5, category: "document" 
    },
    { 
        name_zh: "泰国落地签", 
        name_en: "Thailand Visa on Arrival", 
        name_es: "Visa Tailandesa a la Llegada",
        name_fr: "Visa Thaïlandais à l'Arrivée",
        name_de: "Thailand Visum bei Ankunft",
        name_ja: "タイランド到着ビザ",
        name_ko: "태국 도착 비자",
        name_ru: "Тайская Виза по Прибытии",
        name_ar: "تأشيرة تايلاند عند الوصول",
        name_pt: "Visto Tailandês na Chegada",
        width: 4.0, height: 6.0, category: "document" 
    },
    { 
        name_zh: "5.0cm x 5.5cm", 
        name_en: "5.0cm x 5.5cm", 
        name_es: "5.0cm x 5.5cm",
        name_fr: "5.0cm x 5.5cm",
        name_de: "5.0cm x 5.5cm",
        name_ja: "5.0cm x 5.5cm",
        name_ko: "5.0cm x 5.5cm",
        name_ru: "5.0cm x 5.5cm",
        name_ar: "5.0cm x 5.5cm",
        name_pt: "5.0cm x 5.5cm",
        width: 5.0, height: 5.5, category: "id" 
    }
];

// Helper functions
function getPhotoTypesByCategory(category) {
    return PHOTO_TYPES.filter(type => type.category === category);
}

function getPhotoTypeByIndex(index) {
    return PHOTO_TYPES[index] || null;
}

function getPhotoTypeByName(name) {
    return PHOTO_TYPES.find(type => type.name_zh === name) || null;
}

// Get photo type name based on language
function getPhotoTypeName(photoType, language = 'en') {
    if (!photoType) return '';
    
    // Map language codes to name field keys
    const nameFieldMap = {
        'en': 'name_en',
        'zh': 'name_zh',
        'es': 'name_es',
        'fr': 'name_fr',
        'de': 'name_de',
        'ja': 'name_ja',
        'ko': 'name_ko',
        'ru': 'name_ru',
        'ar': 'name_ar',
        'pt': 'name_pt'
    };
    
    const nameField = nameFieldMap[language];
    if (nameField && photoType[nameField]) {
        return photoType[nameField];
    }
    
    // Fallback to English, then Chinese, then any available name
    return photoType.name_en || photoType.name_zh || photoType.name || '';
}

// Get photo types with localized names
function getPhotoTypesByCategoryLocalized(category, language = 'en') {
    const types = getPhotoTypesByCategory(category);
    return types.map(type => ({
        ...type,
        name: getPhotoTypeName(type, language)
    }));
}

// Get all available languages for photo types
function getAvailablePhotoTypeLanguages() {
    return ['en', 'zh', 'es', 'fr', 'de', 'ja', 'ko', 'ru', 'ar', 'pt'];
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        PHOTO_TYPES, 
        getPhotoTypesByCategory, 
        getPhotoTypeByIndex, 
        getPhotoTypeByName,
        getPhotoTypeName,
        getPhotoTypesByCategoryLocalized,
        getAvailablePhotoTypeLanguages
    };
} 
/* ===== 排版核心（原 sandphoto.js） ===== */
class SandPhoto {
    constructor() {
        this.CM_PER_INCH = 2.54;
        this.DPI = 600;
        // Browsers cap canvas area; beyond it the canvas silently fails to
        // render or export. Only iOS is tight enough to matter in practice, so
        // desktops keep full 600 DPI rather than losing quality needlessly.
        this.MAX_CANVAS_PIXELS = this.detectMaxCanvasPixels();
        this.containerWidth = 0;
        this.containerHeight = 0;
        this.targetWidth = 0;
        this.targetHeight = 0;
        this.canvas = null;
        this.ctx = null;
        this.gapPx = 5; // default gap between photos in pixels
        this.lastLayout = null; // stores positions for preview rendering
    }

    // Convert centimeters to pixels
    getPixelFromCM(value) {
        return Math.floor(value * this.DPI / this.CM_PER_INCH);
    }

    // Usable canvas area for this device. iOS Safari refuses to render or
    // export canvases beyond ~16.7M pixels, which is what made large sheets
    // fail there; other platforms are far more generous.
    detectMaxCanvasPixels() {
        const IOS_LIMIT = 16777216;
        const DESKTOP_LIMIT = 268435456;

        if (typeof navigator === 'undefined') {
            return DESKTOP_LIMIT;
        }
        const ua = navigator.userAgent || '';
        // iPadOS reports itself as a Mac, so check for touch support too.
        const isIOS = /iPad|iPhone|iPod/.test(ua)
            || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

        return isIOS ? IOS_LIMIT : DESKTOP_LIMIT;
    }

    // Number of canvas pixels a paper of this size needs at the current DPI
    getPaperPixelCount(widthCM, heightCM) {
        return this.getPixelFromCM(widthCM) * this.getPixelFromCM(heightCM);
    }

    // Lower the DPI when the requested paper would exceed the canvas limit, so
    // large sheets (A4 and up) still render and download on phones. Returns the
    // DPI actually in effect. Must be called before setContainerSize/setTargetSize
    // so every measurement is computed consistently.
    fitDpiToPaper(widthCM, heightCM, maxPixels = this.MAX_CANVAS_PIXELS) {
        const needed = this.getPaperPixelCount(widthCM, heightCM);
        if (needed <= maxPixels) {
            return this.DPI;
        }
        // Canvas area grows with the square of the DPI.
        const scale = Math.sqrt(maxPixels / needed);
        this.DPI = Math.max(150, Math.floor(this.DPI * scale));
        return this.DPI;
    }

    // Set container (paper) size in centimeters
    setContainerSize(width, height) {
        this.containerWidth = this.getPixelFromCM(width);
        this.containerHeight = this.getPixelFromCM(height);
    }

    // Set target (photo) size in centimeters
    setTargetSize(width, height) {
        this.targetWidth = this.getPixelFromCM(width);
        this.targetHeight = this.getPixelFromCM(height);
    }

    // Set gap between photos in pixels
    setGapPixels(pixels) {
        this.gapPx = Math.max(0, Math.floor(pixels));
    }

    // Set gap between photos in centimeters
    setGapCM(cm) {
        this.gapPx = Math.max(0, this.getPixelFromCM(cm));
    }

    // Create empty canvas with background color
    createEmptyImage(bgColorId) {
        this.canvas = document.createElement('canvas');
        this.canvas.width = this.containerWidth;
        this.canvas.height = this.containerHeight;
        this.ctx = this.canvas.getContext('2d');

        // Always set background to white
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.fillRect(0, 0, this.containerWidth, this.containerHeight);

        // Add watermark
        // Determine language for watermark
        let lang = 'en';
        if (window && window.sandPhotoApp && window.sandPhotoApp.config && window.sandPhotoApp.config.language) {
            lang = window.sandPhotoApp.config.language.toLowerCase();
        } else if (typeof SandPhotoApp !== 'undefined' && SandPhotoApp.prototype && SandPhotoApp.prototype.config && SandPhotoApp.prototype.config.language) {
            lang = SandPhotoApp.prototype.config.language.toLowerCase();
        }
        let watermark = (lang === 'zh') ? 'www.sandcomp.com/blog/sandphoto' : 'www.sandcomp.com/blog/sandphoto-en';
        this.ctx.fillStyle = "#888888";
        this.ctx.font = "16px Arial";
        const textMetrics = this.ctx.measureText(watermark);
        this.ctx.fillText(watermark, 
            this.containerWidth - textMetrics.width - 10, 
            this.containerHeight - 10);
    }

    // Helper to get border color from separatorColorId
    getBorderColor(separatorColorId) {
        switch (separatorColorId) {
            case 'white': return '#FFFFFF';
            case 'gray': return '#808080';
            default: return '#000078'; // blue
        }
    }

    // Process and place photos on the canvas
    putPhoto(imageElement, separatorColorId = "blue") {
        const img = imageElement;
        const w = img.naturalWidth;
        const h = img.naturalHeight;

        // Calculate crop dimensions to fit target size
        const ratio1 = w / this.targetWidth;
        const ratio2 = h / this.targetHeight;
        let cutW, cutH, cutX, cutY;

        if (ratio1 > ratio2) {
            cutW = this.targetWidth * ratio2;
            cutH = h;
            cutX = (w - cutW) / 2;
            cutY = 0;
        } else {
            cutH = this.targetHeight * ratio1;
            cutW = w;
            cutY = (h - cutH) / 2;
            cutX = 0;
        }

        const GAP = this.gapPx;

        // Calculate how many photos can fit
        let wn = Math.floor(this.containerWidth / (this.targetWidth + GAP));
        let hn = Math.floor(this.containerHeight / (this.targetHeight + GAP));

        // Try rotated layout
        let wn2 = Math.floor(this.containerHeight / (this.targetWidth + GAP));
        let hn2 = Math.floor(this.containerWidth / (this.targetHeight + GAP));

        let rotated = false;
        let finalContainerWidth = this.containerWidth;
        let finalContainerHeight = this.containerHeight;
        
        if (wn2 * hn2 > wn * hn) {
            // Use rotated layout
            rotated = true;
            wn = wn2;
            hn = hn2;
            // Swap container dimensions for rotated layout
            [finalContainerWidth, finalContainerHeight] = [this.containerHeight, this.containerWidth];
        }

        // Create canvas with proper dimensions
        this.containerWidth = finalContainerWidth;
        this.containerHeight = finalContainerHeight;
        this.createEmptyImage(separatorColorId);

        // Calculate starting position to center the photos
        const totalWidth = wn * (this.targetWidth + GAP) - GAP;
        const totalHeight = hn * (this.targetHeight + GAP) - GAP;
        const wStart = (this.containerWidth - totalWidth) / 2;
        const hStart = (this.containerHeight - totalHeight) / 2;

        // Determine border color
        let borderColor = this.getBorderColor(separatorColorId);

        // Prepare layout capture
        const items = [];

        // Place photos on canvas
        for (let i = 0; i < wn; i++) {
            const posX = wStart + (this.targetWidth + GAP) * i;
            for (let j = 0; j < hn; j++) {
                const posY = hStart + (this.targetHeight + GAP) * j;
                const dx = Math.round(posX);
                const dy = Math.round(posY);
                this.ctx.drawImage(img,
                    cutX, cutY, cutW, cutH,  // Source rectangle
                    dx, dy, this.targetWidth, this.targetHeight  // Destination rectangle
                );
                // Draw 1px border around each photo
                this.ctx.save();
                this.ctx.strokeStyle = borderColor;
                this.ctx.lineWidth = 1;
                this.ctx.strokeRect(dx + 0.5, dy + 0.5, this.targetWidth - 1, this.targetHeight - 1);
                this.ctx.restore();

                // Capture layout item
                items.push({
                    x: dx,
                    y: dy,
                    w: this.targetWidth,
                    h: this.targetHeight,
                    img: img,
                    crop: { sx: cutX, sy: cutY, sw: cutW, sh: cutH }
                });
            }
        }

        // Save layout for preview rendering
        this.lastLayout = {
            containerWidth: this.containerWidth,
            containerHeight: this.containerHeight,
            items: items,
            borderColor: borderColor
        };

        return wn * hn;
    }

    // Process and place multiple photos on the canvas
    putMultiplePhotos(photoDataArray, separatorColorId = "blue") {
        if (!photoDataArray || photoDataArray.length === 0) {
            return 0;
        }

        // Calculate total photos needed
        const totalPhotos = photoDataArray.reduce((sum, photo) => sum + photo.copies, 0);
        
        if (totalPhotos === 0) {
            return 0;
        }

        const GAP = this.gapPx;

        // Calculate optimal layout for total photos
        let bestLayout = this.calculateOptimalLayout(totalPhotos, GAP);
        
        if (!bestLayout) {
            // Fallback: calculate maximum possible photos and fit as many as possible
            const maxCols = Math.floor(this.containerWidth / (this.targetWidth + GAP));
            const maxRows = Math.floor(this.containerHeight / (this.targetHeight + GAP));
            const maxPhotos = maxCols * maxRows;
            
            // Try rotated layout
            const maxColsRotated = Math.floor(this.containerHeight / (this.targetWidth + GAP));
            const maxRowsRotated = Math.floor(this.containerWidth / (this.targetHeight + GAP));
            const maxPhotosRotated = maxColsRotated * maxRowsRotated;
            
            if (maxPhotosRotated > maxPhotos) {
                bestLayout = {
                    cols: maxColsRotated,
                    rows: maxRowsRotated,
                    containerWidth: this.containerHeight,
                    containerHeight: this.containerWidth
                };
            } else {
                bestLayout = {
                    cols: maxCols,
                    rows: maxRows,
                    containerWidth: this.containerWidth,
                    containerHeight: this.containerHeight
                };
            }
        }

        // Create canvas with proper dimensions
        this.containerWidth = bestLayout.containerWidth;
        this.containerHeight = bestLayout.containerHeight;
        this.createEmptyImage(separatorColorId);

        // Calculate starting position to center the photos
        const totalWidth = bestLayout.cols * (this.targetWidth + GAP) - GAP;
        const totalHeight = bestLayout.rows * (this.targetHeight + GAP) - GAP;
        const wStart = (this.containerWidth - totalWidth) / 2;
        const hStart = (this.containerHeight - totalHeight) / 2;

        // Determine border color
        let borderColor = this.getBorderColor(separatorColorId);

        // Prepare layout capture
        const items = [];

        // Place photos on canvas
        let placedCount = 0;
        let photoIndex = 0;
        let currentPhotoCopies = 0;
        const maxSlots = bestLayout.cols * bestLayout.rows;

        for (let i = 0; i < bestLayout.cols && placedCount < Math.min(totalPhotos, maxSlots); i++) {
            const posX = wStart + (this.targetWidth + GAP) * i;
            for (let j = 0; j < bestLayout.rows && placedCount < Math.min(totalPhotos, maxSlots); j++) {
                const posY = hStart + (this.targetHeight + GAP) * j;
                const dx = Math.round(posX);
                const dy = Math.round(posY);
                
                // Get current photo and its crop dimensions
                if (currentPhotoCopies <= 0 && photoIndex < photoDataArray.length) {
                    const photoData = photoDataArray[photoIndex];
                    const img = photoData.image;
                    const w = img.naturalWidth;
                    const h = img.naturalHeight;

                    // Calculate crop dimensions to fit target size
                    const ratio1 = w / this.targetWidth;
                    const ratio2 = h / this.targetHeight;
                    let cutW, cutH, cutX, cutY;

                    if (ratio1 > ratio2) {
                        cutW = this.targetWidth * ratio2;
                        cutH = h;
                        cutX = (w - cutW) / 2;
                        cutY = 0;
                    } else {
                        cutH = this.targetHeight * ratio1;
                        cutW = w;
                        cutY = (h - cutH) / 2;
                        cutX = 0;
                    }

                    // Store crop info for this photo
                    this.currentPhotoCrop = { cutX, cutY, cutW, cutH };
                    currentPhotoCopies = photoData.copies;
                    photoIndex++;
                }

                // Draw the current photo
                if (this.currentPhotoCrop) {
                    const img = photoDataArray[photoIndex - 1].image;
                    this.ctx.drawImage(img, 
                        this.currentPhotoCrop.cutX, this.currentPhotoCrop.cutY, 
                        this.currentPhotoCrop.cutW, this.currentPhotoCrop.cutH,  // Source rectangle
                        dx, dy, this.targetWidth, this.targetHeight  // Destination rectangle
                    );
                    
                    // Draw 1px border around each photo
                    this.ctx.save();
                    this.ctx.strokeStyle = borderColor;
                    this.ctx.lineWidth = 1;
                    this.ctx.strokeRect(dx + 0.5, dy + 0.5, this.targetWidth - 1, this.targetHeight - 1);
                    this.ctx.restore();

                    // Capture layout item
                    items.push({
                        x: dx,
                        y: dy,
                        w: this.targetWidth,
                        h: this.targetHeight,
                        img: img,
                        crop: {
                            sx: this.currentPhotoCrop.cutX,
                            sy: this.currentPhotoCrop.cutY,
                            sw: this.currentPhotoCrop.cutW,
                            sh: this.currentPhotoCrop.cutH
                        }
                    });
                }

                placedCount++;
                currentPhotoCopies--;
            }
        }

        // Save layout for preview rendering
        this.lastLayout = {
            containerWidth: this.containerWidth,
            containerHeight: this.containerHeight,
            items: items,
            borderColor: borderColor
        };

        return placedCount;
    }

    // Compute the centered crop rectangle to fit an image into a target size
    computeCrop(img, targetW, targetH) {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const ratio1 = w / targetW;
        const ratio2 = h / targetH;
        let sw, sh, sx, sy;

        if (ratio1 > ratio2) {
            sw = targetW * ratio2;
            sh = h;
            sx = (w - sw) / 2;
            sy = 0;
        } else {
            sh = targetH * ratio1;
            sw = w;
            sy = (h - sh) / 2;
            sx = 0;
        }

        return { sx, sy, sw, sh };
    }

    // Pack rectangles of possibly different sizes into a container using a
    // first-fit-decreasing-height shelf algorithm. Rows are centered both
    // horizontally and vertically. Returns the rectangles that fit.
    packShelves(rects, containerW, containerH, gap) {
        // Sort by height descending so equal-height photos group into the same
        // rows (e.g. all 2 inch on one shelf, all 1 inch on another).
        const sorted = [...rects].sort((a, b) => b.h - a.h);

        // Build rows greedily.
        const rows = [];
        let current = { items: [], width: 0, height: 0 };
        for (const r of sorted) {
            // Skip rectangles that can never fit the container width.
            if (r.w > containerW) {
                continue;
            }
            const addW = (current.items.length > 0 ? gap : 0) + r.w;
            if (current.items.length > 0 && current.width + addW > containerW) {
                rows.push(current);
                current = { items: [], width: 0, height: 0 };
            }
            current.width += (current.items.length > 0 ? gap : 0) + r.w;
            current.items.push(r);
            current.height = Math.max(current.height, r.h);
        }
        if (current.items.length > 0) {
            rows.push(current);
        }

        // Keep the rows that fit vertically. Rows are ordered tall to short, so
        // a row that doesn't fit may still be followed by shorter rows that do;
        // skip (continue) rather than stop (break).
        const fitRows = [];
        let totalHeight = 0;
        for (const row of rows) {
            const newHeight = totalHeight + (fitRows.length > 0 ? gap : 0) + row.height;
            if (newHeight > containerH) {
                continue;
            }
            totalHeight = newHeight;
            fitRows.push(row);
        }

        // Center the whole block vertically, each row horizontally, and each
        // item vertically within its row.
        const placed = [];
        let y = (containerH - totalHeight) / 2;
        for (const row of fitRows) {
            let x = (containerW - row.width) / 2;
            for (const it of row.items) {
                placed.push({
                    x: x,
                    y: y + (row.height - it.h) / 2,
                    w: it.w,
                    h: it.h,
                    img: it.img,
                    crop: it.crop
                });
                x += it.w + gap;
            }
            y += row.height + gap;
        }

        return { placed };
    }

    // Process and place photos of possibly different sizes (mixed-size layout)
    // photoDataArray: [{ image, width (cm), height (cm), copies }]
    putMixedPhotos(photoDataArray, separatorColorId = "blue") {
        if (!photoDataArray || photoDataArray.length === 0) {
            return 0;
        }

        const GAP = this.gapPx;

        // Expand into a flat list of individual photo rectangles (one per copy),
        // computing the crop once per distinct photo/size.
        const rects = [];
        for (const photo of photoDataArray) {
            const targetW = this.getPixelFromCM(photo.width);
            const targetH = this.getPixelFromCM(photo.height);
            const copies = Math.max(0, parseInt(photo.copies) || 0);
            if (targetW <= 0 || targetH <= 0 || copies === 0) {
                continue;
            }
            const crop = this.computeCrop(photo.image, targetW, targetH);
            for (let c = 0; c < copies; c++) {
                rects.push({ w: targetW, h: targetH, img: photo.image, crop: crop });
            }
        }

        if (rects.length === 0) {
            return 0;
        }

        // Try both paper orientations and keep whichever fits more photos.
        const portrait = this.packShelves(rects, this.containerWidth, this.containerHeight, GAP);
        const landscape = this.packShelves(rects, this.containerHeight, this.containerWidth, GAP);

        let chosen, finalWidth, finalHeight;
        if (landscape.placed.length > portrait.placed.length) {
            chosen = landscape;
            finalWidth = this.containerHeight;
            finalHeight = this.containerWidth;
        } else {
            chosen = portrait;
            finalWidth = this.containerWidth;
            finalHeight = this.containerHeight;
        }

        // Create canvas with proper dimensions
        this.containerWidth = finalWidth;
        this.containerHeight = finalHeight;
        this.createEmptyImage(separatorColorId);

        // Determine border color
        const borderColor = this.getBorderColor(separatorColorId);

        // Prepare layout capture
        const items = [];

        // Place photos on canvas
        for (const p of chosen.placed) {
            const dx = Math.round(p.x);
            const dy = Math.round(p.y);
            this.ctx.drawImage(p.img,
                p.crop.sx, p.crop.sy, p.crop.sw, p.crop.sh,  // Source rectangle
                dx, dy, p.w, p.h  // Destination rectangle
            );
            // Draw 1px border around each photo
            this.ctx.save();
            this.ctx.strokeStyle = borderColor;
            this.ctx.lineWidth = 1;
            this.ctx.strokeRect(dx + 0.5, dy + 0.5, p.w - 1, p.h - 1);
            this.ctx.restore();

            // Capture layout item
            items.push({
                x: dx,
                y: dy,
                w: p.w,
                h: p.h,
                img: p.img,
                crop: { sx: p.crop.sx, sy: p.crop.sy, sw: p.crop.sw, sh: p.crop.sh }
            });
        }

        // Save layout for preview rendering
        this.lastLayout = {
            containerWidth: this.containerWidth,
            containerHeight: this.containerHeight,
            items: items,
            borderColor: borderColor
        };

        return chosen.placed.length;
    }

    // Process and place photos on the canvas with specified count
    putPhotoWithCount(imageElement, separatorColorId = "blue", targetCount) {
        const img = imageElement;
        const w = img.naturalWidth;
        const h = img.naturalHeight;

        // Calculate crop dimensions to fit target size
        const ratio1 = w / this.targetWidth;
        const ratio2 = h / this.targetHeight;
        let cutW, cutH, cutX, cutY;

        if (ratio1 > ratio2) {
            cutW = this.targetWidth * ratio2;
            cutH = h;
            cutX = (w - cutW) / 2;
            cutY = 0;
        } else {
            cutH = this.targetHeight * ratio1;
            cutW = w;
            cutY = (h - cutH) / 2;
            cutX = 0;
        }

        const GAP = this.gapPx;

        // Calculate optimal layout for the target count
        let bestLayout = this.calculateOptimalLayout(targetCount, GAP);
        
        if (!bestLayout) {
            // Fallback to maximum layout if target count is too high
            return this.putPhoto(imageElement, separatorColorId);
        }

        // Create canvas with proper dimensions
        this.containerWidth = bestLayout.containerWidth;
        this.containerHeight = bestLayout.containerHeight;
        this.createEmptyImage(separatorColorId);

        // Calculate starting position to center the photos
        const totalWidth = bestLayout.cols * (this.targetWidth + GAP) - GAP;
        const totalHeight = bestLayout.rows * (this.targetHeight + GAP) - GAP;
        const wStart = (this.containerWidth - totalWidth) / 2;
        const hStart = (this.containerHeight - totalHeight) / 2;

        // Determine border color
        let borderColor = this.getBorderColor(separatorColorId);

        // Prepare layout capture
        const items = [];

        // Place photos on canvas up to the target count
        let placedCount = 0;
        for (let i = 0; i < bestLayout.cols && placedCount < targetCount; i++) {
            const posX = wStart + (this.targetWidth + GAP) * i;
            for (let j = 0; j < bestLayout.rows && placedCount < targetCount; j++) {
                const posY = hStart + (this.targetHeight + GAP) * j;
                const dx = Math.round(posX);
                const dy = Math.round(posY);
                this.ctx.drawImage(img,
                    cutX, cutY, cutW, cutH,  // Source rectangle
                    dx, dy, this.targetWidth, this.targetHeight  // Destination rectangle
                );
                // Draw 1px border around each photo
                this.ctx.save();
                this.ctx.strokeStyle = borderColor;
                this.ctx.lineWidth = 1;
                this.ctx.strokeRect(dx + 0.5, dy + 0.5, this.targetWidth - 1, this.targetHeight - 1);
                this.ctx.restore();
                // Capture layout item
                items.push({
                    x: dx,
                    y: dy,
                    w: this.targetWidth,
                    h: this.targetHeight,
                    img: img,
                    crop: { sx: cutX, sy: cutY, sw: cutW, sh: cutH }
                });
                placedCount++;
            }
        }

        // Save layout for preview rendering
        this.lastLayout = {
            containerWidth: this.containerWidth,
            containerHeight: this.containerHeight,
            items: items,
            borderColor: borderColor
        };

        return placedCount;
    }

    // Calculate optimal layout for target photo count
    calculateOptimalLayout(targetCount, gap) {
        const maxCols = Math.floor(this.containerWidth / (this.targetWidth + gap));
        const maxRows = Math.floor(this.containerHeight / (this.targetHeight + gap));
        const maxPhotos = maxCols * maxRows;

        // Try rotated layout
        const maxColsRotated = Math.floor(this.containerHeight / (this.targetWidth + gap));
        const maxRowsRotated = Math.floor(this.containerWidth / (this.targetHeight + gap));
        const maxPhotosRotated = maxColsRotated * maxRowsRotated;

        let bestLayout = null;
        let bestScore = Infinity;

        // Check normal orientation
        if (maxPhotos >= targetCount) {
            // Try different arrangements to find the most square-like layout
            for (let cols = 1; cols <= Math.min(maxCols, targetCount); cols++) {
                const rows = Math.ceil(targetCount / cols);
                if (rows <= maxRows) {
                    const score = Math.abs(cols - rows); // Prefer square-like arrangements
                    if (score < bestScore) {
                        bestScore = score;
                        bestLayout = {
                            cols: cols,
                            rows: rows,
                            containerWidth: this.containerWidth,
                            containerHeight: this.containerHeight
                        };
                    }
                }
            }
        }

        // Check rotated orientation
        if (maxPhotosRotated >= targetCount) {
            // Try different arrangements to find the most square-like layout
            for (let cols = 1; cols <= Math.min(maxColsRotated, targetCount); cols++) {
                const rows = Math.ceil(targetCount / cols);
                if (rows <= maxRowsRotated) {
                    const score = Math.abs(cols - rows); // Prefer square-like arrangements
                    if (score < bestScore) {
                        bestScore = score;
                        bestLayout = {
                            cols: cols,
                            rows: rows,
                            containerWidth: this.containerHeight,
                            containerHeight: this.containerWidth
                        };
                    }
                }
            }
        }

        return bestLayout;
    }

    // Get preview canvas (scaled down for display)
    getPreviewCanvas(maxWidth = 800, maxHeight = 600) {
        const previewCanvas = document.createElement('canvas');
        const previewCtx = previewCanvas.getContext('2d');

        // If we have layout info, render preview from layout to preserve 1px lines
        if (this.lastLayout && this.lastLayout.items && this.lastLayout.items.length > 0) {
            const cw = this.lastLayout.containerWidth;
            const ch = this.lastLayout.containerHeight;
            const scale = Math.min(maxWidth / cw, maxHeight / ch, 1);
            const pw = Math.max(1, Math.floor(cw * scale));
            const ph = Math.max(1, Math.floor(ch * scale));
            previewCanvas.width = pw;
            previewCanvas.height = ph;

            // background
            previewCtx.fillStyle = '#FFFFFF';
            previewCtx.fillRect(0, 0, pw, ph);

            // draw items
            previewCtx.imageSmoothingEnabled = false;
            const borderColor = this.lastLayout.borderColor || '#000078';
            for (const it of this.lastLayout.items) {
                const dx = Math.round(it.x * scale);
                const dy = Math.round(it.y * scale);
                const dw = Math.max(1, Math.floor(it.w * scale));
                const dh = Math.max(1, Math.floor(it.h * scale));
                previewCtx.drawImage(
                    it.img,
                    it.crop.sx, it.crop.sy, it.crop.sw, it.crop.sh,
                    dx, dy, dw, dh
                );
                previewCtx.save();
                previewCtx.strokeStyle = borderColor;
                previewCtx.lineWidth = 1;
                previewCtx.strokeRect(dx + 0.5, dy + 0.5, dw - 1, dh - 1);
                previewCtx.restore();
            }

            return previewCanvas;
        }

        // Fallback: scale the full canvas
        // Calculate scale to fit within max dimensions
        const ratio1 = this.containerWidth / maxWidth;
        const ratio2 = this.containerHeight / maxHeight;
        const rawRatio = Math.max(ratio1, ratio2);
        let ratio = rawRatio >= 1 ? Math.ceil(rawRatio) : 1;
        const finalW = Math.max(1, Math.floor(this.containerWidth / ratio));
        const finalH = Math.max(1, Math.floor(this.containerHeight / ratio));
        previewCanvas.width = finalW;
        previewCanvas.height = finalH;
        previewCtx.imageSmoothingEnabled = false;
        previewCtx.drawImage(this.canvas, 0, 0, finalW, finalH);
        return previewCanvas;
    }

    // Download the generated image
    downloadImage(filename) {
        if (!this.canvas) {
            throw new Error("No image generated yet");
        }

        // Resolves once the download has been triggered, rejects on failure.
        // Errors used to be thrown inside the async toBlob callback, where no
        // caller could catch them, so a failed export looked like a dead button.
        return new Promise((resolve, reject) => {
            const run = () => {
                this.canvas.toBlob((blob) => {
                    if (!blob) {
                        // Typically the canvas exceeded the browser's limits.
                        const err = new Error('Canvas export failed; the sheet is probably too large for this browser.');
                        err.code = 'CANVAS_TOO_LARGE';
                        reject(err);
                        return;
                    }
                    try {
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = filename;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        // Revoking immediately can cancel the download in some
                        // browsers, so let it start first.
                        setTimeout(() => URL.revokeObjectURL(url), 10000);
                        resolve();
                    } catch (err) {
                        reject(err);
                    }
                }, 'image/jpeg', 1.0);
            };

            try {
                run();
            } catch (err) {
                reject(err);
            }
        });
    }

    // Get the main canvas for high-quality output
    getCanvas() {
        return this.canvas;
    }

    // Clean up resources
    destroy() {
        if (this.canvas) {
            this.canvas.width = 0;
            this.canvas.height = 0;
            this.canvas = null;
            this.ctx = null;
        }
    }

    // Debug method to log layout information
    debugLayout(targetCount, gap = 5) {
        const layout = this.calculateOptimalLayout(targetCount, gap);
        if (layout) {
            console.log(`Layout for ${targetCount} photos:`, {
                cols: layout.cols,
                rows: layout.rows,
                totalSlots: layout.cols * layout.rows,
                containerWidth: layout.containerWidth,
                containerHeight: layout.containerHeight
            });
        } else {
            console.log(`No layout found for ${targetCount} photos`);
        }
        return layout;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SandPhoto;
} 
/* ===== 界面生成与多语言（原 ui-generator.js） ===== */
class UIGenerator {
    constructor(config = {}) {
        this.config = {
            language: 'en',
            previewType: 'img', // 'img' or 'canvas'
            texts: {
                // Photo size section
                photoSizeTitle: 'Photo Size',
                selectPhotoSize: 'Select Photo Size',
                customSize: 'Custom Size',
                customWidth: 'Custom Width (cm):',
                customHeight: 'Custom Height (cm):',
                
                // Paper size section
                paperSizeTitle: 'Paper Size',
                selectPaperSize: 'Select Paper Size',
                
                // Separator color section
                bgColorTitle: 'Separator Color',
                bgColorDescription: 'Choose the separator line color between photos',
                colorStepDescription: 'Color settings',
                blue: 'Blue',
                white: 'White',
                gray: 'Gray',

                // Background-fill (replace photo background) section
                bgFillTitle: 'Background Color',
                bgFillDescription: 'Replace the photo background with a solid color (runs in your browser)',
                bgFillKeep: 'Keep Original',
                bgFillWhite: 'White',
                bgFillBlue: 'Blue',
                bgFillRed: 'Red',
                bgFillGray: 'Gray',
                bgFillDownloading: 'Downloading model (first use only)…',
                bgFillProcessing: 'Removing background…',
                bgFillError: 'Background removal failed. Keeping the original photo.',

                // Photo count section
                photoCountTitle: 'Photo Count',
                selectPhotoCount: 'Select Photo Count',
                auto: 'Auto (Maximum)',
                custom: 'Custom',
                customCount: 'Custom Photo Count:',
                
                // File upload section
                uploadTitle: 'Upload Photo(s)',
                uploadDescription: 'Upload your photos to be arranged on the sheet',
                dragDropText: 'Drag and drop photos here or click to select files',
                selectFile: 'Select Files',
                multiPhotoMode: 'Multi-Photo Mode',
                singlePhotoMode: 'Single Photo Mode',
                addPhoto: 'Add Photo',
                removePhoto: 'Remove',
                photoCopies: 'Copies:',
                photoSize: 'Size:',

                // Preview section
                previewTitle: 'Preview',
                previewEmpty: 'Upload a photo and the print sheet will appear here',
                uploadedPhotos: 'Uploaded Photos',
                photoCountText: 'Photo Count:',
                downloadText: 'Download',
                
                // Gap section
                gapTitle: 'Gap Between Photos',
                gapLabel: 'Gap (mm):',
                gapDescription: 'Set space between photos for easier cutting',
                
                // Messages
                selectImageFile: 'Please select an image file.',
                fileSizeLimit: 'File size must be less than 8MB.',
                invalidCustomSize: 'Please enter valid custom dimensions (width and height must be greater than 0).',
                customSizeLimit: 'Custom dimensions cannot exceed 50cm. Please enter smaller values.',
                invalidPhotoCount: 'Please enter a valid photo count (must be greater than 0).',
                photoCountLimit: 'Custom photo count cannot exceed 100. Please enter a smaller value.',
                previewError: 'Error generating preview. Please try again.',
                generatePreviewFirst: 'Please generate a preview first.',
                selectValidSizes: 'Please select valid photo and paper sizes.',
                downloadError: 'Error downloading image. Please try again.',
                downloadTooLarge: 'Could not generate the file: this paper size is too large for this device. Please pick a smaller paper size (e.g. 6 inch) and try again.',
                dpiReduced: 'Output resolution reduced to {dpi} DPI so this paper size works on your device.',
                
                ...config.texts
            },
            ...config
        };
    }

    // Step heading: badge (第一步 / Step 1) + description, as a real heading
    stepTitle(badgeText, descriptionText) {
        const title = document.createElement('h2');
        title.className = 'step-title';
        const badge = document.createElement('span');
        badge.className = 'step-badge';
        badge.textContent = badgeText;
        const desc = document.createElement('span');
        desc.className = 'step-desc';
        desc.textContent = descriptionText;
        title.appendChild(badge);
        title.appendChild(desc);
        return title;
    }

    // Generate a complete form container
    generateFormContainer(containerId = 'sandphoto-form') {
        const container = document.createElement('div');
        container.id = containerId;
        container.className = 'sandphoto-form';
        
        // Generate all form sections
        const steps = [
            this.generatePhotoSizeSection(),
            this.generatePaperSizeSection(),
            this.generateBgColorSection(),
            this.generateGapSection(),
            this.generatePhotoCountSection(),
            this.generateUploadSection()
        ];
        steps.forEach(step => container.appendChild(step));
        container.appendChild(this.generatePreviewSection());
        container.appendChild(this.generateDownloadSection());

        // Steps 1-6 become a single-open accordion (Radix/shadcn pattern:
        // button header with aria-expanded, animated height, chevron),
        // so the preview below stays on the first screen.
        this.setupAccordion(steps);

        return container;
    }

// Turn each step panel into a collapsible accordion item. The header
    // shows the current value as a summary, so a closed step still tells
    // the user what is selected. Only one step is open at a time; the
    // upload step starts open.
    setupAccordion(steps) {
        const summaryFor = (step) => {
            const selectedText = (id) => {
                const el = step.querySelector('#' + id);
                return el && el.selectedOptions && el.selectedOptions[0]
                    ? el.selectedOptions[0].textContent.trim() : '';
            };
            if (step.classList.contains('step-photo-size')) return selectedText('targetType');
            if (step.classList.contains('step-paper-size')) return selectedText('containerType');
            if (step.classList.contains('step-color')) {
                return selectedText('bgColor') + ' · ' +
                    (this.config.texts.bgFillTitle || 'Background') + ' ' + selectedText('bgFillColor');
            }
            if (step.classList.contains('step-gap')) {
                const el = step.querySelector('#gapMm');
                return el ? el.value + ' mm' : '';
            }
            if (step.classList.contains('step-photo-count')) {
                const select = step.querySelector('#photoCountSelect');
                if (select && select.value === 'custom') {
                    const custom = step.querySelector('#customPhotoCount');
                    return custom && custom.value ? custom.value : selectedText('photoCountSelect');
                }
                return selectedText('photoCountSelect');
            }
            if (step.classList.contains('step-upload')) {
                const multi = step.querySelector('input[name="uploadMode"][value="multi"]');
                const modeText = multi && multi.checked
                    ? this.config.texts.multiPhotoMode : this.config.texts.singlePhotoMode;
                const single = step.querySelector('#filename');
                const multiInput = step.querySelector('#multiFilename');
                if (multi && multi.checked && multiInput && multiInput.files.length) {
                    return modeText + ' · ' + multiInput.files.length;
                }
                if (single && single.files.length) {
                    return modeText + ' · ' + single.files[0].name;
                }
                return modeText;
            }
            return '';
        };

        steps.forEach((step, index) => {
            const title = step.querySelector('.step-title');
            if (!title) return;

            const toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'step-toggle';
            toggle.setAttribute('aria-expanded', 'false');
            while (title.firstChild) toggle.appendChild(title.firstChild);

            const summary = document.createElement('span');
            summary.className = 'step-summary';
            const chevron = document.createElement('span');
            chevron.className = 'step-chevron';
            chevron.setAttribute('aria-hidden', 'true');
            chevron.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
            toggle.appendChild(summary);
            toggle.appendChild(chevron);
            title.appendChild(toggle);

            const body = document.createElement('div');
            body.className = 'step-body';
            const inner = document.createElement('div');
            inner.className = 'step-body-inner';
            while (title.nextSibling) inner.appendChild(title.nextSibling);
            body.appendChild(inner);
            step.appendChild(body);

            const updateSummary = () => {
                const next = summaryFor(step);
                if (summary.textContent !== next) summary.textContent = next;
            };
            updateSummary();
            step.addEventListener('change', updateSummary);
            step.addEventListener('input', updateSummary);
            // Options are populated after construction (app.js fills the
            // size selects), so refresh once they land.
            new MutationObserver(updateSummary).observe(step, { childList: true, subtree: true });

            // Animate height with WAAPI (measured-height accordion): the
            // grid-template-rows 0fr trick does not collapse reliably in
            // Safari, and WAAPI retargets cleanly when interrupted.
            const animateBody = (targetStep, open) => {
                const targetBody = targetStep.querySelector('.step-body');
                const targetToggle = targetStep.querySelector('.step-toggle');
                if (!targetBody) return;
                const start = targetBody.offsetHeight;
                targetStep.classList.toggle('open', open);
                if (targetToggle) targetToggle.setAttribute('aria-expanded', String(open));
                const end = open ? targetBody.scrollHeight : 0;
                targetBody.getAnimations().forEach(a => a.cancel());
                if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || start === end) {
                    targetBody.style.height = open ? 'auto' : '0px';
                    return;
                }
                targetBody.style.height = start + 'px';
                const anim = targetBody.animate(
                    [{ height: start + 'px' }, { height: end + 'px' }],
                    { duration: 260, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' }
                );
                anim.onfinish = () => { targetBody.style.height = open ? 'auto' : '0px'; };
            };
            step._animateBody = animateBody;

            toggle.addEventListener('click', () => {
                const willOpen = !step.classList.contains('open');
                steps.forEach(other => {
                    if (other !== step && other.classList.contains('open')) {
                        other._animateBody(other, false);
                    }
                });
                animateBody(step, willOpen);
            });

            // All steps start collapsed so the preview shares the first screen
        });
    }

    // Generate photo size selection section
    generatePhotoSizeSection() {
        const section = document.createElement('div');
        section.className = 'form-step step-photo-size';

        const title = this.stepTitle(this.config.texts.photoSizeTitle, this.config.texts.selectPhotoSize);

        const select = document.createElement('select');
        select.id = 'targetType';
        select.name = 'targetType';
        select.className = 'form-control';
        select.setAttribute('aria-label', this.config.texts.selectPhotoSize);
        select.innerHTML = `<option value="">${this.config.texts.selectPhotoSize}</option>`;
        
        const customSection = this.generateCustomSizeSection();
        
        section.appendChild(title);
        section.appendChild(select);
        section.appendChild(customSection);
        
        return section;
    }

    // Generate gap (spacing) section
    generateGapSection() {
        const section = document.createElement('div');
        section.className = 'form-step step-gap';

        const title = this.stepTitle(this.config.texts.gapTitle || 'Gap Between Photos', this.config.texts.gapDescription || 'Set space between photos for easier cutting');

        const wrapper = document.createElement('div');
        wrapper.className = 'inline-field';

        const label = document.createElement('label');
        label.htmlFor = 'gapMm';
        label.textContent = (this.config.texts.gapLabel || 'Gap (mm):');

        const input = document.createElement('input');
        input.type = 'number';
        input.id = 'gapMm';
        input.name = 'gapMm';
        input.className = 'form-control input-narrow';
        input.min = '0';
        input.max = '50';
        input.step = '1';
        input.inputMode = 'numeric';
        input.autocomplete = 'off';
        input.value = '5';
        
        wrapper.appendChild(label);
        wrapper.appendChild(input);
        
        section.appendChild(title);
        section.appendChild(wrapper);
        
        return section;
    }

    // Generate custom size inputs
    generateCustomSizeSection() {
        const section = document.createElement('div');
        section.id = 'customSizeSection';
        section.className = 'custom-size-section';
        section.style.display = 'none';
        
        const flexContainer = document.createElement('div');
        flexContainer.className = 'custom-size-row';
        
        const widthDiv = document.createElement('div');
        widthDiv.className = 'field';
        
        const widthLabel = document.createElement('label');
        widthLabel.htmlFor = 'customWidth';
        widthLabel.textContent = this.config.texts.customWidth;
        
        const widthInput = document.createElement('input');
        widthInput.type = 'number';
        widthInput.id = 'customWidth';
        widthInput.name = 'customWidth';
        widthInput.className = 'form-control';
        widthInput.inputMode = 'decimal';
        widthInput.autocomplete = 'off';
        widthInput.min = '0.1';
        widthInput.max = '50';
        widthInput.step = '0.1';
        widthInput.placeholder = 'Width';
        
        const heightDiv = document.createElement('div');
        heightDiv.className = 'field';
        
        const heightLabel = document.createElement('label');
        heightLabel.htmlFor = 'customHeight';
        heightLabel.textContent = this.config.texts.customHeight;
        
        const heightInput = document.createElement('input');
        heightInput.type = 'number';
        heightInput.id = 'customHeight';
        heightInput.name = 'customHeight';
        heightInput.className = 'form-control';
        heightInput.inputMode = 'decimal';
        heightInput.autocomplete = 'off';
        heightInput.min = '0.1';
        heightInput.max = '50';
        heightInput.step = '0.1';
        heightInput.placeholder = 'Height';
        
        widthDiv.appendChild(widthLabel);
        widthDiv.appendChild(widthInput);
        heightDiv.appendChild(heightLabel);
        heightDiv.appendChild(heightInput);
        
        flexContainer.appendChild(widthDiv);
        flexContainer.appendChild(heightDiv);
        section.appendChild(flexContainer);
        
        return section;
    }

    // Generate paper size selection section
    generatePaperSizeSection() {
        const section = document.createElement('div');
        section.className = 'form-step step-paper-size';

        const title = this.stepTitle(this.config.texts.paperSizeTitle, this.config.texts.selectPaperSize);

        const select = document.createElement('select');
        select.id = 'containerType';
        select.name = 'containerType';
        select.className = 'form-control';
        select.setAttribute('aria-label', this.config.texts.selectPaperSize);
        select.innerHTML = `<option value="">${this.config.texts.selectPaperSize}</option>`;
        
        section.appendChild(title);
        section.appendChild(select);
        
        return section;
    }

    // Generate background color selection section
    generateBgColorSection() {
        const section = document.createElement('div');
        section.className = 'form-step step-color';

        const title = this.stepTitle(this.config.texts.bgColorTitle, this.config.texts.colorStepDescription || 'Color settings');

        const select = document.createElement('select');
        select.id = 'bgColor';
        select.name = 'bgColor';
        select.className = 'form-control';
        select.setAttribute('aria-label', this.config.texts.bgColorDescription);
        
        const colors = [
            { value: 'blue', text: this.config.texts.blue, selected: true },
            { value: 'white', text: this.config.texts.white, selected: false },
            { value: 'gray', text: this.config.texts.gray, selected: false }
        ];
        
        colors.forEach(color => {
            const option = document.createElement('option');
            option.value = color.value;
            option.textContent = color.text;
            if (color.selected) option.selected = true;
            select.appendChild(option);
        });
        
        // The step heading is a general "Color settings" so both the separator
        // color and the photo background color read as parts of this one step.
        const separatorDesc = document.createElement('div');
        separatorDesc.textContent = this.config.texts.bgColorDescription;
        separatorDesc.className = 'field-hint';

        section.appendChild(title);
        section.appendChild(separatorDesc);
        section.appendChild(select);
        // Photo background replacement lives in this same color step
        section.appendChild(this.generateBgFillGroup());

        return section;
    }

    // Generate the background-fill sub-group. This lives inside the color
    // (separator) step rather than being its own numbered step, so it doesn't
    // break the "Step 1 / Step 2 / ..." rhythm.
    generateBgFillGroup() {
        const group = document.createElement('div');
        group.id = 'bgFillGroup';
        group.className = 'sub-field';

        const label = document.createElement('label');
        label.htmlFor = 'bgFillColor';
        label.textContent = (this.config.texts.bgFillTitle || 'Background Color') + ': ';
        label.className = 'sub-label';

        const desc = document.createElement('span');
        desc.textContent = this.config.texts.bgFillDescription || 'Replace the photo background with a solid color (runs in your browser)';
        desc.className = 'field-hint';

        const select = document.createElement('select');
        select.id = 'bgFillColor';
        select.name = 'bgFillColor';
        select.className = 'form-control';

        const options = [
            { value: 'keep', text: this.config.texts.bgFillKeep || 'Keep Original', selected: true },
            { value: 'white', text: this.config.texts.bgFillWhite || 'White' },
            { value: 'blue', text: this.config.texts.bgFillBlue || 'Blue' },
            { value: 'red', text: this.config.texts.bgFillRed || 'Red' },
            { value: 'gray', text: this.config.texts.bgFillGray || 'Gray' }
        ];

        options.forEach(opt => {
            const optionElement = document.createElement('option');
            optionElement.value = opt.value;
            optionElement.textContent = opt.text;
            if (opt.selected) optionElement.selected = true;
            select.appendChild(optionElement);
        });

        // Status line shown while the background is being removed
        const status = document.createElement('div');
        status.id = 'bgFillStatus';
        status.className = 'status-line';
        status.setAttribute('aria-live', 'polite');
        status.style.display = 'none';

        group.appendChild(label);
        group.appendChild(desc);
        group.appendChild(select);
        group.appendChild(status);

        return group;
    }

    // Generate photo count selection section
    generatePhotoCountSection() {
        const section = document.createElement('div');
        section.className = 'form-step step-photo-count';

        const title = this.stepTitle(this.config.texts.photoCountTitle, this.config.texts.selectPhotoCount);

        const select = document.createElement('select');
        select.id = 'photoCountSelect';
        select.name = 'photoCountSelect';
        select.className = 'form-control';
        select.setAttribute('aria-label', this.config.texts.selectPhotoCount);
        
        const options = [
            { value: 'auto', text: this.config.texts.auto, selected: true },
            { value: '1', text: '1' },
            { value: '2', text: '2' },
            { value: '4', text: '4' },
            { value: '6', text: '6' },
            { value: '8', text: '8' },
            { value: '12', text: '12' },
            { value: '16', text: '16' },
            { value: '20', text: '20' },
            { value: '24', text: '24' },
            { value: 'custom', text: this.config.texts.custom }
        ];
        
        options.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option.value;
            optionElement.textContent = option.text;
            if (option.selected) optionElement.selected = true;
            select.appendChild(optionElement);
        });
        
        const customSection = this.generateCustomCountSection();
        
        section.appendChild(title);
        section.appendChild(select);
        section.appendChild(customSection);
        
        return section;
    }

    // Generate custom count input
    generateCustomCountSection() {
        const section = document.createElement('div');
        section.id = 'photoCountSection';
        section.className = 'photo-count-section';
        section.style.display = 'none';
        
        const label = document.createElement('label');
        label.htmlFor = 'customPhotoCount';
        label.textContent = this.config.texts.customCount;
        
        const input = document.createElement('input');
        input.type = 'number';
        input.id = 'customPhotoCount';
        input.name = 'customPhotoCount';
        input.className = 'form-control';
        input.inputMode = 'numeric';
        input.autocomplete = 'off';
        input.min = '1';
        input.max = '100';
        input.step = '1';
        input.placeholder = '10';
        
        section.appendChild(label);
        section.appendChild(input);
        
        return section;
    }

    // Generate file upload section
    generateUploadSection() {
        const section = document.createElement('div');
        section.className = 'form-step step-upload';

        const title = this.stepTitle(this.config.texts.uploadTitle, this.config.texts.uploadDescription);

        // Mode toggle
        const modeToggle = document.createElement('div');
        modeToggle.className = 'mode-toggle';

        const singleModeLabel = document.createElement('label');
        singleModeLabel.className = 'mode-option';
        
        const singleModeRadio = document.createElement('input');
        singleModeRadio.type = 'radio';
        singleModeRadio.name = 'uploadMode';
        singleModeRadio.value = 'single';
        singleModeRadio.checked = true;
        
        singleModeLabel.appendChild(singleModeRadio);
        singleModeLabel.appendChild(document.createTextNode(this.config.texts.singlePhotoMode));
        
        const multiModeLabel = document.createElement('label');
        multiModeLabel.className = 'mode-option';
        
        const multiModeRadio = document.createElement('input');
        multiModeRadio.type = 'radio';
        multiModeRadio.name = 'uploadMode';
        multiModeRadio.value = 'multi';
        
        multiModeLabel.appendChild(multiModeRadio);
        multiModeLabel.appendChild(document.createTextNode(this.config.texts.multiPhotoMode));
        
        modeToggle.appendChild(singleModeLabel);
        modeToggle.appendChild(multiModeLabel);
        
        // Single photo upload area
        const singleUploadArea = document.createElement('div');
        singleUploadArea.id = 'singleUploadArea';
        singleUploadArea.className = 'upload-area';
        singleUploadArea.setAttribute('role', 'button');
        singleUploadArea.tabIndex = 0;
        singleUploadArea.setAttribute('aria-label', this.config.texts.dragDropText);
        
        const icon = document.createElement('div');
        icon.className = 'upload-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0 4 4m-4-4L8 8"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>';
        
        const text = document.createElement('p');
        text.textContent = this.config.texts.dragDropText;
        
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.id = 'filename';
        fileInput.accept = 'image/*';
        fileInput.style.display = 'none';
        
        singleUploadArea.appendChild(icon);
        singleUploadArea.appendChild(text);
        singleUploadArea.appendChild(fileInput);
        
        // Multi-photo upload area
        const multiUploadArea = document.createElement('div');
        multiUploadArea.id = 'multiUploadArea';
        multiUploadArea.className = 'upload-area';
        multiUploadArea.setAttribute('role', 'button');
        multiUploadArea.tabIndex = 0;
        multiUploadArea.setAttribute('aria-label', this.config.texts.dragDropText);
        multiUploadArea.style.display = 'none';
        
        const multiIcon = document.createElement('div');
        multiIcon.className = 'upload-icon';
        multiIcon.setAttribute('aria-hidden', 'true');
        multiIcon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0 4 4m-4-4L8 8"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>';
        
        const multiText = document.createElement('p');
        multiText.textContent = this.config.texts.dragDropText;
        
        const multiFileInput = document.createElement('input');
        multiFileInput.type = 'file';
        multiFileInput.id = 'multiFilename';
        multiFileInput.accept = 'image/*';
        multiFileInput.multiple = true;
        multiFileInput.style.display = 'none';
        
        multiUploadArea.appendChild(multiIcon);
        multiUploadArea.appendChild(multiText);
        multiUploadArea.appendChild(multiFileInput);
        
        // Photo list container
        const photoListContainer = document.createElement('div');
        photoListContainer.id = 'photoListContainer';
        photoListContainer.className = 'photo-list-container';
        photoListContainer.style.display = 'none';

        const photoListTitle = document.createElement('h3');
        photoListTitle.className = 'photo-list-title';
        photoListTitle.textContent = this.config.texts.uploadedPhotos || 'Uploaded Photos';

        const photoList = document.createElement('div');
        photoList.id = 'photoList';
        photoList.className = 'photo-list';
        
        photoListContainer.appendChild(photoListTitle);
        photoListContainer.appendChild(photoList);
        
        section.appendChild(title);
        section.appendChild(modeToggle);
        section.appendChild(singleUploadArea);
        section.appendChild(multiUploadArea);
        section.appendChild(photoListContainer);
        
        return section;
    }

    // Generate preview section
    generatePreviewSection() {
        const section = document.createElement('div');
        section.id = 'previewContainer';
        section.className = 'preview-container preview-step';

        const title = document.createElement('h2');
        title.className = 'preview-title';
        title.textContent = this.config.texts.previewTitle;

        // Empty state: a blank print sheet, shown until a photo is uploaded
        const emptyState = document.createElement('div');
        emptyState.id = 'previewEmpty';
        emptyState.className = 'preview-empty';
        const slots = document.createElement('div');
        slots.className = 'preview-slots';
        slots.setAttribute('aria-hidden', 'true');
        for (let i = 0; i < 8; i++) {
            slots.appendChild(document.createElement('span'));
        }
        const emptyText = document.createElement('p');
        emptyText.textContent = this.config.texts.previewEmpty || 'Upload a photo and the print sheet will appear here';
        emptyState.appendChild(slots);
        emptyState.appendChild(emptyText);
        
        let previewElement;
        if (this.config.previewType === 'canvas') {
            previewElement = document.createElement('canvas');
            previewElement.id = 'previewCanvas';
            previewElement.width = 800;
            previewElement.height = 600;
        } else {
            previewElement = document.createElement('img');
            previewElement.id = 'previewImg';
            previewElement.alt = 'Preview Image';
        }
        
        const countInfo = document.createElement('p');
        countInfo.id = 'photoCountInfo';
        countInfo.className = 'photo-count-info';
        countInfo.setAttribute('aria-live', 'polite');
        countInfo.style.display = 'none';
        countInfo.innerHTML = `${this.config.texts.photoCountText} <span id="count">0</span>`;

        // Shown when the output DPI had to be lowered for this device
        const dpiNotice = document.createElement('p');
        dpiNotice.id = 'dpiNotice';
        dpiNotice.className = 'dpi-notice';
        dpiNotice.style.display = 'none';

        previewElement.style.display = 'none';
        const sheet = document.createElement('div');
        sheet.className = 'preview-sheet';
        sheet.appendChild(emptyState);
        sheet.appendChild(previewElement);

        section.appendChild(title);
        section.appendChild(sheet);
        section.appendChild(countInfo);
        section.appendChild(dpiNotice);
        
        return section;
    }

    // Generate download section
    generateDownloadSection() {
        const section = document.createElement('div');
        section.className = 'form-step download-step';

        
        const button = document.createElement('button');
        button.type = 'button';
        button.id = 'downloadBtn';
        button.className = 'download-btn';
        button.disabled = true;
        button.textContent = this.config.texts.downloadButton;
        
        section.appendChild(button);
        
        return section;
    }

    // Generate complete form with all necessary elements
    generateCompleteForm(containerId = 'sandphoto-form') {
        const form = document.createElement('form');
        form.id = 'sandphotoform';
        
        const container = this.generateFormContainer(containerId);
        form.appendChild(container);
        
        return form;
    }

    // Centralized language configurations
    static getLanguageConfig(languageCode) {
        const configs = {
            'en': UIGenerator.getEnglishConfig(),
            'zh': UIGenerator.getChineseConfig(),
            'es': UIGenerator.getSpanishConfig(),
            'fr': UIGenerator.getFrenchConfig(),
            'de': UIGenerator.getGermanConfig(),
            'ja': UIGenerator.getJapaneseConfig(),
            'ko': UIGenerator.getKoreanConfig(),
            'ru': UIGenerator.getRussianConfig(),
            'ar': UIGenerator.getArabicConfig(),
            'pt': UIGenerator.getPortugueseConfig()
        };
        
        return configs[languageCode] || configs['en']; // Default to English
    }

    // Get available languages
    static getAvailableLanguages() {
        return [
            { code: 'en', name: 'English', nativeName: 'English' },
            { code: 'zh', name: 'Chinese', nativeName: '中文' },
            { code: 'es', name: 'Spanish', nativeName: 'Español' },
            { code: 'fr', name: 'French', nativeName: 'Français' },
            { code: 'de', name: 'German', nativeName: 'Deutsch' },
            { code: 'ja', name: 'Japanese', nativeName: '日本語' },
            { code: 'ko', name: 'Korean', nativeName: '한국어' },
            { code: 'ru', name: 'Russian', nativeName: 'Русский' },
            { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
            { code: 'pt', name: 'Portuguese', nativeName: 'Português' }
        ];
    }

    // Detect user's preferred language
    static detectUserLanguage() {
        // Check browser language
        const browserLang = navigator.language || navigator.userLanguage;
        const langCode = browserLang.split('-')[0];
        
        // Check if we support this language
        const availableLanguages = UIGenerator.getAvailableLanguages();
        const supportedLang = availableLanguages.find(lang => lang.code === langCode);
        
        return supportedLang ? langCode : 'en';
    }

    // Generate Chinese text configuration
    static getChineseConfig() {
        return {
            language: 'zh',
            texts: {
                photoSizeTitle: '第一步',
                selectPhotoSize: '选择照片尺寸',
                customSize: '自定义尺寸',
                customWidth: '自定义宽度 (cm):',
                customHeight: '自定义高度 (cm):',
                
                paperSizeTitle: '第二步',
                selectPaperSize: '选择纸张尺寸',
                
                bgColorTitle: '第三步',
                bgColorDescription: '选择照片之间的分割线颜色',
                colorStepDescription: '色彩设置',
                blue: '蓝色',
                white: '白色',
                gray: '灰色',

                // Background-fill (replace photo background) section
                bgFillTitle: '底色',
                bgFillDescription: '把照片背景换成纯色（全程在你的浏览器本地处理）',
                bgFillKeep: '保持原样',
                bgFillWhite: '白色',
                bgFillBlue: '蓝色',
                bgFillRed: '红色',
                bgFillGray: '灰色',
                bgFillDownloading: '正在下载模型（仅首次）…',
                bgFillProcessing: '正在去除背景…',
                bgFillError: '去除背景失败，已保留原图。',

                // Gap section
                gapTitle: '第四步',
                gapLabel: '间距 (毫米):',
                gapDescription: '设置照片之间的间距，方便裁剪',
                
                photoCountTitle: '第五步',
                selectPhotoCount: '选择照片数量',
                auto: '自动（最大数量）',
                custom: '自定义数量',
                customCount: '自定义照片数量:',
                
                uploadTitle: '第六步',
                uploadDescription: '选择你要处理的证件照片',
                dragDropText: '拖拽照片到这里或点击选择文件',
                selectFile: '选择文件',
                multiPhotoMode: '多照片/混合尺寸模式',
                singlePhotoMode: '单照片模式',
                addPhoto: '添加照片',
                removePhoto: '删除',
                photoCopies: '份数:',
                photoSize: '尺寸:',
                
                previewTitle: '排版预览',
                previewEmpty: '上传照片后，排版好的整张照片会出现在这里',
                uploadedPhotos: '已上传照片',
                photoCountText: '照片数量:',
                downloadTitle: '最后一步',
                downloadButton: '下载',
                
                // Messages
                selectImageFile: '请选择图片文件。',
                fileSizeLimit: '文件大小必须小于8MB。',
                invalidCustomSize: '请输入有效的自定义尺寸（宽度和高度必须大于0）。',
                customSizeLimit: '自定义尺寸不能超过50cm。请输入更小的值。',
                invalidPhotoCount: '请输入有效的照片数量（必须大于0）。',
                photoCountLimit: '自定义照片数量不能超过100。请输入更小的值。',
                previewError: '生成预览时出错。请重试。',
                generatePreviewFirst: '请先生成预览。',
                selectValidSizes: '请选择有效的照片和纸张尺寸。',
                downloadError: '下载图片时出错。请重试。',
                downloadTooLarge: '生成失败：所选纸张尺寸对当前设备来说过大，请换用更小的纸张（如 6寸）后重试。',
                dpiReduced: '为兼容当前设备，输出分辨率已降为 {dpi} DPI（所选纸张在此设备上过大）。'
            }
        };
    }

    // Generate English text configuration
    static getEnglishConfig() {
        return {
            language: 'en',
            texts: {
                photoSizeTitle: 'Step 1',
                selectPhotoSize: 'Select Photo Size',
                customSize: 'Custom Size',
                customWidth: 'Custom Width (cm):',
                customHeight: 'Custom Height (cm):',
                
                paperSizeTitle: 'Step 2',
                selectPaperSize: 'Select Paper Size',
                
                bgColorTitle: 'Step 3',
                bgColorDescription: 'Choose the separator line color between photos',
                colorStepDescription: 'Color settings',
                blue: 'Blue',
                white: 'White',
                gray: 'Gray',

                // Background-fill (replace photo background) section
                bgFillTitle: 'Background Color',
                bgFillDescription: 'Replace the photo background with a solid color (runs in your browser)',
                bgFillKeep: 'Keep Original',
                bgFillWhite: 'White',
                bgFillBlue: 'Blue',
                bgFillRed: 'Red',
                bgFillGray: 'Gray',
                bgFillDownloading: 'Downloading model (first use only)…',
                bgFillProcessing: 'Removing background…',
                bgFillError: 'Background removal failed. Keeping the original photo.',

                // Gap section
                gapTitle: 'Step 4',
                gapLabel: 'Gap (mm):',
                gapDescription: 'Set space between photos for easier cutting',
                
                photoCountTitle: 'Step 5',
                selectPhotoCount: 'Select Photo Count',
                auto: 'Auto (Maximum)',
                custom: 'Custom',
                customCount: 'Custom Photo Count:',
                
                uploadTitle: 'Step 6',
                uploadDescription: 'Select your ID photo(s) to process',
                dragDropText: 'Drag and drop photo(s) here or click to select file(s)',
                selectFile: 'Select File(s)',
                multiPhotoMode: 'Multi-Photo / Mixed Sizes',
                singlePhotoMode: 'Single Photo Mode',
                addPhoto: 'Add Photo',
                removePhoto: 'Remove',
                photoCopies: 'Copies:',
                photoSize: 'Size:',

                previewTitle: 'Preview:',
                photoCountText: 'Photo Count:',
                downloadTitle: 'Final Step',
                downloadButton: 'Download',
                
                // Messages
                selectImageFile: 'Please select an image file.',
                fileSizeLimit: 'File size must be less than 8MB.',
                invalidCustomSize: 'Please enter valid custom dimensions (width and height must be greater than 0).',
                customSizeLimit: 'Custom dimensions cannot exceed 50cm. Please enter smaller values.',
                invalidPhotoCount: 'Please enter a valid photo count (must be greater than 0).',
                photoCountLimit: 'Custom photo count cannot exceed 100. Please enter a smaller value.',
                previewError: 'Error generating preview. Please try again.',
                generatePreviewFirst: 'Please generate a preview first.',
                selectValidSizes: 'Please select valid photo and paper sizes.',
                downloadError: 'Error downloading image. Please try again.',
                downloadTooLarge: 'Could not generate the file: this paper size is too large for this device. Please pick a smaller paper size (e.g. 6 inch) and try again.',
                dpiReduced: 'Output resolution reduced to {dpi} DPI so this paper size works on your device.'
            }
        };
    }

    // Generate Spanish text configuration
    static getSpanishConfig() {
        return {
            language: 'es',
            texts: {
                photoSizeTitle: 'Paso 1',
                selectPhotoSize: 'Seleccionar Tamaño de Foto',
                customSize: 'Tamaño Personalizado',
                customWidth: 'Ancho Personalizado (cm):',
                customHeight: 'Alto Personalizado (cm):',
                
                paperSizeTitle: 'Paso 2',
                selectPaperSize: 'Seleccionar Tamaño de Papel',
                
                bgColorTitle: 'Paso 3',
                bgColorDescription: 'Elegir el color de la línea separadora entre fotos',
                colorStepDescription: 'Ajustes de color',
                blue: 'Azul',
                white: 'Blanco',
                gray: 'Gris',
                
                // Gap section
                gapTitle: 'Paso 4',
                gapLabel: 'Espacio (mm):',
                gapDescription: 'Ajusta el espacio entre fotos para facilitar el corte',
                
                photoCountTitle: 'Paso 5',
                selectPhotoCount: 'Seleccionar Cantidad de Fotos',
                auto: 'Automático (Máximo)',
                custom: 'Personalizado',
                customCount: 'Cantidad Personalizada de Fotos:',
                
                uploadTitle: 'Paso 6',
                uploadDescription: 'Selecciona tu foto de identificación para procesar',
                dragDropText: 'Arrastra y suelta la foto aquí o haz clic para seleccionar archivo',
                selectFile: 'Seleccionar Archivo',
                
                previewTitle: 'Vista Previa:',
                photoCountText: 'Cantidad de Fotos:',
                downloadTitle: 'Paso Final',
                downloadButton: 'Descargar',
                
                // Messages
                selectImageFile: 'Por favor selecciona un archivo de imagen.',
                fileSizeLimit: 'El tamaño del archivo debe ser menor a 8MB.',
                invalidCustomSize: 'Por favor ingresa dimensiones personalizadas válidas (ancho y alto deben ser mayores a 0).',
                customSizeLimit: 'Las dimensiones personalizadas no pueden exceder 50cm. Por favor ingresa valores más pequeños.',
                invalidPhotoCount: 'Por favor ingresa una cantidad válida de fotos (debe ser mayor a 0).',
                photoCountLimit: 'La cantidad personalizada de fotos no puede exceder 100. Por favor ingresa un valor más pequeño.',
                previewError: 'Error al generar la vista previa. Por favor intenta de nuevo.',
                generatePreviewFirst: 'Por favor genera una vista previa primero.',
                selectValidSizes: 'Por favor selecciona tamaños válidos de foto y papel.',
                downloadError: 'Error al descargar la imagen. Por favor intenta de nuevo.'
            }
        };
    }

    // Generate French text configuration
    static getFrenchConfig() {
        return {
            language: 'fr',
            texts: {
                photoSizeTitle: 'Étape 1',
                selectPhotoSize: 'Sélectionner la Taille de Photo',
                customSize: 'Taille Personnalisée',
                customWidth: 'Largeur Personnalisée (cm):',
                customHeight: 'Hauteur Personnalisée (cm):',
                
                paperSizeTitle: 'Étape 2',
                selectPaperSize: 'Sélectionner la Taille de Papier',
                
                bgColorTitle: 'Étape 3',
                bgColorDescription: 'Choisir la couleur de la ligne de séparation entre les photos',
                colorStepDescription: 'Réglages de couleur',
                blue: 'Bleu',
                white: 'Blanc',
                gray: 'Gris',
                
                // Gap section
                gapTitle: 'Étape 4',
                gapLabel: 'Espace (mm) :',
                gapDescription: 'Définissez l’espace entre les photos pour faciliter la coupe',
                
                photoCountTitle: 'Étape 5',
                selectPhotoCount: 'Sélectionner le Nombre de Photos',
                auto: 'Automatique (Maximum)',
                custom: 'Personnalisé',
                customCount: 'Nombre Personnalisé de Photos:',
                
                uploadTitle: 'Étape 6',
                uploadDescription: 'Sélectionnez votre photo d\'identité à traiter',
                dragDropText: 'Glissez et déposez la photo ici ou cliquez pour sélectionner un fichier',
                selectFile: 'Sélectionner un Fichier',
                
                previewTitle: 'Aperçu:',
                photoCountText: 'Nombre de Photos:',
                downloadTitle: 'Étape Finale',
                downloadButton: 'Télécharger',
                
                // Messages
                selectImageFile: 'Veuillez sélectionner un fichier image.',
                fileSizeLimit: 'La taille du fichier doit être inférieure à 8MB.',
                invalidCustomSize: 'Veuillez entrer des dimensions personnalisées valides (largeur et hauteur doivent être supérieures à 0).',
                customSizeLimit: 'Les dimensions personnalisées ne peuvent pas dépasser 50cm. Veuillez entrer des valeurs plus petites.',
                invalidPhotoCount: 'Veuillez entrer un nombre valide de photos (doit être supérieur à 0).',
                photoCountLimit: 'Le nombre personnalisé de photos ne peut pas dépasser 100. Veuillez entrer une valeur plus petite.',
                previewError: 'Erreur lors de la génération de l\'aperçu. Veuillez réessayer.',
                generatePreviewFirst: 'Veuillez générer un aperçu d\'abord.',
                selectValidSizes: 'Veuillez sélectionner des tailles de photo et de papier valides.',
                downloadError: 'Erreur lors du téléchargement de l\'image. Veuillez réessayer.'
            }
        };
    }

    // Generate German text configuration
    static getGermanConfig() {
        return {
            language: 'de',
            texts: {
                photoSizeTitle: 'Schritt 1',
                selectPhotoSize: 'Fotogröße auswählen',
                customSize: 'Benutzerdefinierte Größe',
                customWidth: 'Benutzerdefinierte Breite (cm):',
                customHeight: 'Benutzerdefinierte Höhe (cm):',
                
                paperSizeTitle: 'Schritt 2',
                selectPaperSize: 'Papiergröße auswählen',
                
                bgColorTitle: 'Schritt 3',
                bgColorDescription: 'Farbe der Trennlinie zwischen Fotos wählen',
                colorStepDescription: 'Farbeinstellungen',
                blue: 'Blau',
                white: 'Weiß',
                gray: 'Grau',
                
                // Gap section
                gapTitle: 'Schritt 4',
                gapLabel: 'Abstand (mm):',
                gapDescription: 'Abstand zwischen Fotos für leichteres Zuschneiden festlegen',
                
                photoCountTitle: 'Schritt 5',
                selectPhotoCount: 'Anzahl der Fotos auswählen',
                auto: 'Automatisch (Maximum)',
                custom: 'Benutzerdefiniert',
                customCount: 'Benutzerdefinierte Fotoanzahl:',
                
                uploadTitle: 'Schritt 6',
                uploadDescription: 'Wählen Sie Ihr Ausweisfoto zur Verarbeitung',
                dragDropText: 'Foto hierher ziehen und ablegen oder klicken um Datei auszuwählen',
                selectFile: 'Datei auswählen',
                
                previewTitle: 'Vorschau:',
                photoCountText: 'Anzahl der Fotos:',
                downloadTitle: 'Letzter Schritt',
                downloadButton: 'Herunterladen',
                
                // Messages
                selectImageFile: 'Bitte wählen Sie eine Bilddatei aus.',
                fileSizeLimit: 'Die Dateigröße muss kleiner als 8MB sein.',
                invalidCustomSize: 'Bitte geben Sie gültige benutzerdefinierte Abmessungen ein (Breite und Höhe müssen größer als 0 sein).',
                customSizeLimit: 'Benutzerdefinierte Abmessungen können 50cm nicht überschreiten. Bitte geben Sie kleinere Werte ein.',
                invalidPhotoCount: 'Bitte geben Sie eine gültige Fotoanzahl ein (muss größer als 0 sein).',
                photoCountLimit: 'Die benutzerdefinierte Fotoanzahl kann 100 nicht überschreiten. Bitte geben Sie einen kleineren Wert ein.',
                previewError: 'Fehler beim Generieren der Vorschau. Bitte versuchen Sie es erneut.',
                generatePreviewFirst: 'Bitte generieren Sie zuerst eine Vorschau.',
                selectValidSizes: 'Bitte wählen Sie gültige Foto- und Papiergrößen aus.',
                downloadError: 'Fehler beim Herunterladen des Bildes. Bitte versuchen Sie es erneut.'
            }
        };
    }

    // Generate Japanese text configuration
    static getJapaneseConfig() {
        return {
            language: 'ja',
            texts: {
                photoSizeTitle: 'ステップ1',
                selectPhotoSize: '写真サイズを選択',
                customSize: 'カスタムサイズ',
                customWidth: 'カスタム幅 (cm):',
                customHeight: 'カスタム高さ (cm):',
                
                paperSizeTitle: 'ステップ2',
                selectPaperSize: '用紙サイズを選択',
                
                bgColorTitle: 'ステップ3',
                bgColorDescription: '写真間の区切り線の色を選択',
                colorStepDescription: '色の設定',
                blue: '青',
                white: '白',
                gray: 'グレー',
                
                // Gap section
                gapTitle: 'ステップ4',
                gapLabel: '間隔 (mm):',
                gapDescription: '切り取りやすくするために写真間の間隔を設定',
                
                photoCountTitle: 'ステップ5',
                selectPhotoCount: '写真枚数を選択',
                auto: '自動（最大）',
                custom: 'カスタム',
                customCount: 'カスタム写真枚数:',
                
                uploadTitle: 'ステップ6',
                uploadDescription: '処理する身分証明書写真を選択',
                dragDropText: '写真をここにドラッグ＆ドロップするか、クリックしてファイルを選択',
                selectFile: 'ファイルを選択',
                
                previewTitle: 'プレビュー:',
                photoCountText: '写真枚数:',
                downloadTitle: '最終ステップ',
                downloadButton: 'ダウンロード',
                
                // Messages
                selectImageFile: '画像ファイルを選択してください。',
                fileSizeLimit: 'ファイルサイズは8MB未満である必要があります。',
                invalidCustomSize: '有効なカスタムサイズを入力してください（幅と高さは0より大きい必要があります）。',
                customSizeLimit: 'カスタムサイズは50cmを超えることはできません。より小さい値を入力してください。',
                invalidPhotoCount: '有効な写真枚数を入力してください（0より大きい必要があります）。',
                photoCountLimit: 'カスタム写真枚数は100を超えることはできません。より小さい値を入力してください。',
                previewError: 'プレビューの生成中にエラーが発生しました。もう一度お試しください。',
                generatePreviewFirst: '最初にプレビューを生成してください。',
                selectValidSizes: '有効な写真と用紙サイズを選択してください。',
                downloadError: '画像のダウンロード中にエラーが発生しました。もう一度お試しください。'
            }
        };
    }

    // Generate Korean text configuration
    static getKoreanConfig() {
        return {
            language: 'ko',
            texts: {
                photoSizeTitle: '1단계',
                selectPhotoSize: '사진 크기 선택',
                customSize: '사용자 정의 크기',
                customWidth: '사용자 정의 너비 (cm):',
                customHeight: '사용자 정의 높이 (cm):',
                
                paperSizeTitle: '2단계',
                selectPaperSize: '용지 크기 선택',
                
                bgColorTitle: '3단계',
                bgColorDescription: '사진 사이의 구분선 색상 선택',
                colorStepDescription: '색상 설정',
                blue: '파랑',
                white: '흰색',
                gray: '회색',
                
                // Gap section
                gapTitle: '4단계',
                gapLabel: '간격 (mm):',
                gapDescription: '자르기 쉽도록 사진 간 간격을 설정하세요',
                
                photoCountTitle: '5단계',
                selectPhotoCount: '사진 개수 선택',
                auto: '자동 (최대)',
                custom: '사용자 정의',
                customCount: '사용자 정의 사진 개수:',
                
                uploadTitle: '6단계',
                uploadDescription: '처리할 신분증 사진을 선택하세요',
                dragDropText: '사진을 여기에 끌어다 놓거나 클릭하여 파일 선택',
                selectFile: '파일 선택',
                
                previewTitle: '미리보기:',
                photoCountText: '사진 개수:',
                downloadTitle: '마지막 단계',
                downloadButton: '다운로드',
                
                // Messages
                selectImageFile: '이미지 파일을 선택해 주세요.',
                fileSizeLimit: '파일 크기는 8MB 미만이어야 합니다.',
                invalidCustomSize: '유효한 사용자 정의 크기를 입력하세요 (너비와 높이는 0보다 커야 합니다).',
                customSizeLimit: '사용자 정의 크기는 50cm를 초과할 수 없습니다. 더 작은 값을 입력하세요.',
                invalidPhotoCount: '유효한 사진 개수를 입력하세요 (0보다 커야 합니다).',
                photoCountLimit: '사용자 정의 사진 개수는 100을 초과할 수 없습니다. 더 작은 값을 입력하세요.',
                previewError: '미리보기 생성 중 오류가 발생했습니다. 다시 시도해 주세요.',
                generatePreviewFirst: '먼저 미리보기를 생성해 주세요.',
                selectValidSizes: '유효한 사진과 용지 크기를 선택하세요.',
                downloadError: '이미지 다운로드 중 오류가 발생했습니다. 다시 시도해 주세요.'
            }
        };
    }

    // Generate Russian text configuration
    static getRussianConfig() {
        return {
            language: 'ru',
            texts: {
                photoSizeTitle: 'Шаг 1',
                selectPhotoSize: 'Выбрать размер фото',
                customSize: 'Пользовательский размер',
                customWidth: 'Пользовательская ширина (см):',
                customHeight: 'Пользовательская высота (см):',
                
                paperSizeTitle: 'Шаг 2',
                selectPaperSize: 'Выбрать размер бумаги',
                
                bgColorTitle: 'Шаг 3',
                bgColorDescription: 'Выбрать цвет разделительной линии между фотографиями',
                colorStepDescription: 'Настройки цвета',
                blue: 'Синий',
                white: 'Белый',
                gray: 'Серый',
                
                // Gap section
                gapTitle: 'Шаг 4',
                gapLabel: 'Зазор (мм):',
                gapDescription: 'Задайте расстояние между фото для удобства обрезки',
                
                photoCountTitle: 'Шаг 5',
                selectPhotoCount: 'Выбрать количество фотографий',
                auto: 'Автоматически (максимум)',
                custom: 'Пользовательский',
                customCount: 'Пользовательское количество фотографий:',
                
                uploadTitle: 'Шаг 6',
                uploadDescription: 'Выберите фотографию для удостоверения личности для обработки',
                dragDropText: 'Перетащите фотографию сюда или нажмите для выбора файла',
                selectFile: 'Выбрать файл',
                
                previewTitle: 'Предварительный просмотр:',
                photoCountText: 'Количество фотографий:',
                downloadTitle: 'Финальный шаг',
                downloadButton: 'Скачать',
                
                // Messages
                selectImageFile: 'Пожалуйста, выберите файл изображения.',
                fileSizeLimit: 'Размер файла должен быть меньше 8МБ.',
                invalidCustomSize: 'Пожалуйста, введите действительные пользовательские размеры (ширина и высота должны быть больше 0).',
                customSizeLimit: 'Пользовательские размеры не могут превышать 50см. Пожалуйста, введите меньшие значения.',
                invalidPhotoCount: 'Пожалуйста, введите действительное количество фотографий (должно быть больше 0).',
                photoCountLimit: 'Пользовательское количество фотографий не может превышать 100. Пожалуйста, введите меньшее значение.',
                previewError: 'Ошибка при создании предварительного просмотра. Пожалуйста, попробуйте снова.',
                generatePreviewFirst: 'Пожалуйста, сначала создайте предварительный просмотр.',
                selectValidSizes: 'Пожалуйста, выберите действительные размеры фотографии и бумаги.',
                downloadError: 'Ошибка при скачивании изображения. Пожалуйста, попробуйте снова.'
            }
        };
    }

    // Generate Arabic text configuration
    static getArabicConfig() {
        return {
            language: 'ar',
            texts: {
                photoSizeTitle: 'الخطوة 1',
                selectPhotoSize: 'اختر حجم الصورة',
                customSize: 'حجم مخصص',
                customWidth: 'العرض المخصص (سم):',
                customHeight: 'الارتفاع المخصص (سم):',
                
                paperSizeTitle: 'الخطوة 2',
                selectPaperSize: 'اختر حجم الورق',
                
                bgColorTitle: 'الخطوة 3',
                bgColorDescription: 'اختر لون خط الفصل بين الصور',
                colorStepDescription: 'إعدادات الألوان',
                blue: 'أزرق',
                white: 'أبيض',
                gray: 'رمادي',
                
                // Gap section
                gapTitle: 'الخطوة 4',
                gapLabel: 'الفاصل (مم):',
                gapDescription: 'اضبط المسافة بين الصور لتسهيل القص',
                
                photoCountTitle: 'الخطوة 5',
                selectPhotoCount: 'اختر عدد الصور',
                auto: 'تلقائي (الحد الأقصى)',
                custom: 'مخصص',
                customCount: 'عدد الصور المخصص:',
                
                uploadTitle: 'الخطوة 6',
                uploadDescription: 'اختر صورة الهوية الخاصة بك للمعالجة',
                dragDropText: 'اسحب وأفلت الصورة هنا أو انقر لاختيار الملف',
                selectFile: 'اختر الملف',
                
                previewTitle: 'معاينة:',
                photoCountText: 'عدد الصور:',
                downloadTitle: 'الخطوة النهائية',
                downloadButton: 'تحميل',
                
                // Messages
                selectImageFile: 'يرجى اختيار ملف صورة.',
                fileSizeLimit: 'يجب أن يكون حجم الملف أقل من 8 ميجابايت.',
                invalidCustomSize: 'يرجى إدخال أبعاد مخصصة صالحة (العرض والارتفاع يجب أن يكونا أكبر من 0).',
                customSizeLimit: 'الأبعاد المخصصة لا يمكن أن تتجاوز 50 سم. يرجى إدخال قيم أصغر.',
                invalidPhotoCount: 'يرجى إدخال عدد صور صالح (يجب أن يكون أكبر من 0).',
                photoCountLimit: 'عدد الصور المخصص لا يمكن أن يتجاوز 100. يرجى إدخال قيمة أصغر.',
                previewError: 'خطأ في إنشاء المعاينة. يرجى المحاولة مرة أخرى.',
                generatePreviewFirst: 'يرجى إنشاء معاينة أولاً.',
                selectValidSizes: 'يرجى اختيار أحجام صور وورق صالحة.',
                downloadError: 'خطأ في تحميل الصورة. يرجى المحاولة مرة أخرى.'
            }
        };
    }

    // Generate Portuguese text configuration
    static getPortugueseConfig() {
        return {
            language: 'pt',
            texts: {
                photoSizeTitle: 'Passo 1',
                selectPhotoSize: 'Selecionar Tamanho da Foto',
                customSize: 'Tamanho Personalizado',
                customWidth: 'Largura Personalizada (cm):',
                customHeight: 'Altura Personalizada (cm):',
                
                paperSizeTitle: 'Passo 2',
                selectPaperSize: 'Selecionar Tamanho do Papel',
                
                bgColorTitle: 'Passo 3',
                bgColorDescription: 'Escolher a cor da linha separadora entre fotos',
                colorStepDescription: 'Configurações de cor',
                blue: 'Azul',
                white: 'Branco',
                gray: 'Cinza',
                
                // Gap section
                gapTitle: 'Passo 4',
                gapLabel: 'Espaço (mm):',
                gapDescription: 'Defina o espaço entre fotos para facilitar o corte',
                
                photoCountTitle: 'Passo 5',
                selectPhotoCount: 'Selecionar Quantidade de Fotos',
                auto: 'Automático (Máximo)',
                custom: 'Personalizado',
                customCount: 'Quantidade Personalizada de Fotos:',
                
                uploadTitle: 'Passo 6',
                uploadDescription: 'Selecione sua foto de identidade para processar',
                dragDropText: 'Arraste e solte a foto aqui ou clique para selecionar arquivo',
                selectFile: 'Selecionar Arquivo',
                
                previewTitle: 'Prévia:',
                photoCountText: 'Quantidade de Fotos:',
                downloadTitle: 'Passo Final',
                downloadButton: 'Baixar',
                
                // Messages
                selectImageFile: 'Por favor selecione um arquivo de imagem.',
                fileSizeLimit: 'O tamanho do arquivo deve ser menor que 8MB.',
                invalidCustomSize: 'Por favor insira dimensões personalizadas válidas (largura e altura devem ser maiores que 0).',
                customSizeLimit: 'As dimensões personalizadas não podem exceder 50cm. Por favor insira valores menores.',
                invalidPhotoCount: 'Por favor insira uma quantidade válida de fotos (deve ser maior que 0).',
                photoCountLimit: 'A quantidade personalizada de fotos não pode exceder 100. Por favor insira um valor menor.',
                previewError: 'Erro ao gerar a prévia. Por favor tente novamente.',
                generatePreviewFirst: 'Por favor gere uma prévia primeiro.',
                selectValidSizes: 'Por favor selecione tamanhos válidos de foto e papel.',
                downloadError: 'Erro ao baixar a imagem. Por favor tente novamente.'
            }
        };
    }
} 
/* ===== 应用逻辑（原 app.js） ===== */
class SandPhotoApp {
    constructor(config = {}) {
        this.config = {
            language: 'en',
            elementIds: {
                uploadArea: 'uploadArea',
                photoInput: 'photoInput',
                targetTypeSelect: 'targetType',
                containerTypeSelect: 'containerType',
                bgColorSelect: 'bgColor',
                bgFillColorSelect: 'bgFillColor',
                previewSection: 'previewSection',
                previewCanvas: 'previewCanvas',
                photoCount: 'count',
                downloadBtn: 'downloadBtn',
                customSizeGroup: 'customSizeGroup',
                customSizeGroup2: 'customSizeGroup2',
                customWidthInput: 'customWidth',
                customHeightInput: 'customHeight',
                photoCountSelect: 'photoCountSelect',
                customCountGroup: 'customCountGroup',
                customPhotoCountInput: 'customPhotoCount',
                gapInputMm: 'gapMm',
                // Multi-photo elements
                singleUploadArea: 'singleUploadArea',
                multiUploadArea: 'multiUploadArea',
                multiFileInput: 'multiFilename',
                photoListContainer: 'photoListContainer',
                photoList: 'photoList',
                uploadModeRadios: 'uploadMode'
            },
            texts: {
                selectPhotoSize: 'Select Photo Size',
                selectPaperSize: 'Select Paper Size',
                customSize: 'Custom Size',
                selectPhotoCount: 'Select Photo Count',
                auto: 'Auto (Maximum)',
                custom: 'Custom',
                ...config.texts
            },
            ...config
        };
        
        this.currentImage = null;
        this.originalImage = null; // raw upload, before any background replacement
        this.bgCutout = null;      // cached cutout { src: Image, img: Image } for the current photo
        this._bgRemover = null;    // lazily-loaded in-browser background removal function
        this.sandPhoto = null;
        this.uploadedPhotos = []; // Array to store multiple photos with their copy counts
        this.isMultiPhotoMode = false;
        this.initializeUI();
        this.setupEventListeners();
        this.populatePhotoTypes();
    }

    initializeUI() {
        // Get elements by configured IDs
        this.uploadArea = document.getElementById(this.config.elementIds.uploadArea);
        this.photoInput = document.getElementById(this.config.elementIds.photoInput);
        this.targetTypeSelect = document.getElementById(this.config.elementIds.targetTypeSelect);
        this.containerTypeSelect = document.getElementById(this.config.elementIds.containerTypeSelect);
        this.bgColorSelect = document.getElementById(this.config.elementIds.bgColorSelect);
        // Fall back to the id UIGenerator always produces, so the single-photo
        // background control still works on pages whose config predates it.
        this.bgFillColorSelect = document.getElementById(this.config.elementIds.bgFillColorSelect || 'bgFillColor');
        this.previewSection = document.getElementById(this.config.elementIds.previewSection);
        this.previewCanvas = document.getElementById(this.config.elementIds.previewCanvas);
        this.photoCount = document.getElementById(this.config.elementIds.photoCount);
        this.downloadBtn = document.getElementById(this.config.elementIds.downloadBtn);
        
        // Custom size elements
        this.customSizeGroup = document.getElementById(this.config.elementIds.customSizeGroup);
        this.customSizeGroup2 = document.getElementById(this.config.elementIds.customSizeGroup2);
        this.customWidthInput = document.getElementById(this.config.elementIds.customWidthInput);
        this.customHeightInput = document.getElementById(this.config.elementIds.customHeightInput);
        
        // Photo count elements
        this.photoCountSelect = document.getElementById(this.config.elementIds.photoCountSelect);
        this.customCountGroup = document.getElementById(this.config.elementIds.customCountGroup);
        this.customPhotoCountInput = document.getElementById(this.config.elementIds.customPhotoCountInput);
        this.gapInputMm = document.getElementById(this.config.elementIds.gapInputMm);
        
        // Multi-photo elements
        this.singleUploadArea = document.getElementById(this.config.elementIds.singleUploadArea);
        this.multiUploadArea = document.getElementById(this.config.elementIds.multiUploadArea);
        this.multiFileInput = document.getElementById(this.config.elementIds.multiFileInput);
        this.photoListContainer = document.getElementById(this.config.elementIds.photoListContainer);
        this.photoList = document.getElementById(this.config.elementIds.photoList);
    }

    setupEventListeners() {
        // File upload events
        if (this.photoInput) {
            this.photoInput.addEventListener('change', (e) => this.handleFileSelect(e));
        }
        
        // Multi-file upload events
        if (this.multiFileInput) {
            this.multiFileInput.addEventListener('change', (e) => this.handleMultiFileSelect(e));
        }
        
        // Upload mode toggle events
        const uploadModeRadios = document.querySelectorAll('input[name="uploadMode"]');
        uploadModeRadios.forEach(radio => {
            radio.addEventListener('change', (e) => this.handleUploadModeChange(e));
        });
        
        // Drag and drop events for single upload
        if (this.singleUploadArea) {
            this.singleUploadArea.addEventListener('dragover', (e) => {
                e.preventDefault();
                this.singleUploadArea.classList.add('dragover');
            });

            this.singleUploadArea.addEventListener('dragleave', (e) => {
                e.preventDefault();
                this.singleUploadArea.classList.remove('dragover');
            });

            this.singleUploadArea.addEventListener('drop', (e) => {
                e.preventDefault();
                this.singleUploadArea.classList.remove('dragover');
                const files = e.dataTransfer.files;
                if (files.length > 0) {
                    this.handleFile(files[0]);
                }
            });

            this.singleUploadArea.addEventListener('click', () => {
                if (this.photoInput) {
                    this.photoInput.click();
                }
            });
            this.singleUploadArea.addEventListener('keydown', (e) => {
                if ((e.key === 'Enter' || e.key === ' ') && this.photoInput) {
                    e.preventDefault();
                    this.photoInput.click();
                }
            });
        }
        
        // Drag and drop events for multi upload
        if (this.multiUploadArea) {
            this.multiUploadArea.addEventListener('dragover', (e) => {
                e.preventDefault();
                this.multiUploadArea.classList.add('dragover');
            });

            this.multiUploadArea.addEventListener('dragleave', (e) => {
                e.preventDefault();
                this.multiUploadArea.classList.remove('dragover');
            });

            this.multiUploadArea.addEventListener('drop', (e) => {
                e.preventDefault();
                this.multiUploadArea.classList.remove('dragover');
                const files = e.dataTransfer.files;
                if (files.length > 0) {
                    this.handleMultiFiles(files);
                }
            });

            this.multiUploadArea.addEventListener('click', () => {
                if (this.multiFileInput) {
                    this.multiFileInput.click();
                }
            });
            this.multiUploadArea.addEventListener('keydown', (e) => {
                if ((e.key === 'Enter' || e.key === ' ') && this.multiFileInput) {
                    e.preventDefault();
                    this.multiFileInput.click();
                }
            });
        }

        // Settings change events
        if (this.targetTypeSelect) {
            this.targetTypeSelect.addEventListener('change', () => this.handlePhotoSizeChange());
        }
        if (this.containerTypeSelect) {
            this.containerTypeSelect.addEventListener('change', () => this.updatePreview());
        }
        if (this.bgColorSelect) {
            this.bgColorSelect.addEventListener('change', () => this.updatePreview());
        }
        if (this.bgFillColorSelect) {
            this.bgFillColorSelect.addEventListener('change', () => this.applyBackgroundFill());
        }

        // Custom size input events
        if (this.customWidthInput) {
            this.customWidthInput.addEventListener('input', () => this.updatePreview());
        }
        if (this.customHeightInput) {
            this.customHeightInput.addEventListener('input', () => this.updatePreview());
        }

        // Photo count events
        if (this.photoCountSelect) {
            this.photoCountSelect.addEventListener('change', () => this.handlePhotoCountChange());
        }
        if (this.customPhotoCountInput) {
            this.customPhotoCountInput.addEventListener('input', () => this.updatePreview());
        }
        if (this.gapInputMm) {
            this.gapInputMm.addEventListener('input', () => this.updatePreview());
        }

        // Download button
        if (this.downloadBtn) {
            this.downloadBtn.addEventListener('click', () => this.downloadImage());
        }
    }

    handlePhotoSizeChange() {
        const selectedValue = this.targetTypeSelect.value;
        
        if (selectedValue === 'custom') {
            // Show custom size inputs with animation
            if (this.customSizeGroup) {
                this.customSizeGroup.style.display = 'block';
                setTimeout(() => {
                    this.customSizeGroup.classList.add('show');
                }, 10);
            }
            if (this.customSizeGroup2) {
                this.customSizeGroup2.style.display = 'block';
                setTimeout(() => {
                    this.customSizeGroup2.classList.add('show');
                }, 10);
            }
            
            // Set default values for custom size
            if (this.customWidthInput && !this.customWidthInput.value) {
                this.customWidthInput.value = '3.5';
            }
            if (this.customHeightInput && !this.customHeightInput.value) {
                this.customHeightInput.value = '4.8';
            }
        } else {
            // Hide custom size inputs
            if (this.customSizeGroup) {
                this.customSizeGroup.classList.remove('show');
                setTimeout(() => {
                    this.customSizeGroup.style.display = 'none';
                }, 300);
            }
            if (this.customSizeGroup2) {
                this.customSizeGroup2.classList.remove('show');
                setTimeout(() => {
                    this.customSizeGroup2.style.display = 'none';
                }, 300);
            }
        }
        
        this.updatePreview();
    }

    handlePhotoCountChange() {
        const selectedValue = this.photoCountSelect.value;
        
        if (selectedValue === 'custom') {
            // Show custom count input with animation
            if (this.customCountGroup) {
                this.customCountGroup.style.display = 'block';
                setTimeout(() => {
                    this.customCountGroup.classList.add('show');
                }, 10);
            }
            
            // Set default value for custom count
            if (this.customPhotoCountInput && !this.customPhotoCountInput.value) {
                this.customPhotoCountInput.value = '10';
            }
        } else {
            // Hide custom count input
            if (this.customCountGroup) {
                this.customCountGroup.classList.remove('show');
                setTimeout(() => {
                    this.customCountGroup.style.display = 'none';
                }, 300);
            }
        }
        
        this.updatePreview();
    }

    populatePhotoTypes() {
        // Get the current language from config
        const currentLanguage = this.config.language || 'en';
        
        // Get localized photo types
        this.targetTypes = [
            ...getPhotoTypesByCategoryLocalized('id', currentLanguage), 
            ...getPhotoTypesByCategoryLocalized('document', currentLanguage)
        ];
        this.containerTypes = getPhotoTypesByCategoryLocalized('paper', currentLanguage);
        
        // Populate target types (photo sizes)
        if (this.targetTypeSelect) {
            this.targetTypeSelect.innerHTML = `<option value="">${this.config.texts.selectPhotoSize}</option>`;
            this.targetTypes.forEach((type, index) => {
                const option = document.createElement('option');
                option.value = index;
                option.textContent = `${type.name} (${type.width}cm × ${type.height}cm)`;
                this.targetTypeSelect.appendChild(option);
            });

            // Add custom option
            const customOption = document.createElement('option');
            customOption.value = 'custom';
            customOption.textContent = this.config.texts.customSize;
            this.targetTypeSelect.appendChild(customOption);

            // Set default selection
            this.targetTypeSelect.value = '0'; // 1寸
        }

        // Populate container types (paper sizes)
        if (this.containerTypeSelect) {
            this.containerTypeSelect.innerHTML = `<option value="">${this.config.texts.selectPaperSize}</option>`;
            this.containerTypes.forEach((type, index) => {
                const option = document.createElement('option');
                option.value = index;
                option.textContent = `${type.name} (${type.width}cm × ${type.height}cm)`;
                this.containerTypeSelect.appendChild(option);
            });

            // Set default selection
            this.containerTypeSelect.value = '0'; // A4
        }
    }

    handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
            this.handleFile(file);
        }
    }

    handleFile(file) {
        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert(this.config.texts.selectImageFile || 'Please select an image file.');
            return;
        }

        // Validate file size (8MB limit)
        if (file.size > 8 * 1024 * 1024) {
            alert(this.config.texts.fileSizeLimit || 'File size must be less than 8MB.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                this.originalImage = img;
                this.bgCutout = null; // invalidate cutout cache for the new photo
                this.applyBackgroundFill();
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    // Tell the user when the output DPI had to be lowered for this device
    setDpiNotice(effectiveDpi) {
        const el = document.getElementById('dpiNotice');
        if (!el) return;
        if (effectiveDpi && effectiveDpi < 600) {
            const template = this.config.texts.dpiReduced
                || 'Output resolution reduced to {dpi} DPI so this paper size works on your device.';
            el.textContent = template.replace('{dpi}', effectiveDpi);
            el.style.display = 'block';
        } else {
            el.textContent = '';
            el.style.display = 'none';
        }
    }

    // Map a background-fill choice to a solid color (common ID-photo colors)
    getBgFillHex(value) {
        switch (value) {
            case 'white': return '#FFFFFF';
            case 'blue': return '#438EDB';
            case 'red': return '#D6453D';
            case 'gray': return '#C8C8C8';
            default: return '#FFFFFF';
        }
    }

    // Show/hide the background-removal status line
    setBgFillStatus(text) {
        const el = document.getElementById('bgFillStatus');
        if (!el) return;
        if (text) {
            el.textContent = text;
            el.style.display = 'block';
        } else {
            el.textContent = '';
            el.style.display = 'none';
        }
    }

    // Replace the single-photo background with the chosen solid color. The
    // cutout (alpha matte) is computed once per photo and cached, so switching
    // colors afterwards only re-composites and is instant. Runs entirely in the
    // browser; the photo never leaves the device.
    async applyBackgroundFill() {
        // Background replacement currently applies to single-photo mode only.
        if (this.isMultiPhotoMode || !this.originalImage) {
            return;
        }

        const fill = this.bgFillColorSelect ? this.bgFillColorSelect.value : 'keep';

        if (fill === 'keep') {
            this.currentImage = this.originalImage;
            this.setBgFillStatus('');
            this.updatePreview();
            return;
        }

        try {
            const cutout = await this.getCutout(this.originalImage);
            this.currentImage = await this.compositeOnColor(cutout, this.getBgFillHex(fill));
            this.updatePreview();
        } catch (err) {
            console.error('Background fill failed:', err);
            this.setBgFillStatus('');
            alert(this.config.texts.bgFillError || 'Background removal failed. Keeping the original photo.');
            if (this.bgFillColorSelect) this.bgFillColorSelect.value = 'keep';
            this.currentImage = this.originalImage;
            this.updatePreview();
        }
    }

    // Lazily load the in-browser background removal function from CDN. Only the
    // model is fetched remotely; photos are processed locally.
    async loadBgRemover() {
        if (!this._bgRemover) {
            // Pinned to a verified-working version so an upstream release can't
            // silently break this feature. Bump deliberately after testing.
            const mod = await import('https://esm.sh/@imgly/background-removal@1.7.0');
            this._bgRemover = mod.removeBackground;
        }
        return this._bgRemover;
    }

    // Serialize background-removal jobs: the model can't sensibly run two
    // inferences at once, and concurrent jobs make the progress lines fight
    // each other. Each call waits for the previous one to finish.
    runExclusive(task) {
        const prev = this._bgChain || Promise.resolve();
        const result = prev.then(() => task());
        // Keep the chain alive whether the task succeeds or fails.
        this._bgChain = result.then(() => {}, () => {});
        return result;
    }

    // Run the model on an image and return a foreground cutout Image (no cache).
    // onStatus receives a phase label (downloading vs processing); the library
    // reports per-file download progress, so a numeric percent is misleading.
    async computeCutout(img, onStatus) {
        const remover = await this.loadBgRemover();
        const downloadingText = this.config.texts.bgFillDownloading || 'Downloading model…';
        const processingText = this.config.texts.bgFillProcessing || 'Removing background…';
        const blob = await remover(img.src, {
            progress: (key) => {
                const downloading = /fetch|download/i.test(key || '');
                if (onStatus) onStatus(downloading ? downloadingText : processingText);
            }
        });
        return this.blobToImage(blob);
    }

    // Single-photo cutout with per-photo caching.
    async getCutout(img) {
        if (this.bgCutout && this.bgCutout.src === img) {
            return this.bgCutout.img;
        }
        this.setBgFillStatus(this.config.texts.bgFillProcessing || 'Removing background…');
        const cutoutImg = await this.runExclusive(
            () => this.computeCutout(img, (text) => this.setBgFillStatus(text))
        );
        this.bgCutout = { src: img, img: cutoutImg };
        this.setBgFillStatus('');
        return cutoutImg;
    }

    // Per-row status line for a multi-photo entry (id: bgStatus-<photoId>)
    setPhotoBgStatus(photoId, text) {
        const el = document.getElementById(`bgStatus-${photoId}`);
        if (!el) return;
        el.textContent = text || '';
        el.style.display = text ? 'inline' : 'none';
    }

    // Replace one multi-photo entry's background with the chosen solid color.
    // The cutout is cached on the photo, so changing colors later is instant.
    async updatePhotoBg(photoId, fillValue) {
        const photo = this.uploadedPhotos.find(p => p.id === photoId);
        if (!photo) return;
        photo.bgFill = fillValue;

        if (fillValue === 'keep') {
            photo.image = photo.originalImage;
            this.updatePhotoList();
            this.updatePreview();
            return;
        }

        try {
            if (!photo.cutout) {
                this.setPhotoBgStatus(photo.id, this.config.texts.bgFillProcessing || 'Removing background…');
                photo.cutout = await this.runExclusive(
                    () => this.computeCutout(photo.originalImage, (text) => this.setPhotoBgStatus(photo.id, text))
                );
                this.setPhotoBgStatus(photo.id, '');
            }
            photo.image = await this.compositeOnColor(photo.cutout, this.getBgFillHex(fillValue));
            this.updatePhotoList();
            this.updatePreview();
        } catch (err) {
            console.error('Background fill failed:', err);
            this.setPhotoBgStatus(photo.id, '');
            alert(this.config.texts.bgFillError || 'Background removal failed. Keeping the original photo.');
            photo.bgFill = 'keep';
            photo.image = photo.originalImage;
            this.updatePhotoList();
            this.updatePreview();
        }
    }

    // Composite a cutout over a solid background color, returning a new Image
    compositeOnColor(cutout, hex) {
        const canvas = document.createElement('canvas');
        canvas.width = cutout.naturalWidth;
        canvas.height = cutout.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = hex;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(cutout, 0, 0);
        return this.canvasToImage(canvas);
    }

    // Helpers: convert a Blob / canvas into a fully-loaded Image
    blobToImage(blob) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = reject;
            image.src = URL.createObjectURL(blob);
        });
    }

    canvasToImage(canvas) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = reject;
            image.src = canvas.toDataURL('image/png');
        });
    }

    handleMultiFileSelect(event) {
        const files = Array.from(event.target.files);
        this.handleMultiFiles(files);
    }

    handleMultiFiles(files) {
        // Filter valid image files
        const validFiles = files.filter(file => {
            if (!file.type.startsWith('image/')) {
                alert(`File ${file.name} is not an image file.`);
                return false;
            }
            if (file.size > 8 * 1024 * 1024) {
                alert(`File ${file.name} is too large (must be less than 8MB).`);
                return false;
            }
            return true;
        });

        if (validFiles.length === 0) return;

        // Process each file
        validFiles.forEach(file => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    this.addPhotoToList(img, file.name);
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        });
    }

    // Determine the default size for a newly added multi-photo. Uses the
    // globally selected photo size when it points to a predefined type,
    // otherwise falls back to the first available type.
    getDefaultPhotoSize() {
        if (this.targetTypeSelect) {
            const index = parseInt(this.targetTypeSelect.value);
            if (!isNaN(index) && this.targetTypes && this.targetTypes[index]) {
                return this.targetTypes[index];
            }
        }
        return (this.targetTypes && this.targetTypes[0]) || { name: '', width: 2.5, height: 3.5 };
    }

    addPhotoToList(img, filename) {
        const defaultSize = this.getDefaultPhotoSize();
        const photoData = {
            id: Date.now() + Math.random(), // Unique ID
            image: img,            // image used for layout (original or recolored)
            originalImage: img,    // raw upload, before background replacement
            filename: filename,
            copies: 1,
            // Per-photo size (cm) so different sizes can share one sheet
            sizeIndex: this.targetTypes ? this.targetTypes.indexOf(defaultSize) : 0,
            width: defaultSize.width,
            height: defaultSize.height,
            sizeName: defaultSize.name,
            // Per-photo background replacement
            bgFill: 'keep',
            cutout: null
        };

        this.uploadedPhotos.push(photoData);
        this.updatePhotoList();
        this.updatePreview();
    }

    // Update the size of a photo in the multi-photo list
    updatePhotoSize(photoId, sizeIndex) {
        const photo = this.uploadedPhotos.find(p => p.id === photoId);
        const size = this.targetTypes[parseInt(sizeIndex)];
        if (photo && size) {
            photo.sizeIndex = parseInt(sizeIndex);
            photo.width = size.width;
            photo.height = size.height;
            photo.sizeName = size.name;
            this.updatePreview();
        }
    }

    removePhotoFromList(photoId) {
        this.uploadedPhotos = this.uploadedPhotos.filter(photo => photo.id !== photoId);
        this.updatePhotoList();
        this.updatePreview();
    }

    updatePhotoCopies(photoId, copies) {
        const photo = this.uploadedPhotos.find(p => p.id === photoId);
        if (photo) {
            photo.copies = Math.max(1, parseInt(copies) || 1);
            this.updatePreview();
        }
    }

    updatePhotoList() {
        if (!this.photoList) return;

        this.photoList.innerHTML = '';
        
        this.uploadedPhotos.forEach(photo => {
            const photoItem = document.createElement('div');
            photoItem.className = 'photo-item';

            // Thumbnail
            const thumbnail = document.createElement('canvas');
            thumbnail.className = 'photo-thumb';
            thumbnail.width = 60;
            thumbnail.height = 60;
            const ctx = thumbnail.getContext('2d');
            
            // Draw scaled image
            const scale = Math.min(60 / photo.image.width, 60 / photo.image.height);
            const scaledWidth = photo.image.width * scale;
            const scaledHeight = photo.image.height * scale;
            const offsetX = (60 - scaledWidth) / 2;
            const offsetY = (60 - scaledHeight) / 2;
            
            ctx.drawImage(photo.image, offsetX, offsetY, scaledWidth, scaledHeight);
            
            // Filename
            const filenameSpan = document.createElement('span');
            filenameSpan.textContent = photo.filename;
            filenameSpan.className = 'photo-name';
            filenameSpan.title = photo.filename;

            // Size selector (lets each photo use a different size on one sheet)
            const sizeLabel = document.createElement('label');
            sizeLabel.textContent = this.config.texts.photoSize || 'Size:';
            sizeLabel.className = 'photo-field-label';

            const sizeSelect = document.createElement('select');
            sizeSelect.className = 'photo-select';
            sizeSelect.setAttribute('aria-label', this.config.texts.photoSize || 'Size');
            (this.targetTypes || []).forEach((type, index) => {
                const option = document.createElement('option');
                option.value = index;
                option.textContent = `${type.name} (${type.width}×${type.height})`;
                if (index === photo.sizeIndex) option.selected = true;
                sizeSelect.appendChild(option);
            });
            sizeSelect.addEventListener('change', (e) => {
                this.updatePhotoSize(photo.id, e.target.value);
            });

            // Background color selector (per-photo, replaces the photo background)
            const bgLabel = document.createElement('label');
            bgLabel.textContent = this.config.texts.bgFillTitle || 'Background:';
            bgLabel.className = 'photo-field-label';

            const bgSelect = document.createElement('select');
            bgSelect.className = 'photo-select';
            bgSelect.setAttribute('aria-label', this.config.texts.bgFillTitle || 'Background');
            const bgOptions = [
                { value: 'keep', text: this.config.texts.bgFillKeep || 'Keep Original' },
                { value: 'white', text: this.config.texts.bgFillWhite || 'White' },
                { value: 'blue', text: this.config.texts.bgFillBlue || 'Blue' },
                { value: 'red', text: this.config.texts.bgFillRed || 'Red' },
                { value: 'gray', text: this.config.texts.bgFillGray || 'Gray' }
            ];
            bgOptions.forEach(opt => {
                const option = document.createElement('option');
                option.value = opt.value;
                option.textContent = opt.text;
                if (opt.value === (photo.bgFill || 'keep')) option.selected = true;
                bgSelect.appendChild(option);
            });
            bgSelect.addEventListener('change', (e) => {
                this.updatePhotoBg(photo.id, e.target.value);
            });

            // Per-row background-removal status line
            const bgStatus = document.createElement('span');
            bgStatus.id = `bgStatus-${photo.id}`;
            bgStatus.className = 'bg-status';
            bgStatus.setAttribute('aria-live', 'polite');
            bgStatus.style.display = 'none';

            // Copies input
            const copiesLabel = document.createElement('label');
            copiesLabel.textContent = this.config.texts.photoCopies || 'Copies:';
            copiesLabel.className = 'photo-field-label';

            const copiesInput = document.createElement('input');
            copiesInput.type = 'number';
            copiesInput.min = '1';
            copiesInput.max = '50';
            copiesInput.value = photo.copies;
            copiesInput.className = 'copies-input';
            copiesInput.inputMode = 'numeric';
            copiesInput.autocomplete = 'off';
            copiesInput.setAttribute('aria-label', this.config.texts.photoCopies || 'Copies');
            copiesInput.addEventListener('change', (e) => {
                this.updatePhotoCopies(photo.id, e.target.value);
            });

            // Remove button
            const removeBtn = document.createElement('button');
            removeBtn.textContent = this.config.texts.removePhoto || 'Remove';
            removeBtn.type = 'button';
            removeBtn.className = 'remove-btn';
            removeBtn.addEventListener('click', () => {
                this.removePhotoFromList(photo.id);
            });

            photoItem.appendChild(thumbnail);
            photoItem.appendChild(filenameSpan);
            photoItem.appendChild(sizeLabel);
            photoItem.appendChild(sizeSelect);
            photoItem.appendChild(bgLabel);
            photoItem.appendChild(bgSelect);
            photoItem.appendChild(bgStatus);
            photoItem.appendChild(copiesLabel);
            photoItem.appendChild(copiesInput);
            photoItem.appendChild(removeBtn);
            
            this.photoList.appendChild(photoItem);
        });
    }

    handleUploadModeChange(event) {
        const mode = event.target.value;
        this.isMultiPhotoMode = (mode === 'multi');

        // The global background-fill control applies to single mode only; in
        // multi mode each photo row has its own, so hide just the sub-group
        // (not the whole color step, which also holds the separator color).
        const bgFillSection = document.getElementById('bgFillGroup');

        if (this.isMultiPhotoMode) {
            if (this.singleUploadArea) this.singleUploadArea.style.display = 'none';
            if (this.multiUploadArea) this.multiUploadArea.style.display = 'block';
            if (this.photoListContainer) this.photoListContainer.style.display = 'block';
            if (this.photoCountSelect) this.photoCountSelect.style.display = 'none';
            if (this.customCountGroup) this.customCountGroup.style.display = 'none';
            if (bgFillSection) bgFillSection.style.display = 'none';
            // Rebuild the list DOM from the preserved multi-photo data
            this.updatePhotoList();
        } else {
            if (this.singleUploadArea) this.singleUploadArea.style.display = 'block';
            if (this.multiUploadArea) this.multiUploadArea.style.display = 'none';
            if (this.photoListContainer) this.photoListContainer.style.display = 'none';
            if (this.photoCountSelect) this.photoCountSelect.style.display = 'block';
            if (this.customCountGroup) this.customCountGroup.style.display = (this.photoCountSelect && this.photoCountSelect.value === 'custom') ? 'block' : 'none';
            if (bgFillSection) bgFillSection.style.display = 'block';
        }
        // Each mode keeps its own data (single: currentImage, multi:
        // uploadedPhotos), so switching modes preserves both.
        this.updatePreview();
    }

    getSelectedPhotoSize() {
        const selectedValue = this.targetTypeSelect.value;
        
        if (selectedValue === 'custom') {
            const width = parseFloat(this.customWidthInput.value);
            const height = parseFloat(this.customHeightInput.value);
            
            if (isNaN(width) || isNaN(height) || width <= 0 || height <= 0) {
                if (this.currentImage) {
                    alert(this.config.texts.invalidCustomSize || 'Please enter valid custom dimensions (width and height must be greater than 0).');
                }
                return null;
            }
            
            if (width > 50 || height > 50) {
                alert(this.config.texts.customSizeLimit || 'Custom dimensions cannot exceed 50cm. Please enter smaller values.');
                return null;
            }
            
            return {
                name: `${this.config.texts.custom} (${width}cm × ${height}cm)`,
                width: width,
                height: height,
                category: 'custom'
            };
        } else {
            return this.targetTypes[parseInt(selectedValue)];
        }
    }

    getSelectedPhotoCount() {
        const selectedValue = this.photoCountSelect.value;
        
        if (selectedValue === 'custom') {
            const count = parseInt(this.customPhotoCountInput.value);
            
            if (isNaN(count) || count <= 0) {
                if (this.currentImage) {
                    alert(this.config.texts.invalidPhotoCount || 'Please enter a valid photo count (must be greater than 0).');
                }
                return null;
            }
            
            if (count > 100) {
                alert(this.config.texts.photoCountLimit || 'Custom photo count cannot exceed 100. Please enter a smaller value.');
                return null;
            }
            
            return count;
        } else if (selectedValue === 'auto') {
            return 'auto';
        } else {
            return parseInt(selectedValue);
        }
    }

    getSelectedBgColor() {
        if (this.bgColorSelect) {
            return this.bgColorSelect.value;
        } else {
            // Fallback for radio buttons (if any)
            const selectedRadio = document.querySelector('input[name="bgcolorid"]:checked');
            return selectedRadio ? selectedRadio.value : 'blue';
        }
    }

    // The preview panel stays visible; before a photo is ready it shows the
    // empty print-sheet state instead of the canvas and count.
    setPreviewEmpty(isEmpty) {
        const emptyState = document.getElementById('previewEmpty');
        if (emptyState) emptyState.style.display = isEmpty ? 'flex' : 'none';
        if (this.previewCanvas) this.previewCanvas.style.display = isEmpty ? 'none' : 'block';
        const countInfo = document.getElementById('photoCountInfo');
        if (countInfo) countInfo.style.display = isEmpty ? 'none' : 'block';
    }

    updatePreview() {
        // Check if we have photos to process
        const hasPhotos = this.isMultiPhotoMode ? this.uploadedPhotos.length > 0 : this.currentImage;
        
        if (!hasPhotos) {
            this.setPreviewEmpty(true);
            if (this.downloadBtn) {
                this.downloadBtn.disabled = true;
            }
            return;
        }

        const targetType = this.getSelectedPhotoSize();
        const containerIndex = this.containerTypeSelect.value;
        const bgColor = this.getSelectedBgColor();

        if (!targetType || !containerIndex) {
            this.setPreviewEmpty(true);
            if (this.downloadBtn) {
                this.downloadBtn.disabled = true;
            }
            return;
        }

        // For single photo mode, check photo count setting
        if (!this.isMultiPhotoMode) {
            const photoCountSetting = this.getSelectedPhotoCount();
            if (photoCountSetting === null) {
                this.setPreviewEmpty(true);
                if (this.downloadBtn) {
                    this.downloadBtn.disabled = true;
                }
                return;
            }
        }

        try {
            // Get container type from the correct array
            const containerType = this.containerTypes[parseInt(containerIndex)];

            if (!containerType) {
                console.error('Invalid container type selection');
                return;
            }

            // Create SandPhoto instance
            this.sandPhoto = new SandPhoto();
            // Large sheets at 600 DPI exceed the canvas limit on some devices
            // (notably iOS), where generation and download fail silently. Drop
            // the DPI just enough to stay within it, and say so.
            const effectiveDpi = this.sandPhoto.fitDpiToPaper(containerType.width, containerType.height);
            this.setDpiNotice(effectiveDpi);
            this.sandPhoto.setContainerSize(containerType.width, containerType.height);
            this.sandPhoto.setTargetSize(targetType.width, targetType.height);
            // Set gap from UI (mm to cm conversion)
            if (this.gapInputMm && this.gapInputMm.value !== '') {
                const gapMm = Math.max(0, parseFloat(this.gapInputMm.value) || 0);
                const gapCm = gapMm / 10;
                this.sandPhoto.setGapCM(gapCm);
            }

            let photoCount;

            if (this.isMultiPhotoMode) {
                // Multi-photo mode: each photo carries its own size, so pack
                // them together as a mixed-size layout on one sheet.
                photoCount = this.sandPhoto.putMixedPhotos(this.uploadedPhotos, bgColor);
            } else {
                // Single photo mode: use existing logic
                const photoCountSetting = this.getSelectedPhotoCount();
                if (photoCountSetting === 'auto') {
                    photoCount = this.sandPhoto.putPhoto(this.currentImage, bgColor);
                } else {
                    photoCount = this.sandPhoto.putPhotoWithCount(this.currentImage, bgColor, photoCountSetting);
                }
            }

            // Store the photo count for download
            this.currentPhotoCount = photoCount;

            // Update preview
            if (this.previewCanvas) {
                const previewCanvas = this.sandPhoto.getPreviewCanvas(800, 600);
                
                if (this.previewCanvas.tagName === 'CANVAS') {
                    // Handle canvas element
                    const previewCtx = this.previewCanvas.getContext('2d');
                    
                    // Clear and resize preview canvas
                    this.previewCanvas.width = previewCanvas.width;
                    this.previewCanvas.height = previewCanvas.height;
                    
                    // Draw preview
                    previewCtx.imageSmoothingEnabled = false;
                    previewCtx.drawImage(previewCanvas, 0, 0);
                } else {
                    // Handle img element
                    this.previewCanvas.src = previewCanvas.toDataURL();
                }
            }

            // Update photo count
            if (this.photoCount) {
                this.photoCount.textContent = photoCount;
            }

            // Show the generated sheet in the preview panel
            this.setPreviewEmpty(false);
            if (this.downloadBtn) {
                this.downloadBtn.disabled = false;
            }

        } catch (error) {
            console.error('Error generating preview:', error);
            alert(this.config.texts.previewError || 'Error generating preview. Please try again.');
        }
    }

    downloadImage() {
        if (!this.sandPhoto) {
            alert(this.config.texts.generatePreviewFirst || 'Please generate a preview first.');
            return;
        }

        const targetType = this.getSelectedPhotoSize();
        const containerIndex = this.containerTypeSelect.value;
        const containerType = this.containerTypes[parseInt(containerIndex)];

        if (!targetType || !containerType) {
            alert(this.config.texts.selectValidSizes || 'Please select valid photo and paper sizes.');
            return;
        }

        // Use the stored photo count
        const photoCount = this.currentPhotoCount || 0;
        const lang = (this.config.language || 'en').toLowerCase();
        
        let filename;
        if (this.isMultiPhotoMode) {
            // Multi-photo mode: create filename based on number of different photos
            const uniquePhotos = this.uploadedPhotos.length;
            const distinctSizes = new Set(
                this.uploadedPhotos.map(p => p.sizeName || `${p.width}x${p.height}`)
            );

            if (distinctSizes.size > 1) {
                // Mixed sizes on one sheet: don't reference a single size name
                const mixedTemplates = {
                    en: (count, unique, paper) => `${count}pcs_${unique}photos_mixed_sizes_on_${paper}.jpg`,
                    zh: (count, unique, paper) => `${count}张${unique}种混排[以${paper}冲洗].jpg`,
                    es: (count, unique, paper) => `${count}uds_${unique}fotos_tamanos_mixtos_en_${paper}.jpg`,
                    fr: (count, unique, paper) => `${count}pcs_${unique}photos_tailles_mixtes_sur_${paper}.jpg`,
                    de: (count, unique, paper) => `${count}stk_${unique}fotos_gemischte_groessen_auf_${paper}.jpg`,
                    ja: (count, unique, paper) => `${count}枚_${unique}種類_混合サイズ_（${paper}）.jpg`,
                    ko: (count, unique, paper) => `${count}매_${unique}종류_혼합크기_(${paper}).jpg`,
                    ru: (count, unique, paper) => `${count}шт_${unique}фото_разные_размеры_на_${paper}.jpg`,
                    ar: (count, unique, paper) => `${count}قطع_${unique}صورة_احجام_مختلفة_على_${paper}.jpg`,
                    pt: (count, unique, paper) => `${count}un_${unique}fotos_tamanhos_mistos_em_${paper}.jpg`,
                };
                const template = mixedTemplates[lang] || mixedTemplates['en'];
                filename = template(photoCount, uniquePhotos, containerType.name);
            } else {
                // All photos share one size: use that size's actual name
                const sizeName = (this.uploadedPhotos[0] && this.uploadedPhotos[0].sizeName) || targetType.name;
                const filenameTemplates = {
                    en: (count, unique, photo, paper) => `${count}pcs_${unique}photos_${photo}_on_${paper}.jpg`,
                    zh: (count, unique, photo, paper) => `${count}张${unique}种${photo}[以${paper}冲洗].jpg`,
                    es: (count, unique, photo, paper) => `${count}uds_${unique}fotos_${photo}_en_${paper}.jpg`,
                    fr: (count, unique, photo, paper) => `${count}pcs_${unique}photos_${photo}_sur_${paper}.jpg`,
                    de: (count, unique, photo, paper) => `${count}stk_${unique}fotos_${photo}_auf_${paper}.jpg`,
                    ja: (count, unique, photo, paper) => `${count}枚_${unique}種類_${photo}_（${paper}）.jpg`,
                    ko: (count, unique, photo, paper) => `${count}매_${unique}종류_${photo}_(${paper}).jpg`,
                    ru: (count, unique, photo, paper) => `${count}шт_${unique}фото_${photo}_на_${paper}.jpg`,
                    ar: (count, unique, photo, paper) => `${count}قطع_${unique}صورة_${photo}_على_${paper}.jpg`,
                    pt: (count, unique, photo, paper) => `${count}un_${unique}fotos_${photo}_em_${paper}.jpg`,
                };
                const template = filenameTemplates[lang] || filenameTemplates['en'];
                filename = template(photoCount, uniquePhotos, sizeName, containerType.name);
            }
        } else {
            // Single photo mode: use existing filename logic
            const filenameTemplates = {
                en: (count, photo, paper) => `${count}pcs_${photo}_on_${paper}.jpg`,
                zh: (count, photo, paper) => `${count}张${photo}[以${paper}冲洗].jpg`,
                es: (count, photo, paper) => `${count}uds_${photo}_en_${paper}.jpg`,
                fr: (count, photo, paper) => `${count}pcs_${photo}_sur_${paper}.jpg`,
                de: (count, photo, paper) => `${count}stk_${photo}_auf_${paper}.jpg`,
                ja: (count, photo, paper) => `${count}枚_${photo}_（${paper}）.jpg`,
                ko: (count, photo, paper) => `${count}매_${photo}_(${paper}).jpg`,
                ru: (count, photo, paper) => `${count}шт_${photo}_на_${paper}.jpg`,
                ar: (count, photo, paper) => `${count}قطع_${photo}_على_${paper}.jpg`,
                pt: (count, photo, paper) => `${count}un_${photo}_em_${paper}.jpg`,
            };
            const template = filenameTemplates[lang] || filenameTemplates['en'];
            filename = template(photoCount, targetType.name, containerType.name);
        }

        const reportFailure = (error) => {
            console.error('Error downloading image:', error);
            const message = (error && error.code === 'CANVAS_TOO_LARGE')
                ? (this.config.texts.downloadTooLarge
                    || 'Could not generate the file: this paper size is too large for this device. Please pick a smaller paper size and try again.')
                : (this.config.texts.downloadError || 'Error downloading image. Please try again.');
            alert(message);
        };

        try {
            const pending = this.sandPhoto.downloadImage(filename);
            if (pending && typeof pending.catch === 'function') {
                pending.catch(reportFailure);
            }
        } catch (error) {
            reportFailure(error);
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SandPhotoApp();
}); 