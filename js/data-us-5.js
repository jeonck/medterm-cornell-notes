/* 의학용어 코넬 노트 데이터 (us5) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "us-vascular",
 "s": "us",
 "area": "산부인과·혈관·심장",
 "title": "혈관 초음파 용어: 경동맥·말초 동정맥·ABI",
 "kw": [
  "duplex",
  "stenosis",
  "plaque",
  "ankle-brachial index",
  "compressibility",
  "augmentation",
  "reflux",
  "thrombus"
 ],
 "cues": [
  [
   "소노그래퍼 worksheet에 “Rt ICA PSV 260 cm/s, EDV 110 cm/s, ICA/CCA ratio 4.5. Heterogeneous plaque at the carotid bulb.”라고 적혀 있다. 약어와 용어를 풀고, SRU 2003 합의 기준의 어떤 범주 용어에 해당하는 수치인지 말하라.",
   "Rt ICA = right internal carotid artery(우측 내경동맥), PSV = peak systolic velocity(수축기 최고 속도), EDV = end-diastolic velocity(이완기말 속도), ICA/CCA ratio = 내경동맥 PSV를 총경동맥(common carotid artery) PSV로 나눈 비. heterogeneous plaque = 내부 에코가 고르지 않은 죽상판, carotid bulb = 경동맥구(분지부 팽대). SRU 2003 합의 기준에서 ICA PSV >230 cm/s, ratio >4.0, EDV >100 cm/s는 “≥70% stenosis(근폐색 제외)” 범주의 수치다. 다만 범주를 최종 판정해 보고서에 쓰는 것은 판독 의사이고 기관마다 쓰는 기준표가 다를 수 있다. 소노그래퍼는 측정값과 기술 소견을 정확히 기록하는 역할."
  ],
  [
   "compressible / noncompressible은 정맥 duplex와 ABI 검사에서 둘 다 나온다. 각각 무엇을 누르고, 어떤 상태를 뜻하는가?",
   "정맥 duplex의 compressibility: 탐촉자로 정맥을 눌러 내강이 완전히 닫히면 fully compressible(정상 소견 표현), 닫히지 않으면 noncompressible — 내강 안 thrombus(혈전)를 시사하는 소견. ABI의 noncompressible: 발목에 감은 혈압 커프를 올려도 동맥이 눌리지 않아 압력이 비정상으로 높게 나오는 것 — 동맥벽 석회화(calcification)로 혈관이 딱딱해진 상태이며 ACC/AHA PAD 지침에서 ABI >1.40에 해당하고 이때는 toe-brachial index(TBI)를 측정한다. 같은 단어라도 정맥은 ‘탐촉자 압박’, ABI는 ‘커프 압박’이 대상이다."
  ],
  [
   "thrombus, thrombosis, embolus, plaque(atheroma)를 구성 요소로 구분하라. 복수형도 함께.",
   "thrombus = thromb/o(응혈) + -us(명사), 혈관 안에 생긴 핏덩이 자체; 복수 thrombi. thrombosis = thromb/o + -osis(상태·과정), 혈전이 생기는 과정이나 그 상태(deep vein thrombosis). embolus = 그리스어 embolos(쐐기·마개)에서, 떠돌다 다른 곳을 막는 물질(혈전·지방·공기); 복수 emboli, 과정은 embolism. plaque = 혈관벽에 쌓인 판(현대 영어 차용), 동맥경화성 판은 atheroma = ather/o(죽 같은 지방) + -oma(덩어리), 과정은 atherosclerosis. 즉 thrombus는 혈류 안의 응혈, plaque는 벽 자체의 병변."
  ],
  [
   "의뢰서 “LLE swelling, r/o DVT”와 보고서 문장 “The left common femoral, femoral, and popliteal veins are fully compressible with normal phasic flow and augmentation.”을 해석하라.",
   "LLE = left lower extremity(좌하지), swelling = 부종, r/o = rule out(배제 목적), DVT = deep vein thrombosis(심부정맥혈전증). 보고서: 좌측 총대퇴정맥(common femoral vein), 대퇴정맥(femoral vein), 오금정맥(popliteal vein)이 모두 압박에 완전히 눌리고, 호흡에 따라 변하는 phasic flow와 원위부를 짰을 때 혈류가 늘어나는 augmentation이 정상이라는 뜻 — 검사한 구간에 혈전 소견이 없다는 묘사 문장이다. femoral vein은 이름과 달리 심부정맥(옛 이름 superficial femoral vein은 오해를 부른다고 권장하지 않음)."
  ],
  [
   "“발목 동맥 수축기압을 팔 수축기압으로 나눈 지수”와 “운동 후 다시 재는 검사”를 영어로 말하고, 다리별 계산 방식을 설명하라.",
   "ankle-brachial index(ABI), 운동 부하 검사는 ABI with exercise(exercise/post-exercise ABI, treadmill testing). 다리별 ABI = 그 다리의 posterior tibial(후경골) 또는 dorsalis pedis(족배) 동맥 수축기압 중 높은 값 ÷ 좌우 brachial(상완) 수축기압 중 높은 값(AHA 2012 성명 기준). brachial = brachi/o(팔) + -al. 해석 범주(ACC/AHA): ≤0.90 abnormal, 0.91~0.99 borderline, 1.00~1.40 normal, >1.40 noncompressible."
  ],
  [
   "stenosis, saphenous, claudication의 철자 함정과 강세를 말하고, stenosis의 복수형을 쓰라.",
   "stenosis = steh-NOH-sis(둘째 음절 강세, 복수 stenoses steh-NOH-seez — -is→-es). saphenous = suh-FEE-nus, ph는 f 소리이고 철자에 h가 들어간다(saphenus/saphineous 오타 주의). claudication = klaw-dih-KAY-shun, claud-는 라틴어 ‘절뚝거리다’이며 -tion 앞 KAY에 강세. 셋 다 한국어 화자가 첫 음절에 힘을 주기 쉬운 단어."
  ]
 ],
 "notes": "## 1. 한눈에\n- 혈관 초음파(vascular sonography)는 **B-mode 영상 + 도플러**를 함께 쓰는 duplex ultrasound가 중심이고, 동맥은 **좁아짐(stenosis)·막힘(occlusion)**, 정맥은 **혈전(thrombus)·역류(reflux)**를 묘사하는 어휘가 핵심이다.\n- ACC 혈관 임상 과목(DSVT 2361, 2026 봄 강의계획서)의 시험 항목이 이 사이트 용어 범위를 잘 보여 준다: upper extremity arterial duplex, lower extremity arterial indirect physiologic testing, ABI with exercise testing, aortoiliac duplex, IVC/iliac vein duplex, upper extremity arterial indirect physiologic testing, palmar arch testing, mesenteric duplex, carotid duplex, lower extremity venous duplex.\n- **duplex**(영상+도플러로 직접 본다) vs **indirect physiologic testing**(압력·부피·파형으로 간접 측정: ABI, segmental pressures, PVR, PPG)의 대비가 첫 번째 분류 축이다.\n- 도플러 파형·속도 용어 자체는 \"도플러·혈류 용어\" 주제, 혈관 해부·질환 용어는 \"혈관: 동맥·정맥·혈관 질환 용어\" 주제에서 다룬다.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| arteri/o | 결합형 | 동맥 | arteriosclerosis, arterial duplex |\n| ven/o, phleb/o | 결합형 | 정맥(라틴·그리스) | venous reflux, phlebitis |\n| angi/o | 결합형 | 혈관 | angiography, angioplasty |\n| thromb/o | 결합형 | 응혈 | thrombus, thrombosis |\n| ather/o | 결합형 | 죽 같은 지방 | atheroma, atherosclerosis |\n| sten/o | 결합형 | 좁은 | stenosis, stenotic |\n| plethysm/o | 결합형 | 부피 증가 | plethysmography |\n| isch/o + -emia | 결합형+접미사 | 피를 막음 | ischemia, mesenteric ischemia |\n| brachi/o | 결합형 | 팔 | brachial pressure, ankle-brachial index |\n\n## 3. 검사 영역별 어휘\n- **경동맥(carotid duplex)**: CCA(common carotid artery), ICA(internal), ECA(external), carotid bulb, bifurcation, vertebral artery(antegrade/retrograde flow), plaque(calcified, heterogeneous, ulcerated), intima-media thickness(IMT).\n- **말초 동맥**: claudication(보행 시 다리 통증), segmental pressures, PVR(pulse volume recording), PPG(photoplethysmography), digit pressures, palmar arch(손바닥 동맥궁) 검사, aortoiliac(대동맥-장골동맥) duplex.\n- **정맥**: compressibility, phasic/respirophasic flow, augmentation, reflux, acute vs chronic thrombus, GSV(great saphenous vein), SSV(small saphenous vein), IVC/iliac vein.\n- **복부 혈관**: mesenteric duplex(celiac artery, SMA), postprandial(식후) 검사 조건 용어.\n- 파형 명칭: SVM·SVU 2020 합의 문서는 동맥 파형을 **multiphasic / monophasic**(옛 triphasic·biphasic 대체), resistance high/intermediate/low, 수식어 dampened, spectral broadening 등으로 쓰자고 권고했다. 현장에서는 옛 용어도 여전히 보인다.\n\n## 4. 기준 수치가 붙는 용어 (출처 명시, 진단용 아님)\n| 용어 | 범주 이름 | 수치 (출처) |\n|---|---|---|\n| ABI | abnormal / borderline / normal / noncompressible | ≤0.90 / 0.91~0.99 / 1.00~1.40 / >1.40 (ACC/AHA 하지 PAD 지침) |\n| post-exercise ABI | 운동 후 저하 | 발목압 30 mmHg 초과 저하 또는 ABI 20% 초과 저하 (AHA 2012 ABI 성명) |\n| ICA stenosis | <50%, 50~69%, ≥70% | ICA PSV <125, 125~230, >230 cm/s (SRU 2003 합의 기준) |\n| venous reflux | 표재 줄기정맥 / 심부 | >500 ms(GSV, SSV 등) / >1 s(총대퇴·대퇴·오금정맥) (SVS·AVF·AVLS 2022 지침) |\n- 위 수치는 \"이런 이름의 범주가 있다\"를 읽기 위한 것이다. 어느 기준표를 쓰는지는 기관·인증 기관(IAC) 프로토콜이 정하고, 범주 판정은 판독 의사의 몫이다.\n\n## 5. 한국어 화자의 함정\n- **plaque** (플랙) vs plague(역병) 철자. **venous**(VEE-nus) vs Venus.\n- **stenosis**의 강세는 NOH, 복수 stenoses. thrombus→thrombi, embolus→emboli (상세는 \"단수·복수 변환 규칙\").\n- **compressible**의 이중 의미: 정맥에선 정상, ABI의 noncompressible은 석회화.\n- **femoral vein**은 심부정맥이다. 옛 이름 superficial femoral vein은 표재정맥으로 착각을 일으켜 2002 국제 정맥 명명 합의(Caggiati 등)에서 쓰지 말자고 했다. greater/long saphenous vein → **great saphenous vein**.\n- carotid(경동맥) vs coronary(관상동맥) — 둘 다 c로 시작해 회화에서 섞인다.\n- **proximal/distal**은 혈류 방향 기준이 아니라 몸통(심장 쪽) 기준: 정맥에서도 proximal은 몸통 쪽.\n- bruit는 BROO-ee(t 묵음), 청진 잡음이라 의뢰서 indication에 자주 나온다.\n\n## 6. 초음파 현장 연결\n- 의뢰서: \"Bilateral carotid bruits\", \"Claudication, r/o PAD\", \"LLE swelling, r/o DVT\", \"Postprandial abdominal pain, weight loss, r/o mesenteric ischemia\".\n- worksheet 문장: \"Moderate heterogeneous plaque at the right carotid bulb with elevated ICA velocities.\"\n- 보고서 문장: \"No sonographic evidence of deep vein thrombosis in the left lower extremity.\" / \"Reflux greater than 500 ms in the right great saphenous vein at the saphenofemoral junction.\"\n- 직업 자격(RVT, RVS)은 \"직업 용어: 자격·인증·안전·윤리\" 주제.\n\n## 7. 분해 연습\n~~~text\nphotoplethysmography = phot/o (빛) + plethysm/o (부피 증가) + -graphy (기록 과정)\natherosclerosis      = ather/o (죽 같은 지방) + scler/o (굳음) + -osis (상태)\nmesenteric ischemia  = mesenter/o (장간막) + -ic (형용사) / isch/o (막음) + -emia (혈액 상태)\nsaphenofemoral       = saphen/o (복재정맥) + femor/o (넓적다리) + -al (형용사)\n~~~\n> 메타인지 포인트: 수치표를 외웠다고 '혈관 용어를 안다'고 착각하기 쉽다. \"compressible이 정상인 검사와 비정상인 검사\"를 즉시 구분해 말할 수 있는지, 보고서 한 문장을 혈관 이름·검사법·소견으로 쪼갤 수 있는지로 점검하라.",
 "sum": "혈관 초음파 용어는 duplex(영상+도플러)와 indirect physiologic testing(ABI, PVR, PPG)으로 나뉘고, 동맥은 stenosis·plaque, 정맥은 compressibility·augmentation·reflux·thrombus가 핵심 어휘다. ABI·ICA 속도·reflux 시간 같은 범주 이름은 ACC/AHA, SRU 2003, SVS/AVF 지침에서 오지만 판정은 의사가 하며, noncompressible처럼 검사마다 뜻이 다른 단어를 구분해야 한다.",
 "terms": [
  {
   "t": "duplex ultrasound",
   "parts": "duplex (두 겹: B-mode 영상 + 도플러) + ultra- (넘어선) + sound",
   "ko": "이중 초음파 — 회색조 영상과 도플러 혈류 정보를 함께 얻는 검사",
   "pron": "DOO-pleks UL-truh-sound"
  },
  {
   "t": "stenosis",
   "parts": "sten/o (좁은) + -osis (상태)",
   "ko": "협착 — 혈관 내강이 좁아진 상태; 복수 stenoses",
   "pron": "steh-NOH-sis"
  },
  {
   "t": "plaque",
   "parts": "분해 불가 — 프랑스어 plaque(판)",
   "ko": "죽상판 — 동맥벽에 쌓인 판 모양 병변",
   "pron": "PLAK"
  },
  {
   "t": "intima-media thickness",
   "parts": "intima (가장 안쪽 막) + media (중간 막) + thickness (두께)",
   "ko": "내중막 두께(IMT) — 경동맥벽 안쪽 두 층의 두께",
   "pron": "IN-tih-muh MEE-dee-uh THIK-nes"
  },
  {
   "t": "ankle-brachial index",
   "parts": "ankle (발목) + brachi/o (팔) + -al (형용사) + index (지수)",
   "ko": "발목-상완 지수(ABI) — 발목 수축기압 ÷ 팔 수축기압",
   "pron": "ANG-kul BRAY-kee-ul IN-deks"
  },
  {
   "t": "claudication",
   "parts": "분해 불가 — 라틴어 claudicare(절뚝거리다)",
   "ko": "파행 — 걸을 때 다리 근육이 아파 쉬게 되는 증상, 말초동맥질환의 대표 indication",
   "pron": "klaw-dih-KAY-shun"
  },
  {
   "t": "pulse volume recording",
   "parts": "pulse (맥박) + volume (부피) + recording (기록)",
   "ko": "맥파 용적 기록(PVR) — 커프로 사지 부피 변화를 파형으로 기록하는 간접 검사",
   "pron": "PULS VOL-yoom ree-KOR-ding"
  },
  {
   "t": "photoplethysmography",
   "parts": "phot/o (빛) + plethysm/o (부피 증가) + -graphy (기록 과정)",
   "ko": "광용적맥파 검사(PPG) — 빛 센서로 손가락·발가락 혈류 변화를 기록",
   "pron": "foh-toh-pleh-thiz-MOG-ruh-fee"
  },
  {
   "t": "deep vein thrombosis",
   "parts": "deep (심부) + vein (정맥) + thromb/o (응혈) + -osis (상태)",
   "ko": "심부정맥혈전증(DVT) — 심부정맥 안에 혈전이 생긴 상태",
   "pron": "DEEP VAYN throm-BOH-sis"
  },
  {
   "t": "compressibility",
   "parts": "com- (함께) + press (누르다) + -ible (할 수 있는) + -ity (명사)",
   "ko": "압박성 — 탐촉자로 눌렀을 때 정맥이 완전히 닫히는 성질",
   "pron": "kum-pres-ih-BIL-ih-tee"
  },
  {
   "t": "augmentation",
   "parts": "augment (늘리다) + -ation (명사)",
   "ko": "증강 — 원위부를 짜면 정맥 혈류가 늘어나는 반응",
   "pron": "awg-men-TAY-shun"
  },
  {
   "t": "venous reflux",
   "parts": "ven/o (정맥) + -ous (형용사) + re- (뒤로) + flux (흐름)",
   "ko": "정맥 역류 — 판막 기능 부전으로 피가 거꾸로 흐름",
   "pron": "VEE-nus REE-fluks"
  },
  {
   "t": "great saphenous vein",
   "parts": "great (큰) + saphen/o (복재정맥, 그리스어 ‘드러난’) + -ous (형용사) + vein",
   "ko": "대복재정맥(GSV) — 다리 안쪽을 따라 올라가는 표재 줄기정맥",
   "pron": "GRAYT suh-FEE-nus VAYN"
  },
  {
   "t": "mesenteric ischemia",
   "parts": "mesenter/o (장간막) + -ic (형용사) / isch/o (막음) + -emia (혈액 상태)",
   "ko": "장간막 허혈 — 장으로 가는 동맥 혈류가 부족한 상태",
   "pron": "mez-en-TER-ik is-KEE-mee-uh"
  }
 ],
 "parts": [
  {
   "p": "arteri/o",
   "k": "cf",
   "ko": "동맥",
   "ex": "arteriosclerosis"
  },
  {
   "p": "ven/o",
   "k": "cf",
   "ko": "정맥(라틴어)",
   "ex": "venous reflux"
  },
  {
   "p": "phleb/o",
   "k": "cf",
   "ko": "정맥(그리스어)",
   "ex": "phlebitis"
  },
  {
   "p": "angi/o",
   "k": "cf",
   "ko": "혈관",
   "ex": "angiography"
  },
  {
   "p": "thromb/o",
   "k": "cf",
   "ko": "응혈·혈전",
   "ex": "thrombosis"
  },
  {
   "p": "ather/o",
   "k": "cf",
   "ko": "죽 같은 지방",
   "ex": "atherosclerosis"
  },
  {
   "p": "sten/o",
   "k": "cf",
   "ko": "좁은",
   "ex": "stenosis"
  },
  {
   "p": "plethysm/o",
   "k": "cf",
   "ko": "부피 증가",
   "ex": "photoplethysmography"
  },
  {
   "p": "isch/o",
   "k": "cf",
   "ko": "막음·억제",
   "ex": "ischemia"
  },
  {
   "p": "-emia",
   "k": "suffix",
   "ko": "혈액 상태",
   "ex": "ischemia"
  },
  {
   "p": "brachi/o",
   "k": "cf",
   "ko": "팔",
   "ex": "ankle-brachial index"
  },
  {
   "p": "mesenter/o",
   "k": "cf",
   "ko": "장간막",
   "ex": "mesenteric duplex"
  }
 ],
 "essay": {
  "q": "하지 혈관 검사 의뢰서 두 장(“Claudication, r/o PAD”, “LLE swelling, r/o DVT”)을 받았다고 가정하고, 각 의뢰서의 용어를 분해한 뒤 어떤 검사 어휘(직접 duplex vs 간접 생리 검사)와 소견 표현이 쓰이는지 체계적으로 설명하라.",
  "intro": "두 의뢰서는 각각 동맥(PAD, peripheral artery disease)과 정맥(DVT, deep vein thrombosis)을 겨냥하므로, 쓰는 검사 어휘와 소견 동사가 갈린다.",
  "body": [
   "claudication은 라틴어 ‘절뚝거리다’에서 온 말로 보행 시 다리 통증을 뜻하며, 동맥 쪽 평가는 ankle-brachial index(ABI), segmental pressures, PVR 같은 indirect physiologic testing과 arterial duplex로 이뤄진다.",
   "ABI는 다리별로 높은 발목 동맥압을 높은 팔 동맥압으로 나눈 값이며, ACC/AHA 지침의 범주 이름은 abnormal(≤0.90), borderline, normal, noncompressible(>1.40)이다. 동맥 소견 어휘는 stenosis, occlusion, plaque, multiphasic/monophasic waveform이다.",
   "DVT 의뢰는 lower extremity venous duplex로 확인하며, 소견 어휘는 compressibility(fully compressible = 정상 묘사), phasic flow, augmentation, 그리고 이상 시 noncompressible vein with echogenic thrombus다.",
   "noncompressible은 정맥에선 혈전, ABI에선 동맥 석회화를 뜻하므로 문맥으로 구분해야 하고, femoral vein이 심부정맥이라는 명명 규칙도 함정이다."
  ],
  "concl": "결국 같은 하지라도 동맥은 압력·파형·협착 어휘, 정맥은 압박·증강·역류·혈전 어휘로 기록하며, 소노그래퍼는 이를 정확히 적고 범주 판정은 판독 의사가 한다.",
  "kw": [
   "claudication",
   "ankle-brachial index",
   "stenosis",
   "duplex",
   "compressib",
   "augmentation",
   "thrombus",
   "noncompressible",
   "reflux"
  ]
 },
 "rel": [
  "us-doppler",
  "bs-vessels",
  "us-report"
 ]
},
{
 "id": "us-echo",
 "s": "us",
 "area": "산부인과·혈관·심장",
 "title": "심장초음파 용어: 단면·판막·기능",
 "kw": [
  "echocardiography",
  "transthoracic",
  "transesophageal",
  "parasternal",
  "apical",
  "ejection fraction",
  "hypokinesis",
  "regurgitation"
 ],
 "cues": [
  [
   "심장초음파 보고서 문장 “LVEF is estimated at 35-40%, with hypokinesis of the anterior wall and akinesis of the apex. Trace mitral regurgitation.”을 분해·해석하라.",
   "LVEF = left ventricular ejection fraction(좌심실 박출률), estimated = 눈으로 추정한 값(visual estimate)이라는 뜻. hypokinesis = hypo-(부족) + -kinesis(운동): 앞벽(anterior wall)이 수축할 때 덜 움직임. akinesis = a-(없음) + -kinesis: 심첨부(apex)가 수축기에 움직이지 않음. trace mitral regurgitation = 승모판(mitral valve)에서 아주 미량의 역류. ASE 2015 권고의 정상 LVEF(남 52~72%, 여 54~74%)보다 낮은 값이며, 기능 평가와 등급 판정은 판독 의사(cardiologist)가 한다."
  ],
  [
   "hypokinesis, akinesis, dyskinesis를 접두사 차이로 구분하라. dys-가 ‘더 나쁜’ 쪽인 이유는?",
   "hypo-(아래·부족): 움직임이 줄어듦. a-(없음): 움직임·벽 두꺼워짐이 없음. dys-(비정상·나쁨): 수축기에 오히려 바깥으로 불룩 밀려나는 역설적 움직임(dyskinesis, 동맥류성 팽출 포함). 벽운동 점수 체계에서 1 normal → 2 hypokinetic → 3 akinetic → 4 dyskinetic 순으로 악화. a-가 ‘0’이라 최악처럼 보이지만, 반대로 움직이는 dys-가 한 단계 더 나쁘다는 점이 함정."
  ],
  [
   "stenosis와 regurgitation은 판막(valve)에 둘 다 쓰인다. 차이를 말하고, regurgitation의 동의어 두 개를 들라.",
   "stenosis = sten/o(좁은) + -osis: 판막이 잘 열리지 않아 앞으로 나가는 혈류가 막힘(예: aortic stenosis, AS). regurgitation = re-(뒤로) + gurgit(소용돌이·삼킴) + -ation: 판막이 잘 닫히지 않아 피가 거꾸로 샘(예: mitral regurgitation, MR). 동의어: insufficiency, incompetence(예: aortic insufficiency, AI = aortic regurgitation, AR). 한 판막에 둘이 함께 있으면 mixed valve disease."
  ],
  [
   "의뢰서 “TEE to r/o LAA thrombus prior to cardioversion”의 용어를 모두 풀어라.",
   "TEE = transesophageal echocardiogram — trans-(통해) + esophag/o(식도) + -eal(형용사): 식도에 탐촉자를 넣어 심장 뒤에서 보는 검사(영국식 transoesophageal, 약어 TOE). r/o = rule out. LAA = left atrial appendage(좌심방이), thrombus = 혈전. prior to = ~전에. cardioversion = cardi/o(심장) + version(돌림): 전기 충격 등으로 비정상 리듬을 정상 리듬으로 되돌리는 시술. 즉 ‘시술 전에 좌심방이에 혈전이 있는지 배제하려는 TEE’라는 의뢰 문장."
  ],
  [
   "다음 설명을 표준 단면 이름(영어, 약어)으로 산출하라: ① 흉골 왼쪽에서 심장을 길게 자른 면 ② 같은 위치에서 가로로 자른 면 ③ 심첨에서 네 방을 한 번에 보는 면 ④ 명치 아래 ⑤ 흉골 위 오목.",
   "① parasternal long axis(PLAX) ② parasternal short axis(PSAX) ③ apical four-chamber view(A4C) ④ subcostal view(sub- 아래 + cost/o 갈비뼈 + -al) ⑤ suprasternal notch view(SSN, supra- 위 + stern/o 흉골). para-(옆)+stern/o(흉골)+-al = parasternal. apical은 apex(심첨)의 형용사."
  ],
  [
   "TTE·TEE·TOE, LVEF, MR·AS 약어를 풀고, systole·diastole의 발음과 형용사형을 말하라.",
   "TTE = transthoracic echocardiogram(흉벽을 통한), TEE = transesophageal echocardiogram(미국식), TOE = transoesophageal(영국식 철자). LVEF = left ventricular ejection fraction. MR = mitral regurgitation, AS = aortic stenosis. systole = SIS-toh-lee(형용사 systolic sis-TOL-ik), diastole = dy-AS-toh-lee(형용사 diastolic dy-uh-STOL-ik). 끝 -e는 묵음이 아니라 ‘리’로 읽고, 형용사가 되면 강세가 뒤로 이동한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- echocardiography(심장초음파 검사 과정) / echocardiogram(그 결과물) — -graphy와 -gram의 차이는 \"접미사 ①: 진단·검사·영상\" 주제.\n- 접근 경로로 나뉜다: **TTE**(transthoracic, 흉벽 위), **TEE**(transesophageal, 식도 안), 그리고 stress echo(운동·약물 부하).\n- 보고서의 세 기둥: **단면(view)** 이름, **기능(function)** 표현(LVEF, wall motion, diastolic function), **판막(valve)** 표현(stenosis, regurgitation과 등급).\n- ACC 초음파 프로그램의 심혈관 트랙(DCVS)이 이 어휘를 집중적으로 쓴다. 심장 해부·질환 용어는 \"심장: 구조·판막·전도계·질환 용어\", 도플러 원리는 \"도플러·혈류 용어\" 주제.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| ech/o | 결합형 | 소리 반사 | echocardiogram |\n| cardi/o | 결합형 | 심장 | cardiomyopathy, cardioversion |\n| thorac/o | 결합형 | 가슴 | transthoracic |\n| esophag/o | 결합형 | 식도 | transesophageal |\n| stern/o | 결합형 | 흉골 | parasternal, suprasternal |\n| trans- | 접두사 | 통과해 | transthoracic |\n| para- | 접두사 | 옆 | parasternal |\n| peri- | 접두사 | 주위 | pericardial effusion |\n| -kinesis | 접미사 | 운동 | hypokinesis, akinesis, dyskinesis |\n\n## 3. 표준 단면(views) 이름\n| 단면 | 약어 | 이름 분해 | 주로 보는 것 |\n|---|---|---|---|\n| parasternal long axis | PLAX | para- + stern/o + -al / 장축 | LV, 승모판·대동맥판, 대동맥 뿌리 |\n| parasternal short axis | PSAX | 같은 창, 단축 | 대동맥판 수준~유두근 수준 단면 |\n| apical four-chamber | A4C | apex의 형용사 | 네 방, 승모판·삼첨판 |\n| apical two-/three-chamber | A2C / A3C | 같은 창, 회전 | LV 벽, 유출로 |\n| subcostal | SC | sub- + cost/o + -al | IVC, 심낭, 심방중격 |\n| suprasternal notch | SSN | supra- + stern/o + -al | 대동맥궁 |\n- 보고서와 worksheet는 이 약어를 그대로 쓰므로, 약어 → 접근 창(window) → 단면 방향을 한 번에 풀 수 있어야 한다.\n\n## 4. 기능·판막 표현\n- **LVEF**: ASE/EACVI 2015 심실 정량 권고의 정상 범위는 남 52~72%, 여 54~74%다. 영국 BSE 2020 기준은 남녀 공통 55% 이상을 정상으로 두는 등 **학회마다 경계값이 다르다** — 숫자보다 \"어느 지침의 범주인지\"를 읽는 습관이 중요하다.\n- **wall motion**: normal → hypokinetic → akinetic → dyskinetic(ASE 벽운동 점수 1~4). 위치는 16·17분절 모델 이름(basal/mid/apical + anterior, inferior, septal, lateral)으로 쓴다.\n- **판막 등급 어휘**: trace, mild, moderate, severe(현장에선 mild-to-moderate처럼 중간 표기도 씀). 등급 판정 기준은 ASE 판막 역류·협착 지침이 정하며 판독 의사의 영역이다.\n- **diastolic function**: E wave, A wave, e′(tissue Doppler), E/e′, LA volume index, TR velocity, LA strain. ASE는 2025년에 2016 이완기능 지침을 개정했다(LA strain 추가 등). 용어는 그대로 쓰되 등급 알고리즘은 지침을 따른다.\n- 기타: pericardial effusion, LVH(left ventricular hypertrophy), M-mode, color flow Doppler, vegetation(판막 증식물), thrombus.\n\n## 5. 한국어 화자의 함정\n- **akinesis vs dyskinesis**: \"없음(a-)\"보다 \"반대로 움직임(dys-)\"이 더 나쁘다.\n- **regurgitation** 철자(gurg-it-, r 셋)와 발음 ree-gur-jih-TAY-shun. insufficiency·incompetence와 같은 뜻.\n- **esophageal**(미국) vs oesophageal(영국) → TEE vs TOE. 국제 논문에서 둘 다 본다.\n- **systole/diastole**: 끝 e를 읽는다(SIS-toh-lee). 형용사형에서 강세 이동.\n- **mitral**(MY-trul)은 주교관(mitre) 모양에서 온 이름이며 bicuspid valve와 같은 판막. tricuspid는 세 첨판.\n- **apical**: AY-pih-kul 또는 AP-ih-kul 둘 다 사전에 있음. apex의 복수 apices(AY-pih-seez).\n- **ejection fraction**은 퍼센트로 읽는다: \"EF of thirty-five to forty percent\".\n- **LV/RV/LA/RA**: left/right + ventricle/atrium. atrium 복수 atria, 형용사 atrial.\n\n## 6. 초음파 현장 연결\n- 의뢰서: \"Dyspnea, r/o CHF\", \"Murmur\", \"Pre-chemo baseline LVEF\", \"TEE to r/o LAA thrombus prior to cardioversion\".\n- 보고서 문장: \"Normal left ventricular size and systolic function. Estimated LVEF 60-65%. No regional wall motion abnormalities.\" / \"Small circumferential pericardial effusion without echocardiographic evidence of tamponade.\"\n- 소노그래퍼는 영상·측정과 기술 소견을 남기고, 최종 판독은 cardiologist가 서명한다(기관마다 세부 관행은 다름). 자격 RDCS(ARDMS), RCS(CCI)는 \"직업 용어\" 주제.\n\n## 7. 분해 연습\n~~~text\ntransesophageal echocardiogram = trans- (통해) + esophag/o (식도) + -eal (형용사) / ech/o (소리 반사) + cardi/o (심장) + -gram (기록물)\ndyskinesis   = dys- (비정상) + -kinesis (운동)\npericardial  = peri- (주위) + cardi/o (심장) + -al (형용사)\ncardioversion = cardi/o (심장) + version (돌림)\n~~~\n> 메타인지 포인트: 약어(PLAX, A4C, LVEF, MR)를 보고 영어 풀네임이 떠오르는 것과 그 단어를 요소로 쪼갤 수 있는 것은 다른 능력이다. 약어 → 풀네임 → 요소 분해 → 한국어 뜻의 네 단계를 소리 내어 말해 보고, 막히는 단계를 기록하라.",
 "sum": "심장초음파 용어는 접근 경로(TTE, TEE), 표준 단면(PLAX, PSAX, A4C, subcostal, suprasternal), 기능(LVEF, hypokinesis·akinesis·dyskinesis, diastolic function), 판막(stenosis vs regurgitation, trace~severe)으로 구조화된다. 정상 LVEF 같은 경계값은 ASE 2015와 BSE 2020처럼 지침마다 다르고 등급 판정은 판독 의사가 하므로, 학습자는 약어를 풀고 요소로 분해해 해석하는 능력을 점검한다.",
 "terms": [
  {
   "t": "echocardiography",
   "parts": "ech/o (소리 반사) + cardi/o (심장) + -graphy (기록 과정)",
   "ko": "심장초음파 검사",
   "pron": "ek-oh-kar-dee-OG-ruh-fee"
  },
  {
   "t": "TTE",
   "parts": "transthoracic echocardiogram — trans- (통해) + thorac/o (가슴) + -ic (형용사)",
   "ko": "경흉부 심장초음파 — 흉벽 위에서 하는 표준 검사",
   "pron": "trans-thuh-RAS-ik EK-oh-KAR-dee-oh-gram"
  },
  {
   "t": "TEE",
   "parts": "transesophageal echocardiogram — trans- (통해) + esophag/o (식도) + -eal (형용사)",
   "ko": "경식도 심장초음파 — 식도 안의 탐촉자로 심장 뒤에서 봄(영국 TOE)",
   "pron": "trans-ih-sof-uh-JEE-ul EK-oh-KAR-dee-oh-gram"
  },
  {
   "t": "parasternal long axis",
   "parts": "para- (옆) + stern/o (흉골) + -al (형용사) + long axis (장축)",
   "ko": "흉골연 장축 단면(PLAX)",
   "pron": "pair-uh-STER-nul LONG AK-sis"
  },
  {
   "t": "apical four-chamber view",
   "parts": "apic- (꼭대기, apex) + -al (형용사) + four-chamber (네 방)",
   "ko": "심첨 4방 단면(A4C)",
   "pron": "AY-pih-kul FOR-CHAYM-ber VYOO"
  },
  {
   "t": "ejection fraction",
   "parts": "e- (밖으로) + ject (던지다) + -ion (명사) + fraction (비율)",
   "ko": "박출률(EF, LVEF) — 수축 때 좌심실이 내보내는 혈액 비율",
   "pron": "ih-JEK-shun FRAK-shun"
  },
  {
   "t": "hypokinesis",
   "parts": "hypo- (부족) + -kinesis (운동)",
   "ko": "운동 저하 — 심근 벽이 덜 움직임",
   "pron": "hy-poh-kih-NEE-sis"
  },
  {
   "t": "akinesis",
   "parts": "a- (없음) + -kinesis (운동)",
   "ko": "무운동 — 수축기에 벽이 움직이지 않음",
   "pron": "ay-kih-NEE-sis"
  },
  {
   "t": "dyskinesis",
   "parts": "dys- (비정상) + -kinesis (운동)",
   "ko": "이상 운동 — 수축기에 벽이 바깥으로 밀려남",
   "pron": "dis-kih-NEE-sis"
  },
  {
   "t": "regurgitation",
   "parts": "re- (뒤로) + gurgit (소용돌이·삼킴) + -ation (명사)",
   "ko": "역류 — 판막이 덜 닫혀 피가 거꾸로 흐름(insufficiency와 동의)",
   "pron": "ree-gur-jih-TAY-shun"
  },
  {
   "t": "aortic stenosis",
   "parts": "aort/o (대동맥) + -ic (형용사) / sten/o (좁은) + -osis (상태)",
   "ko": "대동맥판 협착(AS) — 판막이 잘 열리지 않음",
   "pron": "ay-OR-tik steh-NOH-sis"
  },
  {
   "t": "pericardial effusion",
   "parts": "peri- (주위) + cardi/o (심장) + -al / ef- (밖으로) + fus (붓다) + -ion",
   "ko": "심낭 삼출 — 심장막 사이에 액체가 고임",
   "pron": "pair-ih-KAR-dee-ul eh-FYOO-zhun"
  },
  {
   "t": "diastolic dysfunction",
   "parts": "dia- (통해) + stol (보냄·수축) + -ic / dys- (비정상) + function",
   "ko": "이완기 기능 장애 — 심실이 잘 이완·충만되지 않음",
   "pron": "dy-uh-STOL-ik dis-FUNK-shun"
  },
  {
   "t": "M-mode",
   "parts": "M (motion, 움직임) + mode (방식)",
   "ko": "M-모드 — 한 줄 초음파 빔의 움직임을 시간축으로 기록",
   "pron": "EM-mohd"
  }
 ],
 "parts": [
  {
   "p": "ech/o",
   "k": "cf",
   "ko": "소리 반사",
   "ex": "echocardiography"
  },
  {
   "p": "cardi/o",
   "k": "cf",
   "ko": "심장",
   "ex": "cardioversion"
  },
  {
   "p": "thorac/o",
   "k": "cf",
   "ko": "가슴",
   "ex": "transthoracic"
  },
  {
   "p": "esophag/o",
   "k": "cf",
   "ko": "식도",
   "ex": "transesophageal"
  },
  {
   "p": "stern/o",
   "k": "cf",
   "ko": "흉골",
   "ex": "parasternal"
  },
  {
   "p": "aort/o",
   "k": "cf",
   "ko": "대동맥",
   "ex": "aortic stenosis"
  },
  {
   "p": "trans-",
   "k": "prefix",
   "ko": "통과해",
   "ex": "transthoracic"
  },
  {
   "p": "para-",
   "k": "prefix",
   "ko": "옆",
   "ex": "parasternal"
  },
  {
   "p": "peri-",
   "k": "prefix",
   "ko": "주위",
   "ex": "pericardial effusion"
  },
  {
   "p": "dys-",
   "k": "prefix",
   "ko": "비정상·나쁨",
   "ex": "dyskinesis"
  },
  {
   "p": "-kinesis",
   "k": "suffix",
   "ko": "운동",
   "ex": "hypokinesis"
  },
  {
   "p": "-gram",
   "k": "suffix",
   "ko": "기록물",
   "ex": "echocardiogram"
  }
 ],
 "essay": {
  "q": "TTE 보고서의 세 문장(단면, 기능, 판막에 관한 문장)을 예로 들어, 심장초음파 용어를 단면·기능·판막의 세 축으로 분해·해석하고 한국어 화자가 혼동하기 쉬운 지점을 설명하라.",
  "intro": "심장초음파 보고서는 어떤 창과 단면(view)에서, 심실 기능(function)이 어떠하며, 판막(valve)이 좁은지 새는지를 정해진 어휘로 적는다.",
  "body": [
   "단면 축: parasternal long axis(PLAX)는 para-(옆) + stern/o(흉골) + -al로 ‘흉골 옆 장축’이고, apical four-chamber(A4C), subcostal, suprasternal도 같은 방식으로 접근 위치를 이름에 담는다.",
   "기능 축: LVEF는 left ventricular ejection fraction이며 ASE 2015 정상 범위는 남 52~72%, 여 54~74%다. 벽운동은 hypokinesis(hypo-), akinesis(a-), dyskinesis(dys-) 순으로 나빠지며, dys-가 a-보다 나쁜 역설이 함정이다.",
   "판막 축: stenosis(sten/o, 열리지 않음)와 regurgitation(re-, 닫히지 않아 역류)은 반대 개념이고, regurgitation은 insufficiency와 동의어다. 등급 어휘는 trace, mild, moderate, severe.",
   "접근 경로 약어 TTE(transthoracic)와 TEE(transesophageal, 영국 TOE)는 철자 차이까지 함께 익혀야 하며, 최종 판독과 등급 판정은 cardiologist가 한다."
  ],
  "concl": "단면·기능·판막의 세 축과 접두사 의미를 연결해 두면 처음 보는 보고서 문장도 분해해 해석할 수 있다.",
  "kw": [
   "parasternal",
   "apical",
   "ejection fraction",
   "hypokinesis",
   "akinesis",
   "dyskinesis",
   "stenosis",
   "regurgitation",
   "transesophageal"
  ]
 },
 "rel": [
  "bs-heart",
  "us-doppler",
  "us-vascular"
 ]
},
{
 "id": "us-report",
 "s": "us",
 "area": "보고서·임상 소통",
 "title": "초음파 보고서 언어: 소견·인상·측정 표기",
 "kw": [
  "indication",
  "findings",
  "impression",
  "comparison",
  "unremarkable",
  "consistent with",
  "preliminary",
  "addendum"
 ],
 "cues": [
  [
   "판독 보고서 IMPRESSION: “Cholelithiasis without sonographic evidence of acute cholecystitis. Small hypoechoic lesion in the right hepatic lobe, indeterminate; MRI could be considered for further characterization.” 각 표현의 확신도와 뜻을 해석하라.",
   "cholelithiasis = chol/e(담즙) + lith(돌) + -iasis(상태): 담석이 있다고 확정적으로 기술. without sonographic evidence of acute cholecystitis = 급성 담낭염(cholecyst/o + -itis)을 시사하는 초음파 소견이 없다 — ‘담낭염이 절대 없다’가 아니라 ‘이 검사에서 증거가 보이지 않았다’는 제한된 진술. hypoechoic lesion = 주변보다 어두운 병변(묘사), indeterminate = 이 검사만으로 성격을 정할 수 없음. MRI could be considered for further characterization = 추가 영상 제안(recommendation). 확정 진술, 부정 진술, 미정 진술, 권고가 한 단락에 섞여 있다."
  ],
  [
   "FINDINGS와 IMPRESSION 섹션은 무엇이 다른가? 각 섹션에 들어갈 문장 예를 하나씩 들라.",
   "FINDINGS(소견) = 관찰한 것을 장기별로 묘사·측정하는 부분: “The gallbladder contains multiple mobile echogenic foci with posterior acoustic shadowing.” IMPRESSION(인상) = 소견을 종합한 결론·진단·감별·권고를 짧게 쓴 부분: “Cholelithiasis.” AIUM 문서화 지침도 impression을 요약, 특정 진단 또는 감별 진단, 필요 시 추적 권고로 설명한다. 의뢰한 임상의는 보통 impression부터 읽으므로 결론은 이 섹션에 있어야 한다."
  ],
  [
   "헤징 표현 consistent with, suggestive of, may represent, cannot be excluded, unlikely를 확신도 순으로 배열하고, 왜 단어 선택이 중요한지 말하라.",
   "대체로 높음 → 낮음: consistent with(소견이 그 진단과 잘 맞음) > suggestive of(그쪽을 시사) > may represent / possibly(가능성 있음) > cannot be excluded(배제할 수 없음, 낮지만 남아 있음) > unlikely(가능성 낮음). Panicek·Hricak(AJR 2016)처럼 확신도 표현을 표준 목록으로 정해 쓰자는 제안이 있고, 기관마다 lexicon이 조금씩 다르다. 같은 소견도 표현에 따라 임상의가 추가 검사를 하는지가 달라지므로, 소노그래퍼는 판독 문장의 확신도를 정확히 읽고 자신의 technical impression에서는 진단적 확언을 피한다."
  ],
  [
   "보고서 문장 “Comparison: 06/14/2026. Interval increase in size of the right renal cyst, now measuring 3.2 x 2.9 x 3.0 cm, previously 2.5 x 2.4 x 2.6 cm.”을 해석하고 측정값을 소리 내어 읽는 법을 말하라.",
   "Comparison = 비교한 이전 검사 날짜. interval increase = 두 검사 사이 기간(interval) 동안 커짐. right renal cyst = 우측 신장(ren/o + -al) 낭종(cyst). now measuring ~ previously ~ = 현재 값과 이전 값 대비. 읽기: “three point two by two point nine by three point zero centimeters” — x는 by로 읽는다. 세 축의 순서(length x AP x transverse 등)는 기관 프로토콜마다 다르므로 worksheet에 축 이름을 함께 적는 것이 안전하다."
  ],
  [
   "다음을 영어 용어로 산출하라: ① 최종 보고 전에 내는 잠정 보고 ② 소노그래퍼가 검사 중 측정·관찰을 적는 양식 ③ 서명된 보고서에 나중에 덧붙이는 내용(복수형도) ④ 검사 목적과 다른 우연한 소견.",
   "① preliminary report(prelim, pre- 앞 + limin 문턱) ② technical worksheet / sonographer worksheet, 그 안의 기술 요약은 technical impression ③ addendum(ad- 더해 + dare 주다), 복수 addenda ④ incidental finding(incidentaloma라는 속어성 용어도 있음). AIUM 지침은 preliminary report를 ‘preliminary’로 표시·보관하고, 최종 보고와 크게 다르면 그 사실을 전달·기록하라고 한다."
  ],
  [
   "unremarkable, within normal limits(WNL), no evidence of, negative를 각각 정확히 해석하라. 한국어 화자가 오해하기 쉬운 것은?",
   "unremarkable = 특별히 언급할 이상이 없음(정상 묘사) — ‘중요하지 않다’가 아니다. within normal limits(WNL) = 측정·소견이 정상 범위 안. no evidence of X = 이 검사에서 X의 증거가 보이지 않음(가능성의 완전 배제는 아님). negative = 찾던 소견이 없음 — 결과가 ‘좋다’는 뜻이 되므로 ‘나쁘다’로 오해하기 쉽다. AIUM 지침은 findings에서 약어를 피하라고 하므로 WNL 같은 약어는 worksheet용으로 남기는 기관이 많다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 초음파 보고서는 **INDICATION → TECHNIQUE → COMPARISON → FINDINGS → IMPRESSION** 순서의 정형 문서다. AIUM 문서화 실무 지침(2019 개정, J Ultrasound Med 2020)은 환자 식별, 검사 일시, 의뢰 사유(indication), 소견, 인상, 비교, 긴급 소견 전달 기록, 서명을 요소로 든다.\n- 역할 구분(미국 일반 관행, 기관마다 다름): 소노그래퍼는 영상·측정과 **technical worksheet / technical impression**, 판독 의사(radiologist, cardiologist 등)는 **final report**에 서명한다.\n- 보고서 언어의 세 축: ① 섹션의 기능 ② 측정 표기 ③ **확신도(hedging) 표현**.\n- 병변 묘사 어휘는 \"병변 묘사 언어: 낭종·고형·석회화·종괴\", 에코 묘사는 \"에코 기술 용어\" 주제, 의뢰서 약어는 \"검사 의뢰서·차트 약어와 임상 맥락\" 주제.\n\n## 2. 섹션별 기능과 대표 문장\n| 섹션 | 기능 | 대표 문장 |\n|---|---|---|\n| CLINICAL INDICATION / HISTORY | 왜 검사하나 | \"RUQ pain. Elevated LFTs.\" |\n| TECHNIQUE | 어떻게 했나 | \"Real-time grayscale and color Doppler imaging of the abdomen was performed.\" |\n| COMPARISON | 무엇과 비교했나 | \"Comparison: CT abdomen 03/02/2026.\" / \"None.\" |\n| FINDINGS | 무엇이 보였나(묘사·측정) | \"The liver measures 17.5 cm in craniocaudal length.\" |\n| IMPRESSION | 결론·감별·권고 | \"Hepatomegaly. Otherwise unremarkable abdominal ultrasound.\" |\n- **technique**에 endovaginal 등 경로를 적는 것도 AIUM 지침 요소다.\n- 긴급 소견을 전화로 알렸다면 \"Findings were discussed with Dr. ___ by telephone at 14:20 on 12/26/2026.\"처럼 누가·언제·어떻게를 기록한다.\n\n## 3. 확신도(hedging) 표현의 강도\n| 강도 | 표현 | 읽는 법 |\n|---|---|---|\n| 높음 | consistent with, compatible with, diagnostic of, most likely | 소견이 그 진단에 잘 맞음 |\n| 중간 | suggestive of, suspicious for, likely, may represent | 그쪽을 시사, 확정은 아님 |\n| 낮음~미정 | possibly, cannot be excluded, indeterminate | 남아 있는 가능성, 추가 평가 여지 |\n| 낮음 | unlikely, less likely, no evidence of | 가능성 낮음·이 검사에서 증거 없음 |\n- 위 배열은 Panicek·Hricak(AJR 2016)이 제안한 표준 확신도 lexicon 계열의 일반적 순서다. 기관마다 목록과 배치가 다르므로 근무지의 lexicon을 따른다.\n- 소노그래퍼의 technical impression은 **묘사형**(anechoic, avascular, shadowing)으로 쓰고 진단 확언은 피하는 것이 일반적이다.\n\n## 4. 측정·위치 표기\n- 3축 측정은 \"3.2 x 2.9 x 3.0 cm\"처럼 쓰고 by로 읽는다. 축 순서(length x AP x width 등)는 기관 프로토콜마다 달라 축 이름을 함께 쓰면 오해가 줄어든다.\n- 단위: 장기 길이는 cm, 벽 두께·관 직경은 mm를 쓰는 경우가 많다. 한 보고서 안에서 섞이면 10배 오류가 생기니 단위를 꼭 붙인다.\n- **0.8 cm**처럼 소수점 앞 0을 쓴다. Joint Commission 금지 목록의 leading/trailing zero 항목은 투약 표기 대상이지만, 같은 이유(소수점 누락 시 10배 오류)로 측정값에도 좋은 습관이다(상세는 \"약어 체계와 금지 약어\").\n- 위치: right/left, bilateral, ipsilateral, contralateral, 그리고 장기별 좌표(upper pole, lobe, segment, clock-face + cm from nipple).\n- 비교 어휘: interval increase/decrease, stable, new, resolved, unchanged.\n\n## 5. 한국어 화자의 함정\n- **unremarkable**은 칭찬도 무시도 아닌 \"정상 묘사\". **negative**는 대개 좋은 결과.\n- **no evidence of ≠ evidence of no**: 증거가 안 보였다는 것이지 완전 배제가 아니다.\n- **impression**을 \"느낌\"으로 번역하면 안 된다 — 결론 섹션.\n- 복수형: diagnosis → diagnoses, addendum → addenda, criterion → criteria, lesion은 그냥 lesions (상세는 \"단수·복수 변환 규칙\").\n- **preliminary** 철자(prelim-in-ary), **addendum** 강세 uh-DEN-dum.\n- **interval**은 \"간격\"이 아니라 \"지난 검사 이후 기간\".\n- **right**은 항상 환자 기준. 화면 왼쪽이 환자 오른쪽인 관례는 \"탐촉자·스캔 면·영상 방향 용어\" 주제.\n\n## 6. 초음파 현장 연결\n- worksheet 예: \"Gallbladder: multiple mobile echogenic foci with posterior shadowing; wall 2 mm; sonographic Murphy sign negative. CBD 4 mm.\"\n- 판독 예: \"IMPRESSION: Cholelithiasis without sonographic evidence of acute cholecystitis.\"\n- addendum 예: \"ADDENDUM: Prior outside ultrasound became available for comparison; the renal cyst is unchanged.\"\n\n## 7. 분해 연습\n~~~text\ndiagnosis    = dia- (통해·완전히) + -gnosis (앎)          복수 diagnoses\nprognosis    = pro- (앞) + -gnosis (앎)                  앞날에 대한 예측\ncontralateral = contra- (반대) + later/o (옆) + -al      반대쪽의\nipsilateral  = ipsi- (같은) + later/o (옆) + -al         같은 쪽의\naddendum     = ad- (더해) + dare (주다)                  복수 addenda\n~~~\n> 메타인지 포인트: 보고서 문장을 \"대충 정상인 것 같다\"로 읽고 넘어가는 것이 가장 흔한 착각이다. 문장마다 ① 어느 섹션 문장인가 ② 확신도는 어느 단계인가 ③ 측정 단위와 축이 명시됐는가를 체크하고, 하나라도 답하지 못하면 다시 읽어라.",
 "sum": "초음파 보고서는 indication, technique, comparison, findings, impression 순서의 정형 문서로, findings는 묘사·측정, impression은 결론·감별·권고를 담는다. consistent with에서 unlikely까지 확신도 표현의 강도와 unremarkable·no evidence of·negative의 정확한 뜻, 3축 측정 표기를 읽을 줄 알아야 하며, 소노그래퍼는 technical worksheet를, 판독 의사는 final report를 쓴다(기관마다 다름).",
 "terms": [
  {
   "t": "clinical indication",
   "parts": "clinic- (병상) + -al / in- (안으로) + dic (가리키다) + -ation",
   "ko": "임상 적응증·의뢰 사유 — 검사를 하는 이유",
   "pron": "KLIN-ih-kul in-dih-KAY-shun"
  },
  {
   "t": "findings",
   "parts": "분해 불가 — 영어 find(찾다) + -ing",
   "ko": "소견 — 관찰·측정한 내용을 묘사하는 섹션",
   "pron": "FYN-dingz"
  },
  {
   "t": "impression",
   "parts": "im- (안으로) + press (누르다) + -ion (명사)",
   "ko": "인상 — 소견을 종합한 결론·진단·권고 섹션",
   "pron": "im-PRESH-un"
  },
  {
   "t": "comparison",
   "parts": "com- (함께) + par (같은) + -ison (명사)",
   "ko": "비교 — 이전 영상과 대조한 내용",
   "pron": "kum-PAIR-ih-sun"
  },
  {
   "t": "unremarkable",
   "parts": "un- (아님) + remark (언급) + -able (할 만한)",
   "ko": "특이 소견 없음 — 정상 묘사 표현",
   "pron": "un-ree-MAR-kuh-bul"
  },
  {
   "t": "within normal limits",
   "parts": "within (안) + norm (기준) + -al + limits (한계)",
   "ko": "정상 범위 내(WNL)",
   "pron": "with-IN NOR-mul LIM-its"
  },
  {
   "t": "consistent with",
   "parts": "con- (함께) + sist (서다) + -ent / with",
   "ko": "~와 부합함 — 높은 확신도 표현",
   "pron": "kun-SIS-tent WITH"
  },
  {
   "t": "cannot be excluded",
   "parts": "ex- (밖으로) + clud (닫다) + -ed",
   "ko": "배제할 수 없음 — 낮지만 남은 가능성",
   "pron": "KAN-not bee ek-SKLOO-did"
  },
  {
   "t": "differential diagnosis",
   "parts": "differ (다르다) + -ential / dia- (통해) + -gnosis (앎)",
   "ko": "감별 진단 — 소견에 맞는 여러 후보 진단 목록",
   "pron": "dif-er-EN-shul dy-ug-NOH-sis"
  },
  {
   "t": "preliminary report",
   "parts": "pre- (앞) + limin (문턱) + -ary (형용사) + report",
   "ko": "예비 보고 — 최종 판독 전 잠정 보고",
   "pron": "prih-LIM-ih-nair-ee ree-PORT"
  },
  {
   "t": "technical worksheet",
   "parts": "techn/o (기술) + -ical + worksheet",
   "ko": "기술 워크시트 — 소노그래퍼가 측정·관찰을 기록하는 양식",
   "pron": "TEK-nih-kul WERK-sheet"
  },
  {
   "t": "addendum",
   "parts": "ad- (더해) + dare (주다)",
   "ko": "부록·추가 보고 — 서명된 보고서에 덧붙인 내용; 복수 addenda",
   "pron": "uh-DEN-dum"
  },
  {
   "t": "interval change",
   "parts": "inter- (사이) + vallum (울타리) / change",
   "ko": "기간 변화 — 이전 검사 이후의 변화",
   "pron": "IN-ter-vul CHAYNJ"
  },
  {
   "t": "incidental finding",
   "parts": "in- (위에) + cid (떨어지다) + -ent + -al / finding",
   "ko": "우연 소견 — 검사 목적과 무관하게 발견된 소견",
   "pron": "in-sih-DEN-tul FYN-ding"
  }
 ],
 "parts": [
  {
   "p": "dia-",
   "k": "prefix",
   "ko": "통해·완전히",
   "ex": "diagnosis"
  },
  {
   "p": "-gnosis",
   "k": "suffix",
   "ko": "앎",
   "ex": "diagnosis"
  },
  {
   "p": "pro-",
   "k": "prefix",
   "ko": "앞",
   "ex": "prognosis"
  },
  {
   "p": "ad-",
   "k": "prefix",
   "ko": "향해·더해",
   "ex": "addendum"
  },
  {
   "p": "bi-",
   "k": "prefix",
   "ko": "둘",
   "ex": "bilateral"
  },
  {
   "p": "contra-",
   "k": "prefix",
   "ko": "반대",
   "ex": "contralateral"
  },
  {
   "p": "ipsi-",
   "k": "prefix",
   "ko": "같은",
   "ex": "ipsilateral"
  },
  {
   "p": "later/o",
   "k": "cf",
   "ko": "옆·측면",
   "ex": "bilateral"
  },
  {
   "p": "inter-",
   "k": "prefix",
   "ko": "사이",
   "ex": "interval change"
  }
 ],
 "essay": {
  "q": "담낭 초음파 검사의 의뢰서부터 최종 보고서까지 흐름을 예로 들어, 초음파 보고서의 섹션 구조·확신도 표현·측정 표기를 설명하고 소노그래퍼와 판독 의사의 문서 역할을 구분하라.",
  "intro": "초음파 보고서는 indication에서 impression까지 정해진 순서로 쓰이는 정형 문서이며, 어떤 섹션에 어떤 확신도로 무엇을 적느냐가 해석을 좌우한다.",
  "body": [
   "의뢰서의 “RUQ pain, elevated LFTs”는 clinical indication 섹션으로 옮겨지고, technique에는 grayscale와 color Doppler 사용 등 검사 방법이, comparison에는 이전 영상 날짜나 None이 들어간다.",
   "findings는 묘사와 측정의 섹션이다. “multiple mobile echogenic foci with posterior acoustic shadowing”, “CBD 4 mm”처럼 단위와 축을 분명히 적고, 3축 측정은 x를 by로 읽는다.",
   "impression은 결론 섹션이다. “Cholelithiasis without sonographic evidence of acute cholecystitis”처럼 consistent with(높음), suggestive of(중간), cannot be excluded(낮음), unlikely(낮음)의 강도를 구분해 쓰며, 기관 lexicon을 따른다.",
   "소노그래퍼는 technical worksheet와 technical impression을 묘사형으로 남기고, 판독 의사가 final report에 서명한다. 잠정 보고는 preliminary report로 표시하고, 서명 후 추가 내용은 addendum으로 붙인다(기관마다 관행이 다름)."
  ],
  "concl": "섹션의 기능, 확신도의 강도, 측정 단위와 축을 함께 읽는 습관이 보고서 언어를 정확히 이해하는 핵심이다.",
  "kw": [
   "indication",
   "comparison",
   "findings",
   "impression",
   "consistent with",
   "cannot be excluded",
   "worksheet",
   "preliminary",
   "addendum"
  ]
 },
 "rel": [
  "us-lesion-language",
  "us-orders-abbrev",
  "us-patient-communication"
 ]
}
);
