/* 의학용어 코넬 노트 데이터 (us4) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "us-small-parts",
 "s": "us",
 "area": "복부·소부위·근골격",
 "title": "소부위 초음파: 갑상선·유방·음낭",
 "kw": [
  "isthmus",
  "TI-RADS",
  "echogenic foci",
  "BI-RADS",
  "non-parallel",
  "epididymis",
  "varicocele",
  "hilum"
 ],
 "cues": [
  [
   "갑상선 보고서의 \"taller-than-wide\"와 유방 보고서의 \"non-parallel\"은 둘 다 '세로로 선 병변'을 말하는 것처럼 보인다. 각각 어느 체계의 용어이고, 무엇을 기준으로 판단하나?",
   "taller-than-wide = ACR TI-RADS의 shape 항목(갑상선). 횡단(transverse/axial) 영상에서 빔과 평행한 높이(height)가 빔에 수직인 폭(width)보다 큰 모양. non-parallel = ACR BI-RADS 초음파 lexicon의 orientation 항목(유방). 종괴의 장축이 피부선과 평행하지 않은 것. 갑상선은 \"빔 방향 대 수직 방향의 길이 비교\", 유방은 \"피부선에 대한 장축 방향\"이 기준이고, 체계가 다르므로 서로 바꿔 쓰지 않는다. BI-RADS v2025에서 not parallel → non-parallel로 이름이 바뀌었다."
  ],
  [
   "갑상선 의뢰서에 \"palpable nodule R lobe, eval\"이라고 적혀 있다. lobe, isthmus, nodule을 풀고 소노그래퍼 worksheet에 어떤 항목(TI-RADS 범주)으로 결절을 기술하게 되는지 말하라.",
   "R lobe = right lobe(오른쪽 엽), isthmus = 양 엽을 잇는 협부, nodule = 작은 덩어리(nod- 매듭 + -ule 작은). TI-RADS 2017 백서의 다섯 범주로 기술: composition(구성: cystic, spongiform, mixed cystic and solid, solid), echogenicity(anechoic, hyper/isoechoic, hypoechoic, very hypoechoic), shape(wider-than-tall 또는 taller-than-wide), margin(smooth, ill-defined, lobulated or irregular, extrathyroidal extension), echogenic foci(none 또는 large comet-tail artifacts, macrocalcifications, peripheral/rim calcifications, punctate echogenic foci). 점수 합산과 최종 TR 범주 부여는 대개 판독의가 한다(기관마다 다름)."
  ],
  [
   "hydrocele과 varicocele은 둘 다 -cele로 끝난다. 각각 무엇이 고인 것이고, 초음파에서 어떻게 구분해 기술하나?",
   "hydrocele = hydr/o(물) + -cele(탈출·부풀음): 고환을 싸는 tunica vaginalis 두 층 사이에 액체가 고인 것 — 고환 주위 anechoic fluid. varicocele = varic/o(정맥류) + -cele: 정삭(spermatic cord)의 pampiniform plexus 정맥이 늘어난 것 — 구불구불한 관 구조이고 color Doppler에서 Valsalva 때 역류(reflux)·혈류 증가로 확인. 하나는 \"물주머니\", 하나는 \"늘어난 정맥 뭉치\". 둘 다 고환 밖(extratesticular) 소견이다."
  ],
  [
   "유방 소견을 받아 적는다: \"Right breast, 10 o'clock, 3 cm FN, oval circumscribed hypoechoic mass, parallel, no posterior features.\" 각 부분을 해석하라.",
   "Right breast 10 o'clock = 환자를 마주 보고 시계 문자판으로 본 위치(오른쪽 유방의 10시는 위·바깥쪽, upper outer). 3 cm FN = from nipple, 유두에서 3 cm. oval(타원형, shape), circumscribed(경계가 뚜렷, margin), hypoechoic(주변 지방보다 어두운, echo pattern), parallel(장축이 피부선과 평행, orientation), no posterior features(후방 증강·그림자 없음). BI-RADS lexicon 순서대로 shape → orientation → margin → echo pattern → posterior features를 채운 문장이다."
  ],
  [
   "epididymis의 복수형과 발음, 그리고 세 부분의 이름을 말하라. testis의 복수형도.",
   "epididymis(ep-ih-DID-ih-mis) → 복수 epididymides(ep-ih-DID-ih-mih-deez). 부위는 head(caput, 고환 위쪽), body, tail(cauda, 아래쪽). testis → testes(TES-teez). -is → -es 규칙이지만 epididymis는 그리스어 -is → -ides 변형이라 따로 외운다. \"epididymis\"는 epi-(위) + didym/o(쌍둥이 = 고환)로, 고환 위에 얹힌 관이라는 뜻."
  ],
  [
   "정상 림프절을 설명하는 \"reniform shape with preserved echogenic fatty hilum and thin cortex\"를 분해해 뜻을 말하라.",
   "reniform = ren/i(신장) + -form(모양): 콩팥 모양. hilum = 혈관이 드나드는 오목한 문(복수 hila), 림프절에서는 지방 때문에 echogenic(밝게) 보인다. cortex = 바깥 피질, 저에코의 얇은 띠. 즉 \"콩팥 모양, 밝은 지방성 문이 보존되고 피질이 얇다\"는 정상 림프절 묘사. 반대로 hilum이 없어지거나 cortex가 두꺼워지면 보고서에 그대로 기술하고 해석은 판독의가 한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- \"small parts\"는 고주파 선형 탐촉자(high-frequency linear transducer)로 보는 얕은 장기 묶음: **갑상선(thyroid), 유방(breast), 음낭(scrotum)**, 그리고 어디서나 나오는 **림프절(lymph node)**.\n- 갑상선·유방은 **ACR이 만든 표준 어휘집(lexicon)** 이 있다. 갑상선은 **ACR TI-RADS**(Thyroid Imaging Reporting and Data System, 2017 백서 — Tessler 등, JACR), 유방은 **ACR BI-RADS**(Breast Imaging Reporting and Data System, 초음파 lexicon은 2025년판 v2025). 이 용어는 \"비슷한 말\"로 바꾸면 안 되는 **정해진 단어 목록**이다.\n- 음낭은 lexicon이 아니라 해부 용어(testis, epididymis, tunica)와 병리 용어(-cele, torsion, microlithiasis)로 기술한다.\n- 역할 범위: 소노그래퍼는 lexicon 단어로 소견을 기록하고, TI-RADS 점수·BI-RADS 평가 범주(category) 부여와 최종 판독은 보통 의사가 한다(기관마다 다를 수 있음).\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| thyr/o, thyroid/o | 결합형 | 갑상선(방패 모양) | thyroidectomy, extrathyroidal |\n| mamm/o, mast/o | 결합형 | 유방 | mammography, mastitis |\n| orchi/o, orchid/o, test/o | 결합형 | 고환 | orchitis, orchiopexy |\n| epididym/o | 결합형 | 부고환 | epididymitis |\n| varic/o | 결합형 | 정맥류(늘어난 정맥) | varicocele |\n| hydr/o | 결합형 | 물 | hydrocele |\n| -cele | 접미사 | 탈출·부풀음·주머니 | hydrocele, varicocele |\n| lith | 어근 | 돌 | microlithiasis |\n| extra- | 접두사 | 바깥 | extrathyroidal, extratesticular |\n\n## 3. 구조 용어\n- **갑상선**: right/left lobe(엽), **isthmus**(협부, 두 엽을 잇는 좁은 다리 — th는 묵음: IS-mus), 때로 pyramidal lobe. 주변: strap muscles, common carotid artery, trachea. 결절은 **nodule**(nod- 매듭 + -ule 작은).\n- **유방**: 위치는 **시계 문자판(clock face)** 또는 사분면(quadrant)과 **유두에서의 거리(distance from nipple, FN)**, 깊이(depth). 환자를 마주 보고 읽으므로 오른쪽 유방 10시와 왼쪽 유방 2시가 둘 다 upper outer.\n- **음낭**: testis(고환, 복수 testes), tunica albuginea(고환 피막), tunica vaginalis(바깥 두 층 막 — hydrocele이 고이는 곳), mediastinum testis(고환 안의 밝은 선), **epididymis** head·body·tail, spermatic cord, pampiniform plexus.\n- **림프절**: reniform(콩팥 모양), **hilum**(문, 복수 hila — 정상은 echogenic fatty hilum), **cortex**(피질).\n\n## 4. 체계별 lexicon 용어\n### ACR TI-RADS 2017 다섯 범주 (점수는 백서 표)\n| 범주 | 기술어 (점수) |\n|---|---|\n| composition | cystic or almost completely cystic (0), spongiform (0), mixed cystic and solid (1), solid or almost completely solid (2) |\n| echogenicity | anechoic (0), hyperechoic or isoechoic (1), hypoechoic (2), very hypoechoic (3) |\n| shape | wider-than-tall (0), taller-than-wide (3) |\n| margin | smooth (0), ill-defined (0), lobulated or irregular (2), extrathyroidal extension (3) |\n| echogenic foci | none or large comet-tail artifacts (0), macrocalcifications (1), peripheral (rim) calcifications (2), punctate echogenic foci (3) |\n- 합계로 TR1(benign)~TR5(highly suspicious) 다섯 단계. echogenic foci만 \"해당하는 것 모두\" 더한다. taller-than-wide는 **횡단면**에서 본다.\n### ACR BI-RADS 초음파 lexicon (v2025) — 종괴(mass)\n| 항목 | 기술어 |\n|---|---|\n| shape | oval, lobulated, round, irregular |\n| orientation | parallel, non-parallel |\n| margin | circumscribed; non-circumscribed(indistinct, angular, microlobulated, spiculated) |\n| echo pattern | anechoic, hyperechoic, isoechoic, hypoechoic, heterogeneous, mixed solid and cystic |\n| posterior features | no posterior features, enhancement, shadowing |\n- v2025 변화(ACR \"What's New\"): lobular → **lobulated** 복귀, not parallel → **non-parallel**, not circumscribed → **non-circumscribed**, posterior \"combined pattern\" 삭제, **non-mass lesion** 신설. 옛 교재·강의 자료에는 2013년판 단어가 남아 있을 수 있다.\n- 평가 범주는 Category 0~6(0 incomplete, 1 negative, 2 benign, 3 probably benign, 4 suspicious, 5 highly suggestive of malignancy, 6 known biopsy-proven malignancy).\n### 음낭 병리 용어\n| 용어 | 분해 | 뜻 | 초음파 맥락 |\n|---|---|---|---|\n| hydrocele | hydr/o + -cele | 음낭수종 | 고환 주위 anechoic fluid |\n| varicocele | varic/o + -cele | 정계정맥류 | 늘어난 정맥, Valsalva로 역류 확인 |\n| testicular microlithiasis | micr/o + lith + -iasis | 고환 미세결석증 | 그림자 없는 작은 고에코점 다수 |\n| testicular torsion | tors/o(비틀다) + -ion | 고환 염전 | color Doppler 혈류 감소·소실 기술 |\n| epididymitis | epididym/o + -itis | 부고환염 | 커지고 혈류 증가 |\n\n## 5. 한국어 화자의 함정\n- **isthmus** 철자(isth-)와 발음(th 묵음). 복수는 isthmuses 또는 isthmi.\n- **-cele vs -coele vs -ceal**: 의학용어 -cele(탈출), 영국식 hydrocoele 철자 있음. \"seal\"처럼 읽는다(HY-droh-seel).\n- **taller-than-wide ≠ non-parallel**: 체계·기준이 다르다(단서 1). 갑상선 보고서에 orientation을, 유방 보고서에 taller-than-wide를 쓰면 lexicon 위반.\n- **echogenic foci**의 단수는 focus. \"punctate echogenic foci\"(점 같은 고에코점)와 \"macrocalcifications\"는 크기·그림자로 구분되는 별개 항목.\n- **epididymis → epididymides**, **testis → testes**, **hilum → hila**. \"testicles\"는 일반어.\n- 유방 시계 위치는 **좌우 대칭으로 거울상**: 오른쪽 9시 = 바깥쪽, 왼쪽 9시 = 안쪽. 방향 상세는 방향·위치 용어 주제.\n- \"mass\"(BI-RADS 3차원 종괴)와 \"lesion\", \"nodule\"(갑상선에서 주로)은 체계에 따라 선호 단어가 다르다.\n\n## 6. 초음파 현장 연결\n- 갑상선 worksheet: \"Right lobe, mid: solid, hypoechoic, wider-than-tall nodule with smooth margins and no echogenic foci, 1.2 x 0.8 x 0.9 cm.\"\n- 유방 보고서: \"Left breast 2 o'clock, 4 cm FN: irregular, non-parallel hypoechoic mass with angular margins and posterior shadowing.\"\n- 음낭: \"Left varicocele with reflux on Valsalva. Testes are normal in size and echotexture with symmetric color flow.\"\n- 림프절: \"Right level II lymph node with preserved fatty hilum.\" 에코 묘사어 상세는 에코 기술 용어 주제, 병변 기술 일반은 병변 묘사 언어 주제.\n\n## 7. 분해 연습\n~~~text\nextrathyroidal = extra- (바깥) + thyroid (갑상선) + -al (~의)\nmicrolithiasis = micr/o (작은) + lith (돌) + -iasis (상태)\nepididymitis   = epi- (위) + didym (쌍둥이=고환) + -itis (염증)\nvaricocele     = varic/o (정맥류) + -cele (부풀음)\nreniform       = ren/i (신장) + -form (모양)\n~~~\n> 메타인지 포인트: 단어 뜻을 아는 것과 \"어느 체계의 어느 항목 단어인지\" 아는 것은 다르다. 소견 문장 하나를 보고 TI-RADS 범주명 또는 BI-RADS 항목명을 빈칸 없이 붙일 수 있는지 점검하라.",
 "sum": "소부위 초음파는 갑상선·유방·음낭·림프절을 다루며, 갑상선은 ACR TI-RADS(composition, echogenicity, shape, margin, echogenic foci), 유방은 ACR BI-RADS v2025(shape, orientation, margin, echo pattern, posterior features)라는 정해진 lexicon으로 기술한다. 음낭은 testis·epididymis·tunica vaginalis 같은 해부 용어와 hydrocele·varicocele·torsion 같은 병리 용어로 쓰고, 점수·범주 부여는 보통 판독의 몫이다.",
 "terms": [
  {
   "t": "isthmus",
   "parts": "분해 불가 — 그리스어 isthmos(좁은 목)에서",
   "ko": "갑상선 협부 — 양 엽을 잇는 좁은 부분",
   "pron": "IS-mus"
  },
  {
   "t": "TI-RADS",
   "parts": "Thyroid Imaging Reporting and Data System",
   "ko": "ACR 갑상선 결절 판정·보고 체계",
   "pron": "TY-radz"
  },
  {
   "t": "echogenic foci",
   "parts": "echo (소리 반향) + -genic (생성하는) + foci (focus의 복수, 점)",
   "ko": "고에코점 — TI-RADS의 다섯째 범주",
   "pron": "ek-oh-JEN-ik FOH-sy"
  },
  {
   "t": "taller-than-wide",
   "parts": "분해 불가 — 현대 영어 기술어",
   "ko": "세로가 가로보다 긴 결절 모양(횡단면, TI-RADS shape)",
   "pron": "TAW-ler-than-WIDE"
  },
  {
   "t": "extrathyroidal extension",
   "parts": "extra- (바깥) + thyroid (갑상선) + -al (~의)",
   "ko": "갑상선 밖으로의 침범 — TI-RADS margin 항목",
   "pron": "eks-truh-thy-ROY-dul ek-STEN-shun"
  },
  {
   "t": "BI-RADS",
   "parts": "Breast Imaging Reporting and Data System",
   "ko": "ACR 유방영상 판정·보고 체계",
   "pron": "BY-radz"
  },
  {
   "t": "circumscribed",
   "parts": "circum- (둘레) + scrib (쓰다·긋다) + -ed",
   "ko": "경계가 뚜렷한(BI-RADS margin)",
   "pron": "SER-kum-skrybd"
  },
  {
   "t": "spiculated",
   "parts": "spicul (작은 가시) + -ated (~한)",
   "ko": "가시 돋친 경계(non-circumscribed의 하위 기술어)",
   "pron": "SPIK-yuh-lay-tid"
  },
  {
   "t": "epididymis",
   "parts": "epi- (위) + didym/o (쌍둥이=고환) + -is (명사)",
   "ko": "부고환 — head, body, tail",
   "pron": "ep-ih-DID-ih-mis"
  },
  {
   "t": "hydrocele",
   "parts": "hydr/o (물) + -cele (부풀음·주머니)",
   "ko": "음낭수종 — tunica vaginalis 사이 액체",
   "pron": "HY-droh-seel"
  },
  {
   "t": "varicocele",
   "parts": "varic/o (정맥류) + -cele (부풀음)",
   "ko": "정계정맥류 — pampiniform plexus 확장",
   "pron": "VAR-ih-koh-seel"
  },
  {
   "t": "microlithiasis",
   "parts": "micr/o (작은) + lith (돌) + -iasis (상태)",
   "ko": "미세결석증 — 고환 안 작은 고에코점 다수",
   "pron": "my-kroh-lih-THY-uh-sis"
  },
  {
   "t": "testicular torsion",
   "parts": "testicul/o (고환) + -ar (~의); tors (비틀다) + -ion (상태)",
   "ko": "고환 염전 — 정삭이 꼬여 혈류가 막힘",
   "pron": "tes-TIK-yuh-ler TOR-shun"
  },
  {
   "t": "hilum",
   "parts": "분해 불가 — 라틴어 hilum(작은 것, 씨앗의 배꼽)",
   "ko": "문 — 혈관이 드나드는 오목한 부분(복수 hila)",
   "pron": "HY-lum"
  }
 ],
 "parts": [
  {
   "p": "thyr/o",
   "k": "cf",
   "ko": "갑상선",
   "ex": "thyroidectomy"
  },
  {
   "p": "mamm/o",
   "k": "cf",
   "ko": "유방",
   "ex": "mammography"
  },
  {
   "p": "orchi/o",
   "k": "cf",
   "ko": "고환",
   "ex": "orchitis"
  },
  {
   "p": "epididym/o",
   "k": "cf",
   "ko": "부고환",
   "ex": "epididymitis"
  },
  {
   "p": "varic/o",
   "k": "cf",
   "ko": "정맥류",
   "ex": "varicocele"
  },
  {
   "p": "hydr/o",
   "k": "cf",
   "ko": "물",
   "ex": "hydrocele"
  },
  {
   "p": "-cele",
   "k": "suffix",
   "ko": "탈출·부풀음·주머니",
   "ex": "hydrocele"
  },
  {
   "p": "lith",
   "k": "root",
   "ko": "돌",
   "ex": "microlithiasis"
  },
  {
   "p": "extra-",
   "k": "prefix",
   "ko": "바깥",
   "ex": "extrathyroidal"
  },
  {
   "p": "ren/i",
   "k": "cf",
   "ko": "신장",
   "ex": "reniform"
  }
 ],
 "essay": {
  "q": "갑상선 결절 1개, 유방 종괴 1개, 음낭 소견 1개를 소노그래퍼 worksheet 문장으로 쓰고, 각 문장의 단어가 어떤 표준 체계(ACR TI-RADS, ACR BI-RADS) 또는 용어 요소에서 왔는지 분해·설명하라.",
  "intro": "소부위 초음파 기술은 자유 작문이 아니라 ACR TI-RADS와 BI-RADS lexicon의 정해진 단어를 항목 순서대로 채우는 작업이고, 음낭은 해부·병리 용어 요소로 조립한다.",
  "body": [
   "갑상선: \"Right lobe: solid, hypoechoic, taller-than-wide nodule, smooth margin, punctate echogenic foci\" — composition, echogenicity, shape, margin, echogenic foci 다섯 범주를 순서대로 채운 것이며 taller-than-wide는 횡단면 기준이다.",
   "유방: \"Right breast 10 o'clock, 3 cm FN: irregular, non-parallel, spiculated hypoechoic mass with shadowing\" — clock face 위치·유두 거리 다음에 shape, orientation, margin, echo pattern, posterior features를 쓴다. v2025에서 non-parallel·non-circumscribed로 이름이 바뀌었다.",
   "음낭: \"Left varicocele with reflux on Valsalva; small right hydrocele\" — varic/o + -cele, hydr/o + -cele로 분해되고 둘 다 extratesticular 소견이다. epididymis(복수 epididymides)의 head·body·tail도 위치어로 쓴다.",
   "림프절은 reniform, echogenic fatty hilum, cortex로 정상 모양을 기술하고, 점수·범주 부여와 최종 해석은 보통 판독의가 한다(기관마다 다름)."
  ],
  "concl": "체계 이름과 항목명까지 붙여 말할 수 있어야 소부위 소견 문장을 정확히 읽고 쓸 수 있다.",
  "kw": [
   "TI-RADS",
   "BI-RADS",
   "taller-than-wide",
   "non-parallel",
   "echogenic foci",
   "circumscribed",
   "varicocele",
   "hydrocele",
   "epididymis"
  ]
 },
 "rel": [
  "us-lesion-language",
  "bs-endocrine",
  "bs-male-repro"
 ]
},
{
 "id": "us-msk-peds",
 "s": "us",
 "area": "복부·소부위·근골격",
 "title": "근골격·소아 초음파 용어",
 "kw": [
  "anisotropy",
  "fibrillar pattern",
  "full-thickness tear",
  "bursitis",
  "DDH",
  "intussusception",
  "pyloric stenosis",
  "fontanelle"
 ],
 "cues": [
  [
   "힘줄 일부가 저에코로 보인다. \"anisotropy\"와 \"tear\"(파열)를 어떻게 구분해 기술하나? 용어를 분해해 설명하라.",
   "anisotropy = an- (없음) + iso (같은) + trop (방향) + -y: 방향에 따라 성질이 달라짐. 힘줄의 섬유(fibrillar) 구조에 빔이 비스듬히 닿으면 반사파가 돌아오지 않아 정상인데도 hypoechoic로 보이는 아티팩트다(Radiopaedia). 빔을 힘줄에 수직으로 맞추면 다시 밝아진다. tear는 각도를 바꿔도 남는 섬유 연속성의 끊김(discontinuity)이나 액체 틈. 그래서 worksheet에는 \"각도 보정 후에도 지속\"인지를 적는다."
  ],
  [
   "partial-thickness tear와 full-thickness tear의 차이를 회전근개(rotator cuff) 예로 설명하라.",
   "partial-thickness tear = 힘줄 두께의 일부만 끊긴 것(관절면 쪽 articular-sided 또는 점액낭 쪽 bursal-sided). full-thickness tear = 한 면에서 다른 면까지 두께 전체가 끊긴 것(가로 폭이 좁아도 full-thickness). \"thickness\"는 깊이 방향, \"complete/full-width\"는 폭 방향이라 서로 다른 축이다."
  ],
  [
   "Baker cyst와 ganglion cyst는 둘 다 eponym이나 일반어처럼 보인다. 각각 무엇이고 다른 이름은?",
   "Baker cyst = popliteal cyst: 무릎 뒤(오금, popliteal fossa) 내측의 gastrocnemius-semimembranosus bursa에 관절액이 찬 것. 19세기 외과의 William Baker의 이름. ganglion cyst = 관절막이나 건초(tendon sheath)에서 생기는 점액성 낭종, 손목에 흔하다. ganglion은 신경절(nerve ganglion)과 철자가 같으니 문맥으로 구분한다."
  ],
  [
   "소아 의뢰서: \"2 y/o, intermittent abdominal pain, currant jelly stool, r/o intussusception.\" intussusception을 분해하고 초음파 영상 표지(sign) 이름을 말하라.",
   "intussusception = intus (안으로) + suscept (받아들이다) + -ion: 장의 한 부분이 이어진 장 안으로 말려 들어간 상태(장중첩증). 소아는 대개 ileocolic(회장이 맹장·결장으로). 횡단면에서 겹친 고리 모양 target sign(doughnut sign), 종단면에서 콩팥처럼 보이는 pseudokidney sign으로 기술한다(ACEP sonoguide). currant jelly stool은 건포도 젤리 같은 혈변이라는 서술어."
  ],
  [
   "\"hypertrophic pyloric stenosis\"를 분해하라. 초음파에서 측정·기술하는 항목 이름은?",
   "hypertrophic = hyper- (과다) + troph (영양·성장) + -ic: 비대한. pyloric = pylor/o (유문, 위의 출구) + -ic. stenosis = sten/o (좁은) + -osis (상태): 협착. 즉 \"유문 근육 비대로 인한 협착\". 초음파에서는 pyloric muscle thickness(근층 두께), pyloric channel length(관 길이), 위 내용물 통과(gastric emptying) 여부를 기록하고, 그림 표지로 target sign, shoulder sign, antral nipple sign을 쓴다. 판정 수치는 기관 기준을 따른다."
  ],
  [
   "fontanelle 철자 두 가지, DDH 약어 풀이, 그리고 영아 고관절 초음파의 \"alpha angle\"이 어느 체계 용어인지 말하라.",
   "fontanelle(미국에서 흔함) 또는 fontanel. 신생아 두개골의 숫구멍으로, anterior fontanelle이 neonatal head US의 음향 창(acoustic window)이다. DDH = developmental dysplasia of the hip(발달성 고관절 이형성증; dys- 나쁜 + -plasia 형성). alpha angle은 Graf 방법의 용어로 coronal 표준면에서 측정하며, ACR–AIUM–SPR–SRU 실무지침은 정상을 60도 이상으로 적는다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **MSK(musculoskeletal) 초음파**: 힘줄(tendon)·인대(ligament)·근육·관절·점액낭(bursa)을 고주파 선형 탐촉자로 본다. 핵심 어휘는 정상 패턴(**fibrillar pattern**), 아티팩트(**anisotropy**), 병리(**tear, tendinosis, effusion, bursitis, cyst**).\n- **소아(pediatric) 초음파**: 방사선을 피하려고 초음파를 먼저 쓰는 경우가 많다. 어휘는 영아 고관절(**DDH**), 구토 영아(**hypertrophic pyloric stenosis**), 복통 소아(**intussusception, appendicitis**), 신생아 머리(**fontanelle, ventricles, germinal matrix**).\n- 이 주제는 용어 해석·산출이 목표다. 진단 수치·판정은 판독의와 기관 지침 몫이며 여기서는 ACR 실무지침으로 확인한 값만 짧게 적는다.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| ten/o, tendin/o | 결합형 | 힘줄 | tenosynovitis, tendinosis |\n| burs/o | 결합형 | 점액낭 | bursitis |\n| arthr/o | 결합형 | 관절 | arthrocentesis |\n| fibr/o | 결합형 | 섬유 | fibrillar |\n| an- | 접두사 | 없음·아님 | anisotropy |\n| -trophy, troph/o | 접미사·결합형 | 영양·성장 | hypertrophic |\n| sten/o | 결합형 | 좁은 | stenosis |\n| pylor/o | 결합형 | 유문 | pyloric |\n| -plasia | 접미사 | 형성·발달 | dysplasia |\n| ventricul/o | 결합형 | 뇌실(작은 방) | ventriculomegaly |\n\n## 3. MSK 용어\n| 용어 | 분해 | 뜻 | 초음파 맥락 |\n|---|---|---|---|\n| fibrillar pattern | fibr/o + -il(작은) + -ar | 섬유 다발 결 | 정상 힘줄의 평행한 고에코 선 |\n| anisotropy | an- + iso + trop + -y | 각도 의존 저에코 아티팩트 | 빔을 수직으로 맞춰 확인 |\n| tendinosis | tendin/o + -osis | 퇴행성 힘줄 변화 | 두꺼워지고 저에코, 결 흐림 |\n| tenosynovitis | ten/o + synov/o + -itis | 건초염 | 건초 안 액체·혈류 증가 |\n| joint effusion | ex- + fus(붓다) + -ion | 관절 삼출(액체 고임) | 관절낭 안 anechoic fluid |\n| bursitis | burs/o + -itis | 점액낭염 | 점액낭 확장·액체 |\n| partial-thickness tear | — | 두께 일부 파열 | articular-sided 또는 bursal-sided |\n| full-thickness tear | — | 두께 전체 파열 | 한 면에서 반대 면까지 |\n| ganglion cyst | 그리스어 ganglion(혹) | 결절종 | 손목·건초 주변 낭종 |\n| Baker cyst | eponym | 슬와 낭종(popliteal cyst) | 무릎 뒤 내측 |\n- \"sonographic Murphy sign\"처럼 MSK에도 압박(dynamic) 검사가 있다: 실시간으로 움직이며 보는 **dynamic imaging**이 초음파의 장점.\n\n## 4. 소아 용어\n| 용어 | 분해 | 뜻 | 초음파 맥락 |\n|---|---|---|---|\n| DDH | developmental dysplasia of the hip | 발달성 고관절 이형성증 | coronal neutral + transverse flexion, 스트레스(Barlow) |\n| alpha angle | Graf 방법 용어 | 골성 비구 지붕 각도 | coronal 표준면 측정, 정상 60도 이상(ACR–AIUM–SPR–SRU 실무지침) |\n| hypertrophic pyloric stenosis | hyper- + troph + -ic; pylor/o; sten/o + -osis | 비후성 유문 협착 | muscle thickness, channel length, target·shoulder·antral nipple sign |\n| intussusception | intus + suscept + -ion | 장중첩증 | target(doughnut) sign, pseudokidney sign |\n| appendicitis | append/o + -itis | 충수염 | non-compressible(눌러도 안 찌그러지는) 관 구조 |\n| fontanelle | 프랑스어 '작은 샘' | 숫구멍 | anterior fontanelle = 신생아 머리 음향 창 |\n| germinal matrix hemorrhage | germin(싹) + -al; hem/o + -rrhage | 배아기질 출혈 | 미숙아 머리 초음파의 주요 관찰 항목 |\n| ventriculomegaly | ventricul/o + -megaly | 뇌실 확대 | 측뇌실 크기 기술 |\n- DDH 검사 자세 용어: **coronal view in neutral**(생리적 중립, 15~20도 굴곡), **transverse view in flexion**(90도 굴곡), **Barlow**(탈구 유발)·**Ortolani**(정복) 수기 — 모두 eponym. 실무지침상 보통 생후 6주 이전에는 하지 않는다(진찰 소견이 있으면 예외).\n\n## 5. 한국어 화자의 함정\n- **anisotropy** 강세(an-eye-SAH-truh-pee). \"iso-\"를 \"아이소\"로 읽는 미국식에 맞춘다. 형용사 anisotropic.\n- **tendon vs tendinitis/tendinosis**: 명사는 tend**o**n인데 파생어는 tend**i**n-. tendonitis 철자도 쓰이지만 의학 문헌은 tendinitis 선호.\n- **-itis vs -osis**: tendinitis(염증)와 tendinosis(퇴행). 초음파로 염증 여부를 단정하지 않으므로 보고서는 기술어(thickened, hypoechoic)를 쓴다.\n- **effusion**(관절·흉막 액체)과 **infusion**(주입), **diffusion**(확산) 철자 혼동.\n- **intussusception**: s가 셋(in-tus-sus-cep-tion). intus- 를 inter- 로 쓰는 실수.\n- **fontanelle 복수** fontanelles. **bursa → bursae**(BER-see), **appendix → appendices**.\n- **ganglion**: 신경절과 결절종 두 뜻. 복수 ganglia 또는 ganglions.\n- \"partial tear\"를 \"부분 = 폭 일부\"로 오해 — thickness는 깊이 축이다.\n\n## 6. 초음파 현장 연결\n- MSK worksheet: \"Supraspinatus tendon: focal hypoechoic area persists despite probe angulation, extending from articular to bursal surface, consistent with full-thickness tear (preliminary).\"\n- 소아: \"Concentric rings in the right upper quadrant on transverse imaging (target sign); pseudokidney appearance on longitudinal imaging.\"\n- 소아 복부: \"Tubular, blind-ending, non-compressible structure in the right lower quadrant.\"\n- 신생아 머리: \"Images obtained through the anterior fontanelle in coronal and sagittal planes.\" 단면 용어는 해부학적 자세·단면 주제, 아티팩트 일반은 아티팩트 용어 주제.\n\n## 7. 분해 연습\n~~~text\ntenosynovitis   = ten/o (힘줄) + synov/o (활막) + -itis (염증)\nanisotropy      = an- (아님) + iso (같은) + trop (방향) + -y (명사)\nintussusception = intus (안으로) + suscept (받다) + -ion (상태)\ndysplasia       = dys- (나쁜) + -plasia (형성)\nventriculomegaly = ventricul/o (뇌실) + -megaly (비대)\n~~~\n> 메타인지 포인트: \"저에코 = 병변\"이라고 바로 연결하면 anisotropy를 tear로 착각한다. 소견 단어마다 \"아티팩트일 가능성을 배제하는 조작\"을 같이 말할 수 있는지 점검하라.",
 "sum": "근골격 초음파는 정상 힘줄의 fibrillar pattern, 각도 의존 저에코 아티팩트인 anisotropy, partial/full-thickness tear, effusion, bursitis, Baker·ganglion cyst 같은 용어로 기술한다. 소아에서는 DDH(Graf alpha angle), hypertrophic pyloric stenosis, intussusception(target·pseudokidney sign), non-compressible appendix, fontanelle을 통한 신생아 머리 검사가 핵심 어휘다.",
 "terms": [
  {
   "t": "anisotropy",
   "parts": "an- (아님) + iso (같은) + trop (방향) + -y (명사)",
   "ko": "이방성 — 빔 각도에 따라 힘줄이 저에코로 보이는 아티팩트",
   "pron": "an-eye-SAH-truh-pee"
  },
  {
   "t": "fibrillar pattern",
   "parts": "fibr/o (섬유) + -il (작은) + -ar (~의)",
   "ko": "섬유 결 패턴 — 정상 힘줄의 평행한 고에코 선",
   "pron": "FY-brih-ler PAT-ern"
  },
  {
   "t": "tendinosis",
   "parts": "tendin/o (힘줄) + -osis (상태)",
   "ko": "건병증 — 퇴행성 힘줄 변화",
   "pron": "ten-dih-NOH-sis"
  },
  {
   "t": "full-thickness tear",
   "parts": "분해 불가 — 현대 영어 기술어",
   "ko": "전층 파열 — 힘줄 두께 전체가 끊김",
   "pron": "FULL-THIK-nis TAIR"
  },
  {
   "t": "joint effusion",
   "parts": "ex- (밖으로) + fus (붓다) + -ion (상태)",
   "ko": "관절 삼출 — 관절 안 액체 고임",
   "pron": "JOYNT ih-FYOO-zhun"
  },
  {
   "t": "bursitis",
   "parts": "burs/o (점액낭) + -itis (염증)",
   "ko": "점액낭염",
   "pron": "ber-SY-tis"
  },
  {
   "t": "ganglion cyst",
   "parts": "분해 불가 — 그리스어 ganglion(혹)에서",
   "ko": "결절종 — 관절막·건초에서 생긴 점액성 낭종",
   "pron": "GANG-glee-on SIST"
  },
  {
   "t": "Baker cyst",
   "parts": "분해 불가 — 외과의 William Baker의 이름(eponym)",
   "ko": "슬와 낭종(popliteal cyst)",
   "pron": "BAY-ker SIST"
  },
  {
   "t": "DDH",
   "parts": "developmental dysplasia of the hip: dys- (나쁜) + -plasia (형성)",
   "ko": "발달성 고관절 이형성증",
   "pron": "dee-dee-AYCH"
  },
  {
   "t": "alpha angle",
   "parts": "분해 불가 — Graf 방법의 각도 이름",
   "ko": "영아 고관절 coronal 영상의 골성 비구 각도",
   "pron": "AL-fuh ANG-gul"
  },
  {
   "t": "hypertrophic pyloric stenosis",
   "parts": "hyper- (과다) + troph (성장) + -ic; pylor/o (유문) + -ic; sten/o (좁은) + -osis (상태)",
   "ko": "비후성 유문 협착증",
   "pron": "hy-per-TROH-fik py-LOR-ik steh-NOH-sis"
  },
  {
   "t": "intussusception",
   "parts": "intus (안으로) + suscept (받아들이다) + -ion (상태)",
   "ko": "장중첩증 — 장이 이어진 장 안으로 말려 들어감",
   "pron": "in-tuh-suh-SEP-shun"
  },
  {
   "t": "fontanelle",
   "parts": "분해 불가 — 프랑스어 fontanelle(작은 샘)",
   "ko": "숫구멍 — 신생아 머리 초음파의 음향 창",
   "pron": "fon-tuh-NEL"
  },
  {
   "t": "germinal matrix hemorrhage",
   "parts": "germin (싹) + -al (~의); hem/o (피) + -rrhage (터져 흐름)",
   "ko": "배아기질 출혈 — 미숙아 뇌의 출혈",
   "pron": "JER-mih-nul MAY-triks HEM-uh-rij"
  }
 ],
 "parts": [
  {
   "p": "tendin/o",
   "k": "cf",
   "ko": "힘줄",
   "ex": "tendinosis"
  },
  {
   "p": "ten/o",
   "k": "cf",
   "ko": "힘줄",
   "ex": "tenosynovitis"
  },
  {
   "p": "burs/o",
   "k": "cf",
   "ko": "점액낭",
   "ex": "bursitis"
  },
  {
   "p": "fibr/o",
   "k": "cf",
   "ko": "섬유",
   "ex": "fibrillar"
  },
  {
   "p": "an-",
   "k": "prefix",
   "ko": "없음·아님",
   "ex": "anisotropy"
  },
  {
   "p": "troph/o",
   "k": "cf",
   "ko": "영양·성장",
   "ex": "hypertrophic"
  },
  {
   "p": "sten/o",
   "k": "cf",
   "ko": "좁은",
   "ex": "stenosis"
  },
  {
   "p": "pylor/o",
   "k": "cf",
   "ko": "유문",
   "ex": "pyloric"
  },
  {
   "p": "-plasia",
   "k": "suffix",
   "ko": "형성·발달",
   "ex": "dysplasia"
  },
  {
   "p": "ventricul/o",
   "k": "cf",
   "ko": "뇌실·작은 방",
   "ex": "ventriculomegaly"
  }
 ],
 "essay": {
  "q": "어깨 힘줄 검사 문장 1개와 소아 복부 의뢰서 문장 2개를 예로 들어, 근골격·소아 초음파 용어를 분해하고 아티팩트와 실제 소견을 구분하는 용어 체계를 설명하라.",
  "intro": "MSK와 소아 초음파 용어는 정상 패턴·아티팩트·병리 기술어를 구분해 쓰는 체계이며, 각 용어는 결합형과 접미사로 분해하면 뜻이 드러난다.",
  "body": [
   "어깨: 정상 힘줄은 fibrillar pattern으로 보이고, 빔이 비스듬하면 anisotropy로 저에코가 된다. 각도 보정 후에도 남는 끊김만 tear로 기술하며, 깊이 축 기준으로 partial-thickness와 full-thickness tear를 나눈다.",
   "주변 소견: joint effusion(ex- + fus + -ion), bursitis(burs/o + -itis), Baker cyst(=popliteal cyst), ganglion cyst처럼 액체 관련 용어를 구분한다.",
   "소아 복통: intussusception(intus + suscept + -ion)은 target sign과 pseudokidney sign으로, appendicitis는 non-compressible 관 구조로 기술한다.",
   "영아 구토·고관절: hypertrophic pyloric stenosis는 muscle thickness·channel length를 측정하고, DDH는 Graf alpha angle을 coronal 표준면에서 기록한다. 판정과 진단은 판독의 몫이다."
  ],
  "concl": "정상 패턴, 아티팩트, 병리 용어를 서로 다른 칸으로 나눠 쓸 수 있어야 MSK·소아 소견 문장을 정확히 해석할 수 있다.",
  "kw": [
   "anisotropy",
   "fibrillar",
   "full-thickness tear",
   "effusion",
   "bursitis",
   "intussusception",
   "target sign",
   "pyloric stenosis",
   "alpha angle"
  ]
 },
 "rel": [
  "bs-muscular",
  "us-artifacts",
  "bs-skeletal"
 ]
},
{
 "id": "us-obgyn",
 "s": "us",
 "area": "산부인과·혈관·심장",
 "title": "산부인과 초음파 용어",
 "kw": [
  "gestational sac",
  "yolk sac",
  "CRL",
  "biparietal diameter",
  "amniotic fluid",
  "placenta previa",
  "endovaginal",
  "adnexa"
 ],
 "cues": [
  [
   "embryo와 fetus, fetal pole은 어떻게 다르게 쓰이나? 초기 임신 보고서에서 언제 어느 단어를 쓰는지 말하라.",
   "fetal pole = 난황낭(yolk sac) 옆에 처음 보이는 두꺼워진 띠 — 아직 형태를 말하기 어려운 초기 배아를 가리키는 영상 용어. embryo = 배아, 관례적으로 임신 10주(월경 기준) 무렵까지. fetus = 그 이후의 태아. 초기 보고서는 \"gestational sac with yolk sac and embryo, CRL __ mm, cardiac activity present\"처럼 쓰고, 2~3기에는 fetus를 쓴다."
  ],
  [
   "의뢰서: \"LMP unsure, dating scan.\" 소노그래퍼가 측정할 항목과 gestational age vs menstrual age의 뜻을 설명하라.",
   "dating scan = 임신 주수 확인 검사. 1기에는 CRL(crown-rump length, 머리끝~엉덩이 길이)이 가장 정확한 방법이다(ACOG Committee Opinion 700: 13 6/7주까지 CRL 기준). gestational age는 미국 산과에서 LMP(마지막 월경 첫날)부터 센 주수이며 menstrual age와 같은 뜻으로 쓰인다. 수정 후 기간인 conceptional(embryologic) age는 약 2주 짧다. 2기 이후에는 BPD, HC, AC, FL로 biometry를 한다."
  ],
  [
   "BPD, HC, AC, FL, EFW를 풀어 쓰고 각각 무엇을 재는지 말하라.",
   "BPD = biparietal diameter(양쪽 두정골 사이 지름, bi- 둘 + pariet/o 두정·벽 + -al). HC = head circumference(머리 둘레). AC = abdominal circumference(배 둘레). FL = femur length(대퇴골 길이). EFW = estimated fetal weight(추정 태아 체중) — 이 측정치들을 조합한 공식(예: Hadlock)으로 계산한다. 넷을 묶어 fetal biometry라 한다."
  ],
  [
   "placenta previa와 low-lying placenta는 어떻게 구분하나? 옛 용어 \"marginal/partial previa\"는 왜 피하나?",
   "2014년 NICHD·SMFM·AIUM·ACOG·ACR·SPR·SRU 공동 Fetal Imaging Workshop 요약(Reddy 등): placenta previa = 태반 가장자리가 자궁경부 내구(internal os)를 덮음. low-lying placenta = 덮지는 않지만 내구에서 2 cm 미만. 2 cm 이상이면 정상 위치로 보고. 이 워크숍이 partial·marginal previa라는 용어를 없앴다. previa = pre- (앞) + via (길): 아기가 나올 길 앞에 있다는 뜻."
  ],
  [
   "\"transvaginal\"과 \"endovaginal\"은 차이가 있나? 그리고 TA·TV 약어와 각 방법의 쓰임을 말하라.",
   "같은 검사를 가리키는 동의어다. trans- (통해) + vagin/o (질) + -al, endo- (안) + vagin/o + -al. 약어 TV, EV. TA = transabdominal(경복부) — 넓은 시야, 방광을 채우고 하는 경우가 많다. TV/EV는 탐촉자를 질 안에 넣어 자궁·난소·초기 임신·cervical length를 더 가까이·고해상도로 본다. 기관 프로토콜마다 선호 용어가 다를 뿐 뜻은 같다."
  ],
  [
   "보고서 문장: \"Anteverted uterus. Endometrial stripe 8 mm. Right ovary with a 2.1 cm corpus luteum. No adnexal mass. No free fluid in the cul-de-sac.\" 각 용어를 해석하라.",
   "anteverted = ante- (앞) + vert (돌리다): 자궁이 앞쪽(방광 쪽)으로 기울어짐, 반대는 retroverted. endometrial stripe = 자궁내막(endo- + metr/o 자궁 + -ium)의 두께를 잰 선. corpus luteum = 황체(라틴어 \"노란 몸\"), 배란 후 생기는 정상 구조. adnexal mass = 부속기(adnexa: 난소·난관) 종괴. cul-de-sac = 더글라스와(pouch of Douglas), 골반 가장 아래 공간 — free fluid는 여기 고인 자유 액체."
  ]
 ],
 "notes": "## 1. 한눈에\n- 산부인과(OB/GYN) 초음파 어휘는 네 덩어리: ① **초기 임신**(gestational sac, yolk sac, fetal pole, embryo, CRL, cardiac activity) ② **2·3기 biometry**(BPD, HC, AC, FL, EFW) ③ **태아 환경**(amniotic fluid, placenta, cervix) ④ **부인과**(uterus, endometrium, ovary, adnexa, ectopic).\n- 접근법: **TA(transabdominal)** 와 **TV/EV(transvaginal = endovaginal)**.\n- 수치 기준은 학회·ACOG 출처를 밝힌 것만 적는다. 소노그래퍼는 측정·기술을 하고, 임신 상태 판정(viability 등)과 진단은 의사가 한다(기관마다 다를 수 있음).\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| gest/o, gestat/o | 결합형 | 임신(품다) | gestational sac |\n| amni/o | 결합형 | 양막 | amniotic fluid |\n| placent/o | 결합형 | 태반 | placental |\n| metr/o, hyster/o, uter/o | 결합형 | 자궁 | endometrium, hysterectomy |\n| oophor/o, ovari/o | 결합형 | 난소 | oophorectomy, ovarian |\n| salping/o | 결합형 | 난관 | salpingitis |\n| cervic/o | 결합형 | 경부(자궁목) | cervical length |\n| ante-, retro- | 접두사 | 앞, 뒤 | anteverted, retroverted |\n| pseudo- | 접두사 | 거짓 | pseudogestational sac |\n| ec- + top | 접두사 + 어근 | 밖 + 자리 | ectopic |\n\n## 3. 초기 임신 용어\n- **gestational sac(GS)**: 임신낭. 크기는 세 지름의 평균인 **mean sac diameter(MSD)**.\n- **yolk sac**: 난황낭. 임신낭 안에 처음 보이는 작은 고리 — 자궁내 임신을 시사하는 첫 구조로 흔히 기술.\n- **fetal pole → embryo → fetus**: 초기 띠 → 배아(관례적으로 약 10주까지) → 태아.\n- **CRL(crown-rump length)**: 머리끝(crown)~엉덩이(rump). ACOG Committee Opinion 700은 1기 초음파를 가장 정확한 주수 결정법으로 보고, 13 6/7주까지 CRL을 쓴다.\n- **cardiac activity / FHR(fetal heart rate)**: 심장 박동 유무와 박동수(M-mode로 측정).\n- SRU 2013 합의(Doubilet 등, NEJM)의 임신 실패 진단 기준 예: CRL 7 mm 이상인데 심박 없음, MSD 25 mm 이상인데 배아 없음. 용어 학습용 예시일 뿐 판정은 의사가 한다.\n\n## 4. 측정·환경·부인과 용어\n| 용어 | 풀이·분해 | 뜻 | 메모 |\n|---|---|---|---|\n| BPD | biparietal diameter: bi- + pariet/o + -al | 양두정 지름 | 머리 횡단면 |\n| HC | head circumference | 머리 둘레 | BPD와 같은 단면 |\n| AC | abdominal circumference | 배 둘레 | 위·제대정맥 높이 |\n| FL | femur length | 대퇴골 길이 | 뼈 축 길이 |\n| EFW | estimated fetal weight | 추정 태아 체중 | 측정치 조합 공식 |\n| AFI | amniotic fluid index | 네 사분면 최대 수직 포켓 합 | 다낭 AFI 24 cm 이상 = 양수과다 |\n| MVP / DVP | maximum(deepest) vertical pocket | 가장 깊은 단일 포켓 | 2014 워크숍: 2 cm 미만 양수과소, 8 cm 이상 양수과다 |\n| placenta previa | pre- + via | 전치태반 | 내구를 덮음 |\n| low-lying placenta | — | 하위 태반 | 내구에서 2 cm 미만 |\n| cervical length | cervic/o + -al | 자궁경부 길이 | 주로 TV로 측정 |\n| corpus luteum | 라틴어 '노란 몸' | 황체 | 배란 후 정상 구조 |\n| follicle | follicul/o(작은 주머니) | 난포 | 난소 안 작은 낭 |\n- 2014 Fetal Imaging Workshop(NICHD·SMFM·AIUM·ACOG·ACR·SPR·SRU, Reddy 등)은 양수 평가에 MVP를 AFI보다 단순하다고 선호하고, 16주 이전 previa 진단은 과다 진단되기 쉽다고 했다.\n- 태반 위치어: **anterior**(앞벽), **posterior**(뒷벽), **fundal**(자궁저부), lateral, 그리고 previa/low-lying.\n- 자궁 위치어: **anteverted/retroverted**(몸통 기울기), **anteflexed/retroflexed**(몸통과 경부 사이 굽음). **endometrial stripe/thickness**.\n- **adnexa**(부속기 = 난소 + 난관 + 주변 조직, 복수형으로 쓰임), **adnexal mass**.\n- 자궁외 임신(**ectopic pregnancy**) 관련: **pseudogestational sac**(자궁 안 액체가 임신낭처럼 보임), **tubal ring sign**(난관의 고리), **free fluid in the cul-de-sac**, **PUL(pregnancy of unknown location)**.\n\n## 5. 한국어 화자의 함정\n- **fetus**(미국) vs **foetus**(영국 옛 철자). **fetal pole**의 fetal은 \"태아의\"이지만 아직 fetus 단계가 아니다.\n- **previa**(미국) vs praevia(영국). 발음 PREE-vee-uh.\n- **gestational age = menstrual age**(LMP 기준). 한국어 \"임신 주수\"와 같고 수정 후 나이(conceptional age)보다 약 2주 많다.\n- **anteverted vs anteflexed**: -verted는 기울기(돌림), -flexed는 굽힘. 철자 vert/flex 혼동 주의.\n- **corpus luteum 복수** corpora lutea. **ovum → ova**, **cervix → cervices**, **adnexa**는 복수 취급(단수 adnexum 드묾).\n- **AFI vs MVP**: 하나는 네 포켓의 합, 하나는 단일 포켓. 기준값을 서로 섞어 쓰면 틀린다.\n- **transvaginal = endovaginal**: 동의어인데 다른 검사로 오해. 약어 TVUS, EVUS.\n- **ectopic**: ec- (밖) + top (자리) — \"자궁 밖 자리\". topic(주제)과 같은 어근.\n\n## 6. 초음파 현장 연결\n- 1기: \"Single intrauterine gestational sac containing a yolk sac and an embryo. CRL 12 mm. Cardiac activity present, FHR 160 bpm.\"\n- 2기: \"BPD, HC, AC, FL consistent with 20 weeks 3 days. EFW 340 g. Placenta posterior, 3.5 cm from the internal os. MVP 4.1 cm.\"\n- 부인과: \"Retroverted uterus. Endometrial stripe 6 mm. Left adnexal complex cystic mass.\" 측정 표기법은 초음파 보고서 언어 주제, 산과 해부 용어는 산과: 임신·태아·분만 용어 주제.\n\n## 7. 분해 연습\n~~~text\nendometrium   = endo- (안) + metr/o (자궁) + -ium (조직·구조)\namniocentesis = amni/o (양막) + -centesis (천자)\noligohydramnios = olig/o (적은) + hydr/o (물) + amni/o (양막) + -os\npolyhydramnios  = poly- (많은) + hydr/o (물) + amni/o (양막) + -os\nsalpingectomy = salping/o (난관) + -ectomy (절제)\n~~~\n> 메타인지 포인트: BPD·HC·AC·FL처럼 약어를 \"읽을 수\" 있어도, 각 약어가 어떤 단면에서 무엇을 재는지와 AFI·MVP 기준을 헷갈리지 않는지는 따로 점검해야 한다. 약어 → 풀이 → 측정 대상 세 단계를 소리 내어 말해 보라.",
 "sum": "산부인과 초음파는 초기 임신(gestational sac, yolk sac, fetal pole, embryo, CRL, cardiac activity), 2·3기 biometry(BPD, HC, AC, FL, EFW), 태아 환경(MVP/AFI, placenta previa vs low-lying, cervical length), 부인과(anteverted/retroverted uterus, endometrial stripe, corpus luteum, adnexal mass, ectopic) 어휘로 구성된다. transvaginal과 endovaginal은 동의어이며, 수치 기준은 ACOG·SRU·2014 Fetal Imaging Workshop처럼 출처가 있는 것만 쓴다.",
 "terms": [
  {
   "t": "gestational sac",
   "parts": "gestat/o (임신) + -ion + -al (~의); sac (주머니)",
   "ko": "임신낭 — 초기 임신에 처음 보이는 액체 주머니",
   "pron": "jes-TAY-shuh-nul SAK"
  },
  {
   "t": "yolk sac",
   "parts": "분해 불가 — 영어 yolk(노른자) + sac",
   "ko": "난황낭 — 임신낭 안의 작은 고리 구조",
   "pron": "YOHK SAK"
  },
  {
   "t": "CRL",
   "parts": "crown-rump length",
   "ko": "머리엉덩길이 — 1기 주수 측정",
   "pron": "see-ar-EL"
  },
  {
   "t": "biparietal diameter",
   "parts": "bi- (둘) + pariet/o (두정·벽) + -al (~의)",
   "ko": "양두정 지름(BPD)",
   "pron": "by-puh-RY-ih-tul dy-AM-ih-ter"
  },
  {
   "t": "estimated fetal weight",
   "parts": "fet/o (태아) + -al (~의)",
   "ko": "추정 태아 체중(EFW)",
   "pron": "ES-tih-may-tid FEE-tul WAYT"
  },
  {
   "t": "amniotic fluid index",
   "parts": "amni/o (양막) + -tic (~의)",
   "ko": "양수 지수(AFI) — 네 사분면 포켓의 합",
   "pron": "am-nee-OT-ik FLOO-id IN-deks"
  },
  {
   "t": "placenta previa",
   "parts": "placent/o (태반); pre- (앞) + via (길)",
   "ko": "전치태반 — 태반이 자궁경부 내구를 덮음",
   "pron": "pluh-SEN-tuh PREE-vee-uh"
  },
  {
   "t": "endovaginal",
   "parts": "endo- (안) + vagin/o (질) + -al (~의)",
   "ko": "질식(경질) — transvaginal과 동의어",
   "pron": "en-doh-VAJ-ih-nul"
  },
  {
   "t": "retroverted",
   "parts": "retro- (뒤) + vert (돌리다) + -ed",
   "ko": "후굴(뒤로 기운) 자궁",
   "pron": "RET-roh-ver-tid"
  },
  {
   "t": "endometrium",
   "parts": "endo- (안) + metr/o (자궁) + -ium (조직)",
   "ko": "자궁내막 — endometrial stripe로 두께 측정",
   "pron": "en-doh-MEE-tree-um"
  },
  {
   "t": "corpus luteum",
   "parts": "분해 불가 — 라틴어 corpus(몸) + luteum(노란)",
   "ko": "황체 — 배란 후 난소의 정상 구조",
   "pron": "KOR-pus LOO-tee-um"
  },
  {
   "t": "adnexal mass",
   "parts": "adnex (붙어 있는 것) + -al (~의)",
   "ko": "부속기 종괴 — 난소·난관 부위의 덩어리",
   "pron": "ad-NEK-sul MAS"
  },
  {
   "t": "ectopic pregnancy",
   "parts": "ec- (밖) + top (자리) + -ic (~의)",
   "ko": "자궁외 임신",
   "pron": "ek-TOP-ik PREG-nun-see"
  },
  {
   "t": "pseudogestational sac",
   "parts": "pseudo- (거짓) + gestat/o (임신) + -al",
   "ko": "가성 임신낭 — 자궁 안 액체가 임신낭처럼 보임",
   "pron": "soo-doh-jes-TAY-shuh-nul SAK"
  }
 ],
 "parts": [
  {
   "p": "gestat/o",
   "k": "cf",
   "ko": "임신(품다)",
   "ex": "gestational"
  },
  {
   "p": "amni/o",
   "k": "cf",
   "ko": "양막",
   "ex": "amniotic"
  },
  {
   "p": "placent/o",
   "k": "cf",
   "ko": "태반",
   "ex": "placental"
  },
  {
   "p": "metr/o",
   "k": "cf",
   "ko": "자궁",
   "ex": "endometrium"
  },
  {
   "p": "oophor/o",
   "k": "cf",
   "ko": "난소",
   "ex": "oophorectomy"
  },
  {
   "p": "salping/o",
   "k": "cf",
   "ko": "난관",
   "ex": "salpingectomy"
  },
  {
   "p": "cervic/o",
   "k": "cf",
   "ko": "자궁경부·목",
   "ex": "cervical length"
  },
  {
   "p": "ante-",
   "k": "prefix",
   "ko": "앞",
   "ex": "anteverted"
  },
  {
   "p": "retro-",
   "k": "prefix",
   "ko": "뒤",
   "ex": "retroverted"
  },
  {
   "p": "pseudo-",
   "k": "prefix",
   "ko": "거짓",
   "ex": "pseudogestational sac"
  },
  {
   "p": "olig/o",
   "k": "cf",
   "ko": "적은",
   "ex": "oligohydramnios"
  },
  {
   "p": "pariet/o",
   "k": "cf",
   "ko": "벽·두정",
   "ex": "biparietal"
  }
 ],
 "essay": {
  "q": "1기 임신 보고서 문장 1개, 2기 biometry 문장 1개, 부인과 문장 1개를 제시하고 각 용어·약어를 분해·해석해 산부인과 초음파 어휘 체계를 설명하라.",
  "intro": "산부인과 초음파 어휘는 초기 임신 구조, 태아 측정(biometry), 태아 환경, 부인과 구조의 네 덩어리로 나뉘고, 약어와 결합형을 풀면 측정 대상이 드러난다.",
  "body": [
   "1기: \"Intrauterine gestational sac with yolk sac and embryo, CRL 12 mm, cardiac activity present\" — gestat/o(임신), CRL(crown-rump length)은 ACOG 700 기준 13 6/7주까지 가장 정확한 주수 측정이다.",
   "2기: BPD(biparietal diameter: bi- + pariet/o + -al), HC, AC, FL을 조합해 EFW를 계산하고, 양수는 MVP 또는 AFI, 태반은 anterior·posterior·fundal과 previa(내구를 덮음)·low-lying(2 cm 미만)으로 기술한다(2014 Fetal Imaging Workshop).",
   "부인과: anteverted/retroverted uterus, endometrium(endo- + metr/o + -ium)의 endometrial stripe, corpus luteum, adnexal mass를 쓰고, 접근법은 TA 또는 TV(=endovaginal)로 표기한다.",
   "ectopic(ec- + top + -ic) 관련으로 pseudogestational sac, free fluid in the cul-de-sac, PUL 같은 용어가 나오며 판정은 의사가 한다."
  ],
  "concl": "약어를 풀이와 측정 대상, 출처 있는 기준까지 연결해 말할 수 있어야 산부인과 보고서를 정확히 읽는다.",
  "kw": [
   "gestational sac",
   "yolk sac",
   "CRL",
   "BPD",
   "EFW",
   "placenta previa",
   "endovaginal",
   "endometrium",
   "adnexal"
  ]
 },
 "rel": [
  "bs-obstetrics",
  "bs-female-repro",
  "us-report"
 ]
}
);
