/* 의학용어 코넬 노트 데이터 (bs3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "bs-urinary",
 "s": "bs",
 "area": "소화·비뇨·생식",
 "title": "비뇨기계: 신장·요관·방광·요도",
 "kw": [
  "nephr/o",
  "ren/o",
  "pyel/o",
  "cyst/o",
  "hydronephrosis",
  "nephrolithiasis",
  "hematuria",
  "post-void residual"
 ],
 "cues": [
  [
   "nephr/o와 ren/o는 둘 다 \"신장\"이다. 실제 용어에서 어떻게 나뉘어 쓰이고, 초음파 보고서에서는 어느 쪽을 더 자주 보나?",
   "nephr/o는 그리스어 nephros에서 왔고 병명·시술·구조 명사를 만든다(nephritis, nephrectomy, nephrolithiasis, nephron). ren/o는 라틴어 ren에서 왔고 거의 형용사 renal로만 쓴다(renal cortex, renal pelvis, renal artery). 그래서 보고서의 구조 묘사는 \"renal ...\"이 많고, 병명은 \"nephro...\"가 많다. 참고로 KDIGO 2020 용어 합의는 환자 이해를 위해 renal보다 kidney를 쓰라고 권고해 kidney failure, acute kidney injury(AKI) 같은 표현이 늘고 있다."
  ],
  [
   "의뢰서 indication: \"Left flank pain, hematuria. R/O nephrolithiasis vs hydronephrosis.\" 각 용어를 분해해 뜻을 풀고, 초음파로 무엇을 보려는지 말하라.",
   "flank pain = 옆구리 통증. hematuria = hemat/o(혈액) + -uria(소변 상태) → 혈뇨. R/O = rule out(배제하라). nephrolithiasis = nephr/o(신장) + lith(돌) + -iasis(상태) → 신장 결석증. hydronephrosis = hydr/o(물) + nephr/o + -osis(상태) → 소변이 빠지지 못해 신우·신배가 늘어난 수신증. 즉 왼쪽 신장에 돌(echogenic focus + shadowing)이 있는지, 집합계(renal pelvis·calyces)가 늘어났는지를 확인하려는 의뢰다. 판독·진단은 의사가 한다."
  ],
  [
   "pyel/o와 py/o는 한 글자 차이다. pyelonephritis와 pyuria를 분해해 차이를 설명하라.",
   "pyel/o = 신우(renal pelvis, 그리스어 pyelos \"대야\"). py/o = 고름(pus). pyelonephritis = pyel/o + nephr/o + -itis → 신우와 신장 실질의 염증(신우신염, 대개 상행 감염). pyuria = py/o + -uria → 소변에 고름(백혈구)이 섞인 농뇨. 철자로 구분: \"pyel\"에 l이 있으면 장소(신우), 없으면 물질(고름)."
  ],
  [
   "cyst/o는 \"방광\"인데 renal cyst의 cyst는 무엇인가? cystitis, cystoscopy, renal cyst, vesicoureteral reflux를 구분하라.",
   "cyst/o(그리스어 kystis \"주머니\")는 결합형으로 쓰이면 방광(urinary bladder)이다: cystitis = 방광염, cystoscopy = 방광경 검사. 그러나 단독 명사 cyst는 \"액체가 든 주머니 병변(낭종)\"이라 renal cyst = 신장 낭종이지 방광과 무관하다. 방광의 라틴어 쪽은 vesic/o: vesicoureteral reflux(VUR) = 방광에서 요관으로 소변이 역류. 문맥 규칙: 장기 이름 결합형 자리(cysto-, -cyst-itis)면 방광, 형용사 뒤 명사(renal cyst, simple cyst)면 낭종."
  ],
  [
   "뜻을 보고 용어를 조립하라: ① 소변량이 아주 적음 ② 소변이 거의 없음 ③ 밤에 소변 보러 깸 ④ 배뇨통 ⑤ 소변량 많음. 그리고 이 다섯이 공유하는 요소는?",
   "① oliguria(olig/o 적은 + -uria) ② anuria(an- 없음 + -uria) ③ nocturia(noct/i 밤 + -uria) ④ dysuria(dys- 어려운·아픈 + -uria) ⑤ polyuria(poly- 많은 + -uria). 모두 -uria(urine의 상태) 접미사를 공유한다. 앞 접두사만 바꿔 \"양·시간·느낌\"을 표현하는 패턴이다."
  ],
  [
   "ureter와 urethra는 철자·발음·해부 위치가 헷갈린다. 각각의 경로 위치, 개수, 철자 기억법, 복수형 calyx·glomerulus의 복수는?",
   "ureter(요관, YOOR-uh-ter 또는 yoo-REE-ter)는 신장 → 방광, 좌우 2개. urethra(요도, yoo-REE-thruh)는 방광 → 몸 밖, 1개. 기억법: 경로 순서대로 알파벳 \"ureter(e-t-e-r) 먼저, urethra(-thra) 나중\", ureter에는 e가 2개 = 2개. 복수: calyx → calyces(KAY-luh-seez), glomerulus → glomeruli, cortex → cortices, pelvis → pelves. 상세 규칙은 단수·복수 변환 규칙 주제."
  ]
 ],
 "notes": "## 1. 한눈에\n- 비뇨기계(urinary system)는 신장(kidney) 2개 → 요관(ureter) 2개 → 방광(urinary bladder) 1개 → 요도(urethra) 1개로 이어지는 소변 생산·배출 경로다.\n- 이 계통 용어의 핵심은 세 가지다: ① 그리스어·라틴어 쌍(nephr/o-ren/o, cyst/o-vesic/o) ② 소변 증상을 만드는 -uria 접미사 묶음 ③ 한 글자 차이 함정(pyel/o-py/o, ureter-urethra).\n- 초음파사는 신장 크기·집합계 확장·결석·낭종, 방광 벽과 잔뇨(post-void residual)를 영상으로 기록한다. 최종 판독은 의사가 하는 것이 일반적 관행이다(기관마다 다를 수 있음).\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| nephr/o | 결합형(그) | 신장 | nephrolithiasis, nephrectomy |\n| ren/o | 결합형(라) | 신장 | renal cortex, renal artery |\n| pyel/o | 결합형 | 신우(renal pelvis) | pyelonephritis, pyelogram |\n| cali/o, calic/o | 결합형 | 신배(calyx) | caliectasis |\n| ureter/o | 결합형 | 요관 | hydroureter, ureterolithiasis |\n| cyst/o | 결합형(그) | 방광(또는 주머니) | cystitis, cystoscopy |\n| vesic/o | 결합형(라) | 방광 | vesicoureteral reflux |\n| urethr/o | 결합형 | 요도 | urethritis |\n| ur/o, urin/o | 결합형 | 소변 | urology, urinalysis |\n| -uria | 접미사 | 소변의 상태 | hematuria, oliguria |\n| lith/o | 결합형 | 돌 | nephrolithiasis, lithotripsy |\n| glomerul/o | 결합형 | 사구체 | glomerulonephritis |\n\n## 3. 구조·기능 용어\n- 신장 단면: 바깥 renal cortex(피질), 안쪽 renal medulla(수질)의 renal pyramids, 소변이 모이는 minor calyx → major calyx → renal pelvis(신우) → ureter. 혈관·요관이 드나드는 오목한 곳이 renal hilum(신문).\n- 기능 단위 nephron(네프론) = glomerulus(사구체, 여과) + Bowman capsule + 세뇨관(tubule). 혈액 검사 BUN과 creatinine, 계산값 eGFR은 여과 기능을 보는 대표 지표다.\n- 초음파 보고서는 calyces·pelvis를 묶어 collecting system(집합계)이라 부르고, 피질과 수질의 대비를 corticomedullary differentiation이라고 쓴다.\n\n~~~text\n소변 경로: glomerulus → tubule → collecting duct → minor calyx → major calyx\n         → renal pelvis → ureter → urinary bladder → urethra\n~~~\n\n## 4. 병리·증상·검사 용어\n| 용어 | 분해 | 뜻 | 초음파 맥락 |\n|---|---|---|---|\n| hematuria | hemat/o + -uria | 혈뇨 | 결석·종괴 확인 의뢰의 흔한 indication |\n| oliguria / anuria | olig/o, an- + -uria | 핍뇨 / 무뇨 | 급성 신손상(AKI) 평가에서 폐쇄 배제 |\n| dysuria / polyuria / nocturia | dys-, poly-, noct/i + -uria | 배뇨통 / 다뇨 / 야간뇨 | 방광·전립선 평가 의뢰 |\n| hydronephrosis | hydr/o + nephr/o + -osis | 수신증(집합계 확장) | \"pelvicaliectasis\"와 같은 뜻으로 쓰임 |\n| nephrolithiasis | nephr/o + lith + -iasis | 신장 결석증 | echogenic focus + posterior shadowing |\n| renal cyst | 분해 불가 명사구 | 신장 낭종 | anechoic, 얇은 벽, posterior enhancement |\n| pyelonephritis | pyel/o + nephr/o + -itis | 신우신염 | 영상은 대개 합병증 평가용 |\n| urinalysis (UA) | urin/o + -lysis | 소변 검사 | 의뢰서 동반 검사 결과 |\n| KUB | kidneys, ureters, bladder | 복부 단순 방사선 사진 | 결석 추적에 초음파와 함께 쓰임 |\n| post-void residual (PVR) | post- + void(배뇨) + residual | 배뇨 후 잔뇨량 | 배뇨 전·후 방광 부피 측정 |\n\n- hydronephrosis는 그 자체가 병이 아니라 다른 원인(결석, 협착, 임신 자궁, 역류 등)으로 소변이 막혀 생기는 결과라고 MedlinePlus는 설명한다. 그래서 보고서는 \"원인 찾기\"로 이어진다.\n- 용어 변화: KDIGO 2020 합의는 renal failure, end-stage renal disease 대신 kidney failure, acute kidney injury(AKI), chronic kidney disease(CKD)를 권고한다. 교재에는 옛 용어가 남아 있으니 둘 다 알아 둔다.\n\n## 5. 한국어 화자의 함정\n- **pyel/o vs py/o**: 신우 vs 고름. pyelonephritis(신우신염)와 pyuria(농뇨)를 섞지 않는다.\n- **cyst/o vs cyst**: 결합형이면 방광(cystitis), 단독 명사면 낭종(renal cyst). \"방광 낭종\"으로 번역하는 실수가 흔하다.\n- **ureter vs urethra**: 한국어 요관·요도처럼 한 글자 차이. 철자 ureter(e 2개, 2개 기관) / urethra(1개). urethra의 th는 \"θ\" 무성음.\n- **-uria vs -uresis**: -uria는 소변의 상태(hematuria), diuresis는 소변 생성 증가 \"과정\"(diuretic = 이뇨제).\n- **복수형**: calyx → calyces, glomerulus → glomeruli, pelvis → pelves, cortex → cortices. \"calyxes\"도 사전에 있으나 의학 문서는 calyces가 표준.\n- **renal pelvis ≠ 골반(pelvis)**: 같은 pelvis(대야)라는 단어지만 신우를 말한다. \"renal pelvis dilation\"을 \"골반 확장\"으로 읽지 않는다.\n- **void**: 일상어 \"비어 있음\"이 아니라 동사 \"배뇨하다\". pre-void / post-void 이미지.\n- 발음: nephrolithiasis(nef-roh-lih-THY-uh-sis)는 -iasis의 i에 강세. ureter는 사전에 두 강세가 모두 실려 있다(YOOR-uh-ter, yoo-REE-ter).\n\n## 6. 초음파 현장 연결\n- 의뢰서 indication 예: \"Flank pain, hematuria\", \"Elevated creatinine, r/o obstruction\", \"Recurrent UTI\", \"Urinary retention, check PVR\".\n- 테크니컬 워크시트·보고서 문장 예(직접 작성한 예문):\n  - \"Moderate left hydronephrosis with dilated calyces. No ureteral jet visualized on the left.\"\n  - \"A 6 mm echogenic focus with posterior acoustic shadowing in the right lower pole, consistent with nephrolithiasis.\"\n  - \"Simple-appearing anechoic cyst in the left upper pole with posterior acoustic enhancement.\"\n  - \"Pre-void bladder volume 410 mL; post-void residual 35 mL.\" (예문 숫자일 뿐 기준값이 아님)\n- 에코 묘사(anechoic, shadowing)는 에코 기술 용어 주제와 병변 묘사 언어 주제에서 상세히 다룬다.\n\n## 7. 분해 연습\n~~~text\nglomerulonephritis = glomerul/o (사구체) + nephr/o (신장) + -itis (염증)\nhydroureteronephrosis = hydr/o (물) + ureter/o (요관) + nephr/o (신장) + -osis (상태)\nvesicoureteral = vesic/o (방광) + ureter/o (요관) + -al (~의)\nlithotripsy = lith/o (돌) + -tripsy (부수기)\n~~~\n> 메타인지 포인트: \"cyst\"를 보면 자동으로 방광을 떠올리는지, \"pyel\"과 \"py\"를 1초 안에 구분하는지 스스로 시험해 보라. 의뢰서 한 줄을 받아 장기(어디) · 상태(무엇) · 증상(-uria)으로 세 칸 분류가 바로 되면 이 주제를 아는 것이다.",
 "sum": "비뇨기계 용어는 nephr/o(그)·ren/o(라), cyst/o(그)·vesic/o(라) 같은 쌍 어근과 hematuria·oliguria·dysuria 등 -uria 증상 묶음이 뼈대다. pyel/o(신우)와 py/o(고름), 결합형 cyst/o(방광)와 명사 cyst(낭종), ureter와 urethra가 대표 함정이며, 초음파에서는 hydronephrosis·nephrolithiasis·renal cyst·post-void residual이 핵심 표현이다.",
 "terms": [
  {
   "t": "nephrolithiasis",
   "parts": "nephr/o (신장) + lith (돌) + -iasis (상태)",
   "ko": "신장 결석증",
   "pron": "nef-roh-lih-THY-uh-sis"
  },
  {
   "t": "hydronephrosis",
   "parts": "hydr/o (물) + nephr/o (신장) + -osis (상태)",
   "ko": "수신증 — 소변이 막혀 신우·신배가 늘어난 상태",
   "pron": "hy-droh-nih-FROH-sis"
  },
  {
   "t": "pyelonephritis",
   "parts": "pyel/o (신우) + nephr/o (신장) + -itis (염증)",
   "ko": "신우신염",
   "pron": "py-uh-loh-nih-FRY-tis"
  },
  {
   "t": "hematuria",
   "parts": "hemat/o (혈액) + -uria (소변 상태)",
   "ko": "혈뇨",
   "pron": "hee-muh-TOOR-ee-uh"
  },
  {
   "t": "oliguria",
   "parts": "olig/o (적은) + -uria (소변 상태)",
   "ko": "핍뇨 — 소변량이 매우 적음",
   "pron": "ol-ih-GYOOR-ee-uh"
  },
  {
   "t": "anuria",
   "parts": "an- (없음) + -uria (소변 상태)",
   "ko": "무뇨 — 소변이 거의 나오지 않음",
   "pron": "an-YOOR-ee-uh"
  },
  {
   "t": "dysuria",
   "parts": "dys- (어려운·아픈) + -uria (소변 상태)",
   "ko": "배뇨통·배뇨 곤란",
   "pron": "dis-YOOR-ee-uh"
  },
  {
   "t": "nocturia",
   "parts": "noct/i (밤) + -uria (소변 상태)",
   "ko": "야간뇨",
   "pron": "nok-TYOOR-ee-uh"
  },
  {
   "t": "glomerulus",
   "parts": "분해 불가 — 라틴어 glomus(실뭉치) + 지소사 -ulus; 복수 glomeruli",
   "ko": "사구체 — 네프론의 여과 모세혈관 뭉치",
   "pron": "gloh-MER-yuh-lus"
  },
  {
   "t": "calyx",
   "parts": "분해 불가 — 그리스어 kalyx(꽃받침); 복수 calyces",
   "ko": "신배 — 신유두에서 소변을 받는 컵 모양 공간",
   "pron": "KAY-liks"
  },
  {
   "t": "urinalysis",
   "parts": "urin/o (소변) + -lysis (분해·분석)",
   "ko": "소변 검사(UA)",
   "pron": "yoor-ih-NAL-ih-sis"
  },
  {
   "t": "vesicoureteral reflux",
   "parts": "vesic/o (방광) + ureter/o (요관) + -al (~의) + reflux (역류)",
   "ko": "방광요관 역류(VUR)",
   "pron": "ves-ih-koh-yoo-REE-ter-ul REE-fluks"
  },
  {
   "t": "post-void residual",
   "parts": "post- (후) + void (배뇨) + residual (남은 것)",
   "ko": "배뇨 후 잔뇨량(PVR)",
   "pron": "pohst-VOYD rih-ZIJ-oo-ul"
  },
  {
   "t": "KUB",
   "parts": "kidneys, ureters, bladder",
   "ko": "신장·요관·방광을 포함한 복부 단순 방사선 사진",
   "pron": "K-U-B"
  }
 ],
 "parts": [
  {
   "p": "nephr/o",
   "k": "cf",
   "ko": "신장(그리스어)",
   "ex": "nephrolithiasis"
  },
  {
   "p": "ren/o",
   "k": "cf",
   "ko": "신장(라틴어)",
   "ex": "renal"
  },
  {
   "p": "pyel/o",
   "k": "cf",
   "ko": "신우",
   "ex": "pyelonephritis"
  },
  {
   "p": "py/o",
   "k": "cf",
   "ko": "고름",
   "ex": "pyuria"
  },
  {
   "p": "cyst/o",
   "k": "cf",
   "ko": "방광(또는 주머니)",
   "ex": "cystitis"
  },
  {
   "p": "vesic/o",
   "k": "cf",
   "ko": "방광(라틴어)",
   "ex": "vesicoureteral"
  },
  {
   "p": "ureter/o",
   "k": "cf",
   "ko": "요관",
   "ex": "hydroureter"
  },
  {
   "p": "urethr/o",
   "k": "cf",
   "ko": "요도",
   "ex": "urethritis"
  },
  {
   "p": "glomerul/o",
   "k": "cf",
   "ko": "사구체",
   "ex": "glomerulonephritis"
  },
  {
   "p": "lith/o",
   "k": "cf",
   "ko": "돌",
   "ex": "lithotripsy"
  },
  {
   "p": "-uria",
   "k": "suffix",
   "ko": "소변의 상태",
   "ex": "hematuria"
  },
  {
   "p": "olig-",
   "k": "prefix",
   "ko": "적은",
   "ex": "oliguria"
  }
 ],
 "essay": {
  "q": "\"Left flank pain and hematuria; elevated creatinine. R/O hydronephrosis.\" 라는 신장 초음파 의뢰서를 받았다. 의뢰서와 예상 보고서 문장의 용어를 분해·해석하고, 비뇨기계 용어 체계(쌍 어근, -uria 묶음, 함정)를 설명하라.",
  "intro": "이 의뢰서는 증상(hematuria), 검사 수치(creatinine), 의심 상태(hydronephrosis)를 한 줄에 담고 있으며, 비뇨기계 용어는 장기 결합형 + 상태 접미사로 분해하면 체계적으로 읽힌다.",
  "body": [
   "장기 결합형: 신장은 nephr/o(병명·시술: nephrolithiasis, nephrectomy)와 ren/o(형용사 renal)로, 방광은 cyst/o와 vesic/o(vesicoureteral reflux)로 나뉜다. 신우는 pyel/o, 신배는 calyx(복수 calyces)다.",
   "증상 묶음: hematuria, oliguria, anuria, dysuria, polyuria, nocturia는 모두 -uria에 접두사·결합형을 붙여 소변의 양·시간·느낌·내용물을 표현한다.",
   "상태·병명: hydronephrosis = hydr/o + nephr/o + -osis로 집합계 확장이며 원인(결석 등)의 결과다. nephrolithiasis는 echogenic focus with posterior acoustic shadowing으로 기록된다. renal cyst의 cyst는 방광이 아니라 낭종이다.",
   "함정: pyel/o(신우)와 py/o(고름), ureter(2개, 신장→방광)와 urethra(1개, 방광→체외)를 철자로 구분하고, KDIGO 2020 권고처럼 kidney failure·AKI 같은 새 용어도 함께 알아 둔다."
  ],
  "concl": "결국 비뇨기계 의뢰서와 보고서는 \"어느 장기(nephr/o, ureter/o, cyst/o)에 어떤 상태(-osis, -iasis, -uria)\"인지로 분해하면 정확히 해석·산출할 수 있다.",
  "kw": [
   "hematuria",
   "hydronephrosis",
   "nephrolithiasis",
   "nephr/o",
   "ren/o",
   "pyel/o",
   "calyces",
   "ureter",
   "shadowing"
  ]
 },
 "rel": [
  "us-abdomen",
  "bs-male-repro",
  "wp-greek-latin"
 ]
},
{
 "id": "bs-male-repro",
 "s": "bs",
 "area": "소화·비뇨·생식",
 "title": "남성 생식기계",
 "kw": [
  "orchi/o",
  "epididym/o",
  "vas/o",
  "prostat/o",
  "cryptorchidism",
  "varicocele",
  "testicular torsion",
  "BPH"
 ],
 "cues": [
  [
   "응급실 의뢰서: \"Acute left scrotal pain, r/o testicular torsion vs epididymitis.\" 각 용어를 풀고, 초음파사가 어떤 영상(특히 Doppler)을 남겨야 하는지 용어 수준에서 설명하라.",
   "acute scrotal pain = 급성 음낭 통증. testicular torsion = 정삭(spermatic cord)이 꼬여 고환 혈류가 막히는 상태. epididymitis = epididym/o(부고환) + -itis(염증). 두 상태 모두 통증이 비슷해, 양쪽 고환을 비교하는 color/spectral Doppler 혈류 영상이 핵심이다. MedlinePlus는 torsion을 응급으로 설명하며 Doppler 초음파로 혈류를 본다고 쓴다. 혈류 소실·증가 같은 소견을 기록하고 판독은 의사가 한다."
  ],
  [
   "orchi/o, orchid/o, orch/o, test/o는 모두 고환이다. 각각 어떤 용어에서 보이며, 그리스·라틴 쌍 규칙으로 어떻게 정리하나?",
   "orch/o·orchi/o·orchid/o는 그리스어 orchis 계열로 병명·수술명을 만든다: orchitis(고환염), orchiectomy 또는 orchidectomy(고환 절제술), cryptorchidism(잠복고환). test/o는 라틴어 testis에서 와서 주로 형용사·해부 명사: testicular torsion, testes, testosterone. 신장의 nephr/o(병명)·ren/o(형용사)와 같은 패턴이다. 미국 문서는 orchiectomy가 더 흔하고 orchidectomy도 쓴다."
  ],
  [
   "hydrocele, varicocele, spermatocele는 모두 -cele로 끝난다. 각각 무엇이 \"부푼\" 것인지 분해해 구분하라.",
   "-cele = 탈장·부풀어 오른 덩이(swelling, hernia). hydrocele = hydr/o(물) + -cele → 고환을 싼 막(tunica vaginalis) 안에 액체가 고인 음낭수종. varicocele = varic/o(늘어난 정맥) + -cele → 정삭의 정맥총(pampiniform plexus)이 늘어난 정계정맥류, MedlinePlus에 따르면 대부분 왼쪽. spermatocele = spermat/o(정자) + -cele → 부고환의 정자 함유 낭종. 공통은 -cele, 차이는 앞 요소(무엇이 고였나)."
  ],
  [
   "BPH를 풀어쓰고 hyperplasia와 hypertrophy의 차이를 설명하라. 또 prostate와 prostrate의 차이는?",
   "BPH = benign prostatic hyperplasia(양성 전립선 비대증). hyper-(과다) + -plasia(형성) = 세포 \"수\"가 늘어남. hypertrophy = hyper- + -trophy(영양·성장) = 세포 \"크기\"가 커짐. BPH는 정의상 hyperplasia이고, 옛 문헌의 benign prostatic hypertrophy는 덜 정확한 표현이다. prostate(PROS-tayt)는 전립선, prostrate는 \"엎드린, 탈진한\"이라는 일반 영어로 철자 실수 1순위다(r 하나 차이)."
  ],
  [
   "뜻을 보고 용어를 조립하라: ① 정관 절제(불임 수술) ② 숨은 고환 상태 ③ 경요도 전립선 절제술 약어 ④ 경직장 초음파 약어. 그리고 vas/o의 두 가지 뜻은?",
   "① vasectomy = vas/o(정관) + -ectomy(절제) ② cryptorchidism = crypt/o(숨은) + orchid/o(고환) + -ism(상태) ③ TURP = transurethral resection of the prostate(trans- 통과 + urethr/o + -al) ④ TRUS = transrectal ultrasound(trans- + rect/o + -al), 전립선 크기 측정·생검 유도에 쓰인다. vas/o는 \"관·혈관\"이라 vasectomy에서는 정관(vas deferens), vasoconstriction에서는 혈관이다."
  ],
  [
   "복수형을 말하라: testis, epididymis, vas deferens. 그리고 testes와 testis의 발음 차이는?",
   "testis → testes(TES-teez), epididymis → epididymides(ep-ih-dih-DIM-ih-deez), vas deferens → vasa deferentia(VAY-zuh def-uh-REN-shee-uh). 단수 testis는 TES-tis로 끝이 짧은 이 소리, 복수 testes는 끝이 긴 이 \"teez\"다. 보고서는 \"Both testes are normal in size\"처럼 복수형을 자주 쓴다. 규칙은 -is → -es(단수·복수 변환 규칙 주제)."
  ]
 ],
 "notes": "## 1. 한눈에\n- 남성 생식기계는 정자를 만드는 testis(고환, 복수 testes) → 저장·성숙의 epididymis(부고환) → 운반관 vas deferens(정관) → 정낭(seminal vesicle)·전립선(prostate)의 분비물과 합쳐 urethra(요도)로 나간다.\n- 용어 뼈대: ① 고환을 뜻하는 그리스 계열 orch/o·orchi/o·orchid/o와 라틴 test/o ② 부푼 덩이 -cele 묶음 ③ 전립선 질환 약어(BPH, TURP, TRUS, PSA).\n- 초음파 맥락: scrotal ultrasound(음낭 초음파, 소부위 초음파 주제)와 전립선 평가(경복부 또는 TRUS). 비뇨기계와 요도를 공유하므로 이 둘을 묶어 genitourinary(GU)라고 부른다.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| orch/o, orchi/o, orchid/o | 결합형(그) | 고환 | orchitis, orchiectomy, cryptorchidism |\n| test/o | 결합형(라) | 고환 | testicular, testosterone |\n| epididym/o | 결합형 | 부고환 | epididymitis |\n| vas/o | 결합형 | 관(정관), 혈관 | vasectomy, vasovasostomy |\n| prostat/o | 결합형 | 전립선 | prostatitis, prostatic |\n| scrot/o | 결합형 | 음낭 | scrotal |\n| semin/i | 결합형 | 정액 | seminal vesicle |\n| spermat/o, sperm/o | 결합형 | 정자 | spermatocele, oligospermia |\n| andr/o | 결합형 | 남성 | androgen |\n| crypt/o | 결합형 | 숨은 | cryptorchidism |\n| -cele | 접미사 | 탈장·부푼 덩이 | hydrocele, varicocele |\n| trans- | 접두사 | 통과하여 | TURP, TRUS |\n\n## 3. 구조·기능 용어\n- testis 안의 seminiferous tubules(정세관)에서 정자가 생성되고, 겉은 tunica albuginea(백막), 그 바깥 두 겹 막은 tunica vaginalis(초막)다. hydrocele은 이 초막 사이에 액체가 고인 것이다.\n- epididymis는 head(caput) · body · tail로 나뉜다. 초음파 보고서는 \"epididymal head\"처럼 영어 부위명을 쓴다.\n- spermatic cord(정삭)는 vas deferens, testicular artery, pampiniform plexus(덩굴정맥얼기)를 묶은 줄이다. torsion은 이 줄이 꼬이는 것, varicocele은 이 정맥총이 늘어난 것이다.\n- prostate는 방광 아래 요도를 둘러싼다. 그래서 커지면(BPH) 소변 줄기가 약해지고 잔뇨(post-void residual)가 늘 수 있다 — 비뇨기계 주제와 연결된다.\n\n## 4. 병리·시술 용어\n| 용어 | 분해 | 뜻 | 초음파 맥락 |\n|---|---|---|---|\n| cryptorchidism | crypt/o + orchid/o + -ism | 잠복고환(undescended testis) | 서혜부·복부에서 고환 위치 찾기 |\n| hydrocele | hydr/o + -cele | 음낭수종 | 고환 주위 anechoic fluid |\n| varicocele | varic/o + -cele | 정계정맥류 | 늘어난 정맥, Valsalva로 혈류 증가 확인 |\n| spermatocele | spermat/o + -cele | 정액류(부고환 낭종) | 부고환 머리의 낭성 병변 |\n| testicular torsion | test/o + -icular + torsion(꼬임) | 고환 염전 | 응급, Doppler 혈류 비교 |\n| epididymitis / orchitis | epididym/o, orchi/o + -itis | 부고환염 / 고환염 | 혈류 증가(hyperemia)로 묘사 |\n| BPH | benign prostatic hyperplasia | 양성 전립선 비대증 | 전립선 부피·잔뇨 측정 |\n| prostatitis | prostat/o + -itis | 전립선염 | 임상 진단이 중심 |\n| vasectomy | vas/o + -ectomy | 정관 절제술 | 시술 병력으로 보고서에 등장 |\n| orchiectomy | orchi/o + -ectomy | 고환 절제술 | 수술 후 결손 기록 |\n| TURP | transurethral resection of the prostate | 경요도 전립선 절제술 | 병력·수술 후 변화 |\n| TRUS | transrectal ultrasound | 경직장 초음파 | 전립선 부피 측정·생검 유도 |\n\n- MedlinePlus: testicular torsion은 정삭이 꼬여 혈류가 끊기는 응급 상황이며 Doppler 초음파로 혈류를 확인한다. varicocele은 대부분 왼쪽에 생기며, 고령에서 갑자기 생기면 신장 종양의 신호일 수 있어 신장 초음파를 함께 하기도 한다고 설명한다.\n- PSA = prostate-specific antigen(전립선 특이 항원) 혈액 검사, DRE = digital rectal exam(직장 수지 검사). 의뢰서에 \"elevated PSA\"가 흔히 붙는다.\n\n## 5. 한국어 화자의 함정\n- **prostate vs prostrate**: r 하나가 들어가면 \"엎드린\"이라는 일반 영어. 맞춤법 검사기도 못 잡는다.\n- **orchid**: 꽃 난초와 같은 단어(구근 모양이 고환을 닮았다는 어원). orchid/o를 보고 꽃을 떠올리지 않는다.\n- **vas/o 이중 뜻**: vasectomy(정관) vs vasodilation(혈관). 문맥이 생식기인지 순환인지로 판단.\n- **-cele vs -coele(-cele)**: 탈장·부푼 덩이 -cele와 \"체강\"을 뜻하는 coel/o(celiac)는 다른 요소다. hydrocele은 \"물 덩이\"지 \"물 체강\"이 아니다.\n- **hyperplasia vs hypertrophy**: 세포 수 증가 vs 세포 크기 증가. BPH의 H는 hyperplasia.\n- **단·복수**: testis/testes, epididymis/epididymides, vas deferens/vasa deferentia. \"testises\"는 틀림.\n- **scrotal vs scrotum**: 형용사 scrotal ultrasound, 명사 the scrotum. 한국어로는 둘 다 \"음낭\"이라 품사 실수가 잦다.\n- 발음: epididymis는 ep-ih-DID-ih-mis(DID에 강세), cryptorchidism은 krip-TOR-kih-diz-um.\n\n## 6. 초음파 현장 연결\n- 의뢰서 indication 예: \"Acute scrotal pain\", \"Palpable scrotal mass\", \"Infertility, r/o varicocele\", \"Undescended testis\", \"Elevated PSA, prostate volume\".\n- 보고서·워크시트 예문(직접 작성):\n  - \"Absent color Doppler flow in the left testis compared with the right; findings reported to the radiologist.\"\n  - \"Small bilateral hydroceles. Testes are normal in size and echotexture.\"\n  - \"Dilated veins of the left pampiniform plexus with flow augmentation on Valsalva, consistent with varicocele.\"\n  - \"Enlarged prostate measuring 62 mL.\" (예문 숫자일 뿐 기준값이 아님)\n- 소노그래퍼는 긴급 소견을 기관 절차에 따라 판독의에게 알리고, 진단 문구는 판독의가 정한다(기관마다 다를 수 있음).\n\n## 7. 분해 연습\n~~~text\nepididymo-orchitis = epididym/o (부고환) + orchi/o (고환) + -itis (염증)\noligospermia = olig/o (적은) + sperm/o (정자) + -ia (상태)\nvasovasostomy = vas/o (정관) + vas/o (정관) + -stomy (새 구멍·연결) → 정관 복원술\ntransurethral = trans- (통과) + urethr/o (요도) + -al (~의)\n~~~\n> 메타인지 포인트: -cele 세 용어(hydro, varico, spermato)를 \"무엇이 고였나\"로 10초 안에 구분하고, BPH의 H를 정확히 풀어 말할 수 있는지 확인하라. orchi/o와 test/o 중 어느 쪽이 병명에 쓰이는지 설명하지 못하면 쌍 어근 규칙을 다시 본다.",
 "sum": "남성 생식기계 용어는 고환의 그리스 계열 orch/o·orchi/o·orchid/o(병명·수술)와 라틴 test/o(형용사), 부푼 덩이 -cele 묶음(hydrocele, varicocele, spermatocele), 전립선 약어(BPH, TURP, TRUS, PSA)가 뼈대다. 음낭 초음파에서는 testicular torsion과 epididymitis를 Doppler 혈류 용어로 기록하며, prostate/prostrate, hyperplasia/hypertrophy, testis/testes가 대표 함정이다.",
 "terms": [
  {
   "t": "cryptorchidism",
   "parts": "crypt/o (숨은) + orchid/o (고환) + -ism (상태)",
   "ko": "잠복고환 — 고환이 음낭으로 내려오지 않은 상태",
   "pron": "krip-TOR-kih-diz-um"
  },
  {
   "t": "hydrocele",
   "parts": "hydr/o (물) + -cele (부푼 덩이)",
   "ko": "음낭수종 — 고환 주위 초막에 액체가 고임",
   "pron": "HY-druh-seel"
  },
  {
   "t": "varicocele",
   "parts": "varic/o (늘어난 정맥) + -cele (부푼 덩이)",
   "ko": "정계정맥류 — 정삭 정맥총의 확장",
   "pron": "VAR-ih-koh-seel"
  },
  {
   "t": "spermatocele",
   "parts": "spermat/o (정자) + -cele (부푼 덩이)",
   "ko": "정액류 — 부고환의 정자 함유 낭종",
   "pron": "sper-MAT-uh-seel"
  },
  {
   "t": "testicular torsion",
   "parts": "test/o (고환) + -icular (~의) + torsion (꼬임)",
   "ko": "고환 염전 — 정삭이 꼬여 혈류가 막히는 응급",
   "pron": "tes-TIK-yuh-ler TOR-shun"
  },
  {
   "t": "epididymitis",
   "parts": "epididym/o (부고환) + -itis (염증)",
   "ko": "부고환염",
   "pron": "ep-ih-did-ih-MY-tis"
  },
  {
   "t": "orchitis",
   "parts": "orch/o (고환) + -itis (염증)",
   "ko": "고환염",
   "pron": "or-KY-tis"
  },
  {
   "t": "benign prostatic hyperplasia",
   "parts": "benign (양성) + prostat/o (전립선) + -ic (~의) + hyper- (과다) + -plasia (형성)",
   "ko": "양성 전립선 비대증(BPH)",
   "pron": "bih-NYN pros-TAT-ik hy-per-PLAY-zhuh"
  },
  {
   "t": "prostatitis",
   "parts": "prostat/o (전립선) + -itis (염증)",
   "ko": "전립선염",
   "pron": "pros-tuh-TY-tis"
  },
  {
   "t": "vasectomy",
   "parts": "vas/o (정관) + -ectomy (절제)",
   "ko": "정관 절제술",
   "pron": "vuh-SEK-tuh-mee"
  },
  {
   "t": "orchiectomy",
   "parts": "orchi/o (고환) + -ectomy (절제)",
   "ko": "고환 절제술(orchidectomy라고도 함)",
   "pron": "or-kee-EK-tuh-mee"
  },
  {
   "t": "TURP",
   "parts": "transurethral resection of the prostate (trans- 통과 + urethr/o 요도 + -al)",
   "ko": "경요도 전립선 절제술",
   "pron": "T-U-R-P"
  },
  {
   "t": "TRUS",
   "parts": "transrectal ultrasound (trans- 통과 + rect/o 직장 + -al)",
   "ko": "경직장 초음파 — 전립선 부피 측정·생검 유도",
   "pron": "T-R-U-S"
  },
  {
   "t": "epididymis",
   "parts": "분해 불가 — 그리스어 epi(위) + didymos(쌍둥이=고환); 복수 epididymides",
   "ko": "부고환",
   "pron": "ep-ih-DID-ih-mis"
  }
 ],
 "parts": [
  {
   "p": "orchi/o",
   "k": "cf",
   "ko": "고환(그리스어)",
   "ex": "orchiectomy"
  },
  {
   "p": "orchid/o",
   "k": "cf",
   "ko": "고환(그리스어)",
   "ex": "cryptorchidism"
  },
  {
   "p": "test/o",
   "k": "cf",
   "ko": "고환(라틴어)",
   "ex": "testicular"
  },
  {
   "p": "epididym/o",
   "k": "cf",
   "ko": "부고환",
   "ex": "epididymitis"
  },
  {
   "p": "vas/o",
   "k": "cf",
   "ko": "관(정관)·혈관",
   "ex": "vasectomy"
  },
  {
   "p": "prostat/o",
   "k": "cf",
   "ko": "전립선",
   "ex": "prostatitis"
  },
  {
   "p": "scrot/o",
   "k": "cf",
   "ko": "음낭",
   "ex": "scrotal"
  },
  {
   "p": "semin/i",
   "k": "cf",
   "ko": "정액",
   "ex": "seminal vesicle"
  },
  {
   "p": "spermat/o",
   "k": "cf",
   "ko": "정자",
   "ex": "spermatocele"
  },
  {
   "p": "crypt/o",
   "k": "cf",
   "ko": "숨은",
   "ex": "cryptorchidism"
  },
  {
   "p": "-cele",
   "k": "suffix",
   "ko": "탈장·부푼 덩이",
   "ex": "hydrocele"
  },
  {
   "p": "trans-",
   "k": "prefix",
   "ko": "통과하여·가로질러",
   "ex": "transrectal"
  }
 ],
 "essay": {
  "q": "\"Acute left scrotal pain, r/o testicular torsion vs epididymitis\" 의뢰서로 음낭 초음파를 한다. 의뢰서와 예상 소견 문장의 용어를 분해·해석하고, 남성 생식기계 용어 체계(고환 쌍 어근, -cele 묶음, 전립선 약어)를 설명하라.",
  "intro": "이 의뢰서는 같은 증상(급성 음낭 통증)을 일으키는 두 상태를 구분하려는 것으로, 용어를 장기 결합형과 상태 접미사로 분해하면 무엇을 기록해야 하는지가 드러난다.",
  "body": [
   "고환 어근: 병명·수술명은 그리스 계열 orch/o·orchi/o·orchid/o(orchitis, orchiectomy, cryptorchidism), 형용사·해부 명사는 라틴 test/o(testicular torsion, testes)로 쓴다. 부고환은 epididym/o로 epididymitis가 된다.",
   "testicular torsion은 spermatic cord가 꼬여 혈류가 막히는 응급(MedlinePlus)이므로 양쪽 고환의 color Doppler 혈류 비교가 핵심 영상이고, epididymitis는 염증에 의한 혈류 증가(hyperemia)로 묘사된다. 판독은 의사가 한다.",
   "-cele 묶음: hydrocele(액체), varicocele(늘어난 pampiniform plexus 정맥, 대부분 왼쪽), spermatocele(정자 함유 낭종)는 공통 접미사 -cele에 무엇이 고였는지를 앞 요소로 붙인다.",
   "전립선 약어: BPH = benign prostatic hyperplasia(세포 수 증가, hypertrophy와 구분), TURP = transurethral resection of the prostate, TRUS = transrectal ultrasound. prostate와 prostrate 철자를 구분한다."
  ],
  "concl": "결국 남성 생식기계 용어는 고환 쌍 어근, -cele 묶음, 전립선 약어 세 축으로 정리하면 의뢰서 해석과 Doppler 소견 기록을 정확하게 할 수 있다.",
  "kw": [
   "testicular torsion",
   "epididymitis",
   "Doppler",
   "orchi",
   "hydrocele",
   "varicocele",
   "BPH",
   "hyperplasia",
   "TRUS"
  ]
 },
 "rel": [
  "us-small-parts",
  "bs-urinary",
  "bs-female-repro"
 ]
},
{
 "id": "bs-female-repro",
 "s": "bs",
 "area": "소화·비뇨·생식",
 "title": "여성 생식기계와 월경 용어",
 "kw": [
  "hyster/o",
  "metr/o",
  "oophor/o",
  "salping/o",
  "endometrium",
  "adnexa",
  "leiomyoma",
  "menorrhagia"
 ],
 "cues": [
  [
   "hyster/o, metr/o, uter/o는 모두 자궁이다. 각 요소가 들어간 대표 용어를 하나씩 들고, metr/o가 -metry(측정)와 어떻게 다른지 설명하라.",
   "hyster/o(그리스어 hystera): hysterectomy(자궁 절제술), hysteroscopy. metr/o(그리스어 metra): endometrium(자궁내막), myometrium(자궁근층), endometriosis. uter/o(라틴어 uterus): uterine fibroid, intrauterine. -metry·metr/o(측정, 그리스어 metron)는 다른 어원이다: biometry, sonometry. 구분법: 앞에 endo-·myo-·peri-가 붙거나 -itis·-osis가 오면 자궁, 접미사 자리에서 -metry(-ia 없이 y로 끝남)이면 측정."
  ],
  [
   "골반 초음파 보고서: \"Bulky uterus with multiple hypoechoic intramural and subserosal leiomyomas. Bilateral adnexa unremarkable.\" 용어를 분해해 해석하라.",
   "bulky uterus = 커진 자궁. hypoechoic = hypo-(낮은) + echo + -ic → 주변보다 어둡게 보이는. intramural = intra-(안) + mural(벽) → 자궁 근육벽 안. subserosal = sub-(아래) + serosa(장막) → 바깥 막 바로 아래. leiomyoma = lei/o(매끈한) + my/o(근육) + -oma(종양) → 평활근종, 흔히 fibroid. MedlinePlus는 위치에 따라 intramural, submucosal, subserosal, pedunculated로 나눈다. adnexa = 자궁 부속기(난소·난관·주변 인대), unremarkable = 특이 소견 없음. 판독은 의사가 한다."
  ],
  [
   "endometriosis와 adenomyosis, endometrioma를 구분하라. 세 용어 모두 자궁내막 조직과 관련 있다.",
   "endometriosis = endo-(안) + metr/o(자궁) + -osis → 자궁내막과 비슷한 조직이 자궁 \"밖\"(난소, 골반 복막 등)에 자라는 질환. adenomyosis = aden/o(샘) + my/o(근육) + -osis → 내막 조직이 자궁 \"근층(myometrium) 안\"으로 파고든 상태. endometrioma = endometri/o + -oma → 난소에 생긴 자궁내막증 낭종(흔히 chocolate cyst). 위치로 구분: 밖(endometriosis) / 근층 안(adenomyosis) / 난소 낭종(endometrioma)."
  ],
  [
   "-rrhea와 -rrhagia의 차이로 amenorrhea, dysmenorrhea, menorrhagia, metrorrhagia를 풀어라. 그리고 FIGO가 이 용어들에 대해 무엇을 권고했나?",
   "-rrhea = 흐름(flow), -rrhagia = 터져 나옴·과다 출혈. amenorrhea = a-(없음) + men/o(월경) + -rrhea → 무월경. dysmenorrhea = dys-(아픈) + men/o + -rrhea → 월경통. menorrhagia = men/o + -rrhagia → 과다 월경. metrorrhagia = metr/o(자궁) + -rrhagia → 월경 사이 불규칙 자궁 출혈. FIGO 2018 개정(Munro 외)은 menorrhagia·metrorrhagia·oligomenorrhea 같은 용어가 정의가 모호해 버려졌다고 밝히고 heavy menstrual bleeding(HMB), abnormal uterine bleeding(AUB) 같은 표현을 쓴다. 교재·의뢰서에는 옛 용어가 남아 있어 둘 다 알아야 한다."
  ],
  [
   "뜻을 보고 용어를 조립하라: ① 난소 절제 ② 난관 절제 ③ 자궁 절제 ④ 질확대경 검사 ⑤ 유방 촬영. 그리고 TAH-BSO를 풀어라.",
   "① oophorectomy(oophor/o 난소 + -ectomy) ② salpingectomy(salping/o 난관 + -ectomy) ③ hysterectomy(hyster/o + -ectomy) ④ colposcopy(colp/o 질 + -scopy) ⑤ mammography(mamm/o 유방 + -graphy). TAH-BSO = total abdominal hysterectomy with bilateral salpingo-oophorectomy(복식 전자궁 절제 + 양측 난관난소 절제). 보고서 병력란에 \"s/p TAH-BSO\"(status post, ~를 받은 후)로 자주 나온다."
  ],
  [
   "PCOS는 2026년에 이름이 바뀌었다. 새 이름과 그 배경, 그리고 salping/o·cervic/o가 다른 계통에서 다른 뜻으로 쓰이는 함정을 말하라.",
   "PCOS(polycystic ovary syndrome, 다낭성 난소 증후군)는 2026년 5월 Endocrine Society 등 50여 단체가 참여한 합의로 PMOS(polyendocrine metabolic ovarian syndrome)로 개명이 발표됐다(The Lancet 동시 게재). \"cyst\"라는 이름이 실제 낭종이 아닌 난포를 가리켜 오해를 낳고 대사·내분비 특징을 담지 못한다는 이유이며, 3년 전환 후 2028 국제 지침에서 완전 적용될 예정이라 당분간 두 이름이 함께 쓰인다. 함정: salping/o는 난관이지만 이관(eustachian tube)도 뜻한다(salpingitis는 문맥 확인). cervic/o는 자궁경부이지만 목(cervical spine, cervical lymph node)도 뜻한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 여성 생식기계: ovary(난소, 복수 ovaries) → fallopian tube(난관, uterine tube) → uterus(자궁: fundus·body·cervix) → vagina(질). 난소·난관과 주변 인대를 묶어 adnexa(부속기)라고 부른다.\n- 용어 뼈대: ① 그리스·라틴 쌍(hyster/o·metr/o-uter/o, oophor/o-ovari/o, colp/o-vagin/o) ② 자궁벽 세 층(endometrium, myometrium, perimetrium) ③ 월경 용어 men/o + -arche·-pause·-rrhea·-rrhagia.\n- 초음파 맥락: pelvic ultrasound(경복부 TAUS, 경질 TVUS)에서 자궁·내막·난소·부속기를 기록한다. 워크시트에는 LMP(last menstrual period, 마지막 월경 시작일)를 늘 적는다. 산과 용어는 산과 주제, 영상 묘사는 산부인과 초음파 용어 주제.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| gynec/o | 결합형 | 여성 | gynecology |\n| hyster/o | 결합형(그) | 자궁 | hysterectomy, hysteroscopy |\n| metr/o, metri/o | 결합형(그) | 자궁 | endometrium, metrorrhagia |\n| uter/o | 결합형(라) | 자궁 | uterine, intrauterine |\n| oophor/o | 결합형(그) | 난소 | oophorectomy |\n| ovari/o | 결합형(라) | 난소 | ovarian cyst |\n| salping/o | 결합형 | 난관(또는 이관) | salpingectomy, hydrosalpinx |\n| colp/o | 결합형(그) | 질 | colposcopy |\n| vagin/o | 결합형(라) | 질 | transvaginal |\n| cervic/o | 결합형 | 자궁경부(또는 목) | cervical, cervicitis |\n| mamm/o, mast/o | 결합형 | 유방 | mammography, mastectomy |\n| men/o | 결합형 | 월경(달) | amenorrhea, menopause |\n| -arche | 접미사 | 시작 | menarche |\n| -rrhea / -rrhagia | 접미사 | 흐름 / 과다 출혈 | dysmenorrhea / menorrhagia |\n\n## 3. 구조·기능 용어\n- 자궁벽: endometrium(내막, 주기에 따라 두께·모양이 변함), myometrium(근층), perimetrium(바깥 장막, serosa). endo-(안) · myo-(근육) · peri-(주위) 접두사만 바꾼 세 단어다.\n- 자궁 부위: fundus(바닥, 위쪽 둥근 부분), body(corpus), cervix(경부, 복수 cervices). 자궁 기울기 anteverted · retroverted(상세는 방향 용어 주제).\n- 난소 안의 follicle(난포)이 배란 후 corpus luteum(황체)이 된다. 보고서의 \"follicular cyst\", \"corpus luteum cyst\"는 기능성 낭종이다.\n- 월경 용어: menarche(초경) · menses(월경) · menopause(폐경) · LMP. postmenopausal은 폐경 후.\n\n## 4. 병리·시술 용어\n| 용어 | 분해 | 뜻 | 초음파 맥락 |\n|---|---|---|---|\n| leiomyoma (fibroid) | lei/o + my/o + -oma | 자궁 평활근종 | intramural·submucosal·subserosal·pedunculated로 위치 기술 |\n| endometriosis | endo- + metr/o + -osis | 자궁내막증(자궁 밖) | 난소 endometrioma로 보임 |\n| adenomyosis | aden/o + my/o + -osis | 자궁선근증(근층 안) | 근층이 두꺼워지고 불균질 |\n| ovarian cyst | ovari/o + -an + cyst | 난소 낭종 | anechoic, 얇은 벽 |\n| PCOS → PMOS | polycystic ovary syndrome | 다낭성 난소 증후군 | 다수의 작은 난포 |\n| PID | pelvic inflammatory disease | 골반염 | hydrosalpinx·pyosalpinx 동반 가능 |\n| amenorrhea | a- + men/o + -rrhea | 무월경 | 의뢰서 indication |\n| menorrhagia (HMB) | men/o + -rrhagia | 과다 월경 | 근종·내막 평가 의뢰 |\n| hysterectomy | hyster/o + -ectomy | 자궁 절제술 | 병력 \"s/p hysterectomy\" |\n| salpingo-oophorectomy | salping/o + oophor/o + -ectomy | 난관난소 절제술 | 병력 BSO |\n| D&C | dilation and curettage | 경부 확장·소파술 | 병력·시술 후 평가 |\n| colposcopy | colp/o + -scopy | 질확대경 검사 | 경부 이상 추적 |\n\n- MedlinePlus는 자궁근종을 대개 양성 종양으로 설명하며 다른 이름으로 leiomyoma, fibromyoma, myoma를 든다.\n- 용어 변화 두 가지: ① FIGO 2018 개정(Munro 외)은 menorrhagia·metrorrhagia·oligomenorrhea를 버린 용어로 보고 heavy menstrual bleeding(HMB), abnormal uterine bleeding(AUB)을 쓴다. ② PCOS는 2026년 5월 PMOS로 개명 발표(Endocrine Society 보도자료, 3년 전환, 2028 국제 지침 완전 적용). 교재·의뢰서에는 옛 이름이 한동안 남는다.\n\n## 5. 한국어 화자의 함정\n- **metr/o(자궁) vs -metry(측정)**: endometrium은 자궁, biometry는 측정. 어원이 다르다.\n- **men/o(월경) vs mening/o(뇌막)**: menorrhagia와 meningitis를 시작 글자만 보고 섞지 않는다.\n- **-rrhea vs -rrhagia vs -rrhaphy**: 흐름 / 과다 출혈 / 봉합. r이 두 개, h가 묵음인 철자에 주의(menorrhagia, dysmenorrhea).\n- **oophor/o 철자·발음**: o가 셋(oo-pho-r). oh-uh-fuh-REK-tuh-mee처럼 앞 oo를 \"오-어\"로 나눠 읽는다.\n- **salping/o, cervic/o 이중 뜻**: 난관 또는 이관, 자궁경부 또는 목. cervical lymph node는 목 림프절이다.\n- **adnexa는 복수 취급**: \"the adnexa are unremarkable\", 형용사 adnexal mass. 단수 adnexum은 거의 쓰지 않는다.\n- **단·복수**: ovary/ovaries, cervix/cervices, salpinx/salpinges, myoma/myomas(myomata), uterus/uteri.\n- **영국식 철자**: gynaecology, oestrogen, haemorrhage. 미국 문서는 gynecology, estrogen, hemorrhage.\n\n## 6. 초음파 현장 연결\n- 의뢰서 indication 예: \"Pelvic pain\", \"AUB / HMB\", \"Postmenopausal bleeding\", \"Palpable pelvic mass\", \"Amenorrhea\", \"IUD location\".\n- 워크시트 항목: LMP, 경복부·경질 여부(TA/TV), 자궁 크기, endometrial thickness, 양측 난소 크기·병변, free fluid.\n- 보고서·워크시트 예문(직접 작성):\n  - \"Anteverted uterus. Endometrium is homogeneous. A 3 cm hypoechoic submucosal leiomyoma distorts the endometrial cavity.\"\n  - \"Right ovary contains a 2.5 cm anechoic simple-appearing cyst, likely follicular.\"\n  - \"Left adnexal tubular fluid-filled structure, suggestive of hydrosalpinx.\"\n- 경질 초음파는 환자 동의·설명·보호자(chaperone) 정책이 기관마다 있다(환자 소통 주제).\n\n## 7. 분해 연습\n~~~text\nhydrosalpinx = hydr/o (물) + salpinx (난관) → 복수 hydrosalpinges\nendometrioma = endo- (안) + metri/o (자궁) + -oma (종양·덩이)\noligomenorrhea = olig/o (적은) + men/o (월경) + -rrhea (흐름)\nintrauterine = intra- (안) + uter/o (자궁) + -ine (~의)\n~~~\n> 메타인지 포인트: hyster/o · metr/o · uter/o를 각각 어느 품사·용어 자리에서 쓰는지 설명할 수 있는지, endometriosis · adenomyosis · endometrioma를 \"어디에 있나\"로 즉시 구분하는지 점검하라. 옛 용어(menorrhagia, PCOS)와 새 용어(HMB, PMOS)를 짝지어 말하지 못하면 아직 현장 수준이 아니다.",
 "sum": "여성 생식기계 용어는 자궁 hyster/o·metr/o(그)와 uter/o(라), 난소 oophor/o·ovari/o, 질 colp/o·vagin/o 쌍과 endometrium·myometrium·perimetrium, 월경 men/o + -arche·-pause·-rrhea·-rrhagia가 뼈대다. 초음파에서는 leiomyoma 위치(intramural·submucosal·subserosal), adnexa, endometriosis·adenomyosis 구분이 핵심이며, FIGO의 HMB·AUB와 2026년 PCOS→PMOS 개명처럼 바뀐 용어도 함께 알아야 한다.",
 "terms": [
  {
   "t": "hysterectomy",
   "parts": "hyster/o (자궁) + -ectomy (절제)",
   "ko": "자궁 절제술",
   "pron": "his-tuh-REK-tuh-mee"
  },
  {
   "t": "oophorectomy",
   "parts": "oophor/o (난소) + -ectomy (절제)",
   "ko": "난소 절제술",
   "pron": "oh-uh-fuh-REK-tuh-mee"
  },
  {
   "t": "salpingectomy",
   "parts": "salping/o (난관) + -ectomy (절제)",
   "ko": "난관 절제술",
   "pron": "sal-pin-JEK-tuh-mee"
  },
  {
   "t": "endometrium",
   "parts": "endo- (안) + metri/o (자궁) + -um (명사)",
   "ko": "자궁내막",
   "pron": "en-doh-MEE-tree-um"
  },
  {
   "t": "myometrium",
   "parts": "my/o (근육) + metri/o (자궁) + -um (명사)",
   "ko": "자궁근층",
   "pron": "my-oh-MEE-tree-um"
  },
  {
   "t": "adnexa",
   "parts": "분해 불가 — 라틴어 adnectere(붙이다)의 복수 명사",
   "ko": "자궁 부속기 — 난소·난관·주변 인대",
   "pron": "ad-NEK-suh"
  },
  {
   "t": "leiomyoma",
   "parts": "lei/o (매끈한) + my/o (근육) + -oma (종양)",
   "ko": "평활근종 — 자궁근종(fibroid)",
   "pron": "ly-oh-my-OH-muh"
  },
  {
   "t": "endometriosis",
   "parts": "endo- (안) + metri/o (자궁) + -osis (상태)",
   "ko": "자궁내막증 — 내막 유사 조직이 자궁 밖에 자람",
   "pron": "en-doh-mee-tree-OH-sis"
  },
  {
   "t": "adenomyosis",
   "parts": "aden/o (샘) + my/o (근육) + -osis (상태)",
   "ko": "자궁선근증 — 내막 조직이 근층 안으로 파고듦",
   "pron": "ad-uh-noh-my-OH-sis"
  },
  {
   "t": "menarche",
   "parts": "men/o (월경) + -arche (시작)",
   "ko": "초경",
   "pron": "MEN-ar-kee"
  },
  {
   "t": "amenorrhea",
   "parts": "a- (없음) + men/o (월경) + -rrhea (흐름)",
   "ko": "무월경",
   "pron": "ay-men-uh-REE-uh"
  },
  {
   "t": "dysmenorrhea",
   "parts": "dys- (아픈) + men/o (월경) + -rrhea (흐름)",
   "ko": "월경통",
   "pron": "dis-men-uh-REE-uh"
  },
  {
   "t": "menorrhagia",
   "parts": "men/o (월경) + -rrhagia (과다 출혈)",
   "ko": "과다 월경 — FIGO 용어로는 heavy menstrual bleeding(HMB)",
   "pron": "men-uh-RAY-jee-uh"
  },
  {
   "t": "PCOS",
   "parts": "polycystic ovary syndrome (poly- 많은 + cyst 낭 + -ic); 2026년 PMOS(polyendocrine metabolic ovarian syndrome)로 개명 발표",
   "ko": "다낭성 난소 증후군",
   "pron": "P-C-O-S"
  }
 ],
 "parts": [
  {
   "p": "hyster/o",
   "k": "cf",
   "ko": "자궁(그리스어)",
   "ex": "hysterectomy"
  },
  {
   "p": "metr/o",
   "k": "cf",
   "ko": "자궁(그리스어)",
   "ex": "metrorrhagia"
  },
  {
   "p": "uter/o",
   "k": "cf",
   "ko": "자궁(라틴어)",
   "ex": "intrauterine"
  },
  {
   "p": "oophor/o",
   "k": "cf",
   "ko": "난소(그리스어)",
   "ex": "oophorectomy"
  },
  {
   "p": "ovari/o",
   "k": "cf",
   "ko": "난소(라틴어)",
   "ex": "ovarian"
  },
  {
   "p": "salping/o",
   "k": "cf",
   "ko": "난관(또는 이관)",
   "ex": "salpingectomy"
  },
  {
   "p": "colp/o",
   "k": "cf",
   "ko": "질(그리스어)",
   "ex": "colposcopy"
  },
  {
   "p": "vagin/o",
   "k": "cf",
   "ko": "질(라틴어)",
   "ex": "transvaginal"
  },
  {
   "p": "cervic/o",
   "k": "cf",
   "ko": "자궁경부(또는 목)",
   "ex": "cervicitis"
  },
  {
   "p": "men/o",
   "k": "cf",
   "ko": "월경",
   "ex": "dysmenorrhea"
  },
  {
   "p": "-arche",
   "k": "suffix",
   "ko": "시작",
   "ex": "menarche"
  },
  {
   "p": "-rrhagia",
   "k": "suffix",
   "ko": "과다 출혈·터져 나옴",
   "ex": "menorrhagia"
  }
 ],
 "essay": {
  "q": "\"Pelvic pain and heavy menstrual bleeding. LMP 12/1.\" 의뢰서로 골반 초음파를 했고, 보고서에 \"submucosal leiomyoma\"와 \"bilateral adnexa unremarkable\"이 적혔다. 의뢰서·보고서 용어를 분해·해석하고, 여성 생식기계 용어 체계(쌍 어근, 자궁벽 층, 월경 용어, 바뀐 용어)를 설명하라.",
  "intro": "이 의뢰서와 보고서는 월경 증상(heavy menstrual bleeding), 시기 정보(LMP), 구조 소견(leiomyoma, adnexa)을 담고 있어, 여성 생식기계 용어를 장기 어근·층·월경 접미사로 나눠 읽어야 정확히 해석된다.",
  "body": [
   "쌍 어근: 자궁은 hyster/o·metr/o(그리스어: hysterectomy, endometrium)와 uter/o(라틴어: uterine), 난소는 oophor/o(oophorectomy)와 ovari/o(ovarian), 난관은 salping/o, 질은 colp/o와 vagin/o다.",
   "자궁벽 층: endometrium·myometrium·perimetrium은 endo-·myo-·peri-만 바꾼 세 단어다. leiomyoma = lei/o + my/o + -oma로 평활근종이며 MedlinePlus 분류대로 submucosal(내막 바로 아래)·intramural·subserosal·pedunculated로 위치를 기술한다.",
   "월경 용어: men/o에 -arche(menarche), -pause(menopause), -rrhea(amenorrhea, dysmenorrhea), -rrhagia(menorrhagia)를 붙인다. LMP는 last menstrual period로 워크시트 필수 항목이다.",
   "바뀐 용어와 부속기: FIGO 2018 개정은 menorrhagia 대신 heavy menstrual bleeding(HMB)과 AUB를 쓰고, PCOS는 2026년 PMOS로 개명 발표됐다. adnexa는 난소·난관·인대를 묶은 복수 명사로 unremarkable은 특이 소견 없음이다."
  ],
  "concl": "결국 여성 생식기계 용어는 쌍 어근, 자궁벽 세 층, men/o 월경 접미사, 옛 용어와 새 용어의 짝으로 정리하면 의뢰서와 보고서를 정확히 해석·산출할 수 있다.",
  "kw": [
   "leiomyoma",
   "submucosal",
   "adnexa",
   "endometrium",
   "hyster",
   "oophor",
   "menorrhagia",
   "heavy menstrual bleeding",
   "LMP"
  ]
 },
 "rel": [
  "us-obgyn",
  "bs-obstetrics",
  "bs-male-repro"
 ]
}
);
