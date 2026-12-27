/* 의학용어 코넬 노트 데이터 (us3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "us-abdomen",
 "s": "us",
 "area": "복부·소부위·근골격",
 "title": "복부 초음파 용어: 간·담낭·췌장·신장·비장",
 "kw": [
  "hepatomegaly",
  "echotexture",
  "cholelithiasis",
  "sonographic Murphy sign",
  "pericholecystic fluid",
  "hydronephrosis",
  "splenomegaly",
  "ascites"
 ],
 "cues": [
  [
   "보고서 문장: \"The gallbladder contains multiple mobile echogenic foci with posterior acoustic shadowing. No gallbladder wall thickening or pericholecystic fluid. Sonographic Murphy sign is negative.\" 단어를 분해해 해석하고, 이 네 가지 묘사가 각각 무엇을 확인하려는 것인지 말하라.",
   "echogenic foci = 밝게(고에코) 보이는 점·덩어리들, mobile = 체위를 바꾸면 움직임, posterior acoustic shadowing = 뒤쪽에 검은 그림자 → 함께 쓰이면 cholelithiasis(chol/e 담즙 + lith 돌 + -iasis 상태, 담석증)를 묘사하는 전형 문장. 이어지는 wall thickening, pericholecystic fluid(peri- 주위 + cholecyst/o 담낭 + -ic), sonographic Murphy sign은 담낭 염증(cholecystitis) 쪽 소견이 있는지 점검하는 항목이고, 여기서는 모두 음성으로 기록했다. 소노그래퍼는 이렇게 소견을 묘사하고, \"acute cholecystitis\"라는 판정은 판독의가 내린다(기관마다 범위는 다를 수 있음)."
  ],
  [
   "담낭 안의 gallstone, sludge, polyp은 모두 \"담낭 안의 밝은 것\"이다. 세 용어를 묘사 단어(이동성·그림자·층)로 어떻게 구분해 쓰나?",
   "gallstone(담석) = echogenic, 보통 posterior acoustic shadowing이 있고 체위 변경 시 mobile. biliary sludge(담즙 찌꺼기) = 낮은 에코의 침전물이 가라앉아 layering(층)을 이루고 대개 그림자가 없으며 천천히 움직인다. gallbladder polyp(용종) = 벽에 붙어 있어 nonmobile, 그림자 없음(nonshadowing). 즉 판단 축은 mobile vs fixed, shadowing 유무, layering 여부 세 가지다."
  ],
  [
   "clinical Murphy sign과 sonographic Murphy sign의 차이를 설명하라. 철자·대문자 표기도 짚어라.",
   "clinical Murphy sign = 진찰자가 오른쪽 갈비뼈 아래(right hypochondrium)를 누른 채 환자가 숨을 들이쉬게 했을 때 통증으로 흡기가 멈추는 것. sonographic Murphy sign = 탐촉자(transducer)로 화면에 보이는 담낭 바로 위를 눌렀을 때 압통이 가장 심한 것(Radiopaedia 정리). 차이는 \"어디를 누르는지 영상으로 확인했느냐\". Murphy는 사람 이름(eponym)이라 대문자 M, 보고서에는 positive/negative로 쓴다. 진통제를 맞은 환자는 결과 해석이 달라질 수 있다는 점도 문헌에서 다룬다."
  ],
  [
   "의뢰서 \"Elevated LFTs, r/o fatty liver\"와 보고서 \"The liver is enlarged with diffusely increased echogenicity and coarse echotexture. Nodular contour.\" 를 해석하라. 어느 단어가 묘사이고 어느 것이 진단명인가?",
   "LFTs = liver function tests(간기능 검사), r/o = rule out(배제). enlarged = hepatomegaly(hepat/o 간 + -megaly 비대)의 쉬운 말, diffusely increased echogenicity = 간 전체가 밝아짐, coarse echotexture = 내부 결이 거칠어짐, nodular contour = 표면이 울퉁불퉁함. 모두 묘사어다. fatty liver(hepatic steatosis)나 cirrhosis는 진단명이며, 밝은 간이 늘 지방간은 아니고 간경화도 비슷해 보일 수 있으므로(Radiopaedia) 판독의가 임상 정보와 함께 판정한다."
  ],
  [
   "\"콩팥깔때기와 신배가 소변으로 늘어난 상태\"를 뜻하는 용어를 조립하고, 보고서에서 정도를 어떻게 표기하는지 말하라.",
   "hydronephrosis = hydr/o (물) + nephr/o (신장) + -osis (상태). 묘사형 동의어로 pelvicaliectasis(pelv/i 깔때기 + cali 신배 + -ectasis 확장)도 쓴다. 성인 보고서는 mild/moderate/severe로 정도를 적는 경우가 많고, 신생아·영아에서는 Society for Fetal Urology(SFU) 등급 0~4가 원래 쓰였으며, 산전·산후에는 UTD(urinary tract dilation) 분류 용어도 쓴다. 좌우(right/left/bilateral) 표기를 반드시 붙인다."
  ],
  [
   "calyx, ascites, pyramid의 단·복수와 형용사형을 말하라. 한국어 화자가 ascites를 어떻게 잘못 쓰기 쉬운가?",
   "calyx → 복수 calyces(KAY-lih-seez), 형용사 calyceal. pyramid → medullary pyramids(복수 -s). ascites(uh-SY-teez)는 끝이 -s라 복수처럼 보이지만 단수 명사로 취급한다(\"Ascites is present\"). \"ascite\"라는 단수형은 없고, 형용사는 ascitic(ascitic fluid). 또 \"free fluid\"는 중립 묘사어, ascites는 복막강에 액체가 고인 상태의 이름이라 무게가 다르다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 복부 초음파(abdominal ultrasound, \"US abdomen complete\")는 간·담낭·담관·췌장·신장·비장·대동맥·IVC를 훑는다. 범위는 ACR–AIUM–SPR–SRU 복부·후복막 초음파 수행 지침(2026 개정)이 정한 장기 목록을 기관 프로토콜이 따른다.\n- 이 주제의 핵심은 장기별 **묘사 단어(descriptor)** 와 **진단명(diagnosis)** 을 구분하는 일이다. 소노그래퍼는 \"enlarged, increased echogenicity, shadowing\"을 기록하고, \"cirrhosis, acute cholecystitis\" 같은 판정은 판독의(radiologist)가 내리는 것이 미국의 일반 관행이다(기관마다 다를 수 있음).\n- 정상 수치(담관 직경, 비장 길이 등)는 나이·체격·기관 기준이 달라 여기서는 다루지 않는다. 숫자보다 문장 구조를 익히자.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| hepat/o | 결합형 | 간 | hepatomegaly, hepatic steatosis |\n| chol/e | 결합형 | 담즙 | cholelithiasis |\n| cholecyst/o | 결합형 | 담낭 | pericholecystic, cholecystitis |\n| choledoch/o | 결합형 | 총담관 | choledocholithiasis |\n| pancreat/o | 결합형 | 췌장 | pancreatic duct |\n| nephr/o, ren/o | 결합형 | 신장 | hydronephrosis, renal cortex |\n| splen/o | 결합형 | 비장 | splenomegaly |\n| -megaly | 접미사 | 비대 | hepatomegaly |\n| -iasis, -osis | 접미사 | 상태(병적) | cholelithiasis, hydronephrosis |\n| peri- | 접두사 | 주위 | pericholecystic fluid |\n\n## 3. 장기별 묘사 용어\n### 간 (liver)\n- 크기: normal size, enlarged(hepatomegaly). 윤곽(contour): smooth vs **nodular contour**.\n- 에코: **diffusely increased echogenicity**(전체가 밝아짐), 결(echotexture): homogeneous vs **coarse**/heterogeneous.\n- 지방간 묘사: Radiopaedia 정리 기준으로 B-mode 등급 I~III는 문맥 주위 에코(periportal echoes)와 횡격막이 얼마나 가려지는지로 나눈다. 다만 관찰자 간 차이가 크고, 밝은 간이 모두 지방간은 아니다.\n- focal lesion(국소 병변)은 상세는 \"병변 묘사 언어\" 주제.\n### 담낭·담관 (gallbladder, biliary tree)\n- gallstones/**cholelithiasis**, **mobile**, **posterior acoustic shadowing**, **sludge**(layering, nonshadowing), **polyp**(nonmobile, nonshadowing).\n- **gallbladder wall thickening**, **pericholecystic fluid**, **sonographic Murphy sign** positive/negative.\n- 담관: **CBD**(common bile duct) diameter, \"dilated CBD\", intrahepatic biliary dilatation. 담관에 돌이면 choledocholithiasis.\n- 상태 표현: contracted(수축된, 식후), distended(팽만), \"patient NPO\"(nil per os, 금식)는 담낭 검사 준비와 연결된다.\n### 췌장 (pancreas)\n- head, neck, body, tail, uncinate process. **pancreatic duct**(main pancreatic duct, duct of Wirsung).\n- 장 가스 때문에 자주 안 보인다: \"The pancreatic tail is obscured by overlying bowel gas.\"\n### 신장 (kidneys)\n- **renal cortex**(겉질), **medullary pyramids**(속질 피라미드), renal sinus(중심부 지방·집합계), corticomedullary differentiation(겉질–속질 구분).\n- **hydronephrosis** right/left/bilateral, 정도 mild/moderate/severe. 영아용 SFU 등급 0~4는 Society for Fetal Urology 체계(Radiopaedia: grade 3 = 신우·신배의 중등도 확장, grade 4 = 풍선처럼 부푼 신배와 피질 얇아짐).\n- renal cyst, nephrolithiasis(신장결석), echogenic kidneys.\n### 비장·복강 (spleen, peritoneal cavity)\n- **splenomegaly**, accessory spleen(splenule, 덧비장).\n- **ascites**, **free fluid**, 위치 표기 \"in Morison pouch\", \"in the pelvis\". 공간 이름은 \"초음파 해부 기준점\" 주제.\n\n## 4. 병리·소견 용어 표\n| 용어 | 분해 | 뜻 | 초음파 맥락 |\n|---|---|---|---|\n| hepatomegaly | hepat/o + -megaly | 간비대 | \"The liver is enlarged\" |\n| hepatic steatosis | hepat/o + steat/o 지방 + -osis | 지방간 | increased echogenicity로 묘사 |\n| cholelithiasis | chol/e + lith + -iasis | 담석증 | echogenic, shadowing, mobile |\n| pericholecystic fluid | peri- + cholecyst/o + -ic | 담낭 주위 액체 | 염증 점검 항목 |\n| choledocholithiasis | choledoch/o + lith + -iasis | 총담관 결석 | dilated CBD와 함께 |\n| hydronephrosis | hydr/o + nephr/o + -osis | 수신증 | 등급·좌우 표기 |\n| splenomegaly | splen/o + -megaly | 비장비대 | 길이 측정과 함께 기록 |\n| ascites | 그리스어 askos(가죽 부대) 유래 | 복수 | free fluid와 구분 |\n\n## 5. 한국어 화자의 함정\n- **ascites**를 복수로 착각해 \"ascites are\"로 쓰기 쉽다. 단수 취급, 형용사 ascitic. 발음 uh-SY-teez.\n- calyx/**calyces**, septum/septa처럼 라틴어 복수. \"calyxes\"는 쓰지 않는다. 상세는 \"단수·복수 변환 규칙\".\n- chol(e)-로 시작하는 cholecyst/o(담낭)와 choledoch/o(총담관)를 섞는다. cyst = 주머니, doch = 받아들이는 관.\n- \"shadow\"를 한국어 \"그림자 = 나쁜 것\"으로 받아들이기 쉽다. 담석의 shadowing은 오히려 돌이라는 근거다. 상세는 \"아티팩트 용어\" 주제.\n- echogenic(밝은) vs **echotexture**(결)를 혼동한다. 하나는 밝기, 하나는 질감이다.\n- Murphy sign은 eponym이라 대문자. 소유격 \"Murphy's sign\"도 쓰지만 보고서는 \"sonographic Murphy sign\"이 흔하다.\n- \"enlarged liver\"와 \"hepatomegaly\"는 같은 뜻이지만 문체가 다르다. 환자에게는 \"a little bigger than usual\"처럼 쉬운 말로(상세는 \"환자 소통\" 주제).\n\n## 6. 초음파 현장 연결\n- 의뢰서(indication): \"RUQ pain, r/o cholecystitis\", \"Elevated LFTs\", \"Flank pain, r/o hydronephrosis\", \"Abdominal distension, evaluate for ascites\".\n- 테크니컬 워크시트: \"GB: multiple mobile shadowing stones, largest 1.2 cm. Wall not thickened. No pericholecystic fluid. Sono Murphy neg. CBD measured.\"\n- 판독 보고서 소견: \"Moderate right hydronephrosis. Left kidney unremarkable.\" \"Small amount of perihepatic ascites.\"\n- 판독 보고서 인상(impression): \"Cholelithiasis without sonographic evidence of acute cholecystitis.\" 묘사 → 판정의 흐름을 읽어 내자.\n\n## 7. 분해 연습\n~~~text\npericholecystic = peri- (주위) + cholecyst/o (담낭) + -ic (형용사)\ncholedocholithiasis = choledoch/o (총담관) + lith (돌) + -iasis (상태)\nhydronephrosis = hydr/o (물) + nephr/o (신장) + -osis (상태)\nsplenomegaly = splen/o (비장) + -megaly (비대)\npelvicaliectasis = pelv/i (깔때기) + cali (신배) + -ectasis (확장)\n~~~\n> 메타인지 포인트: 보고서 문장을 보고 \"묘사어(enlarged, shadowing, layering)\"와 \"진단명(cirrhosis, cholecystitis)\"을 색깔로 나눠 표시해 보라. 둘을 섞어 말하고 있다면 아직 용어를 '뜻'으로만 알고 '역할'로는 모르는 것이다.",
 "sum": "복부 초음파 용어는 장기별 묘사어(enlarged, increased echogenicity, coarse echotexture, mobile, posterior acoustic shadowing, layering)와 진단명(hepatomegaly, cholelithiasis, hydronephrosis, splenomegaly, ascites)의 두 층으로 나뉜다. 담낭에서는 stone·sludge·polyp을 이동성·그림자·층으로 구분하고, pericholecystic fluid·wall thickening·sonographic Murphy sign을 염증 점검 항목으로 기록한다. 소노그래퍼는 묘사하고 판정은 판독의가 내리는 것이 일반 관행이다.",
 "terms": [
  {
   "t": "hepatomegaly",
   "parts": "hepat/o (간) + -megaly (비대)",
   "ko": "간비대 — 간이 정상보다 커진 상태",
   "pron": "hep-uh-toh-MEG-uh-lee"
  },
  {
   "t": "echotexture",
   "parts": "ech/o (소리·반향) + texture (결)",
   "ko": "에코 결 — 장기 내부 에코의 질감(homogeneous, coarse 등)",
   "pron": "EK-oh-teks-chur"
  },
  {
   "t": "hepatic steatosis",
   "parts": "hepat/o (간) + -ic (형용사) / steat/o (지방) + -osis (상태)",
   "ko": "지방간 — 간세포에 지방이 쌓인 상태",
   "pron": "hih-PAT-ik stee-uh-TOH-sis"
  },
  {
   "t": "cholelithiasis",
   "parts": "chol/e (담즙) + lith (돌) + -iasis (상태)",
   "ko": "담석증 — 담낭 안에 돌이 있는 상태",
   "pron": "koh-lee-lih-THY-uh-sis"
  },
  {
   "t": "biliary sludge",
   "parts": "bili/o (담즙) + -ary (형용사) / sludge (찌꺼기, 일반 영어)",
   "ko": "담즙 찌꺼기 — 가라앉아 층을 이루는 저에코 침전물",
   "pron": "BIL-ee-air-ee SLUJ"
  },
  {
   "t": "gallbladder polyp",
   "parts": "gallbladder (담낭) / polyp (그리스어 polypous 여러 발 유래)",
   "ko": "담낭 용종 — 벽에 붙어 움직이지 않는 돌출물",
   "pron": "GAWL-blad-er POL-ip"
  },
  {
   "t": "pericholecystic fluid",
   "parts": "peri- (주위) + cholecyst/o (담낭) + -ic (형용사)",
   "ko": "담낭 주위 액체",
   "pron": "pair-ih-koh-lee-SIS-tik FLOO-id"
  },
  {
   "t": "sonographic Murphy sign",
   "parts": "son/o (소리) + -graphic (기록의) / Murphy (미국 외과의 이름)",
   "ko": "초음파 머피 징후 — 탐촉자로 담낭을 눌렀을 때 압통이 최대",
   "pron": "son-uh-GRAF-ik MUR-fee SYNE"
  },
  {
   "t": "CBD",
   "parts": "common bile duct (총담관)",
   "ko": "총담관 — 간관과 담낭관이 합쳐진 담즙 통로",
   "pron": "C-B-D"
  },
  {
   "t": "hydronephrosis",
   "parts": "hydr/o (물) + nephr/o (신장) + -osis (상태)",
   "ko": "수신증 — 소변이 차서 신우·신배가 늘어난 상태",
   "pron": "hy-droh-neh-FROH-sis"
  },
  {
   "t": "medullary pyramids",
   "parts": "medull/o (속질) + -ary (형용사) / pyramid (피라미드)",
   "ko": "신장 속질 피라미드 — 겉질 안쪽의 삼각형 구조",
   "pron": "MED-yoo-lair-ee PEER-uh-midz"
  },
  {
   "t": "splenomegaly",
   "parts": "splen/o (비장) + -megaly (비대)",
   "ko": "비장비대",
   "pron": "splee-noh-MEG-uh-lee"
  },
  {
   "t": "ascites",
   "parts": "분해 불가 — 그리스어 askos(가죽 부대)에서 유래",
   "ko": "복수 — 복막강에 액체가 고인 상태(단수 취급)",
   "pron": "uh-SY-teez"
  }
 ],
 "parts": [
  {
   "p": "hepat/o",
   "k": "cf",
   "ko": "간",
   "ex": "hepatomegaly"
  },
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
   "ex": "pericholecystic"
  },
  {
   "p": "choledoch/o",
   "k": "cf",
   "ko": "총담관",
   "ex": "choledocholithiasis"
  },
  {
   "p": "steat/o",
   "k": "cf",
   "ko": "지방",
   "ex": "steatosis"
  },
  {
   "p": "hydr/o",
   "k": "cf",
   "ko": "물",
   "ex": "hydronephrosis"
  },
  {
   "p": "nephr/o",
   "k": "cf",
   "ko": "신장",
   "ex": "hydronephrosis"
  },
  {
   "p": "splen/o",
   "k": "cf",
   "ko": "비장",
   "ex": "splenomegaly"
  },
  {
   "p": "peri-",
   "k": "prefix",
   "ko": "주위",
   "ex": "pericholecystic"
  },
  {
   "p": "-megaly",
   "k": "suffix",
   "ko": "비대",
   "ex": "splenomegaly"
  },
  {
   "p": "-iasis",
   "k": "suffix",
   "ko": "상태·질환(주로 병적)",
   "ex": "cholelithiasis"
  },
  {
   "p": "-ectasis",
   "k": "suffix",
   "ko": "확장",
   "ex": "pelvicaliectasis"
  }
 ],
 "essay": {
  "q": "RUQ 통증 환자의 복부 초음파에서 나올 수 있는 담낭·간·신장 소견 문장을 3개 이상 지어 분해·해석하고, 묘사어와 진단명이 보고서에서 어떻게 역할을 나누는지 설명하라.",
  "intro": "복부 초음파 보고서는 장기별 묘사어(echogenicity, echotexture, shadowing, mobile)로 소견을 쌓고, 그 위에 진단명(cholelithiasis, hepatomegaly, hydronephrosis)을 판정으로 올리는 두 층 구조다.",
  "body": [
   "담낭: \"multiple mobile echogenic foci with posterior acoustic shadowing\"은 cholelithiasis(chol/e + lith + -iasis)를 묘사하고, sludge는 layering·nonshadowing, polyp은 nonmobile·nonshadowing으로 구분한다.",
   "염증 점검: gallbladder wall thickening, pericholecystic fluid(peri- + cholecyst/o + -ic), sonographic Murphy sign을 positive/negative로 기록하며, acute cholecystitis라는 판정은 판독의 몫이다.",
   "간: \"enlarged with diffusely increased echogenicity and coarse echotexture\"는 hepatomegaly와 밝기·결의 변화를 묘사할 뿐, steatosis인지 cirrhosis인지는 임상 정보와 함께 판정된다.",
   "신장·복강: hydronephrosis(hydr/o + nephr/o + -osis)는 좌우와 mild/moderate/severe를 붙여 쓰고, ascites는 단수 취급하며 중립어 free fluid와 구분한다."
  ],
  "concl": "묘사어는 소노그래퍼가 화면에서 본 사실, 진단명은 판독의의 결론이라는 역할 구분이 복부 초음파 용어를 정확히 쓰는 출발점이다.",
  "kw": [
   "cholelithiasis",
   "shadowing",
   "sludge",
   "pericholecystic",
   "Murphy",
   "hepatomegaly",
   "echotexture",
   "hydronephrosis",
   "ascites"
  ]
 },
 "rel": [
  "bs-gi-accessory",
  "bs-urinary",
  "us-landmarks"
 ]
},
{
 "id": "us-landmarks",
 "s": "us",
 "area": "복부·소부위·근골격",
 "title": "초음파 해부 기준점: 혈관·공간·인대",
 "kw": [
  "portal vein",
  "hepatic veins",
  "IVC",
  "celiac axis",
  "SMA",
  "Morison pouch",
  "ligamentum teres",
  "Couinaud"
 ],
 "cues": [
  [
   "간 안에서 portal vein과 hepatic vein은 둘 다 \"간 속의 큰 정맥\"이다. 이름, 흐름 방향, 간 구역을 나누는 방향으로 둘을 구분하라.",
   "portal vein(문맥) = 장·비장의 혈액을 간 안으로 들여오는 정맥, 간문(porta hepatis)으로 들어와 갈라진다. 간으로 향하는 흐름을 hepatopetal이라 부른다. hepatic veins(간정맥, right·middle·left) = 간에서 나온 혈액을 IVC로 내보낸다. Couinaud 구역에서 세 간정맥은 세로 면(vertical plane)을, 문맥 분지 면(portal plane)은 가로 면을 만든다(Radiopaedia). 문맥은 hepatic artery·bile duct와 함께 portal triad로 다니며 섬유성 피막에 싸여 있다."
  ],
  [
   "대동맥 앞에서 나오는 celiac axis와 SMA를 구분하라. 각각의 가지와, SMA 주변을 지나는 혈관 두 개를 말하라.",
   "celiac axis(celiac trunk) = 대동맥 앞쪽에서 먼저 나오는 짧은 줄기로, common hepatic artery·splenic artery·left gastric artery로 갈라진다. SMA(superior mesenteric artery) = 그 아래에서 나와 아래로 길게 내려가며 소장·대장 일부를 공급한다. splenic vein은 SMA 앞을 가로질러 췌장 목 뒤에서 SMV와 만나 portal vein을 만들고(portal confluence), left renal vein은 SMA와 aorta 사이를 지난다(Radiopaedia). celi/o = 배, mesenter/o = 장간막."
  ],
  [
   "FAST 또는 복부 검사 보고서: \"Small amount of free fluid in Morison pouch.\" 이 공간의 다른 이름들과, 왜 액체가 이곳에서 잘 보이는지 설명하라.",
   "Morison pouch = hepatorenal recess(hepat/o 간 + ren/o 신장 + -al, 간과 오른쪽 신장 사이의 틈), posterior right subhepatic space라고도 한다. 누운 자세에서 복막강의 낮은(dependent) 공간 가운데 하나라 복수나 출혈 같은 액체가 모이기 쉽다(Radiopaedia). Morison은 영국 외과의 이름이라 대문자, 소유격 \"Morison’s pouch\"도 쓴다. free fluid는 묘사어이고, 그것이 혈액인지 복수인지는 판정의 문제다."
  ],
  [
   "여성 골반 초음파: \"Trace free fluid in the posterior cul-de-sac.\" 이 공간의 해부학 정식 이름을 분해하고, 동의어를 모두 말하라.",
   "rectouterine pouch = rect/o (직장) + uter/o (자궁) + -ine (형용사) + pouch(주머니), 즉 직장과 자궁 사이의 오목. 동의어: pouch of Douglas(스코틀랜드 해부학자 이름), posterior cul-de-sac(프랑스어 \"막다른 골목\"). 앞쪽의 vesicouterine pouch(vesic/o 방광 + uter/o)와 구분한다. trace는 \"아주 소량\"이라는 묘사어다."
  ],
  [
   "태아 순환의 두 혈관이 막혀 생긴 간 인대 두 개를 조립하라. 각 이름의 라틴어 뜻도 말하라.",
   "ligamentum teres(hepatis) = 태아 umbilical vein(제정맥)의 잔재. teres는 라틴어로 \"둥근\"이라 round ligament of the liver라고도 한다. falciform ligament(falx 낫 + -form 모양)의 아래 자유 가장자리 안에 들어 있다. ligamentum venosum = 태아 ductus venosus(정맥관)의 잔재로 간문에서 IVC 쪽으로 이어진다(Radiopaedia). venosum은 \"정맥의\"라는 뜻."
  ],
  [
   "SMA, SMV, IVC, CHA, GDA를 풀어 쓰고, psoas, Couinaud, retroperitoneum의 철자·발음 함정을 말하라.",
   "SMA = superior mesenteric artery, SMV = superior mesenteric vein, IVC = inferior vena cava, CHA = common hepatic artery, GDA = gastroduodenal artery. psoas는 p가 묵음(SOH-us). Couinaud는 프랑스 외과의 이름으로 kwee-NOH에 가깝게 읽고 철자 ou-i-n-a-u-d에 주의. retroperitoneum = retro- (뒤) + peritone/o (복막) + -um, peritoneum의 철자 e-u-m과 형용사 retroperitoneal을 구분한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 초음파는 영상이 회색 단면이라 \"지금 화면이 어디인가\"를 정하는 **기준점(landmark)** 이 필요하다. 혈관(portal vein, IVC, aorta), 공간(Morison pouch, pouch of Douglas), 인대(ligamentum teres, falciform ligament)가 그 역할을 한다.\n- 기준점 이름은 대부분 위치 접두사(retro-, sub-, peri-)와 장기 결합형(hepat/o, ren/o, rect/o)의 조합이거나 eponym(Morison, Douglas, Couinaud)이다. 조합형은 분해로, eponym은 동의어 짝으로 외운다.\n- 혈관 이름 자체는 \"혈관: 동맥·정맥·혈관 질환 용어\", 체강·4분면은 \"몸의 구성 단계·체강·복부 9구역과 4분면\" 주제에서 다룬다. 여기서는 영상 위의 기준점으로서의 쓰임에 집중한다.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| hepat/o | 결합형 | 간 | hepatic veins, hepatorenal |\n| ren/o | 결합형 | 신장 | renal vein, hepatorenal recess |\n| celi/o | 결합형 | 배(복부) | celiac axis |\n| mesenter/o | 결합형 | 장간막 | superior mesenteric artery |\n| peritone/o | 결합형 | 복막 | retroperitoneum |\n| rect/o | 결합형 | 직장 | rectouterine pouch |\n| uter/o | 결합형 | 자궁 | rectouterine, vesicouterine |\n| retro- | 접두사 | 뒤 | retroperitoneal |\n| -petal | 접미사 | 향하여 | hepatopetal flow |\n\n## 3. 혈관 기준점\n### 간의 세 혈관 계통\n- **portal vein**(main portal vein → right/left portal vein): 간으로 들어오는 혈액. 정상 흐름은 간 쪽 **hepatopetal**, 반대는 hepatofugal(-fugal 달아나는). 흐름 판정 용어는 \"도플러·혈류 용어\" 주제.\n- **hepatic veins**(right, middle, left): 간에서 나와 IVC로 모인다. 간 위쪽에서 셋이 IVC로 모이는 지점을 hepatic venous confluence라고 부른다.\n- **portal triad**: portal vein + hepatic artery + bile duct가 함께 다니는 묶음. 간문(porta hepatis)이 들어오는 문이다.\n### 대동맥과 가지\n- **aorta**(abdominal aorta) 앞에서 위에서 아래로 **celiac axis**(celiac trunk) → **SMA** 순서로 나온다. celiac axis는 common hepatic, splenic, left gastric artery로 갈라진다.\n- 신동맥(renal arteries)은 옆으로 나간다.\n### 정맥 기준점\n- **IVC**(inferior vena cava): 대동맥 오른쪽을 따라 올라가 간 뒤를 지나 심장으로.\n- **splenic vein**은 췌장 뒤를 따라가다 췌장 목(neck) 뒤에서 **SMV**와 합쳐 portal vein을 만든다(portal confluence, Radiopaedia). 췌장을 찾을 때 이 정맥이 뒤쪽 경계 표지가 된다.\n- left renal vein은 SMA와 aorta 사이를 지나 IVC로 간다(Radiopaedia).\n\n## 4. 간 구역·인대·공간 용어 표\n| 용어 | 분해 또는 어원 | 뜻 | 초음파 맥락 |\n|---|---|---|---|\n| Couinaud segments | 프랑스 외과의 Couinaud 이름 | 간을 8개 기능 구역으로 나눈 체계 | \"lesion in segment 7\" |\n| caudate lobe | caud/o 꼬리 + -ate | 꼬리엽, segment 1 | IVC로 직접 배출 |\n| ligamentum teres | 라틴어 teres 둥근 | 제정맥 잔재 | falciform ligament 자유연 안 |\n| ligamentum venosum | 라틴어 venosum 정맥의 | 정맥관(ductus venosus) 잔재 | 간문에서 IVC 방향 |\n| falciform ligament | falc 낫 + -iform 모양 | 간 앞의 낫 모양 복막 주름 | 복수가 있을 때 잘 보임 |\n| Morison pouch | 영국 외과의 이름 | 간–오른쪽 신장 사이 공간 | free fluid 확인 위치 |\n| rectouterine pouch | rect/o + uter/o + -ine | 직장–자궁 사이 오목 | pouch of Douglas, cul-de-sac |\n| retroperitoneum | retro- + peritone/o + -um | 복막 뒤 공간 | 신장·췌장 대부분·대동맥·IVC |\n| psoas | 그리스어 psoa 허리 근육 | 허리근(psoas major) | 후복막 근육 기준점 |\n\n### Couinaud 구역 요점 (Radiopaedia 정리)\n- 8구역, 숫자는 현재 아라비아 숫자로 많이 쓴다. 세 간정맥이 세로 면, 문맥 분지 면이 가로 면을 만든다.\n- 중간 간정맥이 지나는 선(Cantlie line)이 오른쪽·왼쪽 반간(hemiliver)을 나눈다.\n- segment 1 = caudate lobe. 2부터 시계 방향으로 번호를 붙이며, segment 4는 위쪽 4a와 아래쪽 4b로 나눈다.\n\n## 5. 한국어 화자의 함정\n- **portal**을 \"입구·포털 사이트\"로만 떠올려 hepatic vein과 뒤섞는다. portal = porta(문)를 지나는 정맥, hepatic veins = 간을 나가는 정맥.\n- **teres**와 **venosum**을 거꾸로 짝짓는다. \"둥근(teres) 탯줄 정맥\", \"정맥관(venosum) = ductus venosus\"로 이름 속에 원래 혈관이 숨어 있다.\n- **psoas**의 p를 발음한다. pneumonia처럼 p가 묵음.\n- Morison을 \"Morrison\"으로 r을 둘 쓴다. 인명은 r 하나.\n- celiac을 영국식 coeliac과 섞는다. 미국 의료 영어는 celiac.\n- cul-de-sac을 하나의 영어 단어로 붙여 쓴다. 하이픈 두 개를 지킨다.\n- SMA와 SMV, CHA와 GDA처럼 한 글자만 다른 약어가 많다. 동맥(A)과 정맥(V)을 끝 글자로 확인하는 습관을 들이자. 상세는 \"약어 체계와 금지 약어\".\n\n## 6. 초음파 현장 연결\n- 테크니컬 워크시트: \"Main portal vein patent with hepatopetal flow.\" \"Hepatic veins patent.\" \"IVC visualized.\"\n- 병변 위치 표기: \"A 1.5 cm hypoechoic lesion in segment 6 of the right hepatic lobe.\" 구역 번호는 위치를 짧게 전달하는 언어다.\n- 복강 액체: \"No free fluid in Morison pouch.\" \"Small amount of free fluid in the pouch of Douglas.\"\n- 후복막: \"Retroperitoneum is obscured by bowel gas.\" 장 가스 때문에 안 보일 때 쓰는 표현.\n\n## 7. 분해 연습\n~~~text\nhepatorenal = hepat/o (간) + ren/o (신장) + -al (형용사)\nrectouterine = rect/o (직장) + uter/o (자궁) + -ine (형용사)\nretroperitoneal = retro- (뒤) + peritone/o (복막) + -al (형용사)\nhepatopetal = hepat/o (간) + -petal (향하여)\nhepatofugal = hepat/o (간) + -fugal (달아나는)\n~~~\n> 메타인지 포인트: 백지에 대동맥을 세로로 긋고 celiac axis, SMA, splenic vein, SMV, portal vein, left renal vein을 순서와 앞뒤 관계대로 그려 보라. 이름은 말할 수 있는데 위치 관계를 그리지 못하면 기준점으로 쓸 준비가 아직 안 된 것이다.",
 "sum": "초음파 해부 기준점은 혈관(portal vein, hepatic veins, IVC, aorta, celiac axis, SMA, splenic vein), 공간(Morison pouch = hepatorenal recess, pouch of Douglas = rectouterine pouch), 인대(ligamentum teres, ligamentum venosum, falciform ligament)로 이뤄진다. Couinaud 체계는 세 간정맥의 세로 면과 문맥 분지의 가로 면으로 간을 8구역으로 나눠 병변 위치를 짧게 전달한다. 조합형 이름은 분해로, eponym은 동의어 짝으로 익힌다.",
 "terms": [
  {
   "t": "portal vein",
   "parts": "port/o (문, 라틴어 porta) + -al (형용사) / vein (정맥)",
   "ko": "문맥 — 장·비장의 혈액을 간으로 들여오는 정맥",
   "pron": "POR-tul VAYN"
  },
  {
   "t": "hepatic veins",
   "parts": "hepat/o (간) + -ic (형용사) / veins (정맥들)",
   "ko": "간정맥 — 간의 혈액을 IVC로 내보내는 세 정맥",
   "pron": "hih-PAT-ik VAYNZ"
  },
  {
   "t": "inferior vena cava",
   "parts": "infer/o (아래) + -ior (비교) / vena (정맥) + cava (빈)",
   "ko": "하대정맥(IVC) — 하반신 혈액을 심장으로 보내는 큰 정맥",
   "pron": "in-FEER-ee-er VEE-nuh KAY-vuh"
  },
  {
   "t": "celiac axis",
   "parts": "celi/o (배) + -ac (형용사) / axis (축)",
   "ko": "복강동맥 줄기(celiac trunk) — 대동맥 앞쪽 첫 큰 가지",
   "pron": "SEE-lee-ak AK-sis"
  },
  {
   "t": "superior mesenteric artery",
   "parts": "super/o (위) + -ior / mesenter/o (장간막) + -ic / artery (동맥)",
   "ko": "상장간막동맥(SMA)",
   "pron": "soo-PEER-ee-er mez-en-TAIR-ik AR-tuh-ree"
  },
  {
   "t": "splenic vein",
   "parts": "splen/o (비장) + -ic (형용사) / vein (정맥)",
   "ko": "비장정맥 — 췌장 뒤를 지나 SMV와 합쳐 문맥을 만듦",
   "pron": "SPLEN-ik VAYN"
  },
  {
   "t": "portal triad",
   "parts": "port/o (문) + -al / tri- (셋) + -ad (묶음)",
   "ko": "문맥 삼조 — 문맥·간동맥·담관의 묶음",
   "pron": "POR-tul TRY-ad"
  },
  {
   "t": "ligamentum teres",
   "parts": "라틴어 ligamentum (띠) + teres (둥근)",
   "ko": "간원인대 — 태아 제정맥의 잔재",
   "pron": "lig-uh-MEN-tum TEER-eez"
  },
  {
   "t": "ligamentum venosum",
   "parts": "라틴어 ligamentum (띠) + venosum (정맥의)",
   "ko": "정맥관인대 — 태아 정맥관(ductus venosus)의 잔재",
   "pron": "lig-uh-MEN-tum veh-NOH-sum"
  },
  {
   "t": "falciform ligament",
   "parts": "falc (낫, 라틴어 falx) + -iform (모양) / ligament (인대)",
   "ko": "간낫인대 — 간 앞면의 낫 모양 복막 주름",
   "pron": "FAL-sih-form LIG-uh-ment"
  },
  {
   "t": "Morison pouch",
   "parts": "분해 불가 — 영국 외과의 James Rutherford Morison의 이름",
   "ko": "모리슨 주머니 = hepatorenal recess, 간과 오른쪽 신장 사이 공간",
   "pron": "MOR-ih-sun POWCH"
  },
  {
   "t": "rectouterine pouch",
   "parts": "rect/o (직장) + uter/o (자궁) + -ine (형용사) / pouch (주머니)",
   "ko": "직장자궁오목 = pouch of Douglas, posterior cul-de-sac",
   "pron": "rek-toh-YOO-ter-in POWCH"
  },
  {
   "t": "Couinaud segments",
   "parts": "분해 불가 — 프랑스 외과의 Claude Couinaud의 이름",
   "ko": "쿠이노 간 구역 — 간을 8개 기능 구역으로 나눈 체계",
   "pron": "kwee-NOH SEG-ments"
  },
  {
   "t": "psoas",
   "parts": "분해 불가 — 그리스어 psoa(허리 근육)에서 유래",
   "ko": "허리근 — 후복막의 근육 기준점(p 묵음)",
   "pron": "SOH-us"
  }
 ],
 "parts": [
  {
   "p": "hepat/o",
   "k": "cf",
   "ko": "간",
   "ex": "hepatorenal"
  },
  {
   "p": "ren/o",
   "k": "cf",
   "ko": "신장",
   "ex": "hepatorenal recess"
  },
  {
   "p": "celi/o",
   "k": "cf",
   "ko": "배(복부)",
   "ex": "celiac axis"
  },
  {
   "p": "mesenter/o",
   "k": "cf",
   "ko": "장간막",
   "ex": "superior mesenteric artery"
  },
  {
   "p": "peritone/o",
   "k": "cf",
   "ko": "복막",
   "ex": "retroperitoneum"
  },
  {
   "p": "rect/o",
   "k": "cf",
   "ko": "직장",
   "ex": "rectouterine pouch"
  },
  {
   "p": "uter/o",
   "k": "cf",
   "ko": "자궁",
   "ex": "vesicouterine pouch"
  },
  {
   "p": "retro-",
   "k": "prefix",
   "ko": "뒤",
   "ex": "retroperitoneal"
  },
  {
   "p": "-petal",
   "k": "suffix",
   "ko": "향하여",
   "ex": "hepatopetal"
  },
  {
   "p": "-fugal",
   "k": "suffix",
   "ko": "달아나는",
   "ex": "hepatofugal"
  }
 ],
 "essay": {
  "q": "복부 초음파에서 쓰이는 혈관·공간·인대 기준점을 하나씩 골라 이름을 분해하고, 각각이 영상 위치 확인과 보고서 문장에서 어떤 역할을 하는지 설명하라.",
  "intro": "초음파 해부 기준점은 회색 단면 영상에서 위치를 확정하는 언어이며, 혈관(portal vein, hepatic veins, SMA), 공간(Morison pouch), 인대(ligamentum teres)로 나눠 정리할 수 있다.",
  "body": [
   "혈관: portal vein은 간문으로 들어오는 hepatopetal 흐름의 정맥이고, 세 hepatic veins는 IVC로 나가며 Couinaud 구역의 세로 경계가 된다.",
   "대동맥 가지: celiac axis(celi/o 배)와 SMA(mesenter/o 장간막)는 위아래 순서로 나오고, splenic vein이 SMA 앞을, left renal vein이 SMA와 aorta 사이를 지나 서로의 표지가 된다.",
   "공간: Morison pouch(hepatorenal recess, hepat/o + ren/o)와 rectouterine pouch(rect/o + uter/o, pouch of Douglas)는 누운 자세·골반에서 free fluid를 찾는 위치 언어다.",
   "인대: ligamentum teres는 제정맥, ligamentum venosum은 정맥관의 잔재로, 이름 속 라틴어(teres 둥근, venosum 정맥의)가 기원을 알려 준다."
  ],
  "concl": "조합형 이름은 분해로, eponym은 동의어 짝으로 묶어 두면 기준점 용어를 위치 관계와 함께 말할 수 있다.",
  "kw": [
   "portal vein",
   "hepatic veins",
   "Couinaud",
   "celiac",
   "SMA",
   "Morison",
   "hepatorenal",
   "rectouterine",
   "ligamentum teres"
  ]
 },
 "rel": [
  "us-abdomen",
  "bs-vessels",
  "wp-body-structure"
 ]
},
{
 "id": "us-lesion-language",
 "s": "us",
 "area": "복부·소부위·근골격",
 "title": "병변 묘사 언어: 낭종·고형·석회화·종괴",
 "kw": [
  "lesion",
  "simple cyst",
  "complex",
  "solid",
  "septation",
  "mural nodule",
  "circumscribed",
  "spiculated",
  "vascularity"
 ],
 "cues": [
  [
   "lesion, mass, nodule, cyst는 모두 \"무언가 있다\"는 말이다. 포괄 범위와 쓰임으로 네 단어를 구분하라.",
   "lesion(병변) = 정상과 다른 모든 부위를 가리키는 가장 넓은 말. mass(종괴) = 공간을 차지하는 덩어리, 비교적 크고 고형·혼합일 때 흔히 쓴다. nodule(결절) = 작고 둥근 덩어리로, 갑상선·폐·간에서 관용적으로 쓴다. cyst(낭종) = 액체가 찬 주머니(cyst/o 주머니). 확신이 없을 때는 넓은 말(lesion)을 쓰고, 성질을 확인한 만큼 좁은 말로 내려간다."
  ],
  [
   "simple cyst와 complex cystic and solid lesion을 구분하는 묘사 항목을 말하고, 유방 BI-RADS의 complicated cyst가 어디에 위치하는지 설명하라.",
   "simple cyst = anechoic(내부 에코 없음), round or oval, well-defined 경계와 얇거나 거의 안 보이는 벽, posterior acoustic enhancement, 색도플러에서 내부 혈류 없음(Radiopaedia 간 낭종 정리). complex cystic and solid = thick wall, thick septations, mural nodule 같은 고형 성분이 있는 것. 유방 BI-RADS의 complicated cyst는 그 중간으로, 다른 조건은 단순 낭종과 같지만 내부에 debris(저에코 찌꺼기)가 있는 경우다(PubMed 40244873 리뷰). 즉 simple → complicated → complex 순으로 고형 성분 쪽에 가까워진다."
  ],
  [
   "보고서 문장: \"There is a 2.1 x 1.8 x 1.6 cm well-circumscribed, oval, hypoechoic solid mass in the right lobe, with internal vascularity on color Doppler.\" 를 항목별로 분해하라. 어떤 정보가 빠지면 안 되나?",
   "크기(size, 세 축 length x width x height 또는 기관 순서), 경계(margin: well-circumscribed, 경계가 뚜렷함), 모양(shape: oval), 에코(hypoechoic, 주변보다 어두움), 성분(solid), 위치(right lobe), 혈류(vascularity: internal vascularity on color Doppler). 이 문장은 \"무엇처럼 보이는가\"를 모두 묘사할 뿐 양성·악성 판정은 없다. 위치·크기·측정 평면·혈류 유무가 빠지면 비교 검사(follow-up)에서 같은 병변을 찾기 어렵다."
  ],
  [
   "워크시트: \"Complex cystic lesion, left kidney upper pole, with thick septations and a vascular mural nodule.\" 를 분해·해석하고, 신장 낭성 종괴 분류 이름과 그 적용 영상 장비를 말하라.",
   "complex cystic lesion = 단순 낭종 조건을 벗어난 낭성 병변, upper pole = 위쪽 끝, thick septations = 두꺼운 격벽(sept/o 칸막이 + -ation), mural nodule = 벽(mural, 라틴어 murus 벽)에 붙은 결절, vascular = 혈류가 있음. 신장 낭성 종괴는 Bosniak classification으로 분류하는데, 2019 개정판(version 2019)은 CT·MRI 기준으로 정의되어 있다(Radiopaedia). 그래서 초음파 소견 뒤에 \"further evaluation with CT or MRI\" 같은 권고 문장이 붙는 경우가 있으며, 분류·권고는 판독의가 정한다."
  ],
  [
   "다음 한국어 묘사를 영어 margin 용어로 바꿔라: ① 경계가 또렷하고 매끈함 ② 경계가 흐려 주변과 구분이 안 됨 ③ 큰 물결처럼 둥글게 굴곡짐 ④ 바늘처럼 선이 뻗어 나감 ⑤ 작은 물결이 잔잔하게 많음.",
   "① well-circumscribed(또는 circumscribed, smooth) ② ill-defined(유방 BI-RADS에서는 indistinct) ③ lobulated ④ spiculated(라틴어 spiculum 작은 뾰족 끝) ⑤ microlobulated(micro- 작은 + lob/o 엽). 체계마다 목록이 다르다: ACR TI-RADS margin은 smooth, ill-defined, lobulated or irregular, extrathyroidal extension, 유방 BI-RADS는 circumscribed와 not circumscribed(indistinct, angular, microlobulated, spiculated)로 나눈다."
  ],
  [
   "septum/septation, calcification/calcified, taller-than-wide/not parallel 짝의 품사·쓰임 차이를 말하고 septation을 발음하라.",
   "septum(격벽, 복수 septa)은 구조물 자체, septation(sep-TAY-shun)은 격벽이 있는 상태나 그 격벽을 가리키며 \"thin septations\"처럼 복수로도 쓴다. calcification은 명사(석회화, calc/i 칼슘 + -fication 만듦), calcified는 형용사(calcified plaque). taller-than-wide는 ACR TI-RADS의 shape 항목(갑상선 결절, 횡단면에서 평가), not parallel은 유방 BI-RADS의 orientation 항목(피부선과 평행하지 않음)으로, 비슷한 개념이지만 체계마다 정해진 단어를 그대로 써야 한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 병변 묘사 언어는 \"무엇처럼 보이는가\"를 정해진 항목 순서로 말하는 문법이다. 기본 항목은 **위치 → 크기(3축) → 성분(cystic, solid, mixed) → 에코 → 모양 → 경계(margin) → 내부 구조(septation, calcification, mural nodule) → 혈류(vascularity) → 후방 특징**.\n- 묘사와 진단은 다른 층이다. \"hypoechoic solid mass with irregular margins\"는 묘사, \"carcinoma\"는 조직 검사 뒤의 진단이다. 소노그래퍼는 묘사하고 판정·권고는 판독의가 하는 것이 미국의 일반 관행이다(기관마다 다를 수 있음).\n- 장기별 표준 어휘집(lexicon)이 따로 있다: 갑상선 ACR TI-RADS(2017), 유방 ACR BI-RADS, 신장 낭성 종괴 Bosniak(version 2019는 CT·MRI 기준). 각 체계 상세는 \"소부위 초음파\" 주제, 에코 단어는 \"에코 기술 용어\", 그림자·증강은 \"아티팩트 용어\" 주제.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| cyst/o | 결합형 | 주머니(또는 방광) | cystic, multicystic |\n| calc/i | 결합형 | 칼슘 | calcification |\n| sept/o | 결합형 | 칸막이 | septation, septated |\n| lob/o | 결합형 | 엽 | lobulated, microlobulated |\n| vascul/o | 결합형 | 혈관 | vascularity, avascular |\n| hyper- | 접두사 | 많은·과다 | hypervascular |\n| a-, an- | 접두사 | 없음 | avascular, anechoic |\n| -ation | 접미사 | 과정·상태 | septation, calcification |\n\n## 3. 항목별 묘사 어휘\n### 무엇인가: 포괄어의 사다리\n- **lesion**(가장 넓음) → **mass**(공간 차지 덩어리) / **nodule**(작고 둥근, 갑상선·간에서 관용) / **cyst**(액체 주머니).\n- 성분: cystic, **solid**, mixed(complex cystic and solid). \"cystic-appearing\"처럼 단정을 피하는 표현도 흔하다.\n### 낭종의 단계\n- **simple cyst**: anechoic, round or oval, well-defined, 얇거나 거의 안 보이는 벽, posterior acoustic enhancement, 내부 혈류 없음(Radiopaedia 간 낭종).\n- 유방의 **complicated cyst**: 단순 낭종 조건에 debris(내부 저에코)만 더해진 것.\n- **complex cystic and solid**: thick wall, thick **septations**, **mural nodule**, 내부 고형 성분과 혈류(PubMed 40244873 리뷰).\n### 경계·모양\n- margin: **well-circumscribed**/circumscribed, smooth, **ill-defined**/indistinct, **lobulated**, microlobulated, angular, **spiculated**, irregular.\n- shape: oval, round, irregular. 갑상선은 **taller-than-wide**(TI-RADS, 횡단면 평가), 유방은 orientation parallel vs not parallel(BI-RADS).\n### 내부 구조\n- **calcification**: punctate(점 모양), coarse(거친), rim/peripheral(가장자리), macrocalcification. 갑상선 TI-RADS의 echogenic foci 항목에 이런 단어가 들어 있다.\n- **septation**: thin vs thick, single vs multiple.\n- **mural nodule**: 낭종 벽에 붙은 고형 결절. \"vascular mural nodule\"이면 혈류까지 있다는 뜻.\n### 혈류\n- **avascular**(혈류 없음), internal vascularity, peripheral vascularity, **hypervascular**(혈류 많음). 도플러 용어는 \"도플러·혈류 용어\" 주제.\n\n## 4. 표기 규칙과 문장 패턴\n| 항목 | 표기 예 | 주의 |\n|---|---|---|\n| 크기 | 2.1 x 1.8 x 1.6 cm | 세 축을 서로 직각으로 측정, 축 순서는 기관 프로토콜 |\n| 위치 | right lobe, upper pole, segment 6 | 장기·구역·깊이까지 |\n| 유방 위치 | 10 o'clock, 3 cm from the nipple | 시계 방향 표기 |\n| 성분·에코 | hypoechoic solid | 에코는 주변 조직과 비교한 상대어 |\n| 경계 | well-circumscribed | 체계별 정해진 단어 사용 |\n| 혈류 | no internal vascularity | 도플러 종류 명시 |\n| 비교 | previously 1.5 cm | 이전 검사 날짜와 함께 |\n\n- 문장 틀: \"There is a [크기] [경계], [모양], [에코] [성분] [lesion/mass/nodule] in the [위치], with/without [내부 구조], [혈류].\"\n- 단정 피하기: \"cystic-appearing\", \"likely represents\", \"cannot exclude\". 헤징 강도는 \"초음파 보고서 언어\" 주제.\n\n## 5. 한국어 화자의 함정\n- \"종괴 = 암\"이라는 한국어 직관 때문에 **mass**를 무겁게 쓴다. 영어 보고서의 mass는 크기·성질 중립적인 묘사어다. 반대로 환자 앞에서는 이 단어를 함부로 쓰지 않는다.\n- **septum/septa**의 복수, **septation** 발음(sep-TAY-shun). \"septums\"는 쓰지 않는다.\n- **circumscribed**의 철자(c-u-m-s-c). circum- (둘레) + scrib (긋다): \"둘레에 선을 그은 듯\".\n- **spiculated**를 \"speculated(추측된)\"로 쓰는 철자 오류가 흔하다. spicul은 뾰족한 끝.\n- 체계별 단어를 섞는다: 갑상선에 BI-RADS의 indistinct를, 유방에 TI-RADS의 taller-than-wide를 쓰는 식. 장기마다 정해진 lexicon을 그대로.\n- \"hypoechoic = 고형\"으로 단정한다. 에코는 밝기일 뿐 성분이 아니다. 성분은 solid/cystic으로 따로 쓴다.\n- 크기 표기에서 cm와 mm를 한 문장에 섞는다. 기관 규칙을 따르되 한 보고서 안에서 통일한다.\n\n## 6. 초음파 현장 연결\n- 갑상선: \"Solid, hypoechoic, taller-than-wide nodule with lobulated margins and punctate echogenic foci in the right lobe.\"\n- 간: \"Simple-appearing cyst in segment 2, measuring 1.2 x 1.0 x 1.1 cm. No internal vascularity.\"\n- 신장: \"Complex cystic lesion in the left upper pole with thick septations and a vascular mural nodule. Further evaluation with CT or MRI may be considered.\" 권고 문장은 판독의가 쓴다.\n\n## 7. 분해 연습\n~~~text\navascular = a- (없음) + vascul/o (혈관) + -ar (형용사)\nhypervascular = hyper- (많음) + vascul/o (혈관) + -ar (형용사)\nmicrolobulated = micro- (작은) + lob/o (엽) + -ule (작은) + -ated (상태)\ncalcification = calc/i (칼슘) + -fication (만듦·됨)\nseptation = sept/o (칸막이) + -ation (상태)\n~~~\n> 메타인지 포인트: 영상 한 장을 떠올리고 위치·크기·성분·에코·모양·경계·내부 구조·혈류 8칸을 빈칸 없이 영어로 채워 보라. 빈칸이 생기는 항목이 바로 아직 '읽을 수는 있지만 쓸 수는 없는' 어휘다.",
 "sum": "병변 묘사는 위치·크기(3축)·성분(cystic, solid, complex)·에코·모양·경계(well-circumscribed, ill-defined, lobulated, spiculated)·내부 구조(septation, calcification, mural nodule)·혈류(avascular, hypervascular)를 정해진 순서로 쓰는 문법이다. lesion은 가장 넓은 말이고 mass·nodule·cyst는 성질을 확인한 만큼 좁혀 쓰며, simple cyst에서 complex cystic and solid로 갈수록 고형 성분이 늘어난다. 장기별 lexicon(ACR TI-RADS, BI-RADS, Bosniak)의 단어를 섞지 않고, 묘사와 진단을 구분하는 것이 핵심이다.",
 "terms": [
  {
   "t": "lesion",
   "parts": "분해 불가 — 라틴어 laesio(상처)에서 유래",
   "ko": "병변 — 정상과 다른 모든 부위를 가리키는 가장 넓은 말",
   "pron": "LEE-zhun"
  },
  {
   "t": "mass",
   "parts": "분해 불가 — 라틴어 massa(덩어리)에서 유래",
   "ko": "종괴 — 공간을 차지하는 덩어리(중립 묘사어)",
   "pron": "MAS"
  },
  {
   "t": "nodule",
   "parts": "nod (매듭) + -ule (작은)",
   "ko": "결절 — 작고 둥근 덩어리",
   "pron": "NOD-yool"
  },
  {
   "t": "simple cyst",
   "parts": "simple (단순) / cyst (주머니, 그리스어 kystis)",
   "ko": "단순 낭종 — 무에코·얇은 벽·후방 증강·내부 혈류 없음",
   "pron": "SIM-pul SIST"
  },
  {
   "t": "septation",
   "parts": "sept/o (칸막이) + -ation (상태)",
   "ko": "격벽(형성) — 낭종 안의 칸막이",
   "pron": "sep-TAY-shun"
  },
  {
   "t": "mural nodule",
   "parts": "mur (벽, 라틴어 murus) + -al (형용사) / nod + -ule (작은 매듭)",
   "ko": "벽재 결절 — 낭종 벽에 붙은 고형 결절",
   "pron": "MYOOR-ul NOD-yool"
  },
  {
   "t": "calcification",
   "parts": "calc/i (칼슘) + -fication (만듦·됨)",
   "ko": "석회화 — 조직에 칼슘이 침착된 것",
   "pron": "kal-sih-fih-KAY-shun"
  },
  {
   "t": "circumscribed",
   "parts": "circum- (둘레) + scrib (긋다) + -ed (형용사)",
   "ko": "경계가 뚜렷한 — 둘레에 선을 그은 듯 명확한",
   "pron": "SUR-kum-skryved"
  },
  {
   "t": "ill-defined",
   "parts": "ill (나쁘게) + defined (정의된), 현대 영어",
   "ko": "경계가 불분명한",
   "pron": "IL-dih-FYND"
  },
  {
   "t": "lobulated",
   "parts": "lob/o (엽) + -ule (작은) + -ated (상태)",
   "ko": "분엽상 — 둥근 굴곡이 있는 윤곽",
   "pron": "LOB-yoo-lay-tid"
  },
  {
   "t": "spiculated",
   "parts": "spicul (작은 뾰족 끝, 라틴어 spiculum) + -ated (상태)",
   "ko": "침상의 — 가장자리에서 가는 선이 뻗어 나간",
   "pron": "SPIK-yoo-lay-tid"
  },
  {
   "t": "taller-than-wide",
   "parts": "분해 불가 — 현대 영어 비교 구문",
   "ko": "세로가 가로보다 긴 — 갑상선 TI-RADS shape 항목(횡단면 평가)",
   "pron": "TAW-ler-than-WYDE"
  },
  {
   "t": "avascular",
   "parts": "a- (없음) + vascul/o (혈관) + -ar (형용사)",
   "ko": "무혈관성 — 도플러에서 혈류가 보이지 않는",
   "pron": "ay-VAS-kyoo-ler"
  },
  {
   "t": "hypervascular",
   "parts": "hyper- (많음) + vascul/o (혈관) + -ar (형용사)",
   "ko": "과혈관성 — 혈류가 풍부한",
   "pron": "hy-per-VAS-kyoo-ler"
  }
 ],
 "parts": [
  {
   "p": "cyst/o",
   "k": "cf",
   "ko": "주머니(또는 방광)",
   "ex": "cystic lesion"
  },
  {
   "p": "calc/i",
   "k": "cf",
   "ko": "칼슘",
   "ex": "calcification"
  },
  {
   "p": "sept/o",
   "k": "cf",
   "ko": "칸막이",
   "ex": "septation"
  },
  {
   "p": "lob/o",
   "k": "cf",
   "ko": "엽",
   "ex": "lobulated"
  },
  {
   "p": "vascul/o",
   "k": "cf",
   "ko": "혈관",
   "ex": "vascularity"
  },
  {
   "p": "circum-",
   "k": "prefix",
   "ko": "둘레",
   "ex": "circumscribed"
  },
  {
   "p": "micro-",
   "k": "prefix",
   "ko": "작은",
   "ex": "microlobulated"
  },
  {
   "p": "hyper-",
   "k": "prefix",
   "ko": "많은·과다",
   "ex": "hypervascular"
  },
  {
   "p": "a-",
   "k": "prefix",
   "ko": "없음",
   "ex": "avascular"
  },
  {
   "p": "-ule",
   "k": "suffix",
   "ko": "작은",
   "ex": "nodule"
  },
  {
   "p": "-ation",
   "k": "suffix",
   "ko": "과정·상태",
   "ex": "septation"
  }
 ],
 "essay": {
  "q": "초음파에서 발견된 병변 하나를 가정해 위치·크기·성분·에코·모양·경계·내부 구조·혈류를 모두 담은 영어 묘사 문장을 쓰고, 각 단어를 분해·해석한 뒤 묘사와 진단의 경계를 설명하라.",
  "intro": "병변 묘사 언어는 lesion, mass, nodule, cyst 같은 포괄어 위에 성분·경계·내부 구조·혈류 어휘를 정해진 순서로 쌓아 \"무엇처럼 보이는가\"를 전달하는 문법이다.",
  "body": [
   "포괄어: lesion이 가장 넓고, 성질을 확인한 만큼 mass, nodule, cyst로 좁혀 쓴다. 영어 보고서의 mass는 중립 묘사어다.",
   "낭종 단계: simple cyst(anechoic, 얇은 벽, posterior acoustic enhancement, 혈류 없음)에서 complicated cyst(debris), complex cystic and solid(thick septation, mural nodule)로 갈수록 고형 성분이 늘어난다.",
   "경계·모양: well-circumscribed, ill-defined, lobulated, spiculated(circum- 둘레, lob/o 엽, spicul 뾰족 끝)와 taller-than-wide 같은 단어는 TI-RADS·BI-RADS 등 체계별 lexicon을 그대로 따른다.",
   "내부 구조·혈류: calcification(calc/i), septation(sept/o), avascular·hypervascular(a-·hyper- + vascul/o)를 덧붙이고, 크기는 세 축으로 기록해 비교 검사에 대비한다."
  ],
  "concl": "정해진 항목을 빠짐없이 묘사하되 판정은 판독의에게 남기는 것이 병변 묘사 언어를 정확히 쓰는 기준이다.",
  "kw": [
   "lesion",
   "simple cyst",
   "solid",
   "septation",
   "mural nodule",
   "circumscribed",
   "spiculated",
   "calcification",
   "vascular"
  ]
 },
 "rel": [
  "us-echogenicity",
  "us-small-parts",
  "bs-oncology"
 ]
}
);
