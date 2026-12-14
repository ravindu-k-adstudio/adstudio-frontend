const businessTypes = {
  restaurant: { en: "Restaurant", si: "ආපනශාලාව", ta: "உணவகம்", hi: "रेस्तरां", de: "Restaurant", fr: "Restaurant", ru: "Ресторан", zh: "餐厅", ja: "レストラン", ko: "레스토랑", ar: "مطعم" },
  cafe: { en: "Cafe", si: "කැෆේ", ta: "கஃபே", hi: "कैफ़े", de: "Café", fr: "Café", ru: "Кафе", zh: "咖啡馆", ja: "カフェ", ko: "카페", ar: "مقهى" },
  fashion: { en: "Fashion shop", si: "විලාසිතා වෙළඳසැල", ta: "ஆடை கடை", hi: "फैशन स्टोर", de: "Modegeschäft", fr: "Boutique de mode", ru: "Магазин моды", zh: "时尚店", ja: "ファッションショップ", ko: "패션 매장", ar: "متجر أزياء" },
  photography: { en: "Photography studio", si: "ඡායාරූප ස්ටුඩියෝව", ta: "புகைப்பட ஸ்டுடியோ", hi: "फोटोग्राफी स्टूडियो", de: "Fotostudio", fr: "Studio photo", ru: "Фотостудия", zh: "摄影工作室", ja: "写真スタジオ", ko: "사진 스튜디오", ar: "استوديو تصوير" },
  resort: { en: "Resort", si: "නිවාඩු නිකේතනය", ta: "விடுதி", hi: "रिसॉर्ट", de: "Resort", fr: "Complexe hôtelier", ru: "Курорт", zh: "度假村", ja: "リゾート", ko: "리조트", ar: "منتجع" },
  fitness: { en: "Fitness center", si: "යෝග්‍යතා මධ්‍යස්ථානය", ta: "உடற்பயிற்சி மையம்", hi: "फिटनेस सेंटर", de: "Fitnessstudio", fr: "Centre de fitness", ru: "Фитнес-центр", zh: "健身中心", ja: "フィットネスセンター", ko: "피트니스 센터", ar: "مركز لياقة" },
  beauty: { en: "Beauty business", si: "රූපලාවණ්‍ය ව්‍යාපාරය", ta: "அழகு நிலையம்", hi: "ब्यूटी व्यवसाय", de: "Beauty-Unternehmen", fr: "Entreprise de beauté", ru: "Бьюти-бизнес", zh: "美容业务", ja: "美容ビジネス", ko: "뷰티 비즈니스", ar: "أعمال التجميل" },
  auto: { en: "Automotive business", si: "මෝටර් රථ ව්‍යාපාරය", ta: "வாகன வணிகம்", hi: "ऑटोमोबाइल व्यवसाय", de: "Kfz-Betrieb", fr: "Entreprise automobile", ru: "Автомобильный бизнес", zh: "汽车业务", ja: "自動車関連事業", ko: "자동차 사업", ar: "أعمال السيارات" },
  grocery: { en: "Grocery store", si: "සිල්ලර වෙළඳසැල", ta: "மளிகைக் கடை", hi: "किराना स्टोर", de: "Lebensmittelgeschäft", fr: "Épicerie", ru: "Продуктовый магазин", zh: "杂货店", ja: "食料品店", ko: "식료품점", ar: "متجر بقالة" },
  realEstate: { en: "Real estate agency", si: "දේපළ වෙළඳාම් ආයතනය", ta: "ரியல் எஸ்டேட் நிறுவனம்", hi: "रियल एस्टेट एजेंसी", de: "Immobilienagentur", fr: "Agence immobilière", ru: "Агентство недвижимости", zh: "房地产机构", ja: "不動産会社", ko: "부동산 중개업체", ar: "وكالة عقارية" },
  travel: { en: "Travel agency", si: "සංචාරක ආයතනය", ta: "பயண நிறுவனம்", hi: "ट्रैवल एजेंसी", de: "Reisebüro", fr: "Agence de voyage", ru: "Туристическое агентство", zh: "旅行社", ja: "旅行代理店", ko: "여행사", ar: "وكالة سفر" },
  education: { en: "Education institute", si: "අධ්‍යාපන ආයතනය", ta: "கல்வி நிறுவனம்", hi: "शिक्षण संस्थान", de: "Bildungseinrichtung", fr: "Établissement éducatif", ru: "Образовательное учреждение", zh: "教育机构", ja: "教育機関", ko: "교육 기관", ar: "مؤسسة تعليمية" },
  healthcare: { en: "Healthcare provider", si: "සෞඛ්‍ය සේවා ආයතනය", ta: "சுகாதார சேவை நிறுவனம்", hi: "स्वास्थ्य सेवा प्रदाता", de: "Gesundheitsdienstleister", fr: "Prestataire de santé", ru: "Медицинская организация", zh: "医疗服务机构", ja: "医療サービス機関", ko: "의료 서비스 기관", ar: "مقدم رعاية صحية" },
  construction: { en: "Construction company", si: "ඉදිකිරීම් සමාගම", ta: "கட்டுமான நிறுவனம்", hi: "निर्माण कंपनी", de: "Bauunternehmen", fr: "Entreprise de construction", ru: "Строительная компания", zh: "建筑公司", ja: "建設会社", ko: "건설 회사", ar: "شركة إنشاءات" },
  other: { en: "Business", si: "ව්‍යාපාරය", ta: "வணிகம்", hi: "व्यवसाय", de: "Unternehmen", fr: "Entreprise", ru: "Бизнес", zh: "企业", ja: "ビジネス", ko: "비즈니스", ar: "نشاط تجاري" }
};

const localized = {
 en: [
  ["Featured product", "Create a polished commercial advertisement for my {business}. Feature {product} as the hero, show its real benefits, use professional product photography, a strong headline, clear offer space and a visible call to action. Keep the layout balanced and leave room for my logo and contact details."],
  ["Special offer", "Design a high-impact promotional advertisement for my {business}. Highlight {product} and the special offer I provide, use an attention-grabbing offer badge, strong contrast, attractive product imagery and a clear order or visit call to action. Keep all information readable."],
  ["New arrival", "Create a fresh launch advertisement for my {business} announcing {product}. Use an exciting hero visual, a confident headline, a short benefit-led description and a prominent call to action. Make it look like a finished social media ad, not just a photograph."],
  ["Premium campaign", "Create an elegant premium advertisement for my {business} featuring {product}. Use refined colors, professional lighting, carefully arranged typography, a premium composition, concise benefit copy and a clear contact or booking call to action."],
  ["Everyday value", "Design a friendly, trustworthy advertisement for my {business} featuring {product}. Communicate quality and value with a clean layout, engaging image, readable headline, short supporting message and clear next step for customers."],
  ["Seasonal campaign", "Create a festive seasonal campaign advertisement for my {business} featuring {product}. Use relevant seasonal visual accents without clutter, a memorable headline, an optional promotion area and a strong call to action. Keep the business identity clear."],
  ["Customer favorite", "Create a persuasive customer-favorite advertisement for my {business}, showcasing {product}. Make the product the visual focus, add a short trust-building message, a bold headline, a neat benefit list area and an obvious call to action."],
  ["Brand awareness", "Create a distinctive brand-awareness advertisement for my {business}. Feature {product}, communicate what makes the business special, use a consistent professional visual identity, strong typography, attractive imagery and a clear way to contact or visit us."]
 ],
 si: [
  ["ප්‍රධාන නිෂ්පාදනය", "මගේ {business} සඳහා වෘත්තීය වාණිජ දැන්වීමක් නිර්මාණය කරන්න. {product} ප්‍රධාන ලෙස පෙන්වා එහි සැබෑ ප්‍රතිලාභ පැහැදිලි කරන්න. ආකර්ෂණීය නිෂ්පාදන ඡායාරූප, ශක්තිමත් මාතෘකාවක්, දීමනාවක් සඳහා ඉඩක් සහ පැහැදිලි ක්‍රියාකාරී ආරාධනයක් භාවිතා කරන්න. ලාංඡනය සහ සම්බන්ධතා විස්තර සඳහා ඉඩ තබන්න."],
  ["විශේෂ දීමනාව", "මගේ {business} සඳහා අවධානය දිනාගන්නා ප්‍රවර්ධන දැන්වීමක් සාදන්න. {product} සහ විශේෂ දීමනාව ඉස්මතු කර, පැහැදිලි දීමනා ලේබලයක්, වෙනස් වර්ණ, ආකර්ෂණීය රූපයක් සහ ඇණවුම් කිරීමට හෝ පැමිණීමට ආරාධනයක් එක් කරන්න. සියලු විස්තර කියවීමට පහසු විය යුතුය."],
  ["නව නිෂ්පාදනය", "මගේ {business} හි {product} හඳුන්වාදීමට නව නිෂ්පාදන දැන්වීමක් නිර්මාණය කරන්න. උද්යෝගිමත් ප්‍රධාන රූපයක්, විශ්වාසදායක මාතෘකාවක්, කෙටි ප්‍රතිලාභ විස්තරයක් සහ පැහැදිලි ක්‍රියාකාරී ආරාධනයක් භාවිතා කරන්න. මෙය සම්පූර්ණ සමාජ මාධ්‍ය දැන්වීමක් ලෙස පෙනිය යුතුය."],
  ["සුඛෝපභෝගී ප්‍රචාරණය", "මගේ {business} හි {product} සඳහා අලංකාර උසස් තත්ත්වයේ දැන්වීමක් සාදන්න. සුමට වර්ණ, වෘත්තීය ආලෝකකරණය, පිළිවෙළට සැකසූ අකුරු, කෙටි ප්‍රතිලාභ විස්තර සහ සම්බන්ධ වීමට හෝ වෙන්කරවා ගැනීමට ආරාධනයක් යොදාගන්න."],
  ["දෛනික වටිනාකම", "මගේ {business} හි {product} සඳහා මිත්‍රශීලී සහ විශ්වාසදායක දැන්වීමක් නිර්මාණය කරන්න. ගුණාත්මකභාවය සහ වටිනාකම පෙන්වන පිරිසිදු සැලසුමක්, ආකර්ෂණීය රූපයක්, කියවිය හැකි මාතෘකාවක් සහ පාරිභෝගිකයාට ඊළඟට කළ යුතු දේ පැහැදිලිව දක්වන්න."],
  ["උත්සව සමයේ ප්‍රචාරණය", "මගේ {business} හි {product} සඳහා උත්සව සමයට ගැළපෙන දැන්වීමක් සාදන්න. අධික නොවන උත්සව සැරසිලි, මතකයේ රැඳෙන මාතෘකාවක්, දීමනාවක් සඳහා ඉඩක් සහ පැහැදිලි ක්‍රියාකාරී ආරාධනයක් යොදා ව්‍යාපාර නාමය පැහැදිලිව පෙන්වන්න."],
  ["පාරිභෝගික ප්‍රියතමය", "මගේ {business} හි {product} සඳහා පාරිභෝගිකයන් ආකර්ෂණය කරන දැන්වීමක් නිර්මාණය කරන්න. නිෂ්පාදනය ප්‍රධාන ලෙස පෙන්වා විශ්වාසය ගොඩනඟන කෙටි පණිවිඩයක්, තද මාතෘකාවක් සහ පැහැදිලි ක්‍රියාකාරී ආරාධනයක් එක් කරන්න."],
  ["වෙළඳ නාම ප්‍රචාරණය", "මගේ {business} සඳහා වෙනස්ම වෙළඳ නාම දැන්වීමක් සාදන්න. {product} පෙන්වා ව්‍යාපාරයේ විශේෂත්වය පැහැදිලි කරන්න. එකිනෙකට ගැළපෙන වෘත්තීය වර්ණ, ශක්තිමත් අකුරු, ආකර්ෂණීය රූප සහ සම්බන්ධ වීමට පැහැදිලි ක්‍රමයක් එක් කරන්න."]
 ],
 ta: [
  ["முக்கிய தயாரிப்பு", "எனது {business}க்காக தொழில்முறை வணிக விளம்பரத்தை உருவாக்கவும். {product}ஐ முக்கியமாகக் காட்டி அதன் உண்மையான நன்மைகளை விளக்கவும். அழகான தயாரிப்பு புகைப்படம், வலுவான தலைப்பு, சலுகைக்கான இடம் மற்றும் தெளிவான செயலுக்கு அழைப்பு சேர்க்கவும். லோகோ மற்றும் தொடர்பு விவரங்களுக்கு இடம் விடவும்."],
  ["சிறப்பு சலுகை", "எனது {business}க்காக கவனத்தை ஈர்க்கும் விளம்பரத்தை வடிவமைக்கவும். {product} மற்றும் சலுகையை முன்னிலைப்படுத்தி, தெளிவான சலுகை குறி, வண்ண வேறுபாடு, கவர்ச்சியான படம் மற்றும் ஆர்டர் செய்ய அல்லது வருகை தர அழைப்பு சேர்க்கவும்."],
  ["புதிய வரவு", "எனது {business}இல் {product} அறிமுகத்திற்கான புதிய தயாரிப்பு விளம்பரத்தை உருவாக்கவும். உற்சாகமான முக்கிய படம், நம்பிக்கையான தலைப்பு, சுருக்கமான நன்மை விளக்கம் மற்றும் தெளிவான செயலுக்கு அழைப்பு சேர்க்கவும். இது முழுமையான சமூக ஊடக விளம்பரமாக இருக்க வேண்டும்."],
  ["பிரீமியம் பிரச்சாரம்", "எனது {business}இன் {product}க்காக நேர்த்தியான பிரீமியம் விளம்பரத்தை உருவாக்கவும். நுட்பமான நிறங்கள், தொழில்முறை ஒளியமைப்பு, ஒழுங்கான எழுத்துரு அமைப்பு, சுருக்கமான நன்மைகள் மற்றும் தொடர்பு அல்லது முன்பதிவு அழைப்பை சேர்க்கவும்."],
  ["தினசரி மதிப்பு", "எனது {business}இன் {product}க்காக நட்பான நம்பகமான விளம்பரத்தை வடிவமைக்கவும். தரத்தையும் மதிப்பையும் காட்டும் சுத்தமான அமைப்பு, ஈர்க்கும் படம், வாசிக்க எளிய தலைப்பு மற்றும் வாடிக்கையாளருக்கான அடுத்த படியை தெளிவாகக் காட்டவும்."],
  ["பருவகால பிரச்சாரம்", "எனது {business}இன் {product}க்காக பருவகால விளம்பரத்தை உருவாக்கவும். அதிகப்படியான அலங்காரம் இல்லாத பருவகால காட்சிகள், நினைவில் நிற்கும் தலைப்பு, சலுகைக்கான இடம் மற்றும் தெளிவான செயலுக்கு அழைப்பு சேர்க்கவும்."],
  ["வாடிக்கையாளர் விருப்பம்", "எனது {business}இன் {product}க்காக வாடிக்கையாளர்களை ஈர்க்கும் விளம்பரத்தை உருவாக்கவும். தயாரிப்பை மையமாகக் காட்டி, நம்பிக்கை தரும் குறும் செய்தி, வலுவான தலைப்பு மற்றும் தெளிவான செயலுக்கு அழைப்பு சேர்க்கவும்."],
  ["பிராண்ட் அறிமுகம்", "எனது {business}க்காக தனித்துவமான பிராண்ட் விளம்பரத்தை உருவாக்கவும். {product}ஐக் காட்டி வணிகத்தின் சிறப்பை விளக்கவும். ஒருங்கிணைந்த தொழில்முறை நிறங்கள், வலுவான எழுத்துரு, அழகான படம் மற்றும் தொடர்பு கொள்ளும் வழியைச் சேர்க்கவும்."]
 ],
 hi: [
  ["मुख्य उत्पाद", "मेरे {business} के लिए एक पेशेवर व्यावसायिक विज्ञापन बनाएं। {product} को मुख्य रूप से दिखाएं और उसके वास्तविक लाभ बताएं। आकर्षक उत्पाद फोटो, मजबूत शीर्षक, ऑफ़र के लिए जगह और स्पष्ट कार्रवाई का संदेश रखें। लोगो और संपर्क विवरण के लिए जगह छोड़ें."],
  ["विशेष ऑफ़र", "मेरे {business} के लिए ध्यान खींचने वाला प्रचार विज्ञापन बनाएं। {product} और विशेष ऑफ़र को प्रमुखता दें, स्पष्ट ऑफ़र बैज, अच्छे रंगों का अंतर, आकर्षक तस्वीर और ऑर्डर या विज़िट करने का संदेश जोड़ें."],
  ["नया उत्पाद", "मेरे {business} में {product} की शुरुआत के लिए नया उत्पाद विज्ञापन बनाएं। शानदार मुख्य तस्वीर, प्रभावशाली शीर्षक, छोटा लाभ विवरण और स्पष्ट कार्रवाई का संदेश रखें. इसे पूरी तरह तैयार सोशल मीडिया विज्ञापन जैसा बनाएं."],
  ["प्रीमियम अभियान", "मेरे {business} के {product} के लिए सुरुचिपूर्ण प्रीमियम विज्ञापन बनाएं। परिष्कृत रंग, पेशेवर रोशनी, संतुलित टाइपोग्राफी, संक्षिप्त लाभ और संपर्क या बुकिंग का स्पष्ट संदेश जोड़ें."],
  ["दैनिक मूल्य", "मेरे {business} के {product} के लिए भरोसेमंद और दोस्ताना विज्ञापन बनाएं। साफ लेआउट, आकर्षक तस्वीर, पढ़ने योग्य शीर्षक, छोटा संदेश और ग्राहक के अगले कदम को स्पष्ट दिखाएं."],
  ["मौसमी अभियान", "मेरे {business} के {product} के लिए मौसमी विज्ञापन बनाएं। सीमित सजावटी तत्व, यादगार शीर्षक, ऑफ़र के लिए जगह और स्पष्ट कार्रवाई का संदेश रखें. ब्रांड का नाम साफ दिखना चाहिए."],
  ["ग्राहकों की पसंद", "मेरे {business} के {product} के लिए ग्राहकों को आकर्षित करने वाला विज्ञापन बनाएं। उत्पाद को केंद्र में रखें, भरोसा बढ़ाने वाला छोटा संदेश, बोल्ड शीर्षक और स्पष्ट कार्रवाई का संदेश जोड़ें."],
  ["ब्रांड पहचान", "मेरे {business} के लिए अलग पहचान वाला ब्रांड विज्ञापन बनाएं। {product} दिखाएं और व्यवसाय की खासियत बताएं। पेशेवर रंग, मजबूत टाइपोग्राफी, आकर्षक चित्र और संपर्क का स्पष्ट तरीका रखें."]
 ],
 de: [
  ["Produkt im Mittelpunkt", "Erstellen Sie eine professionelle kommerzielle Anzeige für mein {business}. Präsentieren Sie {product} als Hauptmotiv, zeigen Sie echte Vorteile und verwenden Sie hochwertige Produktfotografie, eine starke Überschrift, Platz für ein Angebot und einen klaren Handlungsaufruf. Lassen Sie Platz für Logo und Kontaktdaten."],
  ["Sonderangebot", "Gestalten Sie eine aufmerksamkeitsstarke Werbeanzeige für mein {business}. Heben Sie {product} und mein Angebot hervor. Verwenden Sie ein deutliches Angebotslabel, starke Kontraste, ein attraktives Produktbild und einen klaren Aufruf zum Bestellen oder Vorbeikommen."],
  ["Neu im Sortiment", "Erstellen Sie eine moderne Einführungsanzeige für {product} in meinem {business}. Nutzen Sie ein starkes Hauptmotiv, eine überzeugende Überschrift, einen kurzen Nutzen und einen klaren Handlungsaufruf. Das Ergebnis soll wie eine fertige Social-Media-Anzeige wirken."],
  ["Premium-Kampagne", "Erstellen Sie eine elegante Premium-Anzeige für {product} in meinem {business}. Verwenden Sie edle Farben, professionelles Licht, ausgewogene Typografie, kurze Produktvorteile und einen klaren Kontakt- oder Buchungsaufruf."],
  ["Alltagswert", "Gestalten Sie eine freundliche, vertrauenswürdige Anzeige für {product} in meinem {business}. Zeigen Sie Qualität und Wert mit einem klaren Layout, einem ansprechenden Bild, einer lesbaren Überschrift und einem deutlichen nächsten Schritt."],
  ["Saisonale Kampagne", "Erstellen Sie eine saisonale Werbeanzeige für {product} in meinem {business}. Verwenden Sie passende, dezente saisonale Akzente, eine einprägsame Überschrift, Platz für ein Angebot und einen starken Handlungsaufruf."],
  ["Kundenliebling", "Erstellen Sie eine überzeugende Anzeige für den Kundenliebling {product} in meinem {business}. Stellen Sie das Produkt in den Mittelpunkt und ergänzen Sie eine vertrauensbildende Botschaft, eine starke Überschrift und einen klaren Handlungsaufruf."],
  ["Markenbekanntheit", "Erstellen Sie eine unverwechselbare Markenanzeige für mein {business}. Präsentieren Sie {product} und zeigen Sie, was das Unternehmen besonders macht. Nutzen Sie einheitliche professionelle Farben, starke Typografie, attraktive Bilder und klare Kontakthinweise."]
 ],
 fr: [
  ["Produit vedette", "Créez une publicité commerciale professionnelle pour mon {business}. Mettez {product} en vedette, montrez ses avantages réels et utilisez une photo produit soignée, un titre fort, un espace pour l’offre et un appel à l’action clair. Gardez de la place pour le logo et les coordonnées."],
  ["Offre spéciale", "Concevez une publicité promotionnelle accrocheuse pour mon {business}. Mettez en avant {product} et mon offre, avec un badge bien visible, un contraste marqué, une belle image et une invitation claire à commander ou à visiter."],
  ["Nouveauté", "Créez une publicité de lancement pour {product} dans mon {business}. Utilisez un visuel principal attrayant, un titre convaincant, un court bénéfice et un appel à l’action clair. Le résultat doit ressembler à une vraie publicité pour les réseaux sociaux."],
  ["Campagne premium", "Créez une publicité premium élégante pour {product} dans mon {business}. Utilisez des couleurs raffinées, un éclairage professionnel, une typographie équilibrée, des avantages concis et un appel clair à contacter ou réserver."],
  ["Valeur au quotidien", "Concevez une publicité conviviale et rassurante pour {product} dans mon {business}. Montrez la qualité et la valeur avec une mise en page claire, une image attrayante, un titre lisible et une prochaine étape évidente."],
  ["Campagne saisonnière", "Créez une publicité saisonnière pour {product} dans mon {business}. Ajoutez des accents de saison discrets, un titre mémorable, un espace pour une offre et un appel à l’action fort."],
  ["Favori des clients", "Créez une publicité persuasive pour {product}, le favori des clients de mon {business}. Faites du produit le point central et ajoutez un message rassurant, un titre fort et un appel à l’action évident."],
  ["Notoriété de marque", "Créez une publicité de marque distinctive pour mon {business}. Présentez {product} et expliquez ce qui rend l’entreprise unique. Utilisez des couleurs professionnelles cohérentes, une typographie forte, de belles images et des coordonnées claires."]
 ],
 ru: [
  ["Главный продукт", "Создайте профессиональную коммерческую рекламу для моего бизнеса: {business}. Покажите {product} как главный объект, подчеркните реальные преимущества, используйте качественную предметную фотографию, сильный заголовок, место для предложения и понятный призыв к действию. Оставьте место для логотипа и контактов."],
  ["Специальное предложение", "Создайте заметную рекламную акцию для моего бизнеса: {business}. Выделите {product} и предложение с помощью яркого бейджа, контраста, привлекательного изображения и понятного призыва заказать или посетить."],
  ["Новинка", "Создайте рекламный запуск {product} для моего бизнеса: {business}. Используйте выразительное главное изображение, уверенный заголовок, краткое описание пользы и ясный призыв к действию. Макет должен выглядеть как готовая реклама для соцсетей."],
  ["Премиальная кампания", "Создайте элегантную премиальную рекламу {product} для моего бизнеса: {business}. Используйте изысканные цвета, профессиональный свет, аккуратную типографику, краткие преимущества и призыв связаться или записаться."],
  ["Ценность каждый день", "Создайте дружелюбную и вызывающую доверие рекламу {product} для моего бизнеса: {business}. Покажите качество и ценность с помощью чистого макета, привлекательного изображения, читаемого заголовка и понятного следующего шага."],
  ["Сезонная кампания", "Создайте сезонную рекламу {product} для моего бизнеса: {business}. Добавьте уместные сезонные детали без перегрузки, запоминающийся заголовок, место для предложения и сильный призыв к действию."],
  ["Выбор покупателей", "Создайте убедительную рекламу популярного {product} для моего бизнеса: {business}. Сделайте продукт главным элементом, добавьте короткое сообщение доверия, выразительный заголовок и ясный призыв к действию."],
  ["Узнаваемость бренда", "Создайте выразительную рекламу бренда для моего бизнеса: {business}. Покажите {product} и расскажите об особенностях компании. Используйте согласованные профессиональные цвета, сильную типографику, привлекательные изображения и понятные контакты."]
 ],
 zh: [
  ["主打产品", "为我的{business}制作专业商业广告。突出展示{product}及其真实优势，使用高质量产品摄影、醒目标题、优惠信息区域和清晰行动号召。为品牌标志和联系方式留出空间。"],
  ["特别优惠", "为我的{business}设计醒目的促销广告。突出{product}和优惠信息，加入清晰的优惠徽章、鲜明对比、吸引人的产品图片，以及立即订购或到店的行动号召。"],
  ["新品上市", "为我的{business}推出{product}设计新品广告。使用有吸引力的主视觉、有力标题、简短卖点和明确行动号召。整体应像完整的社交媒体广告，而不只是照片。"],
  ["高端宣传", "为我的{business}的{product}制作优雅高端广告。采用精致配色、专业灯光、平衡排版、简洁优势说明，以及清晰的联系或预约提示。"],
  ["日常价值", "为我的{business}的{product}设计友好可信的广告。用简洁布局、吸引人的图片、易读标题和明确下一步来传达品质与价值。"],
  ["季节活动", "为我的{business}的{product}制作季节主题广告。加入适度的节日视觉元素、令人印象深刻的标题、优惠区域和明确行动号召，避免画面杂乱。"],
  ["顾客最爱", "为我的{business}的热门{product}制作有说服力的广告。让产品成为视觉焦点，加入建立信任的短文案、醒目标题和清晰行动号召。"],
  ["品牌认知", "为我的{business}制作独特品牌广告。展示{product}并说明品牌特色，使用统一专业配色、醒目字体、精美图片和清晰联系方式。"]
 ],
 ja: [
  ["主力商品", "私の{business}向けにプロ品質の商業広告を作成してください。{product}を主役にし、実際のメリットを伝えます。高品質な商品写真、力強い見出し、特典欄、明確な行動喚起を配置し、ロゴと連絡先のスペースを確保してください。"],
  ["特別オファー", "私の{business}向けに目を引く販促広告をデザインしてください。{product}と特典を強調し、見やすいオファーバッジ、強いコントラスト、魅力的な商品画像、注文または来店への明確な案内を加えてください。"],
  ["新商品", "私の{business}で{product}を紹介する新商品広告を作成してください。魅力的なメインビジュアル、印象的な見出し、短いメリット説明、明確な行動喚起を使い、完成したSNS広告にしてください。"],
  ["プレミアム広告", "私の{business}の{product}向けに上品なプレミアム広告を作成してください。洗練された色、プロの照明、整った文字配置、簡潔なメリット、問い合わせや予約への案内を加えてください。"],
  ["毎日の価値", "私の{business}の{product}向けに親しみやすく信頼感のある広告を作成してください。すっきりしたレイアウト、魅力的な画像、読みやすい見出し、次の行動が分かる案内を使ってください。"],
  ["季節キャンペーン", "私の{business}の{product}向けに季節の広告を作成してください。控えめな季節の装飾、記憶に残る見出し、特典欄、明確な行動喚起を加え、情報を詰め込みすぎないでください。"],
  ["人気商品", "私の{business}の人気商品{product}を紹介する説得力のある広告を作成してください。商品を主役にし、信頼感のある短いメッセージ、強い見出し、明確な行動喚起を配置してください。"],
  ["ブランド認知", "私の{business}向けに個性のあるブランド広告を作成してください。{product}を紹介し、事業の魅力を伝えます。統一感のある配色、力強い文字、魅力的な画像、分かりやすい連絡先を使用してください。"]
 ],
 ko: [
  ["대표 상품", "내 {business}를 위한 전문 상업 광고를 만들어 주세요. {product}를 중심에 두고 실제 장점을 보여 주세요. 고품질 제품 사진, 강렬한 제목, 혜택 영역, 명확한 행동 유도 문구를 사용하고 로고와 연락처 공간을 남겨 주세요."],
  ["특별 혜택", "내 {business}를 위한 눈에 띄는 프로모션 광고를 디자인해 주세요. {product}와 혜택을 강조하고, 명확한 혜택 배지, 강한 대비, 매력적인 제품 이미지, 주문 또는 방문 유도 문구를 넣어 주세요."],
  ["신제품 출시", "내 {business}의 {product} 출시 광고를 만들어 주세요. 매력적인 메인 이미지, 자신감 있는 제목, 짧은 장점 설명, 명확한 행동 유도 문구를 사용해 완성된 소셜 미디어 광고처럼 보이게 해 주세요."],
  ["프리미엄 캠페인", "내 {business}의 {product}를 위한 우아한 프리미엄 광고를 만들어 주세요. 세련된 색상, 전문 조명, 균형 잡힌 타이포그래피, 간결한 장점과 문의 또는 예약 안내를 넣어 주세요."],
  ["일상의 가치", "내 {business}의 {product}를 위한 친근하고 신뢰감 있는 광고를 디자인해 주세요. 깔끔한 구성, 매력적인 이미지, 읽기 쉬운 제목과 고객이 취할 다음 행동을 명확하게 보여 주세요."],
  ["시즌 캠페인", "내 {business}의 {product}를 위한 시즌 광고를 만들어 주세요. 과하지 않은 시즌 장식, 기억에 남는 제목, 혜택 영역과 명확한 행동 유도 문구를 넣어 주세요."],
  ["고객 인기 상품", "내 {business}의 인기 상품 {product}를 위한 설득력 있는 광고를 만들어 주세요. 제품을 중심에 두고 신뢰를 주는 짧은 문구, 강한 제목과 명확한 행동 유도 문구를 넣어 주세요."],
  ["브랜드 인지도", "내 {business}를 위한 독창적인 브랜드 광고를 만들어 주세요. {product}를 보여 주고 사업의 차별점을 전달하세요. 일관된 전문 색상, 강한 글꼴, 매력적인 이미지와 명확한 연락처를 사용하세요."]
 ],
 ar: [
  ["المنتج الرئيسي", "أنشئ إعلانًا تجاريًا احترافيًا لنشاطي {business}. اجعل {product} العنصر الرئيسي وأبرز فوائده الحقيقية، مع تصوير منتج احترافي وعنوان قوي ومساحة للعرض ودعوة واضحة لاتخاذ إجراء. اترك مساحة للشعار وبيانات الاتصال."],
  ["عرض خاص", "صمّم إعلانًا ترويجيًا لافتًا لنشاطي {business}. أبرز {product} والعرض الخاص باستخدام شارة عرض واضحة وتباين قوي وصورة جذابة ودعوة واضحة للطلب أو الزيارة."],
  ["منتج جديد", "أنشئ إعلان إطلاق لـ {product} في نشاطي {business}. استخدم صورة رئيسية جذابة وعنوانًا قويًا ووصفًا موجزًا للفوائد ودعوة واضحة لاتخاذ إجراء. يجب أن يبدو كإعلان مكتمل لوسائل التواصل الاجتماعي."],
  ["حملة فاخرة", "أنشئ إعلانًا فاخرًا وأنيقًا لـ {product} في نشاطي {business}. استخدم ألوانًا راقية وإضاءة احترافية وتنسيقًا متوازنًا ومزايا مختصرة ودعوة واضحة للتواصل أو الحجز."],
  ["قيمة يومية", "صمّم إعلانًا ودودًا وموثوقًا لـ {product} في نشاطي {business}. أظهر الجودة والقيمة بتصميم واضح وصورة جذابة وعنوان مقروء وخطوة تالية واضحة للعملاء."],
  ["حملة موسمية", "أنشئ إعلانًا موسميًا لـ {product} في نشاطي {business}. أضف لمسات موسمية بسيطة وعنوانًا لا يُنسى ومساحة للعرض ودعوة قوية لاتخاذ إجراء دون ازدحام التصميم."],
  ["اختيار العملاء", "أنشئ إعلانًا مقنعًا لـ {product} المفضل لدى عملاء نشاطي {business}. اجعل المنتج محور التصميم وأضف رسالة قصيرة تبني الثقة وعنوانًا بارزًا ودعوة واضحة لاتخاذ إجراء."],
  ["الوعي بالعلامة", "أنشئ إعلانًا مميزًا للعلامة التجارية لنشاطي {business}. اعرض {product} واشرح ما يميز النشاط. استخدم ألوانًا احترافية متناسقة وخطوطًا قوية وصورًا جذابة وبيانات اتصال واضحة."]
 ]
};

const genericPrompts = localized.en;

export function getPromptBusinessTypes(language = "en") {
  return Object.entries(businessTypes).map(([value, names]) => ({ value, label: names[language] || names.en }));
}

export function getPromptSamples(language = "en", businessType = "restaurant") {
  const prompts = localized[language] || genericPrompts;
  const business = businessTypes[businessType]?.[language] || businessTypes[businessType]?.en || "business";
  const productNames = {
    restaurant: { en: "signature dishes", si: "විශේෂ ආහාර", ta: "சிறப்பு உணவுகள்", hi: "विशेष व्यंजन" },
    cafe: { en: "coffee and signature drinks", si: "කෝපි සහ විශේෂ පානයන්", ta: "காபி மற்றும் சிறப்பு பானங்கள்", hi: "कॉफी और खास पेय" },
    fashion: { en: "new fashion collection", si: "නව විලාසිතා එකතුව", ta: "புதிய ஆடைத் தொகுப்பு", hi: "नया फैशन कलेक्शन" },
    photography: { en: "professional photography packages", si: "වෘත්තීය ඡායාරූප පැකේජ", ta: "தொழில்முறை புகைப்பட தொகுப்புகள்", hi: "पेशेवर फोटोग्राफी पैकेज" },
    resort: { en: "holiday stays and resort experiences", si: "නිවාඩු නවාතැන් සහ අත්දැකීම්", ta: "விடுமுறை தங்குமிடங்கள் மற்றும் அனுபவங்கள்", hi: "छुट्टी और रिसॉर्ट अनुभव" },
    fitness: { en: "fitness memberships and training", si: "යෝග්‍යතා සාමාජිකත්වය සහ පුහුණුව", ta: "உடற்பயிற்சி உறுப்பினர் திட்டம் மற்றும் பயிற்சி", hi: "फिटनेस सदस्यता और प्रशिक्षण" },
    beauty: { en: "beauty treatments and wellness services", si: "රූපලාවණ්‍ය සහ සුවතා සේවා", ta: "அழகு மற்றும் நல சேவைகள்", hi: "ब्यूटी और वेलनेस सेवाएं" },
    auto: { en: "vehicle sales and automotive services", si: "වාහන අලෙවිය සහ සේවා", ta: "வாகன விற்பனை மற்றும் சேவைகள்", hi: "वाहन बिक्री और ऑटो सेवाएं" },
    grocery: { en: "fresh groceries and daily essentials", si: "නැවුම් ආහාර සහ දෛනික අවශ්‍යතා", ta: "புதிய மளிகை பொருட்கள் மற்றும் அத்தியாவசியங்கள்", hi: "ताज़ा किराना और दैनिक जरूरतें" },
    realEstate: { en: "featured properties and real estate services", si: "විශේෂ දේපළ සහ සේවා", ta: "சிறப்பு சொத்துகள் மற்றும் சேவைகள்", hi: "विशेष संपत्तियां और सेवाएं" },
    travel: { en: "holiday packages and travel experiences", si: "නිවාඩු පැකේජ සහ සංචාරක අත්දැකීම්", ta: "விடுமுறை தொகுப்புகள் மற்றும் பயண அனுபவங்கள்", hi: "छुट्टी पैकेज और यात्रा अनुभव" },
    education: { en: "courses and educational programs", si: "පාඨමාලා සහ අධ්‍යාපන වැඩසටහන්", ta: "பாடநெறிகள் மற்றும் கல்வி திட்டங்கள்", hi: "कोर्स और शैक्षिक कार्यक्रम" },
    healthcare: { en: "healthcare services and appointments", si: "සෞඛ්‍ය සේවා සහ වෙන්කිරීම්", ta: "சுகாதார சேவைகள் மற்றும் முன்பதிவுகள்", hi: "स्वास्थ्य सेवाएं और अपॉइंटमेंट" },
    construction: { en: "construction and renovation services", si: "ඉදිකිරීම් සහ ප්‍රතිසංස්කරණ සේවා", ta: "கட்டுமானம் மற்றும் புதுப்பிப்பு சேவைகள்", hi: "निर्माण और नवीनीकरण सेवाएं" },
    other: { en: "featured products and services", si: "විශේෂ නිෂ්පාදන සහ සේවා", ta: "சிறப்பு தயாரிப்புகள் மற்றும் சேவைகள்", hi: "विशेष उत्पाद और सेवाएं" }
  };
  const product = productNames[businessType]?.[language] || business;
  return prompts.map(([label, template], index) => ({
    id: `${businessType}-${index + 1}`,
    label,
    prompt: template.replaceAll("{business}", business).replaceAll("{product}", product)
  }));
}
