/* 의학용어 코넬 노트 데이터 (us6) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "us-orders-abbrev",
 "s": "us",
 "area": "보고서·임상 소통",
 "title": "검사 의뢰서·차트 약어와 임상 맥락",
 "kw": [
  "r/o",
  "s/p",
  "h/o",
  "c/o",
  "NPO",
  "STAT",
  "indication",
  "ICD-10-CM"
 ],
 "cues": [
  [
   "의뢰서에 \"45 y/o F c/o RUQ pain x 2 days, r/o cholecystitis. NPO since 2200.\"이라고 적혀 있다. 약어와 용어를 모두 풀고, 이 문장이 소노그래퍼에게 주는 정보를 정리하라.",
   "45 year-old female, complains of right upper quadrant pain for 2 days, rule out cholecystitis(chol/e 담즙 + cyst 주머니 + -itis 염증 = 담낭염), nothing by mouth(NPO) since 22:00. 정보는 세 가지: ① 무엇을 보나 — 담낭염 여부를 배제하려는 RUQ(담낭·간·담도) 검사 ② 왜 — 현재 호소(c/o)가 RUQ 통증 ③ 준비 — 밤 10시부터 금식했으니 담낭이 비교적 팽창돼 있을 것으로 기대. r/o는 \"진단됨\"이 아니라 \"확인·배제 대상\"이라는 점이 핵심."
  ],
  [
   "\"s/p CCY, elevated LFTs, r/o CBD dilation\" — s/p와 CCY를 풀고, 담낭이 왜 화면에 안 보여야 정상인지 용어로 설명하라.",
   "s/p = status post(~를 받은 후 상태), CCY = cholecystectomy(cholecyst/o 담낭 + -ectomy 절제, 담낭절제술 — 약어는 기관마다 다를 수 있음), LFTs = liver function tests, CBD = common bile duct(총담관), dilation = 확장. 이미 담낭을 떼어낸 환자이므로 gallbladder가 없는 것이 예상된 소견이고, 워크시트에는 \"gallbladder surgically absent\" 식으로 적는다. 검사의 초점은 총담관 직경과 간 실질. s/p를 suspected로 읽으면 정반대가 된다."
  ],
  [
   "r/o, h/o, s/p, c/o는 모두 \"슬래시 약어\"다. 각각 시간 축(과거·현재·미래 확인) 위의 어디를 가리키는지로 구분하라.",
   "h/o(history of) = 과거에 있었던 질환·사건, s/p(status post) = 과거에 받은 수술·시술 또는 사건 이후의 현재 상태, c/o(complains of) = 지금 환자가 호소하는 증상, r/o(rule out) = 앞으로 검사로 확인·배제할 가설. 예: \"h/o nephrolithiasis, s/p lithotripsy, c/o L flank pain, r/o hydronephrosis\" = 신장결석 과거력, 쇄석술 후, 현재 좌측 옆구리 통증, 수신증 배제 목적."
  ],
  [
   "ICD-10-CM 코드와 CPT 코드는 둘 다 의뢰서·청구서에 붙는다. 무엇을 코드화하는지로 구분하고, indication과의 관계를 말하라.",
   "ICD-10-CM(International Classification of Diseases, 10th Revision, Clinical Modification) = 진단·증상·사유를 코드화(예: RUQ 통증, 담석). CPT(Current Procedural Terminology, 미국의사협회 AMA 관리) = 시행한 시술·검사를 코드화(예: 복부 초음파 complete vs limited). indication(검사 사유)이 ICD 쪽 코드로 표현되고, 그 사유가 CPT로 표현된 검사를 정당화(medical necessity)하는 구조. 소노그래퍼는 코드를 정하지 않지만, 시행 범위(complete/limited)가 의뢰와 맞는지 확인하는 이유가 여기에 있다."
  ],
  [
   "Tx, Sx, PE처럼 뜻이 여러 개인 약어를 의뢰서에서 만났다. 각 후보 뜻을 들고, 문맥으로 하나를 고르는 절차를 설명하라.",
   "Tx = treatment(치료) 또는 transplant(이식), 주소에서는 Texas. Sx = symptoms(증상) 또는 surgery(수술). PE = pulmonary embolism(폐색전증), physical exam(신체검사), pleural effusion(흉수). 절차: ① 주변 단어의 품사·역할 보기(\"renal Tx\"는 신장 이식이 자연스럽고 \"Tx plan\"은 치료) ② 검사 종류와 맞추기(하지 정맥 검사 의뢰의 PE는 pulmonary embolism 쪽) ③ 그래도 애매하면 추측하지 말고 의뢰 의료진에게 확인. 기관 승인 약어 목록이 기준이다."
  ],
  [
   "NPO, STAT, PRN은 라틴어에서 왔다. 원어와 뜻을 대고, 각각을 미국식으로 어떻게 읽는지 말하라.",
   "NPO = nil per os(입으로 아무것도) → nothing by mouth, 읽기 \"en-pee-OH\"(글자 하나씩). STAT = statim(즉시) → immediately, 읽기 \"STAT\"(한 단어). PRN = pro re nata(필요할 때) → as needed, 읽기 \"pee-ar-EN\". 초음파 맥락: NPO는 검사 준비(금식), STAT는 우선순위(즉시 시행), PRN은 주로 약 처방 지시라 소노그래퍼가 직접 쓸 일은 드물다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 검사 의뢰서(order, requisition)는 네 가지를 담는다: ① 무엇을(exam: US abdomen complete, RUQ, renal, pelvic, venous duplex …) ② 왜(indication, reason for exam) ③ 누가(ordering provider) ④ 언제(priority: routine, ASAP, STAT).\n- 소노그래퍼는 이 한 줄로 검사 프로토콜, 환자 준비(금식, 방광 충만), 비교할 이전 검사(prior study), 좌우(laterality)를 정한다. 그래서 약어를 **풀 수 있는가**가 아니라 **시간 축과 의도를 읽을 수 있는가**가 실력이다.\n- 의뢰서 약어는 세 계열로 나누면 정리된다: 라틴 기원(NPO, STAT, PRN), 영어 슬래시 약기(r/o, h/o, s/p, c/o, w/, w/o), x 계열(Hx, Dx, Sx, Tx, Fx). 금지 약어와 약어 일반론은 \"약어 체계와 금지 약어\" 주제.\n\n## 2. 핵심 약어 표\n| 약어 | 풀어쓴 말 | 뜻 | 의뢰서 예 |\n|---|---|---|---|\n| r/o | rule out | 확인·배제할 대상(가설) | r/o cholelithiasis |\n| h/o | history of | 과거력 | h/o DVT |\n| s/p | status post | ~를 받은 후(수술·사건 이후) | s/p cholecystectomy |\n| c/o | complains of | 현재 호소 | c/o RLQ pain |\n| w/, w/o | with, without | ~동반, ~없이 | pain w/ fever |\n| x (숫자 앞) | for (기간) | 지속 기간 | c/o pain x 3 days |\n| Hx, PMH | history, past medical history | 병력 | PMH: HTN, DM |\n| Dx | diagnosis | 진단 | Dx: cirrhosis |\n| Sx | symptoms (또는 surgery) | 증상(문맥 확인) | Sx worse after meals |\n| Tx | treatment (또는 transplant) | 치료·이식(문맥 확인) | s/p renal Tx |\n| Fx | fracture | 골절 | h/o hip Fx |\n| NPO | nil per os | 금식 | NPO after midnight |\n| LMP | last menstrual period | 마지막 월경 시작일 | LMP 6 weeks ago |\n| STAT | statim | 즉시(최우선) | STAT RUQ US |\n| PRN | pro re nata | 필요할 때 | analgesic PRN |\n| y/o, M, F | year-old, male, female | 나이·성별 | 62 y/o M |\n| f/u | follow-up | 추적 검사 | f/u renal cyst |\n\n## 3. indication 문구 → 검사 연결\n- 아래는 **용어 이해용 예시**다. 어떤 검사·프로토콜을 쓸지는 의뢰 의료진과 기관 기준이 정한다.\n\n| indication 문구 | 분해·해석 | 흔히 연결되는 검사 이름 |\n|---|---|---|\n| RUQ pain, r/o cholelithiasis | 우상복부 통증, 담석증(chol/e + lith + -iasis) 배제 | US abdomen limited (RUQ) |\n| Elevated LFTs | 간 기능 검사 수치 상승 | RUQ 또는 abdomen complete |\n| L flank pain, h/o nephrolithiasis | 좌측 옆구리 통증, 신장결석 과거력 | renal (retroperitoneal) US |\n| Pelvic pain, +hCG, LMP 7 wks | 골반 통증, 임신 반응 양성 | pelvic US (TA/TV), early OB |\n| RLE swelling, r/o DVT | 우하지 부종, 심부정맥혈전 배제 | venous duplex, lower extremity |\n| Carotid bruit | 경동맥 잡음(청진) | carotid duplex |\n| s/p renal Tx | 신장 이식 후 | transplant kidney US with Doppler |\n\n## 4. 우선순위·준비·비교\n- 우선순위: routine(일반 일정) → ASAP → STAT(즉시). STAT은 \"가장 먼저\"라는 운영 신호이지 진단적 의미가 없다.\n- 준비 용어: NPO(복부 검사 전 금식 — 담낭을 팽창시키고 장 가스를 줄이려는 목적, 시간은 기관 프로토콜), full bladder(경복부 골반 검사), void(배뇨), portable/bedside(이동식 검사).\n- 비교: \"Comparison: CT abdomen dated 03/02\" — 이전 검사가 있으면 워크시트와 보고서에 비교 대상을 적는다. 상세는 \"초음파 보고서 언어\" 주제.\n- 코드: ICD-10-CM은 진단·사유, CPT(AMA 관리)는 시행한 검사. indication이 검사의 의학적 필요성(medical necessity)을 뒷받침한다. 소노그래퍼는 코딩을 하지 않지만 limited와 complete처럼 시행 범위가 의뢰와 어긋나면 확인을 요청한다.\n\n## 5. 한국어 화자의 함정\n- **s/p를 suspected로 읽기**: s/p는 \"이미 지나간 일 이후\"다. s/p cholecystectomy 환자에게서 담낭을 찾으면 시간을 낭비하고 기록도 틀린다.\n- **r/o를 진단으로 읽기**: \"r/o appendicitis\"는 충수염이 있다는 뜻이 아니다. 아직 가설이다. 환자에게 \"You have appendicitis\"처럼 옮기면 범위를 벗어난 결과 전달이 된다.\n- **h/o와 c/o 혼동**: h/o는 과거, c/o는 지금. \"h/o RUQ pain\"이면 현재 통증이 없을 수 있다.\n- **x의 뜻**: \"pain x 3 days\"의 x는 곱하기가 아니라 기간(for). 측정값 \"3.2 x 2.1 cm\"의 x(by)와 구분.\n- **다의 약어**: Tx, Sx, PE, MS처럼 뜻이 여러 개면 검사 종류와 주변 단어로 고르고, 그래도 애매하면 물어본다. 상세는 \"약어 체계와 금지 약어\" 주제.\n- **금지 약어**: The Joint Commission의 Do Not Use 목록(예: U, IU, Q.D., Q.O.D., 후행 0, 앞 0 생략, MS)은 처방·투약 기록의 오류 위험 때문에 정해졌다. 의뢰서에서 qd를 보면 \"daily\"로 읽되 직접 쓰지 않는다.\n- **대소문자·기호**: \"+hCG\"(양성), \"neg\"(음성), \"↑LFTs\"(상승) 같은 기호도 약어다. 화살표 방향을 반대로 읽는 실수가 잦다.\n\n## 6. 초음파 현장 연결\n- 소노그래퍼 워크시트 첫 줄은 의뢰서를 정리한 것이다: \"Indication: RUQ pain x 2 days, r/o cholecystitis. Prep: NPO since 2200. Prior: none.\"\n- 판독 보고서의 Clinical indication 칸도 같은 약어를 풀어 쓴다: \"Clinical history: Right upper quadrant pain. Evaluate for cholecystitis.\"\n- 의뢰서와 환자 말이 다르면(예: 의뢰는 left, 환자는 right 통증) 검사 전에 의뢰 의료진에게 확인하는 것이 일반적 관행이다. 기관마다 절차가 다를 수 있다.\n\n## 7. 분해 연습\n~~~text\n58 y/o M c/o RUQ pain x 3 days, h/o cholelithiasis, s/p appendectomy.\nElevated LFTs. R/O choledocholithiasis. NPO since midnight. STAT.\n\n58 y/o M        = 58세 남성\nc/o RUQ pain    = 현재 우상복부 통증 호소 (x 3 days = 3일째)\nh/o cholelithiasis = 담석증 과거력: chol/e(담즙) + lith(돌) + -iasis(상태)\ns/p appendectomy   = 충수절제술 후: append/o(충수) + -ectomy(절제)\nElevated LFTs   = 간 기능 검사 상승\nR/O choledocholithiasis = 총담관결석 배제: choledoch/o(총담관) + lith + -iasis\nNPO since midnight = 자정부터 금식\nSTAT            = 즉시 시행\n~~~\n\n> 메타인지 포인트: 약어를 \"풀어 쓸 수 있다\"와 \"시간 축(h/o·s/p·c/o·r/o)과 검사 의도를 읽을 수 있다\"는 다른 능력이다. 의뢰서 한 줄을 보고 30초 안에 ① 과거 ② 현재 ③ 확인 대상 ④ 준비를 말로 나눠 보면 진짜 이해를 점검할 수 있다.",
 "sum": "검사 의뢰서는 exam·indication·ordering provider·priority로 이루어지며, 소노그래퍼는 r/o(배제할 가설), h/o(과거력), s/p(수술·사건 후), c/o(현재 호소)를 시간 축으로 읽어 프로토콜과 준비(NPO, full bladder)를 정한다. Tx·Sx·PE 같은 다의 약어는 문맥으로 고르고 애매하면 확인하며, ICD-10-CM(사유)과 CPT(시행 검사)의 관계도 용어 수준으로 이해한다.",
 "terms": [
  {
   "t": "r/o",
   "parts": "rule out (배제하다) 의 약기",
   "ko": "배제 대상 — 검사로 확인·배제하려는 가설",
   "pron": "ROOL-owt"
  },
  {
   "t": "h/o",
   "parts": "history of (~의 과거력) 의 약기",
   "ko": "과거력 — 예전에 있었던 질환·사건",
   "pron": "HIS-tuh-ree uv"
  },
  {
   "t": "s/p",
   "parts": "status post (~후 상태) 의 약기",
   "ko": "~를 받은 후 — 과거 수술·시술·사건 이후의 현재 상태",
   "pron": "STAT-us POHST"
  },
  {
   "t": "c/o",
   "parts": "complains of (~를 호소하다) 의 약기",
   "ko": "현재 호소 증상",
   "pron": "kum-PLAYNZ uv"
  },
  {
   "t": "w/o",
   "parts": "without (~없이) 의 약기",
   "ko": "~없이(동반하지 않음). w/ 는 with",
   "pron": "with-OWT"
  },
  {
   "t": "Hx",
   "parts": "history (병력) 의 x 계열 약기",
   "ko": "병력. PMH = past medical history, FHx = family history",
   "pron": "HIS-tuh-ree"
  },
  {
   "t": "NPO",
   "parts": "nil per os (라틴어: 입으로 아무것도)",
   "ko": "금식 — 먹지도 마시지도 않음",
   "pron": "en-pee-OH"
  },
  {
   "t": "STAT",
   "parts": "statim (라틴어: 즉시)",
   "ko": "즉시 — 최우선 시행 지시",
   "pron": "STAT"
  },
  {
   "t": "PRN",
   "parts": "pro re nata (라틴어: 필요에 따라)",
   "ko": "필요할 때(주로 투약 지시)",
   "pron": "pee-ar-EN"
  },
  {
   "t": "LMP",
   "parts": "last menstrual period",
   "ko": "마지막 월경 시작일 — 산부인과 의뢰서 필수 정보",
   "pron": "el-em-PEE"
  },
  {
   "t": "indication",
   "parts": "in- (안으로) + dic (말하다) + -ation (명사) — 라틴 indicare(가리키다)",
   "ko": "검사 사유(reason for exam) — 검사를 하는 이유",
   "pron": "in-dih-KAY-shun"
  },
  {
   "t": "requisition",
   "parts": "분해 불가 — 라틴 requirere(요구하다)에서 온 일반 영어",
   "ko": "검사 의뢰서·요청서(order와 거의 같은 뜻)",
   "pron": "rek-wih-ZISH-un"
  },
  {
   "t": "ICD-10-CM",
   "parts": "International Classification of Diseases, 10th Revision, Clinical Modification",
   "ko": "미국에서 쓰는 진단·사유 코드 체계",
   "pron": "eye-see-dee TEN see-EM"
  },
  {
   "t": "CPT",
   "parts": "Current Procedural Terminology",
   "ko": "시술·검사 코드 체계(미국의사협회 AMA 관리)",
   "pron": "see-pee-TEE"
  }
 ],
 "parts": [
  {
   "p": "chol/e",
   "k": "cf",
   "ko": "담즙",
   "ex": "cholelithiasis"
  },
  {
   "p": "cholecyst/o",
   "k": "cf",
   "ko": "담낭",
   "ex": "cholecystitis"
  },
  {
   "p": "choledoch/o",
   "k": "cf",
   "ko": "총담관",
   "ex": "choledocholithiasis"
  },
  {
   "p": "lith/o",
   "k": "cf",
   "ko": "돌",
   "ex": "nephrolithiasis"
  },
  {
   "p": "-iasis",
   "k": "suffix",
   "ko": "상태·질환",
   "ex": "cholelithiasis"
  },
  {
   "p": "-ectomy",
   "k": "suffix",
   "ko": "절제",
   "ex": "appendectomy"
  },
  {
   "p": "-itis",
   "k": "suffix",
   "ko": "염증",
   "ex": "cholecystitis"
  }
 ],
 "essay": {
  "q": "다음 의뢰서 한 줄을 분해·해석하고, 소노그래퍼가 검사 전에 확인할 것을 약어 체계와 함께 설명하라: \"62 y/o M c/o RLE swelling x 2 days, h/o DVT, s/p R TKA. R/O DVT. STAT.\"",
  "intro": "이 의뢰서는 62세 남성이 이틀째 우하지 부종(c/o RLE swelling x 2 days)을 호소하고, 심부정맥혈전(DVT) 과거력(h/o)과 우측 슬관절 전치환술 후(s/p R TKA) 상태에서 DVT를 배제(r/o)하려고 즉시(STAT) 의뢰한 것이다.",
  "body": [
   "시간 축으로 나누면 h/o DVT와 s/p R TKA는 과거, c/o RLE swelling은 현재, R/O DVT는 검사로 확인할 가설이다. r/o는 진단이 아니므로 환자에게 결과처럼 말하지 않는다.",
   "검사 이름은 하지 정맥 이중검사(venous duplex, lower extremity)이며 우측(R, RLE)이라는 laterality를 환자 말과 대조해 확인한다. TKA = total knee arthroplasty(arthr/o 관절 + -plasty 성형)로, 수술 부위 드레싱 때문에 접근 창이 제한될 수 있다.",
   "h/o DVT가 있으므로 비교할 이전 정맥 검사(prior study)를 찾아 워크시트에 적는다. 이전 혈전의 흔적과 새 소견을 구분하는 데 필요하다.",
   "STAT은 우선순위 신호다. 일정을 앞당기되, 진단적 의미를 담지 않는다. 금식(NPO) 같은 준비는 이 검사에서는 보통 필요 없지만 기관 프로토콜을 따른다."
  ],
  "concl": "의뢰서 약어를 과거·현재·가설·준비로 나눠 읽으면 프로토콜, 좌우 확인, 비교 검사, 우선순위가 한 번에 정리된다.",
  "kw": [
   "r/o",
   "h/o",
   "s/p",
   "c/o",
   "STAT",
   "DVT",
   "venous duplex",
   "laterality"
  ]
 },
 "rel": [
  "wp-abbreviations",
  "us-report",
  "us-patient-communication"
 ]
},
{
 "id": "us-patient-communication",
 "s": "us",
 "area": "보고서·임상 소통",
 "title": "환자 소통: 의학어를 쉬운 말로, 검사 안내",
 "kw": [
  "lay terms",
  "two identifiers",
  "scope of practice",
  "deep breath",
  "left side",
  "consent",
  "HIPAA",
  "teach-back"
 ],
 "cues": [
  [
   "검사 중 환자가 \"Is it cancer? Does it look bad?\"라고 묻는다. 소노그래퍼의 역할 범위 안에서 할 수 있는 영어 대답을 만들고, 피해야 할 말 두 가지를 들라.",
   "예: \"I understand you are worried. I am not able to give results, but the radiologist will review all of the images today and send a report to your doctor, who will go over it with you.\" 피할 말: ① \"It looks fine / Don't worry\" — 안심시키는 말도 결과 전달이다 ② \"It is probably just a cyst\" — 소노그래퍼의 소견은 판독의(radiologist)용이지 환자용 진단이 아니다. SDMS 업무 범위는 진단·예후 질문을 의사에게 돌리라고 한다. 기관마다 정책이 다를 수 있다."
  ],
  [
   "\"Are you John Smith?\"와 \"Can you tell me your full name and date of birth?\" 중 어느 질문이 신원 확인에 맞는가? 이유와 함께, 식별자로 쓰면 안 되는 것을 말하라.",
   "두 번째. 열린 질문(open-ended)이라 환자가 직접 정보를 말하게 하므로, 잘 듣지 못하거나 긴장한 환자가 \"yes\"라고 답해 버리는 오류를 막는다. The Joint Commission NPSG.01.01.01은 최소 두 개의 patient identifiers(예: name, date of birth, 배정 ID 번호)를 쓰라고 하며, 병실 번호나 물리적 위치(room number, location)는 식별자로 쓰지 않는다고 명시한다. 확인한 두 정보를 의뢰서·팔찌와 대조한다."
  ],
  [
   "hepatomegaly, cholelithiasis, hydronephrosis, ascites를 환자에게 쓸 수 있는 쉬운 영어(lay terms)로 바꿔라. 단, 이 설명을 소노그래퍼가 언제 쓰는지도 말하라.",
   "hepatomegaly → enlarged liver, cholelithiasis → gallstones, hydronephrosis → swelling of the kidney because urine is backing up, ascites → extra fluid in the belly. 소노그래퍼는 이런 말로 검사 결과를 알리지 않는다. 대신 검사 목적을 설명할 때(\"Your doctor wants us to look at your gallbladder for gallstones\") 또는 환자가 의뢰서 용어를 물을 때 뜻만 풀어 준다. 결과는 의사가 전달한다."
  ],
  [
   "\"Lie on your stomach\"와 \"Roll onto your left side\"는 각각 어떤 체위 용어에 해당하나? 한국어 화자가 체위 안내에서 자주 틀리는 점을 말하라.",
   "\"Lie on your stomach\" = prone(엎드림), \"Roll onto your left side\" = left lateral decubitus(LLD, 좌측와위). \"Lie on your back\" = supine(바로 누움). 함정: ① \"lie on your left\"만 말하면 방향이 모호하니 \"roll onto your left side, facing me/away from me\"처럼 몸 전체와 방향을 말한다 ② \"stomach\"을 장기 위로만 생각해 prone 지시를 이상하게 여기는 것 — 일상 영어에서 stomach는 배 앞면 전체 ③ \"turn\"보다 \"roll\"이 누운 자세 전환에 자연스럽다."
  ],
  [
   "환자가 \"My stomach hurts on the right side under my ribs, and I threw up twice.\"라고 말한다. 이 말을 워크시트용 의학 용어로 바꿔라.",
   "\"Patient reports RUQ pain (right upper quadrant) and emesis x 2\" 또는 \"c/o RUQ pain with vomiting x 2\". stomach(환자 말) → 위치를 정확히 해 RUQ(우상복부, right hypochondriac region 쪽), threw up → emesis/vomiting(-emesis 구토). 환자가 말한 \"stomach\"을 그대로 gastric으로 옮기면 틀린다 — 환자는 배 전체를 stomach이라 부르는 경우가 많다. 소노그래퍼는 위치를 손으로 가리켜 달라고 확인한다(\"Can you point to where it hurts the most?\")."
  ],
  [
   "대기실 옆 복도에서 동료와 방금 검사한 환자의 이름과 소견을 이야기했다. HIPAA의 minimum necessary 원칙과 treatment 예외를 구분해 이 행동을 평가하라.",
   "HIPAA Privacy Rule의 minimum necessary는 PHI(protected health information)를 목적에 필요한 최소한만 쓰고 알리라는 원칙이다. 진료(treatment)를 위해 의료 제공자에게 알리는 경우는 이 원칙의 예외이므로, 판독의에게 소견을 전달하는 것 자체는 문제가 아니다. 그러나 복도처럼 다른 사람이 듣는 곳에서 불필요하게 말하는 것은 합리적 보호조치(reasonable safeguards)를 소홀히 한 것이다. 사적인 공간에서 목소리를 낮추고, 진료에 필요한 사람에게만 말하는 것이 맞다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 소노그래퍼의 환자 소통은 세 층이다: ① 신원과 검사 확인 ② 준비·체위·호흡 안내 ③ 결과 질문에 대한 범위 안 대응.\n- 의학어 ↔ 쉬운 말(lay terms) 변환은 **양방향**이다. 의뢰서 용어를 환자 말로 풀어 주는 것뿐 아니라, 환자 말(\"my stomach\", \"threw up\")을 워크시트 용어(RUQ pain, emesis)로 바꾸는 것도 같은 기술이다.\n- 기본 원칙: 짧은 문장, 한 번에 지시 하나, 행동 동사로 시작(Take, Roll, Lift, Hold), 끝나면 고맙다고 말하기. 이해 확인은 teach-back(환자가 자기 말로 다시 말해 보게 하기)으로.\n\n## 2. 의학어 → 쉬운 말 표\n| 의학어 | 쉬운 영어 | 한국어 뜻 |\n|---|---|---|\n| hepatomegaly | enlarged liver | 간비대 |\n| cholelithiasis | gallstones | 담석증 |\n| renal calculus | kidney stone | 신장결석 |\n| hydronephrosis | swelling of the kidney from urine backup | 수신증 |\n| ascites | extra fluid in the belly | 복수 |\n| deep vein thrombosis | blood clot in a deep vein (usually the leg) | 심부정맥혈전 |\n| edema | swelling | 부종 |\n| abdomen | belly (어린이에게 tummy) | 복부 |\n| void | empty your bladder, pee | 배뇨 |\n| NPO | nothing to eat or drink | 금식 |\n| emesis | vomiting, throwing up | 구토 |\n| dyspnea | shortness of breath | 호흡곤란 |\n| syncope | fainting, passing out | 실신 |\n| transvaginal exam | internal (vaginal) ultrasound | 질식 초음파 |\n- 표의 오른쪽 말은 **검사 목적 설명이나 용어 질문에 답할 때** 쓴다. 결과를 알리는 데 쓰는 말이 아니다.\n\n## 3. 신원 확인과 검사 확인\n- The Joint Commission NPSG.01.01.01: 시술·검사 전에 최소 두 개의 patient identifiers(예: 이름, 생년월일, 배정 ID 번호)를 쓴다. 병실 번호나 위치는 식별자가 아니다.\n- 열린 질문으로 묻는다: \"Can you tell me your full name and date of birth?\" — \"Are you Mrs. Lee?\"처럼 예/아니오로 답하는 질문은 피한다.\n- 이어서 검사와 좌우를 확인한다: \"Your doctor ordered an ultrasound of your right leg. Is that the side that is bothering you?\" 준비 확인: \"When did you last eat or drink?\"\n- 영어가 편하지 않은 환자에게는 기관의 의료 통역 서비스(medical interpreter)를 쓰는 것이 일반적이다. 가족 통역은 정확성과 프라이버시 문제가 있어 기관 정책을 따른다.\n\n## 4. 검사 중 안내 표현\n| 상황 | 영어 표현 | 의도 |\n|---|---|---|\n| 호흡 정지 | Take a deep breath in and hold it. … You can breathe normally. | 간·담낭을 늑골 아래로 내리기 |\n| 바로 누움 | Please lie on your back. | supine |\n| 엎드림 | Please lie on your stomach. | prone |\n| 좌측와위 | Roll onto your left side, facing me. | left lateral decubitus |\n| 팔 올리기 | Please raise your right arm above your head. | 늑간 창 넓히기 |\n| 압박 | I am going to press a little firmly. Tell me if it is too uncomfortable. | 압박 예고·통증 확인 |\n| 젤 | The gel may feel a little cool. | 감각 예고 |\n| 배뇨 | Please empty your bladder, then come back. | void |\n| 질식 검사 | This part uses a thin internal probe with a cover. Is it okay to continue? | 설명·동의 |\n- 질식(endovaginal) 검사는 목적과 방법을 설명하고 동의를 받는다. 보호자(chaperone) 동석, 환자 스스로 탐촉자를 넣게 할지 등은 기관 정책을 따른다.\n\n## 5. 말하지 않는 범위 (scope of practice)\n- SDMS의 업무 범위 문서: 소노그래퍼의 보고서(sonographer's report)는 판독의용이며 법적 진단이 아니다. 진단·치료·예후 질문은 적절한 의사에게 돌린다.\n- 쓸 수 있는 말: \"I am not able to give results.\" \"The radiologist will review your images and send a report to your doctor.\" \"Your doctor will go over the results with you.\"\n- 피할 말: \"Everything looks normal.\" \"Don't worry.\" \"That's just a cyst.\" 표정, 한숨, 화면을 오래 들여다보는 행동도 메시지가 된다.\n- 응급 소견을 발견하면 환자에게 알리는 대신 기관 절차에 따라 판독의에게 바로 보고한다. 구체적 절차는 기관마다 다르다.\n\n## 6. 동의와 프라이버시\n- consent: 일상 검사는 구두 동의가 흔하고, 침습 시술(초음파 유도 생검 등)은 서면 informed consent(위험·이익·대안 설명 후 동의)를 의사가 받는 구조가 일반적이다. 기관마다 다르다.\n- HIPAA Privacy Rule: PHI(이름, 생년월일, 검사 결과 등 개인을 식별할 수 있는 건강 정보)는 목적에 필요한 최소한만(minimum necessary). 진료 목적으로 의료 제공자에게 알리는 것은 예외. 복도·엘리베이터 대화, 화면 방치에 주의.\n- 동반자가 있으면 묻는다: \"Is it okay if your friend stays in the room during the exam?\"\n\n## 7. 한국어 화자의 함정\n- **stomach의 범위**: 환자의 \"stomach\"은 대개 배 전체다. gastric으로 옮기지 말고 위치를 가리켜 달라고 한다.\n- **명령형의 어감**: \"Lie down.\"만 쓰면 딱딱하다. \"Please lie on your back for me.\" \"Could you roll onto your left side?\"처럼 please·for me·could you를 붙인다.\n- **호흡 지시의 순서**: \"hold your breath\"보다 먼저 \"take a deep breath in\"을 말해야 들숨 상태에서 멈춘다. 끝나면 반드시 \"You can breathe normally\"로 풀어 준다.\n- **임신 질문**: \"Are you pregnant?\"보다 \"Is there any chance you could be pregnant?\"가 정확하고 부드럽다.\n- **과잉 단순화**: hydronephrosis를 \"kidney problem\"이라고만 하면 정보가 사라진다. 짧더라도 무엇이 어떻게(swelling, urine backup)를 담는다.\n- **결과 암시**: 한국식으로 \"괜찮을 거예요\"라고 위로하는 습관은 영어 현장에서는 결과 전달로 받아들여질 수 있다.\n\n## 8. 대화 예시\n~~~dialog\nSonographer: Hi, I am Alex, and I will be doing your ultrasound today. Can you tell me your full name and date of birth?\n→ 안녕하세요, 오늘 초음파를 맡은 알렉스입니다. 성함과 생년월일을 말씀해 주시겠어요?\nPatient: Maria Lopez, June fourth, 1978.\n→ 마리아 로페즈, 1978년 6월 4일이요.\nSonographer: Thank you. Your doctor ordered an ultrasound of your gallbladder. When did you last eat or drink?\n→ 감사합니다. 담낭 초음파가 의뢰됐어요. 마지막으로 드시거나 마신 게 언제인가요?\nPatient: Nothing since last night.\n→ 어젯밤부터 아무것도 안 먹었어요.\nSonographer: Great. Please lie on your back. The gel may feel a little cool.\n→ 좋습니다. 바로 누워 주세요. 젤이 조금 차가울 수 있어요.\nSonographer: Now take a deep breath in and hold it. … Okay, you can breathe normally.\n→ 이제 숨을 깊이 들이쉬고 참으세요. … 네, 편하게 숨 쉬세요.\nPatient: Is it gallstones? Does it look bad?\n→ 담석인가요? 안 좋아 보여요?\nSonographer: I am not able to give results, but the radiologist will review your images today and send a report to your doctor.\n→ 제가 결과를 말씀드릴 수는 없지만, 영상의학과 의사가 오늘 영상을 보고 담당 의사에게 보고서를 보낼 거예요.\n~~~\n\n> 메타인지 포인트: 표현을 \"알아듣는다\"와 \"검사 중에 바로 말한다\"는 다르다. 대화의 소노그래퍼 대사를 가리고 상황만 보고 영어로 말해 본 뒤, 결과 질문에 대한 대답에 안심시키는 말이 섞이지 않았는지 점검하라.",
 "sum": "환자 소통은 두 개 이상의 식별자로 신원 확인(병실 번호 제외) → 쉬운 영어로 준비·체위·호흡 안내(supine, prone, left lateral decubitus, deep breath) → 결과 질문에는 scope of practice 안에서 판독의와 담당 의사에게 돌리는 순서로 이루어진다. 의학어와 lay terms를 양방향으로 바꾸되 결과 전달에는 쓰지 않고, HIPAA의 minimum necessary와 동의 절차를 지킨다.",
 "terms": [
  {
   "t": "lay term",
   "parts": "분해 불가 — lay(비전문가의) + term(용어)",
   "ko": "일반인용 쉬운 말(예: gallstones)",
   "pron": "LAY turm"
  },
  {
   "t": "patient identifier",
   "parts": "분해 불가 — 일반 영어 조합",
   "ko": "환자 식별자(이름, 생년월일, 배정 ID 등). 병실 번호는 아님",
   "pron": "PAY-shunt eye-DEN-tih-fy-er"
  },
  {
   "t": "scope of practice",
   "parts": "분해 불가 — 일반 영어 조합",
   "ko": "업무 범위 — 직종이 할 수 있는 일의 경계",
   "pron": "SKOHP uv PRAK-tis"
  },
  {
   "t": "informed consent",
   "parts": "분해 불가 — informed(설명을 들은) + consent(동의)",
   "ko": "설명 후 동의 — 위험·이익·대안을 듣고 하는 동의",
   "pron": "in-FORMD kun-SENT"
  },
  {
   "t": "supine",
   "parts": "분해 불가 — 라틴 supinus(뒤로 젖힌)",
   "ko": "바로 누운 자세(등을 대고)",
   "pron": "soo-PYNE"
  },
  {
   "t": "prone",
   "parts": "분해 불가 — 라틴 pronus(앞으로 기운)",
   "ko": "엎드린 자세(배를 대고)",
   "pron": "PROHN"
  },
  {
   "t": "left lateral decubitus",
   "parts": "later/o (옆) + -al (형용사) + decubitus (라틴: 누움)",
   "ko": "좌측와위 — 왼쪽 옆으로 누운 자세(LLD)",
   "pron": "LEFT LAT-er-ul dih-KYOO-bih-tus"
  },
  {
   "t": "void",
   "parts": "분해 불가 — 일반 영어(비우다)",
   "ko": "배뇨하다 — 방광을 비우다",
   "pron": "VOYD"
  },
  {
   "t": "emesis",
   "parts": "emes (구토) + -is (명사) — 그리스어 emein(토하다)",
   "ko": "구토. 접미사로는 hematemesis(토혈)",
   "pron": "EM-uh-sis"
  },
  {
   "t": "chaperone",
   "parts": "분해 불가 — 프랑스어 chaperon(보호자)",
   "ko": "검사 동석자 — 민감 부위 검사 때 함께 있는 직원",
   "pron": "SHAP-uh-rohn"
  },
  {
   "t": "teach-back",
   "parts": "분해 불가 — 현대 영어 조합",
   "ko": "이해 확인법 — 환자가 설명을 자기 말로 다시 말하게 함",
   "pron": "TEECH-bak"
  },
  {
   "t": "protected health information",
   "parts": "분해 불가 — HIPAA 용어(PHI)",
   "ko": "보호 대상 건강 정보 — 개인 식별 가능한 건강 정보",
   "pron": "pruh-TEK-tid HELTH in-fer-MAY-shun"
  },
  {
   "t": "medical interpreter",
   "parts": "분해 불가 — 일반 영어 조합",
   "ko": "의료 통역사",
   "pron": "MED-ih-kul in-TUR-prih-ter"
  }
 ],
 "parts": [
  {
   "p": "dys-",
   "k": "prefix",
   "ko": "어려움·이상",
   "ex": "dyspnea"
  },
  {
   "p": "-pnea",
   "k": "suffix",
   "ko": "호흡",
   "ex": "dyspnea"
  },
  {
   "p": "-emesis",
   "k": "suffix",
   "ko": "구토",
   "ex": "hematemesis"
  },
  {
   "p": "hemat/o",
   "k": "cf",
   "ko": "혈액",
   "ex": "hematuria"
  },
  {
   "p": "-uria",
   "k": "suffix",
   "ko": "소변(의 상태)",
   "ex": "hematuria"
  },
  {
   "p": "later/o",
   "k": "cf",
   "ko": "옆",
   "ex": "lateral decubitus"
  }
 ],
 "essay": {
  "q": "소노그래퍼가 복부(담낭) 초음파 검사의 시작부터 끝까지 환자와 나누는 소통을 단계별로 설명하고, 각 단계에서 의학어를 쉬운 말로 바꾸는 원칙과 말하지 않는 범위를 서술하라.",
  "intro": "소노그래퍼의 환자 소통은 신원·검사 확인, 준비·체위·호흡 안내, 결과 질문 대응의 세 단계로 나뉘며, 각 단계에서 의학어를 lay terms로 바꾸되 결과를 전달하지 않는 scope of practice를 지킨다.",
  "body": [
   "시작 단계에서는 열린 질문으로 two identifiers(full name, date of birth)를 확인하고 의뢰서와 대조한다. 병실 번호는 식별자가 아니다. 이어 검사 부위와 준비를 확인한다: \"When did you last eat or drink?\"(NPO 확인).",
   "검사 중에는 한 번에 지시 하나씩 행동 동사로 안내한다: \"Please lie on your back\"(supine), \"Roll onto your left side\"(left lateral decubitus), \"Take a deep breath in and hold it\". 압박·젤 같은 감각은 미리 알린다.",
   "의학어 변환은 검사 목적 설명에 쓴다. cholelithiasis는 gallstones, hepatomegaly는 enlarged liver로 풀되, 이를 결과처럼 말하지 않는다. 환자 말 \"stomach pain\"은 위치를 확인해 RUQ pain으로 기록한다.",
   "결과 질문에는 \"I am not able to give results; the radiologist will send a report to your doctor\"처럼 답한다. \"Everything looks fine\" 같은 안심 표현도 결과 전달이 될 수 있어 피한다.",
   "전 과정에서 HIPAA의 minimum necessary를 지키고, 동반자 동석 여부를 묻고, 필요하면 의료 통역을 쓴다."
  ],
  "concl": "단계마다 무엇을 쉬운 말로 바꾸고 무엇을 말하지 않는지를 구분하는 것이 환자 소통의 핵심이다.",
  "kw": [
   "two identifiers",
   "date of birth",
   "NPO",
   "deep breath",
   "left side",
   "gallstones",
   "scope of practice",
   "radiologist",
   "HIPAA"
  ]
 },
 "rel": [
  "us-orders-abbrev",
  "us-professional",
  "wp-planes-positions"
 ]
},
{
 "id": "us-professional",
 "s": "us",
 "area": "보고서·임상 소통",
 "title": "직업 용어: 자격·인증·안전·윤리",
 "kw": [
  "ARDMS",
  "SPI",
  "RDMS",
  "CAAHEP",
  "ALARA",
  "thermal index",
  "high-level disinfection",
  "HIPAA"
 ],
 "cues": [
  [
   "\"ARDMS certification\"과 \"CAAHEP accreditation\"은 둘 다 \"인증\"으로 번역되곤 한다. 누가 받는 것인지로 구분하고, 오스틴의 초음파 지망생에게 각각이 왜 중요한지 말하라.",
   "certification(자격, credential)은 **사람**이 시험을 통과해 받는 것 — 예: ARDMS의 RDMS, RDCS, RVT. accreditation(인증)은 **교육 프로그램이나 기관**이 기준을 충족해 받는 것 — 예: CAAHEP가 JRC-DMS(Joint Review Committee on Education in Diagnostic Medical Sonography)의 평가를 거쳐 초음파 교육 프로그램을 인증. ACC 초음파 프로그램은 CAAHEP 인증 프로그램이고, 졸업 후 ARDMS 같은 기관의 자격 시험으로 개인 자격을 딴다. 면허(licensure)는 주 정부가 주는 것으로 또 다른 층이다."
  ],
  [
   "thermal index(TI)와 mechanical index(MI)는 둘 다 화면에 뜨는 안전 지표다. 각각 어떤 생물학적 효과와 관련되는지, TI의 하위 종류는 무엇인지 구분하라.",
   "TI = 조직 가열(thermal effect)의 상대적 가능성 지표. 하위 종류: TIS(soft tissue, 연조직), TIB(bone near the focus, 초점 근처 뼈), TIC(cranial bone, 표면 근처 두개골). MI = 비열적 효과(nonthermal), 특히 기포 진동·공동현상(cavitation) 관련 지표 — AIUM 정의로는 감쇠 보정한 최대 음압(peak rarefactional pressure)을 중심 주파수의 제곱근으로 나눈 값. ALARA 원칙(AIUM)은 두 지표를 모두 모니터링하고 출력·정지 시간·총 검사 시간을 필요한 만큼만 쓰라고 한다."
  ],
  [
   "검사 후 \"Endocavitary transducer was used with a probe cover; the cover was intact.\"라고 기록됐다. 그래도 high-level disinfection이 필요한 이유를 Spaulding 분류 용어로 설명하라.",
   "Spaulding 분류에서 점막에 닿는 기구는 semicritical로, high-level disinfection(HLD)이 필요하다. 체강 내 탐촉자(endovaginal, endorectal, TEE)가 여기에 속한다. AIUM 2025 개정 지침은 커버(probe cover)가 장벽일 뿐 HLD를 대신하지 못하며, 커버가 멀쩡해 보여도 환자 사이에 HLD를 하라고 한다(커버에 보이지 않는 구멍이 생길 수 있음). 비교: 온전한 피부에만 닿는 외부 탐촉자는 noncritical → low-level disinfection(LLD), 피부·점막을 뚫는 기구는 critical → sterilization."
  ],
  [
   "\"HIPPA violation\"이라고 쓴 문장의 철자 오류를 고치고, 약어를 풀어 써라. 이 법에서 나온 PHI와 minimum necessary도 설명하라.",
   "정답 철자는 HIPAA — Health Insurance Portability and Accountability Act(P는 하나, A가 둘; Privacy의 P가 아니다). PHI = protected health information: 의료기관 등(covered entity)이 가진, 개인을 식별할 수 있는 건강·진료·지불 정보(전자, 종이, 구두 모두). minimum necessary = PHI를 목적에 필요한 최소한만 쓰고 공개하라는 원칙(HHS Privacy Rule 요약). 진료 목적으로 의료 제공자에게 알리는 경우는 예외다."
  ],
  [
   "RDMS, RDCS, RVT, RCS, RVS를 풀어 쓰고, 각각을 주는 기관과 SPI 시험의 관계를 말하라.",
   "ARDMS(American Registry for Diagnostic Medical Sonography) 자격: RDMS = Registered Diagnostic Medical Sonographer(복부·유방·태아심장·산부인과·소아 전문 시험 중 선택), RDCS = Registered Diagnostic Cardiac Sonographer, RVT = Registered Vascular Technologist. CCI(Cardiovascular Credentialing International) 자격: RCS = Registered Cardiac Sonographer, RVS = Registered Vascular Specialist. SPI(Sonography Principles and Instrumentation)는 ARDMS 시험으로, 모든 ARDMS 자격(RDMS, RDCS, RVT, RMSKS)에 필요하며 전문 시험과 5년 이내에 함께 통과해야 한다."
  ],
  [
   "CDC 문장 \"Standard Precautions apply to all patients, regardless of suspected or confirmed infection status.\"를 해석하고, Transmission-Based Precautions 세 종류와 구분하라.",
   "해석: 표준주의는 감염이 의심되거나 확진됐는지와 상관없이 **모든 환자**에게 적용한다. 요소: hand hygiene, PPE(장갑·가운·마스크·보안경), respiratory hygiene/cough etiquette, safe injection practices, 오염 장비의 세척·소독. Transmission-Based Precautions는 표준주의에 **추가**하는 것: Contact(접촉 — 가운·장갑), Droplet(비말 — 마스크), Airborne(공기 — 음압격리실 AIIR, 마스크 또는 respirator; 예: measles, varicella, tuberculosis). 표준주의는 기본값, 전파경로별 주의는 덧붙임이라는 관계가 핵심."
  ]
 ],
 "notes": "## 1. 한눈에\n- 초음파 직업 세계의 용어는 네 덩어리다: ① 사람과 역할 ② 자격(credential)과 인증(accreditation) ③ 안전(환자: ALARA·TI·MI·감염, 작업자: WRMSD) ④ 윤리·법(scope of practice, HIPAA).\n- 공통 구조: **누가(개인/프로그램/기관) 무엇을(시험/평가/법) 근거로** 받는지로 나누면 비슷한 약어가 섞이지 않는다.\n\n## 2. 사람과 역할\n| 용어 | 뜻 | 하는 일(일반적 관행) |\n|---|---|---|\n| sonographer (diagnostic medical sonographer) | 초음파사 | 영상 획득, 기술 소견(sonographer's report, technical worksheet) 작성 |\n| radiologist | 영상의학과 의사 | 최종 판독·진단 보고서 |\n| cardiologist | 심장내과 의사 | 심장초음파 판독 |\n| radiologic technologist | 방사선사 | X-ray 등 방사선 영상 촬영 |\n| interpreting physician | 판독의 | 초음파를 판독하는 의사의 총칭 |\n- SDMS 업무 범위 문서: 소노그래퍼의 보고서는 판독의용이며 법적 진단이 아니다. 최종 판독·진단은 의사가 한다. 세부 역할은 기관마다 다를 수 있다.\n\n## 3. 자격·인증·면허\n| 구분 | 받는 주체 | 예 |\n|---|---|---|\n| certification (credential, 자격) | 개인 | ARDMS: RDMS, RDCS, RVT, RMSKS / CCI: RCS, RVS, RCCS, RPhS |\n| accreditation (인증) — 교육 | 교육 프로그램 | CAAHEP (JRC-DMS 평가) |\n| accreditation (인증) — 시설 | 검사실·기관 | IAC, ACR, AIUM 등 |\n| licensure (면허) | 개인(주 정부) | 주 법에 따라 다름 |\n- ARDMS(American Registry for Diagnostic Medical Sonography): 현재 Inteleos 산하 조직으로 운영된다. 자격: RDMS(Registered Diagnostic Medical Sonographer — 전문 시험 AB 복부, BR 유방, FE 태아심장, OB/GYN 산부인과, PS 소아), RDCS(Registered Diagnostic Cardiac Sonographer), RVT(Registered Vascular Technologist), RMSKS(Registered Musculoskeletal Sonographer). RPVI는 혈관 판독 의사용 자격이다.\n- SPI(Sonography Principles and Instrumentation): ARDMS가 시행하는 물리·장비 시험. 모든 ARDMS 자격에 필요하고, SPI와 전문 시험을 서로 5년 이내에 통과해야 한다(순서 무관). 물리 용어는 \"초음파 물리 기초 용어\" 주제.\n- CCI(Cardiovascular Credentialing International): RCS(Registered Cardiac Sonographer), RVS(Registered Vascular Specialist), RCCS(Registered Congenital Cardiac Sonographer), RPhS(Registered Phlebology Sonographer), ACS(Advanced Cardiac Sonographer) 등.\n- CAAHEP(Commission on Accreditation of Allied Health Education Programs): JRC-DMS(Joint Review Committee on Education in Diagnostic Medical Sonography)의 평가를 바탕으로 초음파 교육 프로그램을 인증한다. ACC 초음파 프로그램은 CAAHEP 인증 프로그램이다.\n\n## 4. 환자 안전: ALARA, TI, MI\n- ALARA = as low as reasonably achievable. AIUM 공식 성명(2008 승인, 2026년 8월 재승인)은 각 검사의 이익과 위험을 저울질하고, 음향 출력·탐촉자 정지 시간(dwell time)·총 검사 시간을 진단에 필요한 만큼만 쓰라고 한다. 실천: 맞는 preset, 진단 가능한 최저 출력, TI·MI 모니터링, 민감 조직(눈, 폐·장 같은 가스 구조, 태아의 석회화 구조) 주의, 불필요하게 한곳에 멈추지 않기.\n- TI(thermal index): 조직 가열의 상대적 가능성. TIS(연조직), TIB(초점 근처 뼈), TIC(표면 근처 두개골).\n- MI(mechanical index): 비열적 효과, 특히 공동현상(cavitation) 관련. AIUM 정의: 감쇠 보정한 최대 음압(peak rarefactional pressure, MPa)을 중심 주파수(MHz)의 제곱근으로 나눈 값.\n- AIUM은 표시 TI 값에 따른 최대 검사 시간 표도 따로 낸다. 수치는 실습 과정에서 AIUM 원문으로 익힌다.\n\n## 5. 감염 관리\n- Standard Precautions(CDC 2007 격리 지침): 감염 여부와 관계없이 모든 환자에게 적용. hand hygiene, PPE, respiratory hygiene/cough etiquette, safe injection practices, 장비 세척·소독.\n- Transmission-Based Precautions(표준주의에 추가): Contact, Droplet, Airborne.\n- Spaulding 분류(AIUM 2025 개정 탐촉자 세척 지침 적용):\n\n| 분류 | 닿는 곳 | 필요한 처리 | 초음파 예 |\n|---|---|---|---|\n| noncritical | 온전한 피부 | low-level disinfection (LLD) | 복부·혈관용 외부 탐촉자 |\n| semicritical | 점막 | high-level disinfection (HLD) + 가능하면 일회용 커버 | endovaginal, endorectal, TEE 탐촉자 |\n| critical | 피부·점막을 뚫음 | sterilization (멸균) | 수술 기구(탐촉자는 해당 없음) |\n- 커버는 HLD를 대신하지 않는다. 겔: 침습 시술·신생아·손상된 피부에는 멸균 일회용 겔 권장(AIUM).\n\n## 6. 작업자 안전: WRMSD\n- work-related musculoskeletal disorders(작업 관련 근골격계 질환): 반복 노출로 근육·힘줄·신경에 생기는 만성 질환. SDMS에 따르면 흔한 부위는 목·어깨·손목·손·허리이고, 위험 요인은 힘(탐촉자 압박·쥐는 힘), 반복, 어색하거나 지속된 자세(팔을 뻗음, 목 비틀기), 접촉 압력이다.\n- SDMS는 2009년 연구(Evans 등, JDMS)를 인용해 임상 소노그래퍼의 90%가 WRMSD 증상을 겪었다고 소개한다.\n- ergonomics(인체공학): ergon(일) + -nomics(법칙). 의자·검사대 높이, 모니터 위치, 케이블 지지대, 휴식.\n\n## 7. 윤리·법\n- scope of practice(업무 범위), code of ethics(윤리 강령, SDMS 발행), patient confidentiality(비밀 유지).\n- HIPAA(Health Insurance Portability and Accountability Act) Privacy Rule(HHS 요약): covered entity(의료 제공자·건강보험·청구 중개기관), PHI(전자·종이·구두 모든 형태의 개인 식별 건강 정보), minimum necessary(필요 최소한), 진료 목적 공개는 그 원칙의 예외, 부수적 공개(incidental disclosure)는 합리적 보호조치를 했으면 허용.\n\n## 8. 한국어 화자의 함정\n- **인증의 세 층**: certification(사람) / accreditation(프로그램·시설) / licensure(주 정부). 한국어로 모두 \"인증·자격\"이 되어 섞인다.\n- **RVT의 T**: Registered Vascular Technologist지만 직업은 sonographer다. technologist라는 이름 때문에 방사선사(radiologic technologist)와 혼동하지 않는다.\n- **registered**: \"Registered\"는 RN(Registered Nurse)과 무관하다. 해당 registry 시험에 통과해 등록됐다는 뜻.\n- **HIPAA 철자**: HIPPA가 아니다. P는 Portability 하나, A는 Accountability와 Act 둘.\n- **세척·소독·멸균**: cleaning(오염 제거) → disinfection(LLD·HLD) → sterilization. HLD를 \"멸균\"으로 번역하면 틀린다.\n- **TI와 MI**: TI는 열(thermal), MI는 기계적·비열적(cavitation). \"mechanical\"을 \"기계 고장 지표\"로 읽지 않는다.\n- **발음**: ALARA \"uh-LAR-uh\", HIPAA \"HIP-uh\", sonographer \"suh-NOG-ruh-fer\"(강세가 NOG). sonography도 \"suh-NOG-ruh-fee\".\n\n## 9. 약어 풀이 연습\n~~~text\nRDMS (AB, OB/GYN) + SPI\n= Registered Diagnostic Medical Sonographer, 전문 시험 Abdomen과 Obstetrics and Gynecology\n  + Sonography Principles and Instrumentation (ARDMS 공통 시험)\n\n\"Endocavitary probe: HLD per Spaulding semicritical; LLD for linear probe.\"\n= 체강 내 탐촉자는 Spaulding 분류상 semicritical이라 high-level disinfection,\n  선형 탐촉자(외부, 온전한 피부)는 noncritical이라 low-level disinfection\n\nsonographer = son/o (소리) + -grapher (기록하는 사람)\n~~~\n\n> 메타인지 포인트: 약어를 풀 수 있어도 \"누가 무엇을 근거로 받는가\"를 말하지 못하면 아직 구조를 모르는 것이다. 자격·인증·면허, LLD·HLD·멸균, TI·MI를 각각 한 줄 기준으로 구분해 말해 보고 막히는 곳을 복습하라.",
 "sum": "초음파 직업 용어는 개인이 받는 자격(ARDMS의 RDMS·RDCS·RVT·RMSKS, 모두 SPI 필요; CCI의 RCS·RVS)과 프로그램이 받는 인증(CAAHEP, JRC-DMS 평가)을 구분하는 데서 시작한다. 환자 안전은 AIUM의 ALARA 원칙과 TI(가열)·MI(공동현상) 모니터링, 감염 관리는 Standard Precautions와 Spaulding 분류(외부 탐촉자 LLD, 체강 내 탐촉자 HLD)로 정리하며, 작업자 안전(WRMSD)과 HIPAA·scope of practice가 윤리·법의 축이다.",
 "terms": [
  {
   "t": "sonographer",
   "parts": "son/o (소리) + -grapher (기록하는 사람)",
   "ko": "초음파사 — 영상을 획득하고 기술 소견을 쓰는 직종",
   "pron": "suh-NOG-ruh-fer"
  },
  {
   "t": "ARDMS",
   "parts": "American Registry for Diagnostic Medical Sonography",
   "ko": "미국 초음파 자격 등록 기관(Inteleos 산하)",
   "pron": "A-R-D-M-S"
  },
  {
   "t": "SPI",
   "parts": "Sonography Principles and Instrumentation",
   "ko": "ARDMS 공통 물리·장비 시험",
   "pron": "S-P-I"
  },
  {
   "t": "RDMS",
   "parts": "Registered Diagnostic Medical Sonographer",
   "ko": "ARDMS 일반 초음파 자격(복부·유방·산부인과 등)",
   "pron": "R-D-M-S"
  },
  {
   "t": "RDCS",
   "parts": "Registered Diagnostic Cardiac Sonographer",
   "ko": "ARDMS 심장초음파 자격",
   "pron": "R-D-C-S"
  },
  {
   "t": "RVT",
   "parts": "Registered Vascular Technologist",
   "ko": "ARDMS 혈관 초음파 자격",
   "pron": "R-V-T"
  },
  {
   "t": "CCI",
   "parts": "Cardiovascular Credentialing International",
   "ko": "심혈관 자격 기관(RCS, RVS 등)",
   "pron": "C-C-I"
  },
  {
   "t": "CAAHEP",
   "parts": "Commission on Accreditation of Allied Health Education Programs",
   "ko": "보건 교육 프로그램 인증 기관",
   "pron": "C-A-A-H-E-P"
  },
  {
   "t": "ALARA",
   "parts": "as low as reasonably achievable",
   "ko": "합리적으로 가능한 한 낮게 — 출력·노출 시간 최소화 원칙",
   "pron": "uh-LAR-uh"
  },
  {
   "t": "thermal index",
   "parts": "therm/o (열) + -al (형용사) + index (지표)",
   "ko": "열 지표(TI) — 조직 가열의 상대적 가능성(TIS·TIB·TIC)",
   "pron": "THUR-mul IN-deks"
  },
  {
   "t": "mechanical index",
   "parts": "mechan (기계) + -ical (형용사) + index (지표)",
   "ko": "기계 지표(MI) — 비열적 효과·공동현상 관련",
   "pron": "muh-KAN-ih-kul IN-deks"
  },
  {
   "t": "high-level disinfection",
   "parts": "dis- (제거) + infect (감염) + -ion (명사)",
   "ko": "고수준 소독(HLD) — 체강 내 탐촉자 등 semicritical 기구 처리",
   "pron": "HY-lev-ul dis-in-FEK-shun"
  },
  {
   "t": "Standard Precautions",
   "parts": "분해 불가 — CDC 감염관리 용어",
   "ko": "표준주의 — 감염 여부와 관계없이 모든 환자에 적용",
   "pron": "STAN-derd prih-KAW-shunz"
  },
  {
   "t": "HIPAA",
   "parts": "Health Insurance Portability and Accountability Act",
   "ko": "미국 의료정보 보호법(Privacy Rule, PHI)",
   "pron": "HIP-uh"
  }
 ],
 "parts": [
  {
   "p": "son/o",
   "k": "cf",
   "ko": "소리",
   "ex": "sonographer"
  },
  {
   "p": "-graphy",
   "k": "suffix",
   "ko": "기록하는 과정",
   "ex": "sonography"
  },
  {
   "p": "therm/o",
   "k": "cf",
   "ko": "열",
   "ex": "thermal index"
  },
  {
   "p": "dis-",
   "k": "prefix",
   "ko": "제거·반대",
   "ex": "disinfection"
  },
  {
   "p": "muscul/o",
   "k": "cf",
   "ko": "근육",
   "ex": "musculoskeletal"
  },
  {
   "p": "erg/o",
   "k": "cf",
   "ko": "일·작업",
   "ex": "ergonomics"
  }
 ],
 "essay": {
  "q": "초음파 프로그램 임상 실습 첫날 오리엔테이션에서 듣게 될 직업 용어(자격·인증, 환자 안전, 감염 관리, 작업자 안전, 개인정보)를 체계화해 설명하라.",
  "intro": "초음파 직업 용어는 누가 무엇을 근거로 받는지(자격과 인증), 환자와 작업자를 어떻게 보호하는지(ALARA·감염 관리·WRMSD), 정보를 어떻게 다루는지(HIPAA)의 축으로 정리된다.",
  "body": [
   "자격과 인증: 개인은 ARDMS의 RDMS·RDCS·RVT 같은 자격을 SPI와 전문 시험으로 따고, 교육 프로그램은 JRC-DMS의 평가를 거쳐 CAAHEP 인증을 받는다. 심혈관 분야는 CCI의 RCS·RVS도 있다.",
   "환자 안전: AIUM의 ALARA 원칙에 따라 출력, dwell time, 총 검사 시간을 최소화하고 thermal index(TIS·TIB·TIC)와 mechanical index를 모니터링한다. TI는 가열, MI는 공동현상 같은 비열적 효과와 관련된다.",
   "감염 관리: Standard Precautions는 모든 환자에게 적용하고 필요하면 Contact·Droplet·Airborne 주의를 더한다. Spaulding 분류에 따라 외부 탐촉자는 low-level disinfection, 체강 내 탐촉자는 커버를 써도 high-level disinfection이 필요하다.",
   "작업자 안전: WRMSD는 힘·반복·어색한 자세로 목·어깨·손목에 생기며, ergonomics로 예방한다.",
   "개인정보와 범위: HIPAA는 PHI를 minimum necessary로 다루게 하고, scope of practice에 따라 진단·결과 전달은 판독의와 담당 의사의 몫이다."
  ],
  "concl": "각 용어를 주체·근거·목적으로 분류해 두면 실습 현장에서 처음 듣는 약어도 제자리에 꽂을 수 있다.",
  "kw": [
   "ARDMS",
   "SPI",
   "CAAHEP",
   "ALARA",
   "thermal index",
   "mechanical index",
   "high-level disinfection",
   "Standard Precautions",
   "HIPAA"
  ]
 },
 "rel": [
  "us-physics",
  "us-patient-communication",
  "wp-roadmap"
 ]
}
);
