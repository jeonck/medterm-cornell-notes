/* 의학용어 코넬 노트 데이터 (bs4) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "bs-obstetrics",
 "s": "bs",
 "area": "소화·비뇨·생식",
 "title": "산과: 임신·태아·분만 용어",
 "kw": [
  "gravida",
  "para",
  "gestational age",
  "embryo",
  "fetus",
  "placenta previa",
  "oligohydramnios",
  "ectopic pregnancy"
 ],
 "cues": [
  [
   "의뢰서에 \"32 y/o G3P1011 at 12w3d by LMP, dating scan\"이라고 적혀 있다. G·P 숫자 네 개와 주수 표기를 풀어 말하라.",
   "G3 = gravida 3, 지금 임신을 포함해 임신한 횟수가 3번. P1011은 TPAL 순서: Term 1(만삭 분만 1회), Preterm 0(조산 0), Abortions 1(20주 전 임신 종결 1회, 자연유산 포함), Living 1(현재 살아 있는 자녀 1명). 12w3d = 임신 12주 3일, 마지막 월경 첫날(LMP)부터 센 gestational age. dating scan = 주수(연대)를 확인하는 초음파."
  ],
  [
   "embryo와 fetus는 언제 갈리고, 초음파 보고서에서 왜 이 구분을 지켜야 하나?",
   "MedlinePlus 기준으로 LMP로 센 10주 말(수정 후 약 8주)까지가 embryo(배아), 그 뒤가 fetus(태아). 그래서 이른 1삼분기 보고서는 embryo·embryonic cardiac activity, 그 뒤는 fetus·fetal heart rate를 쓴다. 주수와 맞지 않는 단어는 용어 정확성 감점 요인이고, 수정 후 주수(conceptional age)와 LMP 주수(gestational age)를 섞으면 2주 차이가 난다."
  ],
  [
   "primigravida, primipara, nullipara, multipara는 모두 비슷해 보인다. -gravida와 -para의 기준 차이로 구분하라.",
   "-gravida = 임신한 상태(gravid = 무거운, 임신한)를 센다, -para = 분만(par = 낳다, 미국에서는 흔히 20주 이상)을 센다. primigravida = 첫 임신 중인 사람, primipara = 한 번 분만한 사람, nullipara = 20주 이상 분만 경험 없음, multipara = 두 번 이상 분만. 첫 임신 중인 사람은 primigravida이면서 nullipara다. primip를 primigravida와 같은 뜻으로 쓰는 것은 엄밀히 틀린 용법."
  ],
  [
   "\"Placenta is posterior, edge 1.5 cm from the internal os.\" 보고서 문장을 해석하고, placenta previa와 low-lying placenta를 구분하라.",
   "posterior = 태반이 자궁 뒷벽에 붙음, internal os = 자궁경부 속구멍. 2014년 다학회 Fetal Imaging Workshop(NICHD·SMFM·AIUM·ACOG·ACR 등) 정의로는 태반이 internal os를 덮으면 placenta previa, 덮지 않고 가장자리가 2 cm 이내면 low-lying placenta. 이 문장은 low-lying placenta에 해당하는 묘사. 같은 워크숍은 partial·complete previa 같은 하위 분류를 그만 쓰자고 권고했다(교재에는 아직 marginal·partial·complete가 남아 있음). 최종 판정은 판독의가 한다."
  ],
  [
   "뜻을 보고 용어를 조립하라: ① 양수가 너무 많음 ② 양수가 너무 적음 ③ 자궁 밖 임신 ④ 분만 전 태반이 자궁벽에서 떨어짐",
   "① polyhydramnios = poly- (많음) + hydr/o (물) + amni/o (양막) + -os ② oligohydramnios = olig/o (적음) + hydr/o + amni/o ③ ectopic pregnancy = ec- (밖) + top/o (장소) + -ic, 가장 흔한 곳은 fallopian tube ④ abruptio placentae (placental abruption) = ab- (떨어져) + rupt (터지다) + placenta (태반, 라틴어 속격 placentae)."
  ],
  [
   "preeclampsia, cesarean, abruptio placentae의 철자와 발음에서 한국어 화자가 틀리기 쉬운 곳은?",
   "preeclampsia는 pre- + eclampsia로 e가 두 번(pree-ih-KLAMP-see-uh), pre-eclampsia처럼 하이픈을 쓰는 표기도 있다. cesarean은 미국식(sih-ZAIR-ee-un), 영국식은 caesarean. abruptio placentae에서 placentae는 라틴 복수·속격 어미 -ae로 끝나고 pluh-SEN-tee로 읽는다. previa도 PREE-vee-uh이며 영국식은 praevia."
  ]
 ],
 "notes": "## 1. 한눈에\n- 산과(obstetrics, OB) 용어는 **누가(산모 이력: gravida·para) → 언제(gestational age·trimester·EDD) → 무엇이(embryo·fetus·부속물) → 어디에(placenta 위치·ectopic) → 어떻게 끝나나(분만·유산·cesarean)** 다섯 축으로 정리하면 의뢰서 한 줄을 빠짐없이 풀 수 있습니다.\n- 초음파사는 OB 검사 의뢰서의 첫 줄(G·P, 주수, indication)을 읽고 검사 범위를 정합니다. 세부 측정 용어(CRL, BPD, AFI 등)는 **산부인과 초음파 용어** 주제에서 다룹니다.\n- obstetrics의 어원은 라틴어 obstetrix(산파, 곁에 서 있는 사람). gynecology(부인과)와 묶어 OB/GYN이라 씁니다. 여성 생식기 구조 자체는 **여성 생식기계와 월경 용어** 주제.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| -gravida | 접미사 | 임신한 여성 | primigravida, nulligravida |\n| -para | 접미사 | 분만한 여성 | nullipara, multipara |\n| -cyesis | 접미사 | 임신 | pseudocyesis(상상임신) |\n| -partum | 접미사 | 분만 | antepartum, postpartum |\n| amni/o | 결합형 | 양막·양수 | amniocentesis, oligohydramnios |\n| chori/o | 결합형 | 융모막 | chorionic villus sampling |\n| nat/o | 결합형 | 출생 | prenatal, neonate |\n| omphal/o | 결합형 | 배꼽 | omphalocele |\n| toc/o | 결합형 | 분만·진통 | dystocia, tocolytic |\n| ec- / top/o | 접두사·결합형 | 밖 / 장소 | ectopic |\n\n## 3. 시간 축: 주수·삼분기·만삭\n- **gestational age(GA)**: 마지막 월경 첫날(LMP, last menstrual period)부터 센 주수. 배란·수정은 그보다 약 2주 뒤이므로 수정 후 나이(conceptional/embryologic age)는 GA보다 약 2주 적습니다(MedlinePlus 태아 발달).\n- 표기: **12w3d**, 12 weeks 3 days, 12 3/7 weeks. 소노그래퍼 워크시트에는 \"GA by LMP\"와 \"GA by US\"를 나란히 적고, 두 값의 차이를 \"size = dates\", \"size greater than dates\"처럼 씁니다.\n- **EDD/EDC**(estimated date of delivery/confinement): LMP에서 280일(40주). ACOG Committee Opinion 700(2017)은 EDD를 LMP와 첫 정확한 초음파 자료로 정해 기록하고, 22 0/7주 전에 초음파로 확인·수정되지 않은 임신은 suboptimally dated로 본다고 말합니다.\n- **trimester**: 임신 기간을 셋으로 나눈 단위. 경계 주수(13/14주, 27/28주)는 자료마다 조금씩 다르게 적으니 숫자보다 1st·2nd·3rd 개념으로 기억하세요.\n- 만삭 구분(ACOG·NICHD): early term 37 0/7~38 6/7주, full term 39 0/7~40 6/7주, late term 41 0/7~41 6/7주, postterm 42 0/7주 이후. 37주 전 분만은 preterm.\n- **embryo vs fetus**: GA 10주 말(수정 후 약 8주)까지 embryo, 그 뒤 fetus(MedlinePlus). 복수형은 embryos, fetuses(라틴식 feti 아님).\n\n## 4. 병리·시술·검사 용어\n| 용어 | 분해 | 뜻 | 초음파 맥락 |\n|---|---|---|---|\n| ectopic pregnancy | ec- (밖) + top/o (장소) + -ic | 자궁 밖 착상, 대개 fallopian tube | \"r/o ectopic\" — IUP 확인 여부가 핵심 |\n| spontaneous abortion | 라틴 ab- + oriri (일어나다) | 자연유산(miscarriage) | 환자에게는 miscarriage, pregnancy loss |\n| placenta previa | prae (앞) + via (길) | 태반이 internal os를 덮음 | 태반 위치·os 거리 기술 |\n| abruptio placentae | ab- (떨어져) + rupt (터짐) | 분만 전 태반 조기 박리 | 초음파로 안 보일 수 있음 |\n| preeclampsia | pre- (전) + eclampsia (번쩍임) | 20주 이후 고혈압 + 장기 부담 징후 | 성장·양수 추적 의뢰 사유 |\n| polyhydramnios | poly- + hydr/o + amni/o | 양수 과다 | AFI·deepest pocket 측정 |\n| oligohydramnios | olig/o + hydr/o + amni/o | 양수 과소 | 같은 측정, 반대 방향 |\n| cesarean section | 라틴 caedere (자르다) 설 | 제왕절개 분만(C-section) | \"s/p C-section\" 이력 |\n| amniocentesis | amni/o + -centesis (천자) | 양수 천자 | 초음파 유도(guided) 시술 |\n| cephalic / breech | cephal/o (머리) + -ic / 고대 영어 | 두위 / 둔위 | fetal presentation 기술 |\n\n- 2014년 다학회 Fetal Imaging Workshop(NICHD·SMFM·AIUM·ACOG·ACR·SPR·SRU) 정의: 태반이 internal os를 덮으면 **placenta previa**, 가장자리가 os에서 2 cm 이내면 **low-lying placenta**. partial·complete 같은 하위 분류는 쓰지 말자고 권고했습니다. MedlinePlus·교재에는 marginal·partial·complete가 아직 남아 있으니 두 체계를 다 알아 두세요.\n- 의학에서 **abortion**은 20주 전 임신 종결 전체(자연 포함)를 뜻하는 기술 용어입니다. TPAL의 A가 그 뜻. 환자와 말할 때는 miscarriage, pregnancy loss를 씁니다.\n\n## 5. 한국어 화자의 함정\n- **gravida vs para**: 우리말 \"경산부·초산부\"는 분만 기준이라 para에 대응합니다. 첫 임신 중이면 G1P0(primigravida, nullipara). G와 P를 같은 숫자로 착각하지 마세요.\n- **TPAL 순서**: Term, Preterm, Abortions, Living. \"TPAL\" 네 글자를 소리 내어 외우고, 쌍둥이 분만은 보통 분만 1회로 세지만(L은 2 증가) 기관 관례가 다를 수 있습니다.\n- **parity 기준 주수**: 미국 자료(MSD Manual)는 흔히 20주, 영국 자료(patient.info)는 24주를 씁니다. 어느 나라 교재인지 확인.\n- **철자**: fetus(미국) vs foetus(영국), cesarean vs caesarean, previa vs praevia, gynecology vs gynaecology. ae가 e로 줄어드는 미국식 규칙과 같습니다.\n- **복수형**: placenta → placentae 또는 placentas, ovum → ova, fetus → fetuses, decidua → deciduae.\n- **발음**: gravida는 GRAV-ih-duh(그라비다 아님, 첫 음절 강세), nullipara는 nuh-LIP-uh-ruh, multipara는 mul-TIP-uh-ruh로 강세가 para 앞 음절로 옮겨 갑니다.\n- **antepartum vs antenatal vs prenatal**: 셋 다 \"분만 전\"이지만 antepartum은 산모 중심, prenatal·antenatal은 태아·출생 중심으로 쓰이는 경향.\n\n## 6. 초음파 현장 연결\n- 의뢰서: \"G2P1001 at 7w by LMP, vaginal bleeding, r/o ectopic\" → 7주, 출혈, 자궁 밖 임신 배제. IUP(intrauterine pregnancy) 확인이 핵심 질문.\n- 워크시트: \"Single live intrauterine pregnancy. Cephalic presentation. Placenta anterior, no evidence of previa.\"\n- 보고서: \"Amniotic fluid appears decreased\" 같은 묘사 후 측정값을 붙이고, oligohydramnios라는 판정은 판독의 영역으로 두는 기관이 많습니다(기관마다 다름).\n- 환자 대화에서 previa·abruption 같은 진단어를 먼저 말하지 않습니다. 결과 설명은 의사 몫(상세는 **환자 소통: 의학어를 쉬운 말로, 검사 안내** 주제).\n\n## 7. 분해 연습\n~~~text\noligohydramnios = olig/o (적은) + hydr/o (물) + amni/o (양막) + -os\npseudocyesis    = pseud/o (가짜) + -cyesis (임신)\ndystocia        = dys- (어려운) + toc/o (분만) + -ia (상태)\nomphalocele     = omphal/o (배꼽) + -cele (탈출·헤르니아)\npostpartum      = post- (후) + -partum (분만)\nG4 P1113        = 임신 4회 / 만삭 1 · 조산 1(쌍둥이) · 유산 1 · 생존 자녀 3\n~~~\n> 메타인지 포인트: G·P 숫자를 \"읽을 수 있다\"와 \"환자 이력에서 만들어 낼 수 있다\"는 다릅니다. 가상의 이력(쌍둥이 조산, 자연유산 포함)을 놓고 TPAL을 직접 써 본 뒤, embryo·fetus 경계와 previa·low-lying 정의를 숫자까지 말해 보세요.",
 "sum": "산과 용어는 산모 이력(gravida = 임신 횟수, para·TPAL = 분만 결과), 시간(LMP 기준 gestational age, EDD = LMP+280일, embryo는 GA 10주 말까지 그 뒤 fetus), 부속물·위치(placenta previa vs low-lying placenta, ectopic pregnancy), 합병증(preeclampsia, abruptio placentae, poly-/oligohydramnios)으로 정리된다. 초음파사는 의뢰서의 G·P·주수 표기를 정확히 풀고, 진단어 판정은 판독의에게 남긴다.",
 "terms": [
  {
   "t": "gravida",
   "parts": "라틴 gravidus (무거운·임신한)",
   "ko": "임신한 여성, 임신 횟수(G) — G3 = 세 번째 임신",
   "pron": "GRAV-ih-duh"
  },
  {
   "t": "nullipara",
   "parts": "nulli- (없음) + -para (분만한 여성)",
   "ko": "분만 경험이 없는 여성(미국 자료는 흔히 20주 기준)",
   "pron": "nuh-LIP-uh-ruh"
  },
  {
   "t": "primigravida",
   "parts": "primi- (첫) + -gravida (임신한 여성)",
   "ko": "첫 임신 중인 여성",
   "pron": "pry-mih-GRAV-ih-duh"
  },
  {
   "t": "multipara",
   "parts": "multi- (여럿) + -para (분만한 여성)",
   "ko": "두 번 이상 분만한 여성",
   "pron": "mul-TIP-uh-ruh"
  },
  {
   "t": "gestational age",
   "parts": "gest (품다) + -ation (과정) + -al",
   "ko": "임신 주수 — LMP 첫날부터 계산",
   "pron": "jeh-STAY-shuh-nul AYJ"
  },
  {
   "t": "embryo",
   "parts": "그리스 en- (안) + bryein (부풀다)",
   "ko": "배아 — GA 10주 말(수정 후 약 8주)까지",
   "pron": "EM-bree-oh"
  },
  {
   "t": "fetus",
   "parts": "라틴 fetus (자손·출산)",
   "ko": "태아 — 배아기 이후 출생 전까지, 복수 fetuses",
   "pron": "FEE-tus"
  },
  {
   "t": "placenta previa",
   "parts": "placenta (납작한 케이크) + prae (앞) + via (길)",
   "ko": "태반이 자궁경부 속구멍(internal os)을 덮는 상태",
   "pron": "pluh-SEN-tuh PREE-vee-uh"
  },
  {
   "t": "abruptio placentae",
   "parts": "ab- (떨어져) + rupt (터짐) + placentae (태반의)",
   "ko": "태반 조기 박리 — 분만 전 태반이 자궁벽에서 떨어짐",
   "pron": "ab-RUP-shee-oh pluh-SEN-tee"
  },
  {
   "t": "ectopic pregnancy",
   "parts": "ec- (밖) + top/o (장소) + -ic (형용사)",
   "ko": "자궁 밖 임신, 가장 흔한 곳은 난관",
   "pron": "ek-TOP-ik PREG-nun-see"
  },
  {
   "t": "preeclampsia",
   "parts": "pre- (전) + eclampsia (그리스 번쩍임·발작)",
   "ko": "임신 20주 이후 고혈압과 간·신장 부담 징후",
   "pron": "pree-ih-KLAMP-see-uh"
  },
  {
   "t": "oligohydramnios",
   "parts": "olig/o (적음) + hydr/o (물) + amni/o (양막)",
   "ko": "양수 과소",
   "pron": "ol-ih-goh-hy-DRAM-nee-os"
  },
  {
   "t": "polyhydramnios",
   "parts": "poly- (많음) + hydr/o (물) + amni/o (양막)",
   "ko": "양수 과다",
   "pron": "pol-ee-hy-DRAM-nee-os"
  },
  {
   "t": "cesarean section",
   "parts": "라틴 caedere (자르다)에서 왔다는 설 — 어원 논란",
   "ko": "제왕절개 분만(C-section), 영국식 caesarean",
   "pron": "sih-ZAIR-ee-un SEK-shun"
  }
 ],
 "parts": [
  {
   "p": "-gravida",
   "k": "suffix",
   "ko": "임신한 여성",
   "ex": "primigravida"
  },
  {
   "p": "-para",
   "k": "suffix",
   "ko": "분만한 여성",
   "ex": "multipara"
  },
  {
   "p": "-cyesis",
   "k": "suffix",
   "ko": "임신",
   "ex": "pseudocyesis"
  },
  {
   "p": "-partum",
   "k": "suffix",
   "ko": "분만",
   "ex": "postpartum"
  },
  {
   "p": "amni/o",
   "k": "cf",
   "ko": "양막·양수",
   "ex": "amniocentesis"
  },
  {
   "p": "chori/o",
   "k": "cf",
   "ko": "융모막",
   "ex": "chorionic"
  },
  {
   "p": "nat/o",
   "k": "cf",
   "ko": "출생",
   "ex": "prenatal"
  },
  {
   "p": "omphal/o",
   "k": "cf",
   "ko": "배꼽",
   "ex": "omphalocele"
  },
  {
   "p": "toc/o",
   "k": "cf",
   "ko": "분만·진통",
   "ex": "dystocia"
  },
  {
   "p": "nulli-",
   "k": "prefix",
   "ko": "없음",
   "ex": "nullipara"
  },
  {
   "p": "primi-",
   "k": "prefix",
   "ko": "첫",
   "ex": "primigravida"
  },
  {
   "p": "ec-",
   "k": "prefix",
   "ko": "밖",
   "ex": "ectopic"
  }
 ],
 "essay": {
  "q": "\"28 y/o G3P1011 at 7w by LMP with vaginal bleeding, r/o ectopic\"라는 의뢰서를 받았다. 산모 이력·시간·임신 위치 용어를 분해·해석하고, 같은 환자의 이후 산전 초음파에서 만날 태반·양수 관련 용어 체계를 설명하라.",
  "intro": "OB 의뢰서는 gravida·para로 산모 이력을, gestational age로 시간을, indication으로 검사 질문을 압축한다. 이 한 줄을 정확히 푸는 것이 검사 범위를 정하는 출발점이다.",
  "body": [
   "G3P1011은 임신 3회(현재 포함), TPAL 순서로 만삭 분만 1, 조산 0, 20주 전 종결(abortion, 자연유산 포함) 1, 생존 자녀 1을 뜻한다. -gravida는 임신, -para는 분만을 센다.",
   "7w by LMP는 마지막 월경 첫날부터 센 gestational age 7주로, 수정 후 나이보다 약 2주 많다. GA 10주 말까지는 embryo라는 말을 쓰고 그 뒤 fetus로 바뀐다.",
   "r/o ectopic은 ec-(밖) + top/o(장소)로 자궁 밖 임신을 배제하라는 뜻이며, 검사의 핵심 질문은 intrauterine pregnancy(IUP) 확인이다. 가장 흔한 ectopic 위치는 fallopian tube다.",
   "이후 산전 검사에서는 태반 위치(anterior, posterior, fundal)와 internal os와의 거리를 기술한다. 2014년 Fetal Imaging Workshop 정의로 os를 덮으면 placenta previa, 2 cm 이내면 low-lying placenta이며, abruptio placentae는 분만 전 박리다.",
   "양수는 polyhydramnios(poly-+hydr/o+amni/o)와 oligohydramnios(olig/o+hydr/o+amni/o)로 표현하고, preeclampsia 같은 산모 질환이 성장·양수 추적 의뢰의 사유가 된다."
  ],
  "concl": "산과 용어는 이력·시간·위치·결과의 축으로 분해하면 정확히 읽히며, 소노그래퍼는 이를 묘사와 측정으로 기록하고 진단 판정은 판독의에게 남긴다.",
  "kw": [
   "gravida",
   "para",
   "gestational age",
   "embryo",
   "ectopic",
   "intrauterine",
   "placenta previa",
   "low-lying",
   "oligohydramnios"
  ]
 },
 "rel": [
  "us-obgyn",
  "bs-female-repro",
  "wp-prefix-quantity"
 ]
},
{
 "id": "bs-skeletal",
 "s": "bs",
 "area": "근골격·피부·신경·감각",
 "title": "골격계·관절 용어",
 "kw": [
  "oste/o",
  "chondr/o",
  "arthr/o",
  "myel/o",
  "epiphysis",
  "comminuted",
  "osteoporosis",
  "ORIF"
 ],
 "cues": [
  [
   "myel/o는 이 주제와 신경계 주제 양쪽에 나온다. osteomyelitis와 myelogram에서 각각 무슨 뜻이고, 어떻게 가려 읽나?",
   "myel/o는 그리스어 myelos(골수·속)에서 와서 bone marrow(골수)와 spinal cord(척수) 두 뜻을 가진다. osteomyelitis = oste/o (뼈) + myel/o (골수) + -itis (염증)로 뼈·골수 감염. myelogram = myel/o (척수) + -gram (기록)으로 척수강 조영 영상. 앞뒤에 oste/o가 있으면 골수, 영상·신경 맥락이면 척수로 읽는다. my/o(근육)와도 철자가 한 글자 차이."
  ],
  [
   "osteoarthritis와 rheumatoid arthritis는 둘 다 -arthritis로 끝난다. 용어 구성과 뜻의 차이를 말하라.",
   "osteoarthritis = oste/o (뼈) + arthr/o (관절) + -itis로, 관절 연골이 닳고 뼈가 변하는 퇴행성 관절 질환(이름에 -itis가 있지만 주로 퇴행). rheumatoid arthritis = rheumat (흐름) + -oid (닮은) + arthritis로, 면역이 활막(synovium)을 공격하는 자가면역 염증성 관절염. 이름의 -itis만 보고 둘 다 염증이라고 단정하면 틀린다."
  ],
  [
   "의뢰서: \"s/p ORIF right distal radius fx, hardware in place.\" 약어와 용어를 풀어 해석하라.",
   "s/p = status post (~ 후 상태), ORIF = open reduction internal fixation(절개해서 뼈를 맞추고 금속판·나사·막대로 내부 고정), distal = 몸통에서 먼 쪽(손목 쪽), radius = 노뼈(요골), fx = fracture(골절), hardware = 고정에 쓴 금속물. 초음파에서는 금속이 강한 반사와 아티팩트를 만들어 주변 묘사가 제한될 수 있다."
  ],
  [
   "뜻을 보고 용어를 조립하라: ① 뼈가 무르고 구멍이 많아진 상태 ② 연골이 물러짐 ③ 관절 안을 내시경으로 봄 ④ 관절 성형(인공관절 등)",
   "① osteoporosis = oste/o (뼈) + por/o (구멍) + -osis (상태) ② chondromalacia = chondr/o (연골) + -malacia (연화) ③ arthroscopy = arthr/o (관절) + -scopy (보는 검사) ④ arthroplasty = arthr/o + -plasty (성형·재건)."
  ],
  [
   "scoliosis, kyphosis, lordosis를 방향 기준으로 구분하라.",
   "scoliosis = 척추가 옆으로 휘어 C자·S자 모양(scoli/o = 굽은). kyphosis = 등이 뒤로 둥글게 굽음, 주로 흉추(kyph/o = 혹·굽음). lordosis = 앞으로 오목하게 휘는 곡선, 주로 요추(lord/o = 앞으로 굽은). 정상 척추에도 흉추 후만·요추 전만 곡선이 있어서, 병적 상태는 \"excessive\"나 \"abnormal\"을 붙여 말하는 경우가 많다."
  ],
  [
   "vertebra, epiphysis, bursa, foramen의 복수형과 발음 포인트를 말하라.",
   "vertebra → vertebrae(VER-tuh-bree), epiphysis → epiphyses(eh-PIF-ih-seez), bursa → bursae(BUR-see), foramen → foramina(foh-RAM-ih-nuh). epiphysis는 강세가 PIF에 오고 ph를 f로 읽는다. -is → -es, -a → -ae, -en → -ina 규칙."
  ]
 ],
 "notes": "## 1. 한눈에\n- 골격계 용어는 **재료(oste/o 뼈, chondr/o 연골, myel/o 골수) → 부위(crani/o, cost/o, vertebr/o, 뼈의 diaphysis·epiphysis) → 연결부(arthr/o 관절, bursa, ligament) → 사건(fracture, -porosis, -malacia, -itis) → 처치(reduction, -plasty, -scopy, ORIF)** 순서로 묶으면 정리됩니다.\n- 초음파는 뼈를 통과하지 못합니다. 그래서 소노그래퍼에게 뼈 용어는 ① 스캔 기준점(xiphoid process, iliac crest, pubic symphysis, rib) ② 뼈가 만드는 그림자 ③ 관절·근골격(MSK) 검사 ④ 태아 골격 측정(femur length 등, 상세는 **산부인과 초음파 용어** 주제)에서 쓰입니다.\n- 구조 해부 상세는 해부생리 과목 몫. 여기서는 용어 구성과 구분에 집중합니다.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| oste/o | 결합형 | 뼈 | osteoporosis, osteomyelitis |\n| chondr/o | 결합형 | 연골 | chondromalacia, costochondral |\n| arthr/o | 결합형 | 관절 | arthroscopy, arthroplasty |\n| myel/o | 결합형 | 골수(또는 척수) | osteomyelitis, myeloma |\n| cost/o | 결합형 | 갈비뼈 | intercostal, costochondritis |\n| crani/o | 결합형 | 두개골 | craniotomy |\n| vertebr/o / spondyl/o | 결합형 | 척추뼈(라틴/그리스) | vertebral / spondylosis |\n| synov/i | 결합형 | 활막·활액 | synovial, synovitis |\n| burs/o | 결합형 | 윤활낭 | bursitis |\n| -physis | 접미사 | 자라남 | diaphysis, epiphysis |\n| -porosis | 접미사 | 구멍이 많아짐 | osteoporosis |\n| -desis | 접미사 | 고정·융합 | arthrodesis, spondylodesis |\n\n- **vertebr/o vs spondyl/o**: 같은 척추뼈인데 라틴 vertebr/o는 해부 형용사(vertebral body), 그리스 spondyl/o는 병명(spondylosis, spondylolisthesis)에 주로 쓰입니다(상세는 **그리스어·라틴어 쌍 어근** 주제).\n\n## 3. 구조·기능 용어\n- 긴뼈(long bone): **diaphysis**(뼈몸통) — **metaphysis**(골간단) — **epiphysis**(뼈끝), 자라는 동안 epiphyseal plate(growth plate)가 있습니다. dia- (통과·사이), meta- (다음·변화), epi- (위) + -physis (자라남).\n- **periosteum** = peri- (주위) + oste/o + -um, 뼈를 싸는 막. **endosteum**은 안쪽 막. **medullary cavity** = 골수강(medulla = 속).\n- 관절: **synovial joint**(활막 관절), **articular cartilage**, **ligament**(뼈-뼈 연결), **tendon**(근육-뼈 연결, 상세는 **근육·힘줄·인대 용어** 주제), **bursa**(마찰을 줄이는 액체 주머니).\n- 초음파 기준점 뼈: xiphoid process(검상돌기, subxiphoid 창), costal margin(갈비뼈 아래 경계, subcostal 창), iliac crest, pubic symphysis(방광·골반 검사), rib(intercostal 창).\n\n## 4. 병리·시술·검사 용어\n| 용어 | 분해 | 뜻 | 초음파·현장 맥락 |\n|---|---|---|---|\n| fracture (fx) | 라틴 fractura (깨짐) | 골절 | MSK 의뢰서 이력 |\n| comminuted fracture | 라틴 comminuere (잘게 부수다) | 분쇄 골절(조각 여러 개) | X-ray 보고서 용어 |\n| open (compound) fracture | 현대 영어 | 뼈가 피부를 뚫은 골절 | 감염 위험 높음 |\n| greenstick fracture | 현대 영어 | 소아 불완전 골절(한쪽만 꺾임) | 소아 영상 |\n| pathologic fracture | path/o + -logic | 질환(종양·골다공증)으로 약해진 뼈의 골절 | 종양 이력과 연결 |\n| osteoporosis | oste/o + por/o + -osis | 뼈 밀도 감소·구멍 증가 | DXA 검사 대상 |\n| osteomyelitis | oste/o + myel/o + -itis | 뼈·골수 감염 | 주변 연부조직 농양 탐색 |\n| osteoarthritis (OA) | oste/o + arthr/o + -itis | 퇴행성 관절 질환 | joint effusion 동반 가능 |\n| rheumatoid arthritis (RA) | rheumat + -oid + arthritis | 자가면역 활막 염증 | synovitis 묘사 |\n| scoliosis | scoli/o (굽은) + -osis | 척추 옆굽음 | 신체 진찰·X-ray |\n| ORIF | open reduction internal fixation | 절개 정복 후 내고정 | hardware 아티팩트 |\n| arthroplasty | arthr/o + -plasty | 관절 성형(인공관절 치환 포함) | \"s/p TKA\"(total knee arthroplasty) |\n| arthroscopy | arthr/o + -scopy | 관절경 검사·수술 | 수술 이력 |\n\n- **reduction**은 \"줄임\"이 아니라 어긋난 뼈를 제자리로 **되돌림(정복)**. closed reduction은 절개 없이, open reduction은 절개해서. MedlinePlus는 금속 막대·나사·판으로 고정해 피부 밑에 남겨 두는 수술을 internal fixation으로 설명합니다.\n- 골절 방향 용어: transverse(가로), oblique(비스듬), spiral(나선), displaced/nondisplaced(어긋남 여부), avulsion(인대·힘줄이 뼈 조각을 떼어 냄), stress fracture(반복 부하), compression fracture(압박, 척추에 흔함).\n\n## 5. 한국어 화자의 함정\n- **my/o, myel/o, myc/o**: 근육, 골수·척수, 곰팡이. myeloma(골수종)를 myoma(근종)로 읽으면 전혀 다른 병입니다.\n- **-itis 착시**: osteoarthritis는 이름과 달리 주로 퇴행성. 이름만으로 염증·감염이라 단정하지 마세요.\n- **ilium vs ileum**: 엉덩뼈(ilium, 뼈)와 돌창자(ileum, 장). 철자 상세는 **철자 함정과 소리 같은 용어** 주제.\n- **cost/o**: 갈비뼈. 영어 cost(비용)와 무관. intercostal = 갈비뼈 사이.\n- **복수형**: vertebra → vertebrae, epiphysis → epiphyses, bursa → bursae, foramen → foramina, phalanx → phalanges, condyle → condyles.\n- **발음**: periosteum은 pair-ee-OS-tee-um, epiphysis는 eh-PIF-ih-sis, osteoporosis는 os-tee-oh-puh-ROH-sis. ph는 f, ch는 k(chondr/o = KON-droh).\n- **reduction**을 \"감소\"로 번역하면 문장이 안 통합니다. 정형외과 맥락에서는 정복(되돌려 맞춤).\n\n## 6. 초음파 현장 연결\n- 뼈 표면은 매우 밝은(echogenic) 선과 그 뒤 **acoustic shadowing**으로 보입니다. 갈비뼈 그림자가 간·비장을 가릴 때 intercostal 창으로 바꾸는 이유(상세는 **아티팩트 용어** 주제).\n- 의뢰서: \"Knee pain, h/o OA, r/o Baker cyst\" → 무릎 통증, 퇴행성 관절염 이력, 오금 낭종 배제(MSK 용어 상세는 **근골격·소아 초음파 용어** 주제).\n- 워크시트: \"Small joint effusion. Metallic hardware from prior ORIF limits evaluation of the adjacent soft tissues.\"\n\n## 7. 분해 연습\n~~~text\nosteomyelitis      = oste/o (뼈) + myel/o (골수) + -itis (염증)\nchondromalacia     = chondr/o (연골) + -malacia (연화)\nspondylolisthesis  = spondyl/o (척추뼈) + -listhesis (미끄러짐)\ncostochondritis    = cost/o (갈비뼈) + chondr/o (연골) + -itis (염증)\narthrodesis        = arthr/o (관절) + -desis (고정·융합)\n~~~\n> 메타인지 포인트: myel/o를 만나면 \"골수인가 척수인가\"를 소리 내어 결정하고 근거 요소(oste/o, -gram 등)를 말해 보세요. -itis로 끝나는 관절 병명을 보면 퇴행성인지 염증성인지 구분해 설명할 수 있는지 점검합니다.",
 "sum": "골격계 용어는 재료(oste/o, chondr/o, myel/o), 부위(diaphysis·epiphysis, vertebr/o·spondyl/o, cost/o), 연결부(arthr/o, synovial, bursa), 사건(fracture 유형, osteoporosis, osteoarthritis vs rheumatoid arthritis), 처치(reduction, ORIF, arthroplasty, arthroscopy)로 묶인다. myel/o의 두 뜻과 -itis 착시를 구분하고, 초음파에서는 뼈가 기준점과 acoustic shadowing으로 등장한다는 점을 연결한다.",
 "terms": [
  {
   "t": "osteoporosis",
   "parts": "oste/o (뼈) + por/o (구멍) + -osis (상태)",
   "ko": "골다공증 — 뼈 밀도가 줄고 약해짐",
   "pron": "os-tee-oh-puh-ROH-sis"
  },
  {
   "t": "osteomyelitis",
   "parts": "oste/o (뼈) + myel/o (골수) + -itis (염증)",
   "ko": "골수염 — 뼈와 골수의 감염",
   "pron": "os-tee-oh-my-eh-LY-tis"
  },
  {
   "t": "osteoarthritis",
   "parts": "oste/o (뼈) + arthr/o (관절) + -itis (염증)",
   "ko": "골관절염 — 연골이 닳는 퇴행성 관절 질환",
   "pron": "os-tee-oh-ar-THRY-tis"
  },
  {
   "t": "rheumatoid arthritis",
   "parts": "rheumat (흐름) + -oid (닮은) + arthr/o (관절) + -itis",
   "ko": "류마티스 관절염 — 활막을 공격하는 자가면역 염증",
   "pron": "ROO-muh-toyd ar-THRY-tis"
  },
  {
   "t": "chondromalacia",
   "parts": "chondr/o (연골) + -malacia (연화)",
   "ko": "연골 연화증",
   "pron": "kon-droh-muh-LAY-shee-uh"
  },
  {
   "t": "epiphysis",
   "parts": "epi- (위) + -physis (자라남)",
   "ko": "뼈끝 — 긴뼈의 양 끝, 복수 epiphyses",
   "pron": "eh-PIF-ih-sis"
  },
  {
   "t": "diaphysis",
   "parts": "dia- (통과·사이) + -physis (자라남)",
   "ko": "뼈몸통 — 긴뼈의 가운데 관 부분",
   "pron": "dy-AF-ih-sis"
  },
  {
   "t": "periosteum",
   "parts": "peri- (주위) + oste/o (뼈) + -um (구조)",
   "ko": "골막 — 뼈를 싸는 막",
   "pron": "pair-ee-OS-tee-um"
  },
  {
   "t": "comminuted fracture",
   "parts": "라틴 comminuere (잘게 부수다) + fractura (깨짐)",
   "ko": "분쇄 골절 — 뼈가 여러 조각으로 부서짐",
   "pron": "KOM-ih-noo-tid FRAK-chur"
  },
  {
   "t": "ORIF",
   "parts": "open reduction internal fixation (절개 정복 내고정)",
   "ko": "절개해 뼈를 맞추고 금속판·나사·막대로 고정하는 수술",
   "pron": "O-R-I-F, OH-riff"
  },
  {
   "t": "arthroplasty",
   "parts": "arthr/o (관절) + -plasty (성형·재건)",
   "ko": "관절 성형술 — 인공관절 치환 포함",
   "pron": "AR-throh-plas-tee"
  },
  {
   "t": "arthroscopy",
   "parts": "arthr/o (관절) + -scopy (보는 검사)",
   "ko": "관절경 검사·수술",
   "pron": "ar-THROS-kuh-pee"
  },
  {
   "t": "scoliosis",
   "parts": "scoli/o (굽은) + -osis (상태)",
   "ko": "척추 옆굽음증 — C자·S자 측만",
   "pron": "skoh-lee-OH-sis"
  },
  {
   "t": "kyphosis",
   "parts": "kyph/o (굽음·혹) + -osis (상태)",
   "ko": "척추 뒤굽음증 — 주로 흉추가 둥글게 굽음",
   "pron": "ky-FOH-sis"
  }
 ],
 "parts": [
  {
   "p": "oste/o",
   "k": "cf",
   "ko": "뼈",
   "ex": "osteoporosis"
  },
  {
   "p": "chondr/o",
   "k": "cf",
   "ko": "연골",
   "ex": "chondromalacia"
  },
  {
   "p": "arthr/o",
   "k": "cf",
   "ko": "관절",
   "ex": "arthroscopy"
  },
  {
   "p": "myel/o",
   "k": "cf",
   "ko": "골수(또는 척수)",
   "ex": "osteomyelitis"
  },
  {
   "p": "cost/o",
   "k": "cf",
   "ko": "갈비뼈",
   "ex": "intercostal"
  },
  {
   "p": "crani/o",
   "k": "cf",
   "ko": "두개골",
   "ex": "craniotomy"
  },
  {
   "p": "spondyl/o",
   "k": "cf",
   "ko": "척추뼈",
   "ex": "spondylosis"
  },
  {
   "p": "synov/i",
   "k": "cf",
   "ko": "활막·활액",
   "ex": "synovial"
  },
  {
   "p": "-physis",
   "k": "suffix",
   "ko": "자라남",
   "ex": "epiphysis"
  },
  {
   "p": "-porosis",
   "k": "suffix",
   "ko": "구멍이 많아짐",
   "ex": "osteoporosis"
  },
  {
   "p": "-desis",
   "k": "suffix",
   "ko": "고정·융합",
   "ex": "arthrodesis"
  },
  {
   "p": "peri-",
   "k": "prefix",
   "ko": "주위",
   "ex": "periosteum"
  }
 ],
 "essay": {
  "q": "\"68 y/o F, h/o osteoporosis, s/p ORIF left hip fx, knee pain with h/o OA\" 같은 이력을 가진 환자를 MSK 초음파로 만났다. 이력 속 골격계 용어를 분해·해석하고, 혼동하기 쉬운 요소(myel/o, -itis, reduction)를 포함해 골격계 용어 체계를 설명하라.",
  "intro": "골격계 용어는 재료·부위·연결부·사건·처치의 다섯 축으로 분해하면 이력 한 줄이 체계적으로 읽힌다. 초음파는 뼈를 통과하지 못하므로 이 용어들은 주로 이력, 기준점, 그림자 해석에서 쓰인다.",
  "body": [
   "osteoporosis는 oste/o(뼈) + por/o(구멍) + -osis(상태)로 뼈가 약해진 상태이며, 이런 뼈에서 생긴 골절은 pathologic fracture로 분류될 수 있다.",
   "ORIF는 open reduction internal fixation으로, reduction은 감소가 아니라 어긋난 뼈를 되돌리는 정복이다. 남아 있는 hardware는 초음파에서 강한 반사와 아티팩트를 만든다.",
   "OA(osteoarthritis)는 oste/o + arthr/o + -itis지만 주로 퇴행성이고, rheumatoid arthritis는 활막(synovial membrane)을 공격하는 자가면역 염증이다. -itis만 보고 판단하지 않는다.",
   "myel/o는 골수와 척수 두 뜻이 있어 osteomyelitis에서는 골수, myelogram에서는 척수로 읽는다. my/o(근육)와도 구분해야 한다.",
   "긴뼈의 diaphysis·epiphysis·periosteum과 복수형(vertebrae, epiphyses, bursae)을 정확히 써야 보고서 문장이 문법적으로 맞는다."
  ],
  "concl": "골격계 용어를 축별로 분해하고 혼동 요소의 판별 근거를 말할 수 있으면, 이력 해석과 초음파 소견 기술 모두에서 용어 오류를 줄일 수 있다.",
  "kw": [
   "osteoporosis",
   "ORIF",
   "reduction",
   "osteoarthritis",
   "rheumatoid",
   "myel/o",
   "epiphysis",
   "synovial",
   "fracture"
  ]
 },
 "rel": [
  "bs-muscular",
  "us-msk-peds",
  "wp-plurals"
 ]
},
{
 "id": "bs-muscular",
 "s": "bs",
 "area": "근골격·피부·신경·감각",
 "title": "근육·힘줄·인대 용어",
 "kw": [
  "my/o",
  "tendin/o",
  "tendinitis",
  "tendinosis",
  "abduction",
  "adduction",
  "rotator cuff",
  "carpal tunnel syndrome"
 ],
 "cues": [
  [
   "abduction과 adduction은 한 글자 차이다. 뜻을 구분하고, 임상에서 말로 전할 때 혼동을 줄이는 방법을 말하라.",
   "abduction = ab- (떨어져) + duct (끌다) + -ion, 몸의 중심선에서 멀어지는 움직임. adduction = ad- (향해) + duct + -ion, 중심선 쪽으로 오는 움직임. 말로 하면 거의 같게 들려서 현장에서는 \"A-B-duction\", \"A-D-duction\"처럼 철자를 끊어 말하는 경우가 많다. 기억법: ab = away."
  ],
  [
   "tendinitis와 tendinosis는 어떻게 다른가? 접미사 차이로 설명하라.",
   "tendinitis = tendin/o (힘줄) + -itis (염증), 손상 직후의 급성 염증성 문제. tendinosis = tendin/o + -osis (상태·퇴행), 반복 부하로 콜라겐 섬유가 흐트러지는 만성 퇴행. 둘을 아울러 tendinopathy라고도 부른다. Cleveland Clinic은 영상으로 둘을 구분할 수 있다고 설명한다. tendonitis 철자도 사전에 있지만 의학 문헌은 tendinitis를 더 많이 쓴다."
  ],
  [
   "보고서 문장: \"Full-thickness tear of the supraspinatus tendon with retraction. Subacromial-subdeltoid bursal fluid.\" 용어를 풀어 해석하라.",
   "full-thickness tear = 힘줄 두께 전체를 관통한 파열(partial-thickness와 대비), supraspinatus = supra- (위) + spin (견갑골 가시) + -atus, 회전근개 네 근육 중 하나, retraction = 끊어진 끝이 뒤로 당겨짐. subacromial-subdeltoid = 견봉(acromion)과 삼각근(deltoid) 아래, bursal fluid = 윤활낭 안의 액체. 회전근개 초음파 보고서의 전형 문장이며 판정은 판독의 몫."
  ],
  [
   "뜻을 보고 용어를 조립하라: ① 근육 통증 ② 근육 약화(무력) ③ 근막의 염증 ④ 횡문근이 녹아 분해됨",
   "① myalgia = my/o (근육) + -algia (통증) ② myasthenia = my/o + -asthenia (무력), 예: myasthenia gravis ③ fasciitis = fasci/o (근막) + -itis, 예: plantar fasciitis, i가 두 번 ④ rhabdomyolysis = rhabd/o (막대·가로무늬) + my/o + -lysis (분해)."
  ],
  [
   "pronation/supination, dorsiflexion/plantar flexion을 구분하라. 초음파 검사 지시에서 왜 필요할까?",
   "supination = 아래팔을 돌려 손바닥이 위로(수프 그릇을 받치는 손), pronation = 손바닥이 아래로. dorsiflexion = 발등(dorsum) 쪽으로 발을 올림, plantar flexion = 발바닥(planta) 쪽으로 내림. MSK 초음파에서는 힘줄을 팽팽하게 하거나 움직임을 보려고 환자에게 이런 자세를 요청하므로, 용어를 쉬운 말로 바꿔 안내할 수 있어야 한다(\"turn your palm up\")."
  ],
  [
   "carpal tunnel syndrome을 분해하고, my/o·myel/o·myc/o의 철자 혼동을 정리하라.",
   "carpal = carp/o (손목뼈) + -al, tunnel = 손목뼈와 인대가 만드는 통로, syndrome = syn- (함께) + drome (달리다), 함께 나타나는 증상 묶음. 손목 터널에서 median nerve(정중신경)가 눌리는 상태. 철자: my/o = 근육(myalgia), myel/o = 골수·척수(myelogram), myc/o = 곰팡이(mycosis). 한 글자 차이로 계통이 바뀐다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 근육 용어는 **조직(my/o, muscul/o, rhabd/o, leiomy/o) → 연결 구조(ten/o·tendin/o 힘줄, ligament/o 인대, fasci/o 근막) → 움직임(flexion, abduction, rotation 등 쌍 용어) → 사건(-algia, -asthenia, -trophy, tear, -itis/-osis) → 검사·처치(EMG, -rrhaphy)** 로 정리합니다.\n- 힘줄(tendon)은 **근육과 뼈**를, 인대(ligament)는 **뼈와 뼈**를 잇습니다. 이 한 줄이 MSK 초음파 보고서의 절반을 결정합니다.\n- 뼈·관절 자체는 **골격계·관절 용어** 주제, MSK 초음파 묘사어(fibrillar pattern, anisotropy 등) 상세는 **근골격·소아 초음파 용어** 주제.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| my/o, muscul/o | 결합형 | 근육 | myalgia, musculoskeletal |\n| rhabd/o | 결합형 | 막대·가로무늬 | rhabdomyolysis, rhabdomyosarcoma |\n| leiomy/o | 결합형 | 민무늬근 | leiomyoma |\n| ten/o, tendin/o | 결합형 | 힘줄 | tenosynovitis, tendinitis |\n| ligament/o | 결합형 | 인대 | ligamentous |\n| fasci/o | 결합형 | 근막 | fasciitis, fasciotomy |\n| kinesi/o | 결합형 | 움직임 | kinesiology, dyskinesia |\n| -asthenia | 접미사 | 무력·약함 | myasthenia |\n| -trophy | 접미사 | 영양·발달 | atrophy, hypertrophy, dystrophy |\n| -rrhaphy | 접미사 | 봉합 | tenorrhaphy |\n| ab- / ad- | 접두사 | 떨어져 / 향해 | abduction / adduction |\n\n- 근육 종류: skeletal(골격근, 가로무늬, 수의), smooth(민무늬, 내장·혈관벽, 불수의), cardiac(심장근, 가로무늬, 불수의). rhabd/o와 leiomy/o가 각각 가로무늬·민무늬를 가리키므로 rhabdomyoma, leiomyoma처럼 종양 이름에서 조직 출처를 읽을 수 있습니다. 자궁 근종(fibroid = leiomyoma)은 **여성 생식기계와 월경 용어** 주제와 연결됩니다.\n\n## 3. 움직임 용어: 쌍으로 외우기\n| 쌍 | 뜻 | 쉬운 영어 안내 |\n|---|---|---|\n| flexion / extension | 관절 각도를 줄임 / 늘림 | \"bend your knee\" / \"straighten your knee\" |\n| abduction / adduction | 중심선에서 멀어짐 / 가까워짐 | \"lift your arm out to the side\" / \"bring it back in\" |\n| internal / external rotation | 축을 중심으로 안쪽 / 바깥쪽 회전 | \"turn your arm in\" / \"turn it out\" |\n| pronation / supination | 손바닥 아래 / 위 | \"palm down\" / \"palm up\" |\n| dorsiflexion / plantar flexion | 발등 쪽 / 발바닥 쪽 | \"point your toes up\" / \"point them down\" |\n| inversion / eversion | 발바닥 안쪽 / 바깥쪽으로 | \"turn your foot in\" / \"turn it out\" |\n\n- 운동 방향은 해부학적 자세가 기준입니다(방향 용어 상세는 **방향·위치 용어** 주제).\n- 회전근개(**rotator cuff**)는 어깨관절을 감싸 안정시키는 근육·힘줄 묶음입니다. 흔히 supraspinatus, infraspinatus, teres minor, subscapularis 네 근육(머리글자 SITS)으로 외웁니다.\n\n## 4. 병리·시술·검사 용어\n| 용어 | 분해 | 뜻 | 초음파·현장 맥락 |\n|---|---|---|---|\n| myalgia | my/o + -algia | 근육 통증 | 증상 기술 |\n| tendinitis | tendin/o + -itis | 힘줄의 급성 염증성 문제 | \"tendon thickening\" 묘사 |\n| tendinosis | tendin/o + -osis | 힘줄의 만성 퇴행 | 같은 부위, 다른 기전 |\n| tenosynovitis | ten/o + synov/i + -itis | 힘줄집(활막) 염증 | 힘줄 주위 액체 |\n| strain / sprain | 현대 영어 | 근육·힘줄 손상 / 인대 손상 | 이력 기술 |\n| partial- / full-thickness tear | 현대 영어 | 부분 / 전층 파열 | 회전근개 보고서 |\n| atrophy | a- (없음) + -trophy (영양) | 위축 | 근육 부피 감소 묘사 |\n| muscular dystrophy | dys- (나쁨) + -trophy | 근육이 점점 약해지는 유전 질환군 | 용어 수준 |\n| myasthenia gravis | my/o + -asthenia + gravis (무거운) | 신경근 접합부 자가면역 질환 | 용어 수준 |\n| carpal tunnel syndrome (CTS) | carp/o + -al + syn- + -drome | 손목 터널에서 정중신경 압박 | 신경 단면 관찰 의뢰 |\n| plantar fasciitis | plant (발바닥) + fasci/o + -itis | 발바닥 근막 염증·퇴행 | 근막 두께 묘사 |\n| rhabdomyolysis | rhabd/o + my/o + -lysis | 골격근 분해, 혈중 근육 성분 증가 | 검사실 맥락 |\n| EMG | electromyography (electr/o + my/o + -graphy) | 근전도 검사 | 다른 검사실 |\n\n- MedlinePlus는 회전근개 파열을 초음파로 보여 줄 수 있다고 설명합니다. 그래서 어깨 통증 의뢰서는 MSK 초음파의 대표 indication입니다.\n- **strain vs sprain**: strain은 근육·힘줄, sprain은 인대. 한국어로 모두 \"삐다·접질리다\"가 되어 구분이 사라지기 쉽습니다.\n\n## 5. 한국어 화자의 함정\n- **abduction / adduction**: 발음이 거의 같습니다. 문서에서는 철자를 확인하고, 말로는 \"A-B\", \"A-D\"로 끊어 전하세요.\n- **tendon vs tendin**: 명사는 tendon인데 결합형은 tendin/o(tendinitis, tendinous)와 ten/o(tenosynovitis)입니다. tendonitis 철자도 있지만 의학 사전·문헌은 tendinitis를 주로 씁니다.\n- **fasciitis**: fasci + itis로 i가 두 번(fash-ee-EYE-tis). fascitis는 오타.\n- **my/o, myel/o, myc/o**: 근육, 골수·척수, 곰팡이. myositis(근육염)와 myelitis(척수염)는 계통이 다릅니다.\n- **-trophy vs -plasia**: -trophy는 세포 크기·영양(hypertrophy = 세포가 커짐), -plasia는 세포 수·형성(hyperplasia = 세포 수 증가). 상세는 **접미사 ②: 병리·증상** 주제.\n- **복수형**: fascia → fasciae, bursa → bursae, 근육 이름은 라틴 형용사형이라 \"supraspinatus muscle\"처럼 muscle을 붙여 단수로 씁니다.\n- **발음**: myasthenia는 my-us-THEE-nee-uh, supination은 soo-pih-NAY-shun, rhabdomyolysis는 rab-doh-my-OL-ih-sis(h 묵음).\n\n## 6. 초음파 현장 연결\n- 의뢰서: \"R shoulder pain, limited abduction, r/o rotator cuff tear\" → 오른쪽 어깨 통증, 외전 제한, 회전근개 파열 배제.\n- 워크시트: \"The supraspinatus tendon is thickened and hypoechoic without discrete tear.\" 묘사만 쓰고 tendinosis 같은 판정은 판독의에게 남기는 기관이 많습니다(기관마다 다름).\n- 힘줄은 정상일 때 가는 섬유가 나란히 보이는 fibrillar pattern이고, 빔이 비스듬하면 어둡게 보이는 anisotropy가 생겨 파열처럼 오인될 수 있습니다(상세는 **근골격·소아 초음파 용어** 주제).\n\n## 7. 분해 연습\n~~~text\ntenosynovitis    = ten/o (힘줄) + synov/i (활막) + -itis (염증)\nrhabdomyolysis   = rhabd/o (가로무늬) + my/o (근육) + -lysis (분해)\nmyasthenia       = my/o (근육) + -asthenia (무력)\ntenorrhaphy      = ten/o (힘줄) + -rrhaphy (봉합)\ndorsiflexion     = dors/i (등·발등) + flex (굽힘) + -ion\n~~~\n> 메타인지 포인트: 움직임 쌍 용어를 들으면 몸으로 바로 재현할 수 있는지, 그리고 그 동작을 환자용 쉬운 영어 한 문장으로 바꿀 수 있는지 점검하세요. tendon·ligament가 각각 무엇과 무엇을 잇는지 한 문장으로 말하지 못하면 아직 '안다'가 아닙니다.",
 "sum": "근육 용어는 조직(my/o, rhabd/o, leiomy/o), 연결 구조(tendon은 근육-뼈, ligament는 뼈-뼈, fasci/o), 움직임 쌍(flexion/extension, abduction/adduction, pronation/supination, dorsiflexion/plantar flexion), 사건(tendinitis vs tendinosis, tear, atrophy, myasthenia)으로 정리된다. MSK 초음파의 대표 맥락인 rotator cuff와 carpal tunnel syndrome에서 이 용어들이 의뢰서·보고서 문장으로 쓰인다.",
 "terms": [
  {
   "t": "myalgia",
   "parts": "my/o (근육) + -algia (통증)",
   "ko": "근육통",
   "pron": "my-AL-juh"
  },
  {
   "t": "tendinitis",
   "parts": "tendin/o (힘줄) + -itis (염증)",
   "ko": "건염 — 힘줄의 급성 염증성 문제",
   "pron": "ten-dih-NY-tis"
  },
  {
   "t": "tendinosis",
   "parts": "tendin/o (힘줄) + -osis (상태·퇴행)",
   "ko": "건병증(퇴행형) — 힘줄의 만성 퇴행",
   "pron": "ten-dih-NOH-sis"
  },
  {
   "t": "tenosynovitis",
   "parts": "ten/o (힘줄) + synov/i (활막) + -itis (염증)",
   "ko": "건초염 — 힘줄을 싸는 활막집의 염증",
   "pron": "ten-oh-sin-oh-VY-tis"
  },
  {
   "t": "abduction",
   "parts": "ab- (떨어져) + duct (끌다) + -ion (동작)",
   "ko": "외전 — 몸 중심선에서 멀어지는 움직임",
   "pron": "ab-DUK-shun"
  },
  {
   "t": "adduction",
   "parts": "ad- (향해) + duct (끌다) + -ion (동작)",
   "ko": "내전 — 몸 중심선 쪽으로 오는 움직임",
   "pron": "uh-DUK-shun"
  },
  {
   "t": "supination",
   "parts": "라틴 supinus (반듯이 누운) + -ation",
   "ko": "뒤침 — 손바닥이 위로 향하게 돌림",
   "pron": "soo-pih-NAY-shun"
  },
  {
   "t": "dorsiflexion",
   "parts": "dors/i (등·발등) + flex (굽힘) + -ion",
   "ko": "발등굽힘 — 발끝을 정강이 쪽으로 올림",
   "pron": "dor-sih-FLEK-shun"
  },
  {
   "t": "rotator cuff",
   "parts": "현대 영어 — rotate (돌리다) + cuff (소매 둘레)",
   "ko": "회전근개 — 어깨관절을 감싸는 근육·힘줄 묶음",
   "pron": "ROH-tay-ter KUF"
  },
  {
   "t": "myasthenia gravis",
   "parts": "my/o (근육) + -asthenia (무력) + gravis (무거운)",
   "ko": "중증 근무력증 — 신경근 접합부 자가면역 질환",
   "pron": "my-us-THEE-nee-uh GRAV-is"
  },
  {
   "t": "muscular dystrophy",
   "parts": "muscul/o (근육) + dys- (나쁨) + -trophy (영양·발달)",
   "ko": "근이영양증 — 근육이 점점 약해지는 유전 질환군",
   "pron": "MUS-kyuh-ler DIS-truh-fee"
  },
  {
   "t": "rhabdomyolysis",
   "parts": "rhabd/o (막대·가로무늬) + my/o (근육) + -lysis (분해)",
   "ko": "횡문근융해증 — 골격근이 분해되는 상태",
   "pron": "rab-doh-my-OL-ih-sis"
  },
  {
   "t": "plantar fasciitis",
   "parts": "plant (발바닥) + -ar + fasci/o (근막) + -itis",
   "ko": "족저근막염",
   "pron": "PLAN-ter fash-ee-EYE-tis"
  },
  {
   "t": "carpal tunnel syndrome",
   "parts": "carp/o (손목뼈) + -al + syn- (함께) + drome (달림)",
   "ko": "손목터널증후군 — 정중신경이 눌림",
   "pron": "KAR-pul TUN-ul SIN-drohm"
  }
 ],
 "parts": [
  {
   "p": "my/o",
   "k": "cf",
   "ko": "근육",
   "ex": "myalgia"
  },
  {
   "p": "muscul/o",
   "k": "cf",
   "ko": "근육",
   "ex": "musculoskeletal"
  },
  {
   "p": "rhabd/o",
   "k": "cf",
   "ko": "막대·가로무늬",
   "ex": "rhabdomyolysis"
  },
  {
   "p": "leiomy/o",
   "k": "cf",
   "ko": "민무늬근",
   "ex": "leiomyoma"
  },
  {
   "p": "ten/o",
   "k": "cf",
   "ko": "힘줄",
   "ex": "tenosynovitis"
  },
  {
   "p": "tendin/o",
   "k": "cf",
   "ko": "힘줄",
   "ex": "tendinitis"
  },
  {
   "p": "fasci/o",
   "k": "cf",
   "ko": "근막",
   "ex": "fasciitis"
  },
  {
   "p": "kinesi/o",
   "k": "cf",
   "ko": "움직임",
   "ex": "dyskinesia"
  },
  {
   "p": "-asthenia",
   "k": "suffix",
   "ko": "무력·약함",
   "ex": "myasthenia"
  },
  {
   "p": "-trophy",
   "k": "suffix",
   "ko": "영양·발달",
   "ex": "atrophy"
  },
  {
   "p": "-rrhaphy",
   "k": "suffix",
   "ko": "봉합",
   "ex": "tenorrhaphy"
  },
  {
   "p": "ab-",
   "k": "prefix",
   "ko": "떨어져",
   "ex": "abduction"
  }
 ],
 "essay": {
  "q": "\"R shoulder pain, limited abduction, r/o rotator cuff tear\" 의뢰서와 \"supraspinatus tendon is thickened and hypoechoic\" 같은 소견 문장을 분해·해석하고, 근육·힘줄·인대 용어 체계와 혼동 지점을 설명하라.",
  "intro": "근육 계통 용어는 조직, 연결 구조, 움직임, 사건의 축으로 나누면 MSK 의뢰서와 보고서 문장이 구조적으로 읽힌다.",
  "body": [
   "abduction은 ab-(떨어져) + duct(끌다)로 중심선에서 멀어지는 움직임이며 adduction과 한 글자 차이라 말로 전할 때 철자를 끊어 확인한다.",
   "rotator cuff는 어깨관절을 감싸는 근육·힘줄 묶음으로 흔히 supraspinatus, infraspinatus, teres minor, subscapularis로 외우며, tear는 partial-thickness와 full-thickness로 나눠 묘사한다.",
   "tendon은 근육과 뼈를, ligament는 뼈와 뼈를 잇는다. strain은 근육·힘줄, sprain은 인대 손상이다.",
   "tendinitis는 tendin/o + -itis로 급성 염증성, tendinosis는 tendin/o + -osis로 만성 퇴행이며, 소노그래퍼는 thickened·hypoechoic 같은 묘사를 쓰고 판정은 판독의에게 남기는 경우가 많다.",
   "my/o(근육), myel/o(골수·척수), myc/o(곰팡이)는 철자가 비슷하지만 계통이 다르므로 myalgia, myelitis, mycosis로 대비해 기억한다."
  ],
  "concl": "움직임 쌍과 연결 구조의 정의, 비슷한 요소의 판별 근거를 말할 수 있으면 MSK 의뢰서 해석과 환자 안내가 모두 정확해진다.",
  "kw": [
   "abduction",
   "adduction",
   "rotator cuff",
   "supraspinatus",
   "tendon",
   "ligament",
   "tendinitis",
   "tendinosis",
   "my/o"
  ]
 },
 "rel": [
  "bs-skeletal",
  "us-msk-peds",
  "wp-directional"
 ]
}
);
