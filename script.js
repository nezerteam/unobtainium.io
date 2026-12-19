/* «Анобтаниум» — переводы, меню, шапка, список услуг и форма заявки.
   Русский текст хранится прямо в HTML (атрибут data-i18n). Здесь — переводы на казахский и английский
   под теми же ключами. Чтобы поправить перевод, найдите ключ в HTML и измените текст здесь. */

const I18N = {
  "kz": {
    "ab_ap1": "Біз заң талаптарына, құжаттарды дайындау сапасына, кәсіби оқытуға және кәсіпорындардың жеке міндеттеріне назар аударамыз.",
    "ab_ap2": "Біздің мақсатымыз — ұйымдарға қауіпсіздік және персоналды даярлау саласында жүйелі жұмыс құруға көмектесу.",
    "ab_bin": "БСН",
    "ab_c1": "Персоналды оқыту және аттестаттау",
    "ab_c1_text": "Еңбек қауіпсіздігі және еңбекті қорғау, өрт-техникалық минимум және өнеркәсіптік қауіпсіздік бойынша біліктілікті арттыру және қайта даярлау курстары.",
    "ab_c2": "Аудит және сараптама",
    "ab_c2_text": "Жұмыс орындарын еңбек жағдайлары бойынша аттестаттау, құрылыс және энергетикалық аудит, жабдық паспорттарын және аварияларды жою жоспарларын әзірлеу.",
    "ab_c3": "Жұмысшы мамандықтарын даярлау",
    "ab_c3_text": "Техникалық мамандықтарға, соның ішінде электргазбен дәнекерлеушілерге практикалық даярлыққа басымдық бере отырып оқыту.",
    "ab_dirs": "Қызметтің негізгі бағыттары",
    "ab_est": "ТІРКЕЛГЕН КҮНІ",
    "ab_est_v": "2014 жылғы 8 тамыз",
    "ab_hero_title": "Астанадағы оқу-сараптама орталығы",
    "ab_p1": "«Анобтаниум» оқу-сараптама орталығы — 2014 жылы құрылған, бас кеңсесі Астанада орналасқан қазақстандық компания.",
    "ab_p2": "Компания бизнесті өнеркәсіптік, өрт және энергетикалық қауіпсіздік мәселелерінде кешенді қолдауға, сондай-ақ жұмысшы кадрларын кәсіби даярлауға маманданған.",
    "ab_profile": "Бейіні",
    "ab_profile_val": "Өнеркәсіптік қауіпсіздік және еңбекті қорғау бойынша оқыту, сараптама",
    "ab_rating_val": "5-тен 4,9 — 56 баға, 35 пікір",
    "about": "Компания туралы",
    "about_short_title": "«Анобтаниум» ЖШС — 2014 жылдан бері Астанада",
    "about_sub": "2014 жылдан бері сараптама, қауіпсіздік және кәсіби кадр даярлау.",
    "addr_short": "Астана қ., Қабанбай батыр даңғылы, 2/2, 316-кеңсе",
    "all_docs": "Барлық құжаттар",
    "ask_calc": "Есептеуді сұрау",
    "ask_service": "Сұрау",
    "btn_all": "Барлық бағыттар",
    "btn_calc": "Оқытуды есептеу",
    "btn_discuss": "Міндетті талқылау",
    "c_address": "Мекенжай",
    "c_hours": "Жұмыс уақыты",
    "c_map": "2GIS-те ашу",
    "c_note": "Келмес бұрын қоңырау шалып, уақытты нақтылауды ұсынамыз.",
    "c_phone": "Телефон",
    "calm_text": "Ауысым кестесіне бейімделеміз — қызметкерлер оқиды, ал жұмыс тоқтамайды.",
    "chip_welder": "Электргазбен дәнекерлеуші",
    "contacts": "Байланыс",
    "contacts_sub": "Сұрақтарға жауап беріп, міндетіңізге сай оқыту немесе қызмет таңдаймыз.",
    "ct_hours_v": "Дс–Жм, 9:00–18:00",
    "cta_request": "Өтінім қалдыру",
    "dc_hero_title": "Құжаттар және деректемелер",
    "dc_ids": "Куәліктер",
    "doc_ask": "Құжат сұрау",
    "doc_ask_btn": "WhatsApp-қа жазу",
    "doc_ask_text": "Қандай құжат керек екенін жазыңыз — көшірмесін жібереміз.",
    "doc_badge": "ҚР ТЖМ аттестаты",
    "doc_lic_text": "Рұқсат беру құжаттарының көшірмелерін сұраныс бойынша ұсынамыз.",
    "doc_req": "Компания деректемелері",
    "doc_req_text": "«Анобтаниум» ЖШС, БСН 140840006848, 2014 жылғы 8 тамызда Астанада тіркелген. Толық деректемелер — сұраныс бойынша.",
    "documents": "Құжаттар",
    "documents_sub": "Орталықтың лицензиялары, аттестаттары және рұқсат беру құжаттары.",
    "f_comment": "Түсініктеме",
    "f_company": "Компания (міндетті емес)",
    "f_date": "Берілген күні",
    "f_date_v": "2024 жылғы 11 желтоқсан, қолданылу мерзімі — 5 жыл",
    "f_doc": "Құжат",
    "f_doc_v": "Өнеркәсіптік қауіпсіздік саласындағы жұмыстарды жүргізу құқығына аттестат",
    "f_issuer": "Кім берген",
    "f_issuer_v": "ҚР ТЖМ Өнеркәсіптік қауіпсіздік комитеті",
    "f_msg_head": "Сәлеметсіз бе! UNOBTAINIUM сайтынан өтінім.",
    "f_name": "Атыңыз",
    "f_num": "Нөмірі",
    "f_ph_comment": "Мысалы: 15 қызметкерді еңбекті қорғау бойынша оқыту",
    "f_phone": "Телефон",
    "f_privacy": "Түймені басу арқылы деректерді тек бізге — өз WhatsApp-ыңыз арқылы жібересіз.",
    "f_required": "Атыңыз бен телефоныңызды көрсетіңіз",
    "f_scope": "Жұмыс түрі",
    "f_scope_v": "Өнеркәсіптік қауіпсіздік саласындағы мамандар мен жұмыскерлерді даярлау және қайта даярлау",
    "f_send": "WhatsApp арқылы жіберу",
    "f_service": "Сізді не қызықтырады",
    "footer_about": "2014 жылдан бері Астанадағы оқу-сараптама орталығы",
    "form_hint": "Кәсіпорныңыз үшін мерзімі мен құнын есептейміз.",
    "form_title": "Өтінім қалдырыңыз",
    "gal1": "Еңбекті қорғау бойынша сабақ",
    "gal3": "Орталық куәліктері",
    "gal_eyebrow": "Біздің орталық",
    "gal_title": "Сабақтар, тәжірибе және құжаттар",
    "grp_audit": "Аудит және құжаттар",
    "grp_training": "Персоналды оқыту",
    "hero_lead": "Астанадағы оқу-сараптама орталығы. Кәсіпорындарға еңбекті қорғау талаптарын орындауға, аттестаттаудан өтуге және қызметкерлерді өндірістен қол үзбей оқытуға көмектесеміз.",
    "hero_pill": "Өнеркәсіптік қауіпсіздік бойынша мамандарды даярлауға ҚР ТЖМ аттестаты",
    "hero_title2": "Өнеркәсіптік қауіпсіздік, аудит және персоналды оқыту",
    "home": "Басты бет",
    "how1": "Өтінім",
    "how1_text": "WhatsApp-қа жазасыз немесе қоңырау шаласыз: не керек және қанша қызметкерге.",
    "how2": "Есептеу",
    "how2_text": "Бағдарламаны немесе жұмыс көлемін таңдап, мерзімі мен құнын айтамыз.",
    "how3": "Оқыту немесе тексеру",
    "how3_text": "Сабақтар мен жұмыстарды өндірісіңізді тоқтатпай өткіземіз.",
    "how4": "Құжаттар",
    "how4_text": "Оқыту немесе тексеру қорытындысы бойынша рәсімделген құжаттарды тапсырамыз.",
    "how_eyebrow": "Қалай жұмыс істейміз",
    "how_title2": "Өтінімнен құжаттарға дейін — төрт қадам",
    "instagram": "Instagram",
    "ix_svc_text": "Бағытты көру үшін оның үстіне апарыңыз немесе толық сипаттамасын ашыңыз.",
    "ix_svc_title": "Кәсіпорын қауіпсіздігіне қатысты барлығы — бір орталықта",
    "joltap_about": "JOLTAP — Астана әкімдігінің жобасы: қала тұрғындарына жұмысшы және цифрлық мамандықтарды тегін оқыту. Жоба іске қосылғаннан бері 17 мыңнан астам адам оқыды.",
    "joltap_course": "10 күн: орталығымызда 5 күн теория және 5 күн практика. Жақын арадағы топ күндері мен қатысу шарттарын бізден нақтылаңыз.",
    "jt_btn": "Курсқа жазылу",
    "jt_cap": "Орталықтың дәнекерлеу шеберханасындағы тәжірибе",
    "jt_days": "күн оқу",
    "jt_more": "JOLTAP оқуы туралы",
    "jt_practice": "күн тәжірибе",
    "jt_tag": "JOLTAP жобасы",
    "jt_theory": "күн теория",
    "jt_title": "Астана тұрғындары үшін дәнекерлеушілерді тегін оқыту",
    "legal_att": "ҚР ТЖМ аттестаты № KZ47VEK00017249",
    "legal_name": "«Анобтаниум» ЖШС, БСН 140840006848.",
    "logo_name": "Анобтаниум",
    "logo_sub": "оқу-сараптама орталығы",
    "menu": "Мәзір",
    "opt_other": "Басқа",
    "page_contacts_title": "Бізбен қалай байланысуға болады",
    "photo_ours": "Біздің орталықтағы фото",
    "pr_eyebrow": "Ресми жұмыс істейміз",
    "pr_text": "ҚР Төтенше жағдайлар министрлігінің Өнеркәсіптік қауіпсіздік комитеті орталықты өнеркәсіптік қауіпсіздік саласындағы жұмыстарды жүргізуге аттестаттады. Тыңдаушылар қазақ және орыс тілдеріндегі куәліктер алады.",
    "pr_title": "ТЖМ аттестаты және белгіленген үлгідегі куәліктер",
    "practice_text": "Орталық — JOLTAP жобасының оқу алаңы: бұл жоба арқылы Астана тұрғындары жұмысшы мамандықтарын тегін меңгереді. Бізде жоба бойынша электргазбен дәнекерлеуші курсы өтеді: 10 күн, 5 күн теория және 5 күн практика.",
    "ready_text": "Не қажет екенін жазыңыз — жұмыс уақытында жауап беріп, шешім ұсынамыз.",
    "ready_title": "Қызметкерлерді оқыту немесе тексеруден өту керек пе?",
    "rights": "Барлық құқықтар қорғалған.",
    "services": "Қызметтер",
    "services_sub": "Персоналды оқыту, аудит, сараптама және қауіпсіздік құжаттамасы — бір орталықта.",
    "skip": "Мазмұнға өту",
    "srv_attest": "Жұмыс орындарын аттестаттау",
    "srv_attest_more": "Еңбек жағдайларын бағалау жұмыс орындарындағы зиянды және қауіпті факторларды анықтауға және заң талаптарын орындауға көмектеседі.",
    "srv_attest_text": "Жұмыс орындарын еңбек жағдайлары бойынша аттестаттау.",
    "srv_audit": "Құрылыс және энергетикалық аудит",
    "srv_audit_more": "Нысанның ғимараттарын, құрылыстарын және энергия тұтынуын зерттеп, нәтижелерін ресімдейміз.",
    "srv_audit_text": "Нысандарға құрылыс және энергетикалық аудит жүргізу.",
    "srv_docs": "Жабдық паспорттары және авария жоспарлары",
    "srv_docs_more": "Жабдықты пайдалануға және персоналдың авария кезіндегі іс-қимылға дайындығына қажетті құжаттар.",
    "srv_docs_text": "Жабдық паспорттарын және аварияларды жою жоспарларын әзірлеу.",
    "srv_fire": "Өрт-техникалық минимум",
    "srv_fire_more": "Жұмыскерлер өз нысанындағы өрт қауіпсіздігі талаптарын және өрт кезіндегі іс-қимыл тәртібін үйренеді.",
    "srv_fire_text": "Кәсіпорын қызметкерлерін өрт-техникалық минимум бойынша оқыту.",
    "srv_ot": "Еңбек қауіпсіздігі және еңбекті қорғау",
    "srv_ot_more": "Басшыларға, мамандарға және жұмысшыларға арналған бағдарламалар. Білімді тексеру қорытындысы бойынша тыңдаушылар куәлік алады.",
    "srv_ot_text": "Еңбек қауіпсіздігі және еңбекті қорғау бойынша біліктілікті арттыру және қайта даярлау курстары.",
    "srv_prom": "Өнеркәсіптік қауіпсіздік",
    "srv_prom_more": "Орталық өнеркәсіптік қауіпсіздік саласындағы мамандар мен жұмыскерлерді даярлауға және қайта даярлауға ҚР ТЖМ-де аттестатталған.",
    "srv_prom_text": "Өнеркәсіптік және энергетикалық қауіпсіздік мәселелері бойынша оқыту және кәсіпорындарды қолдау.",
    "srv_trades": "Жұмысшы мамандықтары",
    "srv_trades_more": "Теория сыныпта, тәжірибе орталықтың дәнекерлеу шеберханасында өтеді.",
    "srv_trades_text": "Техникалық мамандықтар бойынша, соның ішінде электргазбен дәнекерлеушілерді тәжірибеге басымдық бере отырып даярлау.",
    "svc_hero_title": "Кәсіпорындарға арналған қызметтер",
    "t_about": "Компания туралы — UNOBTAINIUM",
    "t_contacts": "Байланыс — UNOBTAINIUM",
    "t_documents": "Құжаттар — UNOBTAINIUM",
    "t_index": "UNOBTAINIUM — өнеркәсіптік қауіпсіздік, аудит және оқыту, Астана",
    "t_services": "Қызметтер — UNOBTAINIUM",
    "t_training": "Оқыту — UNOBTAINIUM",
    "tdocs_eyebrow": "Құжаттар",
    "tdocs_t1": "Қазақ және орыс тілдеріндегі куәліктер",
    "tdocs_t2": "Біліктілікті арттыру туралы сертификаттар",
    "tdocs_t3": "Кәсіпорындағы тексерулерге арналған құжаттар",
    "tdocs_text": "Оқу мен білімді тексеруден кейін тыңдаушылар қазақ және орыс тілдеріндегі куәліктер алады, ал кәсіпорын — ресімделген құжаттар.",
    "tdocs_title": "Оқудан кейінгі құжаттар",
    "tr_att_t": "ҚР ТЖМ, 11.12.2024 жылы 5 жылға берілген",
    "tr_att_v": "2029 жылға дейінгі аттестат",
    "tr_dirs_t": "оқыту, аттестаттау, аудит және құжаттар",
    "tr_dirs_v": "7 бағыт",
    "tr_eyebrow": "Бағдарламалар",
    "tr_format": "Формат",
    "tr_format_title": "Кәсіпорын кестесіне сай оқыту",
    "tr_job": "Өндірістен қол үзбей",
    "tr_job_text": "Оқытуды кәсіпорын жұмысын тоқтатпайтындай етіп ұйымдастырамыз.",
    "tr_rate_v": "2ГИС-те 4,9",
    "tr_safety": "Қауіпсіздік курстары",
    "tr_safety_text": "Еңбек қауіпсіздігі және еңбекті қорғау, өрт-техникалық минимум, өнеркәсіптік қауіпсіздік: біліктілікті арттыру және қайта даярлау.",
    "tr_since_t": "«Анобтаниум» ЖШС, БСН 140840006848",
    "tr_since_v": "2014 жылдан бері",
    "tr_terms": "Күндері, форматы және құны",
    "tr_terms_text": "Топ кестесі мен құны бағдарламаға және тыңдаушылар санына байланысты — WhatsApp немесе телефон арқылы нақтылаңыз.",
    "tr_title": "Кәсіпорын қызметкерлеріне арналған курстар",
    "training": "Оқыту",
    "training_sub": "Кәсіпорын қызметкерлеріне арналған курстар және жұмысшы мамандықтары бойынша даярлау.",
    "trust_rating_text": "56 баға және 35 пікір",
    "wa_float": "WhatsApp-қа жазу",
    "whatsapp": "WhatsApp"
  },
  "en": {
    "ab_ap1": "We pay close attention to legal requirements, the quality of documentation, professional training and each company's specific tasks.",
    "ab_ap2": "Our goal is to help organisations build systematic work in safety and staff training.",
    "ab_bin": "BIN",
    "ab_c1": "Staff training and certification",
    "ab_c1_text": "Professional development and retraining courses in occupational health and safety, fire safety minimum and industrial safety.",
    "ab_c2": "Audits and expert assessment",
    "ab_c2_text": "Workplace certification by working conditions, construction and energy audits, equipment passports and emergency response plans.",
    "ab_c3": "Training in trade professions",
    "ab_c3_text": "Training in technical trades, including electric and gas welders, with an emphasis on practical skills.",
    "ab_dirs": "Key areas of activity",
    "ab_est": "ESTABLISHED",
    "ab_est_v": "8 August 2014",
    "ab_hero_title": "Training and expert centre in Astana",
    "ab_p1": "The Anobtanium training and expert centre is a Kazakhstani company headquartered in Astana, founded in 2014.",
    "ab_p2": "The company specialises in comprehensive support for businesses in industrial, fire and energy safety, as well as professional training of the workforce.",
    "ab_profile": "Focus",
    "ab_profile_val": "Industrial safety and OHS training, expert assessment",
    "ab_rating_val": "4.9 of 5 — 56 ratings, 35 reviews",
    "about": "About us",
    "about_short_title": "Anobtanium LLP — in Astana since 2014",
    "about_sub": "Expert assessment, safety and professional training since 2014.",
    "addr_short": "Astana, 2/2 Qabanbay Batyr Ave., office 316",
    "all_docs": "All documents",
    "ask_calc": "Request a quote",
    "ask_service": "Request",
    "btn_all": "All services",
    "btn_calc": "Get a quote",
    "btn_discuss": "Discuss your task",
    "c_address": "Address",
    "c_hours": "Working hours",
    "c_map": "Open in 2GIS",
    "c_note": "We recommend calling ahead to confirm the time of your visit.",
    "c_phone": "Phone",
    "calm_text": "We fit around your shift schedule — staff learn while work goes on.",
    "chip_welder": "Electric and gas welder",
    "contacts": "Contacts",
    "contacts_sub": "We'll answer your questions and match a course or service to your task.",
    "ct_hours_v": "Mon–Fri, 9:00–18:00",
    "cta_request": "Send a request",
    "dc_hero_title": "Documents and company details",
    "dc_ids": "Certificates",
    "doc_ask": "Request a document",
    "doc_ask_btn": "Message on WhatsApp",
    "doc_ask_text": "Tell us which document you need and we'll send a copy.",
    "doc_badge": "Ministry attestation",
    "doc_lic_text": "Copies of our permits are available on request.",
    "doc_req": "Company details",
    "doc_req_text": "Anobtanium LLP, BIN 140840006848, registered in Astana on 8 August 2014. Full company details on request.",
    "documents": "Documents",
    "documents_sub": "The centre's licences, certificates and permits.",
    "f_comment": "Comment",
    "f_company": "Company (optional)",
    "f_date": "Issued",
    "f_date_v": "11 December 2024, valid for 5 years",
    "f_doc": "Document",
    "f_doc_v": "Attestation for the right to carry out work in industrial safety",
    "f_issuer": "Issued by",
    "f_issuer_v": "Industrial Safety Committee, Ministry of Emergency Situations",
    "f_msg_head": "Hello! A request from the UNOBTAINIUM website.",
    "f_name": "Your name",
    "f_num": "Number",
    "f_ph_comment": "For example: occupational safety training for 15 employees",
    "f_phone": "Phone",
    "f_privacy": "Your details go only to us, through your own WhatsApp.",
    "f_required": "Please enter your name and phone",
    "f_scope": "Scope",
    "f_scope_v": "Training and retraining of specialists and workers in industrial safety",
    "f_send": "Send via WhatsApp",
    "f_service": "What are you interested in",
    "footer_about": "Training and expert centre in Astana since 2014",
    "form_hint": "We’ll work out timing and cost for your company.",
    "form_title": "Send us a request",
    "gal1": "Occupational safety class",
    "gal3": "Our certificates",
    "gal_eyebrow": "Our centre",
    "gal_title": "Classes, practice and paperwork",
    "grp_audit": "Audits and documents",
    "grp_training": "Staff training",
    "hero_lead": "A training and expert centre in Astana. We help companies meet occupational safety requirements, pass certification and train staff without stopping production.",
    "hero_pill": "Attested by Kazakhstan’s Ministry of Emergency Situations to train industrial safety specialists",
    "hero_title2": "Industrial safety, audits and staff training",
    "home": "Home",
    "how1": "Request",
    "how1_text": "Message us on WhatsApp or call: tell us what you need and for how many people.",
    "how2": "Quote",
    "how2_text": "We match a programme or scope of work and give you the timing and cost.",
    "how3": "Training or inspection",
    "how3_text": "We run the training or the work without stopping your operations.",
    "how4": "Documents",
    "how4_text": "You receive the completed paperwork after the training or inspection.",
    "how_eyebrow": "How we work",
    "how_title2": "From request to documents in four steps",
    "instagram": "Instagram",
    "ix_svc_text": "Hover over a service to preview it, or open the full description.",
    "ix_svc_title": "Everything for workplace safety in one centre",
    "joltap_about": "JOLTAP is an Astana city akimat project offering free training in trade and digital professions to city residents. More than 17,000 people have been trained since launch.",
    "joltap_course": "10 days: 5 days of theory and 5 days of practice at our centre. Ask us about the next intake dates and how to take part.",
    "jt_btn": "Sign up for the course",
    "jt_cap": "Practice in the centre’s welding workshop",
    "jt_days": "days of training",
    "jt_more": "About JOLTAP training",
    "jt_practice": "days of practice",
    "jt_tag": "JOLTAP project",
    "jt_theory": "days of theory",
    "jt_title": "Free welder training for Astana residents",
    "legal_att": "Ministry attestation No. KZ47VEK00017249",
    "legal_name": "Anobtanium LLP, BIN 140840006848.",
    "logo_name": "Unobtainium",
    "logo_sub": "training & expert centre",
    "menu": "Menu",
    "opt_other": "Other",
    "page_contacts_title": "How to reach us",
    "photo_ours": "Photo from our centre",
    "pr_eyebrow": "Officially attested",
    "pr_text": "The Industrial Safety Committee of Kazakhstan’s Ministry of Emergency Situations has attested the centre to carry out work in industrial safety. Trainees receive certificates in Kazakh and Russian.",
    "pr_title": "Ministry attestation and standard certificates",
    "practice_text": "The centre is a training site of the JOLTAP project, through which Astana residents learn trade professions for free. Our JOLTAP welder course lasts 10 days: 5 days of theory and 5 days of practice.",
    "ready_text": "Tell us what you need — we'll reply during working hours with a solution.",
    "ready_title": "Need to train staff or pass an inspection?",
    "rights": "All rights reserved.",
    "services": "Services",
    "services_sub": "Staff training, audits, expert assessment and safety documentation — all in one centre.",
    "skip": "Skip to content",
    "srv_attest": "Workplace certification",
    "srv_attest_more": "Assessing working conditions helps identify harmful and hazardous factors at workplaces and meet legal requirements.",
    "srv_attest_text": "Certification of workplaces by working conditions.",
    "srv_audit": "Construction and energy audits",
    "srv_audit_more": "We survey buildings, structures and energy use at the site and document the results.",
    "srv_audit_text": "Construction and energy audits of facilities.",
    "srv_docs": "Equipment passports and emergency plans",
    "srv_docs_more": "The documents needed to operate equipment and to prepare staff to act in an emergency.",
    "srv_docs_text": "Development of equipment passports and emergency response plans.",
    "srv_fire": "Fire safety minimum",
    "srv_fire_more": "Employees learn the fire safety rules for their site and what to do in case of fire.",
    "srv_fire_text": "Fire safety minimum training for company employees.",
    "srv_ot": "Occupational health and safety",
    "srv_ot_more": "Programmes for managers, specialists and workers. Trainees receive certificates after the knowledge test.",
    "srv_ot_text": "Professional development and retraining courses in occupational health and safety.",
    "srv_prom": "Industrial safety",
    "srv_prom_more": "The centre is attested by the Ministry of Emergency Situations to train and retrain industrial safety specialists and workers.",
    "srv_prom_text": "Training and support for companies in industrial and energy safety.",
    "srv_trades": "Trade professions",
    "srv_trades_more": "Theory takes place in the classroom and practice in the centre’s welding workshop.",
    "srv_trades_text": "Training in technical trades, including electric and gas welders, with a focus on practice.",
    "svc_hero_title": "Services for companies",
    "t_about": "About us — UNOBTAINIUM",
    "t_contacts": "Contacts — UNOBTAINIUM",
    "t_documents": "Documents — UNOBTAINIUM",
    "t_index": "UNOBTAINIUM — industrial safety, audits and training in Astana",
    "t_services": "Services — UNOBTAINIUM",
    "t_training": "Training — UNOBTAINIUM",
    "tdocs_eyebrow": "Documents",
    "tdocs_t1": "Certificates in Kazakh and Russian",
    "tdocs_t2": "Professional development certificates",
    "tdocs_t3": "Paperwork for workplace inspections",
    "tdocs_text": "After training and assessment, trainees receive certificates in Kazakh and Russian, and the company receives the completed paperwork.",
    "tdocs_title": "Documents after training",
    "tr_att_t": "Ministry of Emergency Situations, issued 11.12.2024 for 5 years",
    "tr_att_v": "attested to 2029",
    "tr_dirs_t": "training, certification, audits and documents",
    "tr_dirs_v": "7 services",
    "tr_eyebrow": "Programmes",
    "tr_format": "Format",
    "tr_format_title": "Training that fits your schedule",
    "tr_job": "Without stopping work",
    "tr_job_text": "We organise training so that your operations don't have to stop.",
    "tr_rate_v": "4.9 on 2GIS",
    "tr_safety": "Safety courses",
    "tr_safety_text": "Occupational safety, fire safety minimum and industrial safety: professional development and retraining.",
    "tr_since_t": "Anobtanium LLP, BIN 140840006848",
    "tr_since_v": "since 2014",
    "tr_terms": "Dates, format and cost",
    "tr_terms_text": "Group schedules and prices depend on the programme and group size — ask us on WhatsApp or by phone.",
    "tr_title": "Courses for company employees",
    "training": "Training",
    "training_sub": "Courses for company employees and training in trade professions.",
    "trust_rating_text": "56 ratings and 35 client reviews",
    "wa_float": "Message us on WhatsApp",
    "whatsapp": "WhatsApp"
  },
  "ru_labels": {
    "f_msg_head": "Здравствуйте! Заявка с сайта «Анобтаниум».",
    "f_name": "Ваше имя",
    "f_phone": "Телефон",
    "f_company": "Компания (необязательно)",
    "f_service": "Что вас интересует",
    "f_comment": "Комментарий"
  }
};

const LANGS = ["ru", "kz", "en"];
const HTML_LANG = { ru: "ru", kz: "kk", en: "en" };
let currentLang = "ru";

function rememberRussian() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    if (el.dataset.ru === undefined) el.dataset.ru = el.textContent;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    if (el.dataset.ruPh === undefined) el.dataset.ruPh = el.getAttribute("placeholder") || "";
  });
}

function tr(key, lang = currentLang) {
  if (lang !== "ru" && I18N[lang] && I18N[lang][key]) return I18N[lang][key];
  if (I18N.ru_labels[key]) return I18N.ru_labels[key];
  const el = document.querySelector(`[data-i18n="${key}"]`);
  return el ? el.dataset.ru : key;
}

function setLanguage(lang) {
  if (!LANGS.includes(lang)) lang = "ru";
  currentLang = lang;
  try { localStorage.setItem("siteLanguage", lang); } catch (e) { /* приватный режим */ }
  document.documentElement.lang = HTML_LANG[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    const text = lang === "ru" ? el.dataset.ru : (I18N[lang][key] || el.dataset.ru);
    if (el.tagName === "TITLE") document.title = text;
    else el.textContent = text;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const key = el.dataset.i18nPh;
    el.setAttribute("placeholder", lang === "ru" ? el.dataset.ruPh : (I18N[lang][key] || el.dataset.ruPh));
  });
  document.querySelectorAll(".lang-btn").forEach(btn => {
    const on = btn.dataset.lang === lang;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
}

function initHeader() {
  const header = document.querySelector(".header");
  const burger = document.querySelector(".burger");
  if (!header) return;
  const onScroll = () => header.classList.toggle("solid", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (!burger) return;
  const close = () => { header.classList.remove("nav-open"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => {
    const open = header.classList.toggle("nav-open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", close));
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}

/* Главная: при наведении на услугу справа меняется фото */
function initServices() {
  const panel = document.querySelector(".panel");
  if (!panel) return;
  const items = document.querySelectorAll(".item");
  const imgs = panel.querySelectorAll(":scope > img");
  const caps = panel.querySelectorAll("[data-cap]");
  const ours = panel.querySelector(".ours");
  const show = i => {
    items.forEach((el, k) => el.classList.toggle("on", k === i));
    imgs.forEach((el, k) => el.classList.toggle("on", k === i));
    caps.forEach((el, k) => { el.hidden = k !== i; });
    if (ours) ours.classList.toggle("on", items[i].dataset.ours === "1");
  };
  items.forEach((el, i) => {
    el.addEventListener("mouseenter", () => show(i));
    el.addEventListener("focus", () => show(i));
  });
  show(0);
}

function initForm() {
  const form = document.getElementById("request-form");
  if (!form) return;
  const f = n => form.elements.namedItem(n);
  const service = new URLSearchParams(location.search).get("service");
  if (service && f("service").querySelector(`option[value="${service}"]`)) f("service").value = service;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const error = form.querySelector(".form-error");
    const name = f("name").value.trim(), phone = f("phone").value.trim();
    if (!name || phone.replace(/\D/g, "").length < 10) {
      error.hidden = false;
      (name ? f("phone") : f("name")).focus();
      return;
    }
    error.hidden = true;
    const option = f("service").options[f("service").selectedIndex];
    const lines = [
      tr("f_msg_head"),
      `${tr("f_name")}: ${name}`,
      `${tr("f_phone")}: ${phone}`,
    ];
    if (f("company").value.trim()) lines.push(`${tr("f_company").replace(/\s*\(.*\)$/, "")}: ${f("company").value.trim()}`);
    lines.push(`${tr("f_service")}: ${option.textContent.trim()}`);
    if (f("comment").value.trim()) lines.push(`${tr("f_comment")}: ${f("comment").value.trim()}`);
    const url = `${form.dataset.wa}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  rememberRussian();
  let saved = "ru";
  try { saved = localStorage.getItem("siteLanguage") || "ru"; } catch (e) { /* приватный режим */ }
  setLanguage(saved);
  document.querySelectorAll(".lang-btn").forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
  initHeader();
  initServices();
  initForm();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
