/* 의학용어 코넬 노트 데이터 (us1) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "us-modalities",
 "s": "us",
 "area": "영상 원리와 기술 용어",
 "title": "영상의학 장비 용어: X-ray·CT·MRI·핵의학·초음파",
 "kw": [
  "radiography",
  "fluoroscopy",
  "computed tomography",
  "magnetic resonance imaging",
  "scintigraphy",
  "sonography",
  "ionizing radiation",
  "radiopaque"
 ],
 "cues": [
  [
   "radiopaque와 radiolucent는 X-ray 영상에서 각각 어떻게 보이며, 초음파의 hyperechoic·anechoic과 1:1로 대응시키면 왜 위험한가?",
   "radiopaque(radi/o 방사선 + opaque 불투과) = X선이 통과하지 못해 하얗게 보임(뼈, 금속, barium). radiolucent(radi/o + lucent 투과) = X선이 잘 통과해 검게 보임(공기, 폐). 밝기가 같다는 점만 비슷할 뿐 물리량이 다르다: X-ray·CT는 감쇠(attenuation), 초음파는 반사된 에코의 세기다. 예: 공기는 X-ray에서 radiolucent(검정)이지만 초음파에서는 강한 반사로 밝은 선과 그림자를 만든다. 그래서 장비마다 고유 묘사어를 쓴다."
  ],
  [
   "ionizing radiation과 non-ionizing 에너지를 구분하고, radiography·CT·fluoroscopy·nuclear medicine·MRI·sonography를 두 묶음으로 나눠라.",
   "ionizing radiation = 원자에서 전자를 떼어낼 만큼 에너지가 큰 방사선(X선, 감마선). ionizing: radiography, fluoroscopy, mammography, CT(모두 X선), nuclear medicine·PET(방사성 의약품의 감마선). non-ionizing: MRI(magnetic field + radio waves), sonography(high-frequency sound waves). CDC 영상검사 안내도 같은 구분을 쓴다. 그래서 임신부·소아에서 초음파가 흔히 먼저 쓰인다는 맥락이 생긴다."
  ],
  [
   "의뢰서에 \"CT A/P w/ contrast: 2.1 cm hypodense lesion, liver. US for further characterization.\"이라고 적혀 있다. 약어와 묘사어를 풀고 소노그래퍼가 무엇을 하게 되는지 말하라.",
   "CT A/P w/ contrast = computed tomography of the abdomen and pelvis with (IV) contrast. hypodense = 주변 간 실질보다 CT 감쇠가 낮아 어둡게 보임(CT 전용 묘사어, hypo- 낮은 + dense). further characterization = 그 병변이 낭성인지 고형인지 등 성질을 더 알아보라는 뜻. 소노그래퍼는 같은 병변을 찾아 초음파 언어(anechoic/hypoechoic, through-transmission, 혈류 유무 등)로 기술 소견을 남기고, 최종 판독은 radiologist가 한다(기관마다 차이 있음). CT의 hypodense가 초음파에서 반드시 hypoechoic이라는 보장은 없다."
  ],
  [
   "보고서 문장 \"The lesion is T2 hyperintense and does not enhance.\"에서 hyperintense를 초음파 보고서로 옮겨 쓰면 왜 틀리는가? 장비별 밝음 묘사어를 짝지어라.",
   "hyperintense는 MRI 신호 강도(signal intensity) 묘사어로, 어떤 시퀀스(T1/T2)에서 밝은지 함께 쓴다. enhance = 조영제 주입 후 밝아짐. 장비별 밝음 묘사어: X-ray = radiopaque/radiodense, CT = hyperdense(hyperattenuating), MRI = hyperintense, ultrasound = hyperechoic/echogenic, nuclear medicine = increased uptake(\"hot\"). 초음파 보고서에 hyperintense를 쓰면 다른 물리량을 말하는 것이 되므로 hyperechoic을 쓴다."
  ],
  [
   "tom/o, -graphy, -gram, -scopy를 써서 \"단층 촬영 과정\", \"유방 X선 영상(결과물)\", \"실시간 X선 투시 검사\"를 영어로 조립하라.",
   "tomography = tom/o (자르다·단면) + -graphy (기록하는 과정). mammogram = mamm/o (유방) + -gram (기록물·영상). mammography는 그 검사 과정. fluoroscopy = fluor/o (형광·빛남) + -scopy (보는 검사) — 형광판에 맺힌 X선 상을 실시간으로 본다는 어원. 규칙: -graphy 과정, -gram 결과물, -graph 기록 장치, -scopy 시각 검사, -scope 보는 기구."
  ],
  [
   "radiologist, radiologic technologist(radiographer), sonographer는 어떻게 다른가? 또 scintigraphy·PET·CEUS를 풀어 써라.",
   "radiologist = 영상의학 전문의, 영상을 판독(interpret)하고 보고서에 서명하는 의사. radiologic technologist(radiographer) = X-ray·CT 등을 촬영하는 방사선사. sonographer(diagnostic medical sonographer) = 초음파 영상을 획득하고 기술 소견(technical worksheet)을 남기는 전문직. scintigraphy = scint/i (불꽃·섬광) + -graphy, 방사성 추적자의 감마선을 감마카메라로 기록(예: bone scan). PET = positron emission tomography. CEUS = contrast-enhanced ultrasound, microbubble 조영제를 쓰는 초음파."
  ]
 ],
 "notes": "## 1. 한눈에\n- 영상의학(radiology, medical imaging) 장비는 **어떤 에너지를 몸에 보내고, 무엇을 측정하느냐**로 나뉜다. 이 축이 서면 장비 이름, 안전 용어(ionizing), 밝기 묘사어(opaque·dense·intense·echoic)가 한 표로 정리된다.\n- 초음파사는 의뢰서에서 CT·MRI·핵의학 결과를 자주 읽는다. \"CT에서 hypodense였던 병변을 초음파로 characterize하라\"처럼 **다른 장비의 언어를 초음파 언어로 번역**하는 일이 실제 업무다.\n- 이 주제는 장비 이름과 묘사어 체계만 다룬다. 초음파 물리는 '초음파 물리 기초 용어', 에코 묘사어 상세는 '에코 기술 용어: 무에코·저에코·고에코' 주제.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| radi/o | 결합형 | 방사선, 방사 | radiography, radiologist, radiopaque |\n| tom/o | 결합형 | 자르다, 단면 | tomography |\n| fluor/o | 결합형 | 형광, 빛남 | fluoroscopy |\n| scint/i | 결합형 | 섬광, 불꽃 | scintigraphy |\n| son/o | 결합형 | 소리 | sonography, sonographer |\n| mamm/o | 결합형 | 유방 | mammography, mammogram |\n| -graphy | 접미사 | 기록하는 과정 | angiography, sonography |\n| -gram | 접미사 | 기록물, 영상 | mammogram, sonogram |\n| -scopy | 접미사 | 보는 검사 | fluoroscopy |\n| -lucent | 접미사 | 빛·방사선이 통과하는 | radiolucent, sonolucent |\n- -graphy와 -gram의 구분이 시험에 가장 잘 나온다. 검사 이름은 -graphy, 손에 쥐는 결과 영상은 -gram. -graph는 기록하는 기계다(electrocardiograph). 상세는 '접미사 ①: 진단·검사·영상' 주제.\n\n## 3. 장비별 용어 지도\n| 장비 | 보내는 에너지 | ionizing 여부 | 밝은 것 묘사 | 어두운 것 묘사 | 대표 조영제 |\n|---|---|---|---|---|---|\n| radiography (X-ray) | X선 | ionizing | radiopaque, radiodense | radiolucent | (일반 촬영은 보통 없음) |\n| fluoroscopy | X선(실시간) | ionizing | radiopaque | radiolucent | barium sulfate, iodinated contrast |\n| CT | X선(회전, 단면 재구성) | ionizing | hyperdense, hyperattenuating | hypodense, hypoattenuating | iodinated contrast |\n| MRI | 자기장 + 고주파(radio waves) | non-ionizing | hyperintense | hypointense | gadolinium-based contrast agent (GBCA) |\n| nuclear medicine, PET | 체내 방사성 의약품의 감마선 | ionizing | increased uptake, hot spot | photopenic, cold | radiotracer 자체가 핵심(예: FDG for PET) |\n| sonography | 고주파 음파 | non-ionizing | hyperechoic, echogenic | hypoechoic, anechoic | microbubble (CEUS) |\n- 같음을 뜻하는 말도 장비마다 다르다: isodense(CT), isointense(MRI), isoechoic(US).\n- CT의 밝기는 Hounsfield unit(HU)로 수치화한다. 정의상 물이 0 HU, 공기가 −1000 HU다. 초음파에는 이런 절대 눈금이 없어서 에코 묘사는 늘 **무엇과 비교해** 밝은지를 쓴다.\n- MRI는 시퀀스가 핵심 단어다. \"T2 hyperintense\"처럼 어떤 영상(T1-weighted, T2-weighted)에서 밝은지를 붙이지 않으면 문장이 불완전하다.\n- 미국 CDC의 영상검사 안내는 radiography, mammography, CT, fluoroscopy, nuclear medicine을 전리방사선 검사로, MRI와 ultrasound를 전리방사선을 쓰지 않는 검사로 나눈다.\n\n## 4. 검사·결과 표현 용어\n| 용어 | 분해 | 뜻 | 초음파 맥락 |\n|---|---|---|---|\n| contrast-enhanced | contrast (대비) + enhanced (강화된) | 조영제를 써서 찍은 | \"CT A/P with contrast\" 의뢰서 |\n| enhancement | enhance (강화) + -ment (명사) | 조영 후 밝아짐 | MRI·CT 보고서. 초음파의 posterior acoustic enhancement와 다른 뜻 |\n| characterization | character (성질) + -ization (만들기) | 병변 성질 규명 | \"US for further characterization\" |\n| correlation | cor- (함께) + relation | 다른 검사와 대조 | \"Correlate with prior CT.\" |\n| incidental finding | incident (우연) + -al | 다른 목적 검사에서 우연히 발견된 소견 | 초음파 추적검사 의뢰의 흔한 이유 |\n| sonogram | son/o (소리) + -gram (기록물) | 초음파 영상 | 환자는 흔히 \"ultrasound\"라고 부름 |\n\n## 5. 한국어 화자의 함정\n- **enhancement 두 가지**: CT·MRI의 enhancement는 조영제 후 밝아짐, 초음파의 posterior acoustic enhancement(through-transmission)는 액체 뒤쪽이 밝아지는 현상이다. 한국어로 둘 다 '증강'이라 번역해 섞이기 쉽다.\n- **'저음영' 한 단어로 뭉개기**: 한국 판독에서는 저음영, 저에코, 저신호강도 같은 말이 장비별로 따로 쓰인다. 영어로 옮길 때 hypodense / hypoechoic / hypointense를 장비에 맞춰 고르는 습관이 필요하다.\n- **철자**: fluoroscopy(fluor-, flou- 아님), radiopaque(o 하나; 영국식 radio-opaque도 있음), tomography(tom/o, 'tomo'를 '토모'로 기억), scintigraphy(sc + int).\n- **강세**: to-MOG-ra-phy, so-NOG-ra-phy, flu-ROS-co-py처럼 -graphy·-scopy 바로 앞 음절에 강세가 온다. 한국어식 평탄한 발음이면 동료가 못 알아듣는다.\n- **직업명 혼동**: radiologist(판독 의사) ≠ radiographer/radiologic technologist(방사선사) ≠ sonographer. 환자가 \"Are you the doctor?\"라고 물을 때 정확히 답하는 데 필요하다.\n- **ultrasound는 장비·검사·에너지를 모두 가리킨다**: 공식 문서에서는 검사명으로 sonography/ultrasonography, 영상은 sonogram, 직업은 sonographer를 구분한다.\n\n## 6. 초음파 현장 연결\n- 의뢰서 indication 예: \"Incidental 1.5 cm hypodense renal lesion on CT; US to evaluate cystic vs solid.\"\n- 보고서 비교 문장 예: \"Comparison: CT abdomen/pelvis with contrast dated 11/02/2026.\" 비교 검사를 읽을 줄 알아야 추적검사에서 같은 병변을 찾는다.\n- CEUS: 초음파에도 조영제가 있다. microbubble 조영제는 혈관 안에 머무르며 초음파에서 밝게 보인다. 미국에서는 FDA 승인 제품(예: Lumason)이 있고 간 병변 평가 등에 쓰인다.\n- 소노그래퍼는 영상 획득과 기술 소견을 남기고, 최종 판독·진단은 radiologist 등 의사가 하는 것이 일반적 관행이다(기관마다 다를 수 있음).\n\n## 7. 분해 연습\n~~~text\nultrasonography = ultra- (넘어선) + son/o (소리) + -graphy (기록 과정)\nscintigraphy    = scint/i (섬광) + -graphy (기록 과정)\nradiolucent     = radi/o (방사선) + lucent (통과하는, 밝게 비치는)\nhypoattenuating = hypo- (낮은) + attenuat(e) (약해지다) + -ing\nechocardiography = ech/o (메아리, 소리 반사) + cardi/o (심장) + -graphy\n~~~\n> 메타인지 포인트: \"hypo-는 어둡다\"까지만 알면 안 된다. 문장을 보고 '이건 어느 장비의 어떤 물리량인가'를 먼저 말할 수 있는지 점검하라. 표 3을 가리고 6개 장비의 밝음·어두움 묘사어를 빈칸 없이 채우면 통과.",
 "sum": "영상 장비는 보내는 에너지로 나뉜다: X선(radiography·fluoroscopy·CT), 감마선(nuclear medicine·PET)은 ionizing, MRI와 sonography는 non-ionizing이다. 밝기 묘사어도 장비마다 다르므로(radiopaque, hyperdense, hyperintense, hyperechoic) 의뢰서의 CT·MRI 표현을 초음파 언어로 옮길 때 물리량부터 구분해야 한다.",
 "terms": [
  {
   "t": "radiography",
   "parts": "radi/o (방사선) + -graphy (기록 과정)",
   "ko": "방사선 촬영, 일반 X선 촬영",
   "pron": "ray-dee-OG-ruh-fee"
  },
  {
   "t": "fluoroscopy",
   "parts": "fluor/o (형광) + -scopy (보는 검사)",
   "ko": "X선 투시 검사 — 실시간 동영상 X선",
   "pron": "floo-ROS-kuh-pee"
  },
  {
   "t": "computed tomography",
   "parts": "computed (계산된) + tom/o (단면) + -graphy (기록 과정)",
   "ko": "컴퓨터 단층 촬영(CT)",
   "pron": "kum-PYOO-tid toh-MOG-ruh-fee"
  },
  {
   "t": "magnetic resonance imaging",
   "parts": "magnetic (자기의) + resonance (공명) + imaging (영상화)",
   "ko": "자기공명영상(MRI) — 자기장과 고주파 사용, 비전리",
   "pron": "mag-NET-ik REZ-uh-nunss IM-ih-jing"
  },
  {
   "t": "scintigraphy",
   "parts": "scint/i (섬광) + -graphy (기록 과정)",
   "ko": "섬광 조영술 — 방사성 추적자의 감마선을 영상화(핵의학)",
   "pron": "sin-TIG-ruh-fee"
  },
  {
   "t": "PET",
   "parts": "positron emission tomography (양전자 방출 단층 촬영)",
   "ko": "양전자 방출 단층 촬영 — 흔히 FDG 추적자 사용",
   "pron": "P-E-T 또는 PAHZ-ih-tron ee-MISH-un toh-MOG-ruh-fee"
  },
  {
   "t": "sonography",
   "parts": "son/o (소리) + -graphy (기록 과정)",
   "ko": "초음파 검사(ultrasonography)",
   "pron": "suh-NOG-ruh-fee"
  },
  {
   "t": "mammography",
   "parts": "mamm/o (유방) + -graphy (기록 과정)",
   "ko": "유방 X선 촬영",
   "pron": "mam-OG-ruh-fee"
  },
  {
   "t": "ionizing radiation",
   "parts": "ionizing (이온화하는) + radiation (방사선)",
   "ko": "전리방사선 — X선·감마선",
   "pron": "EYE-uh-ny-zing ray-dee-AY-shun"
  },
  {
   "t": "radiopaque",
   "parts": "radi/o (방사선) + opaque (불투과의)",
   "ko": "방사선 불투과성 — X선에서 하얗게 보임",
   "pron": "ray-dee-oh-PAYK"
  },
  {
   "t": "radiolucent",
   "parts": "radi/o (방사선) + lucent (통과하는)",
   "ko": "방사선 투과성 — X선에서 검게 보임",
   "pron": "ray-dee-oh-LOO-sent"
  },
  {
   "t": "hypodense",
   "parts": "hypo- (낮은) + dense (밀한)",
   "ko": "CT에서 주변보다 감쇠가 낮아 어둡게 보이는",
   "pron": "HY-poh-dense"
  },
  {
   "t": "hyperintense",
   "parts": "hyper- (높은) + intense (강한)",
   "ko": "MRI에서 신호 강도가 높아 밝게 보이는",
   "pron": "hy-per-in-TENSE"
  },
  {
   "t": "contrast agent",
   "parts": "contrast (대비) + agent (물질)",
   "ko": "조영제 — CT는 iodinated, MRI는 gadolinium-based, 초음파는 microbubble",
   "pron": "KON-trast AY-jent"
  }
 ],
 "parts": [
  {
   "p": "radi/o",
   "k": "cf",
   "ko": "방사선",
   "ex": "radiography"
  },
  {
   "p": "tom/o",
   "k": "cf",
   "ko": "자르다, 단면",
   "ex": "tomography"
  },
  {
   "p": "fluor/o",
   "k": "cf",
   "ko": "형광, 빛남",
   "ex": "fluoroscopy"
  },
  {
   "p": "scint/i",
   "k": "cf",
   "ko": "섬광",
   "ex": "scintigraphy"
  },
  {
   "p": "son/o",
   "k": "cf",
   "ko": "소리",
   "ex": "sonography"
  },
  {
   "p": "mamm/o",
   "k": "cf",
   "ko": "유방",
   "ex": "mammogram"
  },
  {
   "p": "-graphy",
   "k": "suffix",
   "ko": "기록하는 과정",
   "ex": "tomography"
  },
  {
   "p": "-gram",
   "k": "suffix",
   "ko": "기록물, 영상",
   "ex": "sonogram"
  },
  {
   "p": "-scopy",
   "k": "suffix",
   "ko": "보는 검사",
   "ex": "fluoroscopy"
  },
  {
   "p": "ultra-",
   "k": "prefix",
   "ko": "넘어선, 초과",
   "ex": "ultrasonography"
  }
 ],
 "essay": {
  "q": "CT에서 우연히 발견된 신장 병변을 초음파로 평가하라는 의뢰가 왔다. 의뢰서의 장비 용어를 해석하고, 영상 장비를 에너지와 묘사어 체계로 분류해 초음파 보고서 언어로 옮기는 원리를 설명하라.",
  "intro": "영상 장비는 몸에 보내는 에너지와 측정하는 물리량이 달라서, radiography·CT·MRI·nuclear medicine·sonography마다 밝기를 묘사하는 단어도 다르다.",
  "body": [
   "X선을 쓰는 radiography, fluoroscopy, CT와 감마선을 쓰는 nuclear medicine·PET는 ionizing radiation 검사이고, MRI(자기장·radio waves)와 sonography(고주파 음파)는 non-ionizing이다.",
   "밝기 묘사어는 장비별로 짝이 있다: X-ray는 radiopaque/radiolucent, CT는 hyperdense/hypodense, MRI는 hyperintense/hypointense, 초음파는 hyperechoic/hypoechoic/anechoic.",
   "\"Incidental hypodense renal lesion on CT; US for characterization\"은 CT 감쇠가 낮은 병변을 초음파로 낭성·고형 여부를 보라는 뜻이며, 소노그래퍼는 hypodense를 그대로 옮기지 않고 초음파 소견(anechoic 여부, through-transmission, 혈류)으로 새로 기술한다.",
   "조영제도 장비마다 다르다: CT는 iodinated contrast, MRI는 gadolinium-based contrast agent, 초음파는 microbubble을 쓰는 CEUS. enhancement라는 말도 CT·MRI와 초음파(posterior acoustic enhancement)에서 뜻이 다르다."
  ],
  "concl": "결국 장비 용어를 읽는 핵심은 단어마다 어느 장비의 어떤 물리량인지 먼저 확인하는 것이며, 최종 판독은 radiologist가 한다는 역할 구분도 함께 기억해야 한다.",
  "kw": [
   "ionizing",
   "computed tomography",
   "hypodense",
   "hyperintense",
   "radiopaque",
   "sonography",
   "contrast",
   "radiologist"
  ]
 },
 "rel": [
  "us-physics",
  "us-echogenicity",
  "wp-suffix-diagnostic"
 ]
},
{
 "id": "us-physics",
 "s": "us",
 "area": "영상 원리와 기술 용어",
 "title": "초음파 물리 기초 용어",
 "kw": [
  "frequency",
  "wavelength",
  "propagation speed",
  "acoustic impedance",
  "attenuation",
  "piezoelectric",
  "axial resolution",
  "TGC"
 ],
 "cues": [
  [
   "gain, TGC, output power는 모두 \"영상을 밝게\" 만들 수 있다. 셋은 무엇이 다르며 환자 노출(ALARA)과 관계있는 것은 무엇인가?",
   "gain = 돌아온 에코 신호를 수신 쪽에서 전체적으로 증폭(영상 전체 밝기). TGC(time gain compensation) = 깊이(돌아오는 시간)별로 증폭을 따로 조절해, 깊은 곳 에코가 attenuation으로 약해진 것을 보정. output power(acoustic power) = 송신하는 음파 자체의 세기를 높임. 수신 증폭인 gain·TGC는 환자가 받는 에너지를 늘리지 않지만 output power는 늘린다. 그래서 ALARA(as low as reasonably achievable) 원칙상 밝기가 부족하면 보통 gain부터 조절한다."
  ],
  [
   "axial resolution과 lateral resolution을 구분하라. 각각 무엇을 바꾸면 좋아지나?",
   "axial(longitudinal) resolution = 빔 진행 방향(깊이 방향)으로 앞뒤에 놓인 두 점을 구분하는 능력. 펄스가 짧을수록 좋다: 주파수(frequency)를 높이면 wavelength와 spatial pulse length가 짧아져 좋아진다(axial resolution = SPL/2). lateral resolution = 빔에 수직으로 나란히 놓인 두 점을 구분하는 능력. 빔 폭이 좁을수록 좋아서 focus(초점 깊이)를 대상에 맞추면 좋아진다. 앞뒤 = axial, 옆 = lateral."
  ],
  [
   "technical worksheet에 \"Technically limited exam due to body habitus and overlying bowel gas; 3 MHz curvilinear transducer used.\"라고 적었다. 물리 용어로 이유를 설명하라.",
   "body habitus = 체형(여기서는 피하조직이 두꺼워 깊다는 뜻). 깊이가 깊으면 attenuation(감쇠)이 커져 에코가 약해지므로, 낮은 frequency(3 MHz)의 curvilinear transducer로 penetration(투과 깊이)을 확보했다는 기록이다. 대가는 해상도 저하. overlying bowel gas = 장 가스. 연조직과 공기의 acoustic impedance 차이가 매우 커서 음파가 거의 다 reflection·scattering되어 그 뒤를 볼 수 없다. 이 문장은 영상 품질의 한계를 판독의에게 알리는 기술 기록이다."
  ],
  [
   "검사 전에 왜 coupling gel을 바르는가? acoustic impedance와 reflection으로 설명하라.",
   "acoustic impedance(Z) = 매질 밀도 × 음속(Z = ρc), 단위 Rayl. 두 매질 경계에서 Z 차이가 클수록 반사가 커진다. 탐촉자와 피부 사이에 공기가 끼면 공기와 조직의 Z 차이가 매우 커서 음파가 거의 반사되어 몸 안으로 들어가지 못한다. gel이 공기를 밀어내 음파가 조직으로 전달되게 한다. 같은 원리로 뼈와 가스 뒤에는 그림자가 생긴다."
  ],
  [
   "piezoelectric effect와 pulse-echo principle을 분해·설명하고, 1540 m/s에서 나오는 \"13 μs per cm\" 규칙을 말하라.",
   "piezoelectric = piez/o (누르다, 그리스어 piezein) + electr/o (전기) + -ic. 결정에 압력을 가하면 전압이 생기고, 반대로 전압을 걸면 결정이 변형되어 음파를 낸다. 탐촉자는 이 효과로 송신과 수신을 모두 한다. pulse-echo principle = 짧은 펄스를 보내고 쉬면서 돌아오는 에코를 듣고, 돌아온 시간으로 깊이를 계산한다. 장비는 연조직 평균 propagation speed 1540 m/s를 가정하므로 1 cm 깊이를 왕복(2 cm)하는 데 약 13 μs가 걸린다(2 cm ÷ 1540 m/s로 계산한 값)."
  ],
  [
   "piezoelectric, impedance, attenuation, acoustic의 강세와 철자 함정은?",
   "piezoelectric = pee-AY-zoh-ih-LEK-trik(영국식 py-EE-zoh도 있음), piezo 철자 ie 순서 주의. impedance = im-PEE-dunss, 2음절 강세(-ence 아님, -ance). attenuation = uh-ten-yoo-AY-shun, t 두 번 + -uation. acoustic = uh-KOO-stik, c 하나 + ou(accoustic 아님). frequency = FREE-kwen-see, 단위 hertz(Hz), megahertz(MHz)."
  ]
 ],
 "notes": "## 1. 한눈에\n- 초음파는 사람이 듣는 범위(약 20 Hz~20 kHz)를 넘는 20 kHz 이상의 음파다. 진단 초음파는 그보다 훨씬 높은 **MHz대**를 쓴다. 의대 영상 교육 자료는 대략 2~10 MHz를 흔한 범위로 소개하고, 표재 장기용 고주파 탐촉자는 그보다 높다.\n- 이 주제의 목표는 물리 공식 풀이가 아니라 **worksheet·보고서·장비 버튼에 나오는 물리 단어를 정확히 읽고 쓰는 것**이다. 계산 심화는 ARDMS의 SPI(Sonography Principles and Instrumentation) 시험 영역이다.\n- 핵심 트레이드오프 하나: **주파수를 올리면 해상도는 좋아지고 투과 깊이는 줄어든다.** 이 문장 하나로 transducer 선택, worksheet의 \"limited\" 기록, 아티팩트까지 설명된다.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| ultra- | 접두사 | 넘어선 | ultrasound |\n| son/o | 결합형 | 소리 | sonography |\n| acous/o | 결합형 | 청각, 소리 | acoustic impedance, acoustic shadow |\n| piez/o | 결합형 | 누르다(압력) | piezoelectric |\n| electr/o | 결합형 | 전기 | piezoelectric |\n| re- | 접두사 | 다시, 뒤로 | reflection, refraction |\n| inter- | 접두사 | 사이 | interface |\n| trans- | 접두사 | 가로질러, 통해 | transducer, through-transmission |\n- transducer = trans- (가로질러) + duc (이끌다) + -er: 한 형태의 에너지를 다른 형태로 바꾸는 장치. 초음파 탐촉자는 전기 ↔ 음파를 바꾼다.\n\n## 3. 파동을 묘사하는 용어\n| 용어 | 뜻 | 단위·관계 | 조작자가 바꿀 수 있나 |\n|---|---|---|---|\n| frequency | 1초에 반복되는 주기 수 | Hz, MHz | 탐촉자 선택·설정으로 |\n| period | 한 주기에 걸리는 시간 | μs, frequency의 역수 | frequency와 함께 바뀜 |\n| wavelength | 한 주기의 공간 길이 | mm, λ = c ÷ f | frequency를 바꾸면 바뀜 |\n| propagation speed | 매질 속을 음파가 나아가는 속도 | m/s, 매질이 결정 | 바꿀 수 없음 |\n| amplitude | 파동 변동의 크기(세기의 척도) | dB 등 | output power로 |\n| intensity | 단위 면적당 전달되는 힘 | W/cm² | output power·focus로 |\n- **propagation speed는 매질이 정한다.** Stanford 초음파 강의 자료 값: 연조직 평균 약 1540 m/s, 지방 1430 m/s, 뼈 3360 m/s, 공기(25°C) 344 m/s. 장비는 모든 조직을 1540 m/s로 가정하고 깊이를 계산한다. 실제 속도가 다르면 위치가 어긋나 보이는 아티팩트가 생긴다(상세는 '아티팩트 용어: 음향 그림자·후방 증강 등' 주제).\n- 계산 예: 연조직에서 5 MHz의 wavelength는 1540 ÷ 5,000,000 ≈ 0.31 mm(위 공식으로 계산한 값).\n\n## 4. 조직과 만날 때 일어나는 일\n| 용어 | 분해 | 뜻 | 현장 연결 |\n|---|---|---|---|\n| acoustic impedance | acous/o (소리) + -tic + impedance (저항) | 매질이 음파에 주는 저항, Z = 밀도 × 음속, 단위 Rayl | 경계의 Z 차이가 클수록 강한 반사 |\n| reflection | re- (뒤로) + flect (굽다) + -ion | 경계에서 되돌아옴 | 영상의 재료가 되는 에코 |\n| refraction | re- + fract (꺾다) + -ion | 비스듬히 경계를 지날 때 방향이 꺾임 | 위치 오류 아티팩트 |\n| scattering | scatter (흩다) + -ing | 작은 구조에서 여러 방향으로 흩어짐 | 장기 실질의 echotexture를 만듦 |\n| attenuation | attenuat(e) (가늘게 하다) + -ion | 깊이 갈수록 에너지가 약해짐(흡수 + 반사 + 산란) | TGC로 보정 |\n| absorption | absorb (빨아들이다) + -tion | 음향 에너지가 열로 바뀜 | attenuation의 주된 성분 |\n- 같은 Stanford 자료는 연조직 attenuation을 약 0.5 dB/cm/MHz로 제시한다. 감쇠량(dB) ≈ 0.5 × 주파수(MHz) × 거리(cm)이므로 **주파수가 높을수록, 깊을수록** 신호가 약해진다. 이것이 깊은 복부에 저주파를 쓰는 이유다.\n\n## 5. 장비·영상 조절 용어\n- **pulse-echo principle**: 짧은 펄스를 쏘고 기다렸다가 돌아온 에코의 시간으로 깊이, 세기로 밝기를 정한다. 1540 m/s 가정에서 1 cm 깊이 왕복은 약 13 μs.\n- **piezoelectric effect**: 탐촉자 결정(crystal, element)이 전기 ↔ 진동을 바꾸는 현상.\n- **axial resolution**(깊이 방향, 짧은 펄스 = 높은 주파수) / **lateral resolution**(옆 방향, 좁은 빔 = focus).\n- **gain**(수신 전체 증폭), **TGC**(time gain compensation, 깊이별 증폭), **depth**(화면에 보일 깊이), **focus**(빔이 가장 좁아지는 깊이), **output power**(송신 세기, 환자 노출과 직결).\n- **harmonics / tissue harmonic imaging (THI)**: 조직을 지나며 생기는 기본 주파수의 정수배(2배) 성분으로 영상을 만들어 잡음을 줄이는 기법. 용어 수준만 알면 된다.\n- **ALARA**(as low as reasonably achievable): AIUM 등이 강조하는 안전 원칙. 필요한 영상을 얻는 범위에서 노출 시간과 출력을 최소로.\n\n## 6. 한국어 화자의 함정\n- **gain과 power를 '밝기'로 묶기**: 한국어 현장 은어로 둘 다 '밝기 올린다'라고 하면 ALARA 질문에 틀린다. gain은 수신, power는 송신.\n- **axial/lateral을 단면 방향과 혼동**: 여기서 axial은 '빔 축 방향'이다. CT의 axial plane(가로 단면)과 다른 뜻. 단면 용어는 '해부학적 자세·단면·환자 체위' 주제.\n- **frequency와 wavelength의 반비례**를 거꾸로 말하는 실수. \"고주파 = 짧은 파장 = 좋은 axial resolution = 얕은 투과\"를 한 줄로 외운다.\n- **철자**: acoustic(c 하나), attenuation(tt), piezoelectric(ie), impedance(-ance), hertz(소문자 단위명, 기호는 Hz).\n- **단위 읽기**: MHz는 \"megahertz\", μs는 \"microseconds\", dB는 \"decibels\". 숫자 + 단위를 영어로 소리 내 읽는 연습을 따로 하라.\n- **echo의 복수형**은 echoes. \"multiple echos\"는 틀린 철자.\n\n## 7. 초음파 현장 연결\n- worksheet 예: \"Technically difficult due to body habitus; harmonics and lower-frequency transducer used to improve penetration.\"\n- 보고서 예: \"Evaluation of the pancreatic tail is limited by overlying bowel gas.\"\n- 장비 버튼 이름(Gain, TGC 슬라이더, Depth, Focus, Freq)과 보고서 표현이 같은 단어라는 점이 학습 지름길이다.\n\n## 8. 분해 연습\n~~~text\npiezoelectric  = piez/o (누르다) + electr/o (전기) + -ic (~의)\ntransducer     = trans- (가로질러) + duc (이끌다) + -er (~하는 것)\nultrasonic     = ultra- (넘어선) + son/o (소리) + -ic (~의)\nattenuation    = attenuat(e) (가늘게·약하게 하다) + -ion (과정)\n관계 패턴: frequency ↑ → wavelength ↓ → axial resolution ↑ → penetration ↓\n~~~\n> 메타인지 포인트: 용어 정의를 말할 수 있어도 \"그래서 깊은 환자에게 무엇을 바꾸나?\"에 바로 답하지 못하면 아직 연결이 안 된 것이다. 관계 패턴 한 줄을 보지 않고 말한 뒤, gain과 power 중 환자 노출을 바꾸는 것을 즉답할 수 있는지 점검하라.",
 "sum": "진단 초음파는 MHz대 음파를 piezoelectric 탐촉자로 보내고 pulse-echo 원리로 깊이를 계산하며, 장비는 연조직 평균 propagation speed 1540 m/s를 가정한다. frequency를 올리면 wavelength가 짧아져 axial resolution은 좋아지지만 attenuation이 커져 투과 깊이가 줄고, 경계의 acoustic impedance 차이가 반사를 만든다. gain·TGC는 수신 증폭, output power는 송신 세기라서 ALARA와 관련된다.",
 "terms": [
  {
   "t": "frequency",
   "parts": "분해 불가 — 라틴어 frequentia(잦음)",
   "ko": "주파수 — 1초당 주기 수, 단위 Hz·MHz",
   "pron": "FREE-kwen-see"
  },
  {
   "t": "wavelength",
   "parts": "wave (파동) + length (길이)",
   "ko": "파장 — 한 주기의 공간 길이, λ = c ÷ f",
   "pron": "WAYV-length"
  },
  {
   "t": "propagation speed",
   "parts": "propagat(e) (퍼뜨리다) + -ion + speed (속도)",
   "ko": "전파 속도 — 매질이 결정, 연조직 평균 1540 m/s",
   "pron": "prop-uh-GAY-shun speed"
  },
  {
   "t": "amplitude",
   "parts": "ampl(i) (넓은, 큰) + -tude (상태)",
   "ko": "진폭 — 파동 변동의 크기",
   "pron": "AM-plih-tood"
  },
  {
   "t": "acoustic impedance",
   "parts": "acous/o (소리) + -tic (~의) + impedance (저항)",
   "ko": "음향 임피던스 — 밀도 × 음속, 단위 Rayl",
   "pron": "uh-KOO-stik im-PEE-dunss"
  },
  {
   "t": "reflection",
   "parts": "re- (뒤로) + flect (굽다) + -ion (과정)",
   "ko": "반사 — 경계에서 음파가 되돌아옴",
   "pron": "rih-FLEK-shun"
  },
  {
   "t": "refraction",
   "parts": "re- (다시) + fract (꺾다) + -ion (과정)",
   "ko": "굴절 — 비스듬히 경계를 지날 때 방향이 꺾임",
   "pron": "rih-FRAK-shun"
  },
  {
   "t": "attenuation",
   "parts": "attenuat(e) (약하게 하다) + -ion (과정)",
   "ko": "감쇠 — 깊이 갈수록 에너지 감소(흡수·반사·산란)",
   "pron": "uh-ten-yoo-AY-shun"
  },
  {
   "t": "piezoelectric effect",
   "parts": "piez/o (누르다) + electr/o (전기) + -ic (~의)",
   "ko": "압전 효과 — 압력 ↔ 전압 변환, 탐촉자의 원리",
   "pron": "pee-AY-zoh-ih-LEK-trik ih-FEKT"
  },
  {
   "t": "pulse-echo principle",
   "parts": "pulse (짧은 파) + echo (메아리)",
   "ko": "펄스-에코 원리 — 돌아온 시간으로 깊이 계산",
   "pron": "PULS EK-oh PRIN-suh-pul"
  },
  {
   "t": "axial resolution",
   "parts": "axi- (축) + -al (~의) + resolution (분해능)",
   "ko": "축 방향 분해능 — 깊이 방향 두 점 구분, 짧은 펄스일수록 좋음",
   "pron": "AK-see-ul rez-uh-LOO-shun"
  },
  {
   "t": "lateral resolution",
   "parts": "later/o (옆) + -al (~의) + resolution",
   "ko": "측방 분해능 — 옆으로 나란한 두 점 구분, 좁은 빔일수록 좋음",
   "pron": "LAT-er-ul rez-uh-LOO-shun"
  },
  {
   "t": "TGC",
   "parts": "time gain compensation (시간 이득 보상)",
   "ko": "깊이별 수신 증폭 조절 — attenuation 보정",
   "pron": "T-G-C"
  },
  {
   "t": "tissue harmonic imaging",
   "parts": "tissue (조직) + harmonic (배음의) + imaging (영상화)",
   "ko": "조직 배음 영상 — 2배 주파수 성분으로 잡음 감소",
   "pron": "TISH-oo har-MON-ik IM-ih-jing"
  }
 ],
 "parts": [
  {
   "p": "ultra-",
   "k": "prefix",
   "ko": "넘어선",
   "ex": "ultrasound"
  },
  {
   "p": "son/o",
   "k": "cf",
   "ko": "소리",
   "ex": "ultrasonic"
  },
  {
   "p": "acous/o",
   "k": "cf",
   "ko": "청각, 소리",
   "ex": "acoustic"
  },
  {
   "p": "piez/o",
   "k": "cf",
   "ko": "누르다, 압력",
   "ex": "piezoelectric"
  },
  {
   "p": "electr/o",
   "k": "cf",
   "ko": "전기",
   "ex": "piezoelectric"
  },
  {
   "p": "re-",
   "k": "prefix",
   "ko": "다시, 뒤로",
   "ex": "reflection"
  },
  {
   "p": "inter-",
   "k": "prefix",
   "ko": "사이",
   "ex": "interface"
  },
  {
   "p": "trans-",
   "k": "prefix",
   "ko": "가로질러, 통해",
   "ex": "transducer"
  }
 ],
 "essay": {
  "q": "체형이 큰 환자의 복부 초음파 worksheet에 \"technically limited, lower-frequency transducer used\"라고 적었다. 이 기록을 frequency·attenuation·resolution·acoustic impedance 용어로 설명하고, 영상 밝기 조절 용어(gain, TGC, output power)를 구분하라.",
  "intro": "초음파 영상은 piezoelectric 탐촉자가 보낸 펄스가 조직 경계에서 반사되어 돌아오는 pulse-echo principle로 만들어지며, 그 품질은 frequency와 attenuation의 균형에 달려 있다.",
  "body": [
   "frequency가 높을수록 wavelength가 짧아져 axial resolution이 좋아지지만, attenuation(연조직 약 0.5 dB/cm/MHz)이 커져 깊은 곳까지 투과하지 못한다.",
   "피하조직이 두꺼운 환자에서는 깊이가 깊어 감쇠가 크므로 낮은 frequency 탐촉자로 penetration을 확보하고, 해상도 저하를 감수했다는 뜻으로 \"technically limited\"를 기록한다.",
   "bowel gas나 뼈는 연조직과 acoustic impedance 차이가 커서 음파 대부분이 reflection되므로 그 뒤 구조를 볼 수 없고, 같은 이유로 탐촉자와 피부 사이에는 gel을 쓴다.",
   "밝기 조절에서 gain은 수신 신호 전체 증폭, TGC는 깊이별 증폭으로 attenuation을 보정하고, output power는 송신 세기 자체를 높여 환자 노출을 늘리므로 ALARA 원칙상 gain을 먼저 조절한다."
  ],
  "concl": "물리 용어는 공식보다 \"주파수를 올리면 해상도는 좋아지고 투과는 줄어든다\"는 관계로 연결해 두어야 worksheet와 장비 조작을 같은 언어로 설명할 수 있다.",
  "kw": [
   "frequency",
   "wavelength",
   "attenuation",
   "axial resolution",
   "acoustic impedance",
   "reflection",
   "gain",
   "TGC",
   "ALARA"
  ]
 },
 "rel": [
  "us-artifacts",
  "us-transducer-orientation",
  "us-modalities"
 ]
},
{
 "id": "us-echogenicity",
 "s": "us",
 "area": "영상 원리와 기술 용어",
 "title": "에코 기술 용어: 무에코·저에코·고에코",
 "kw": [
  "anechoic",
  "hypoechoic",
  "isoechoic",
  "hyperechoic",
  "echogenic",
  "heterogeneous",
  "echotexture",
  "septated"
 ],
 "cues": [
  [
   "anechoic과 hypoechoic은 둘 다 \"어둡다\". 정의상의 결정적 차이는 무엇이며, hypoechoic 문장에 반드시 붙어야 하는 것은?",
   "anechoic = an- (없음) + ech/o (에코) + -ic: 내부에서 에코가 전혀 돌아오지 않아 검게 보임. 비교 대상이 필요 없는 절대 표현이다(예: 단순한 액체가 찬 구조). hypoechoic = hypo- (낮은) + ech/o + -ic: 무엇보다 에코가 적다는 상대 표현이다. 그래서 \"hypoechoic relative to the adjacent thyroid parenchyma\"처럼 비교 대상을 함께 써야 문장이 완성된다. 비교 대상이 없으면 주변 조직이 기준이라고 읽힌다."
  ],
  [
   "hyperechoic과 echogenic, homogeneous와 heterogeneous는 각각 어떻게 다른가?",
   "hyperechoic = 비교 대상보다 에코가 많아 밝음(상대 표현). echogenic = 어원상 ech/o + -genic(만들어 내는): 에코를 만들어 내는, 즉 밝게 보이는 구조를 가리키며 실무에서 hyperechoic과 거의 같은 뜻으로 쓰인다. \"echogenic focus\"(밝은 점)처럼 작은 밝은 구조에 특히 많이 쓴다. homogeneous = 내부 에코가 고르게 분포(균질), heterogeneous = 밝기가 섞여 고르지 않음(불균질). 앞의 쌍은 밝기, 뒤의 쌍은 분포(echotexture)를 묘사한다."
  ],
  [
   "보고서 문장 \"A 1.8 cm anechoic, thin-walled structure with posterior acoustic enhancement and no internal vascularity is seen in the right kidney.\"를 분해해 해석하라.",
   "anechoic = 내부 에코 없음(검정). thin-walled = 벽이 얇음. posterior acoustic enhancement = 구조 뒤쪽이 더 밝게 보임(through-transmission, 음파가 액체를 잘 통과해 감쇠가 적었다는 뜻). no internal vascularity = Doppler에서 내부 혈류 없음. 문장 전체는 액체가 찬 낭성 구조의 묘사 패턴이다. 다만 소노그래퍼는 이렇게 소견을 기술하고, 그것이 무엇인지(진단)는 판독의가 결론 내린다."
  ],
  [
   "\"The liver demonstrates increased echogenicity compared with the adjacent right renal cortex.\"라는 문장에서 비교 대상을 신장 피질로 잡는 이유는? 이 문장으로 무엇을 말할 수 있고 무엇은 말할 수 없나?",
   "increased echogenicity = 에코가 증가(더 밝음). 초음파 밝기는 gain·깊이·장비 설정에 따라 바뀌어 절대 눈금이 없으므로, 같은 화면·같은 깊이에 함께 보이는 오른쪽 신장 피질을 내부 기준으로 쓴다. 영상의학 교육 자료(Undergraduate Diagnostic Imaging Fundamentals)도 정상 간은 보통 인접 신장 피질보다 더 echogenic하다고 설명한다. 이 문장은 상대 밝기 소견만 말하며, 원인이나 진단은 말하지 않는다. 정상 범위인지, 어느 정도인지는 판독의가 다른 소견과 함께 판단한다."
  ],
  [
   "한국어 메모 \"간보다 낮은 에코, 내부 격벽 여러 개, 불균질, 뒤쪽 밝아짐\"을 영어 보고서 문장으로 조립하라.",
   "예: \"A heterogeneous mass, hypoechoic relative to the surrounding liver, with multiple internal septations and posterior acoustic enhancement.\" 요소: hypoechoic relative to (비교 대상 명시), multiple internal septations(sept/o 벽·칸막이 + -ation; 형용사로 multiseptated), heterogeneous(불균질), posterior acoustic enhancement(through-transmission). 크기·위치·혈류(vascularity)를 더하면 완성된 기술 소견이 된다."
  ],
  [
   "heterogeneous, homogeneous, anechoic의 강세와 철자 함정, septum의 복수형은?",
   "heterogeneous = het-er-oh-JEE-nee-us(-geneous, e가 g 뒤에 있음). homogeneous = hoh-moh-JEE-nee-us; 흔히 보이는 homogenous(hoh-MOJ-uh-nus)는 원래 다른 단어라 보고서에서는 homogeneous를 쓴다. anechoic = an-ih-KOH-ik(ch는 k 소리). septum의 복수형은 septa(-um → -a), 형용사는 septated, 명사로 septation(s)도 흔히 쓴다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 초음파 영상의 밝기는 **돌아온 에코의 세기**다. 많이 돌아오면 밝고(hyperechoic), 적으면 어둡고(hypoechoic), 전혀 없으면 검다(anechoic).\n- 에코 묘사어의 핵심 원리는 **상대성**이다. anechoic만 절대 표현이고, hypo-·iso-·hyper-는 언제나 '무엇과 비교해서'다. 초음파에는 CT의 Hounsfield unit 같은 절대 눈금이 없기 때문이다.\n- 이 주제는 밝기(echogenicity)와 분포(echotexture), 내부 구조 표현까지 다룬다. 병변 전체 묘사 체계는 '병변 묘사 언어: 낭종·고형·석회화·종괴', 그림자·증강 같은 현상은 '아티팩트 용어: 음향 그림자·후방 증강 등' 주제.\n\n## 2. 핵심 단어 요소\n| 요소 | 종류 | 뜻 | 대표 용어 |\n|---|---|---|---|\n| ech/o | 결합형 | 메아리, 반사된 소리 | echogenicity, echotexture |\n| an- | 접두사 | 없음 | anechoic |\n| hypo- | 접두사 | 아래, 적은 | hypoechoic |\n| iso- | 접두사 | 같은 | isoechoic |\n| hyper- | 접두사 | 위, 많은 | hyperechoic |\n| -genic | 접미사 | 만들어 내는 | echogenic |\n| homo- | 접두사 | 같은 | homogeneous |\n| hetero- | 접두사 | 다른 | heterogeneous |\n| sept/o | 결합형 | 벽, 칸막이 | septated, septum |\n| -lucent | 접미사 | 통과하는, 비치는 | sonolucent |\n- an-은 모음 앞에서 쓰는 a-의 형태다(a- + echoic이 아니라 an- + echoic). 상세는 '접두사 ③: 부정·상태·속도·색' 주제.\n\n## 3. 밝기 사다리와 문장 패턴\n| 묘사어 | 한국어 | 화면 | 비교 대상 필요 | 문장 예 |\n|---|---|---|---|---|\n| anechoic | 무에코 | 검정 | 아니오(절대) | \"an anechoic fluid collection\" |\n| hypoechoic | 저에코 | 비교 대상보다 어두운 회색 | 예 | \"hypoechoic relative to the adjacent parenchyma\" |\n| isoechoic | 등에코 | 비교 대상과 같은 밝기 | 예 | \"isoechoic to the surrounding thyroid\" |\n| hyperechoic | 고에코 | 비교 대상보다 밝음 | 예 | \"hyperechoic compared with the liver\" |\n| echogenic | 에코 생성, 밝음 | 밝은 구조·점 | 관례상 생략 많음 | \"an echogenic focus\" |\n- 전치사 패턴: hypoechoic **to**, hypoechoic **relative to**, hypoechoic **compared with**. 셋 다 쓰이며, 비교 대상을 생략하면 보통 주변 조직 기준으로 읽힌다.\n- isoechoic 병변은 주변과 밝기가 같아 **잘 안 보인다**. 그래서 테두리(halo), 윤곽 돌출, 주변 구조 밀림 같은 간접 단서로 기술되는 경우가 많다.\n- 장기 간 비교 예(출처 확인된 것만): 캐나다 영상의학 교육 교재 Undergraduate Diagnostic Imaging Fundamentals는 정상 간이 보통 인접 신장 피질보다 더 echogenic하다고 설명한다. 그래서 간 밝기는 같은 화면의 오른쪽 신장 피질과 비교해 서술하는 일이 많다.\n- 오래된 동의어: sonolucent(= anechoic에 가까운 뜻, '소리가 잘 통과하는'). 현재 보고서에서는 anechoic을 주로 쓴다.\n\n## 4. 분포·내부 구조 용어\n| 용어 | 분해 | 뜻 | 문장 예 |\n|---|---|---|---|\n| echotexture | ech/o + texture (결) | 실질 내부 에코의 결·분포 | \"normal homogeneous echotexture\" |\n| homogeneous | homo- (같은) + gene (종류) + -ous | 균질 — 에코가 고르게 분포 | \"homogeneous parenchyma\" |\n| heterogeneous | hetero- (다른) + gene + -ous | 불균질 — 밝기가 섞임 | \"heterogeneous echotexture\" |\n| internal echoes | internal (내부의) + echoes | 액체 구조 안의 에코(찌꺼기 등 가능성) | \"cyst with low-level internal echoes\" |\n| septated | sept/o (칸막이) + -ated | 내부에 격벽이 있는 | \"a septated cystic lesion\" |\n| complex cystic and solid | complex (복합) + cystic (낭성) + solid (고형) | 액체와 고형 성분이 섞임 | \"complex cystic and solid mass\" |\n| through-transmission | through (통과) + transmission (전달) | 액체를 통과해 뒤쪽이 밝아짐 | \"increased through-transmission\" |\n- **anechoic = 액체**라는 공식은 출발점일 뿐이다. 액체도 출혈·찌꺼기가 있으면 internal echoes가 보이고, 매우 저에코인 고형 병변이 액체처럼 보일 때도 있다. 그래서 through-transmission, 벽 두께, Doppler 혈류 유무 같은 다른 단서를 함께 적는다.\n- posterior acoustic enhancement와 through-transmission은 같은 현상을 가리키는 두 표현이다. 상세는 아티팩트 주제.\n\n## 5. 한국어 화자의 함정\n- **비교 대상 빠뜨리기**: 한국어 메모 '저에코 결절'을 그대로 \"hypoechoic nodule\"로만 옮기면 무엇보다 어두운지 빠진다. 갑상선이면 thyroid parenchyma, 간이면 liver를 붙이는 습관.\n- **hypo-/hyper- 소리 혼동**: 빠르게 말하면 HY-poh와 HY-per가 비슷하게 들린다. 구두 보고 때는 \"hypo, H-Y-P-O\"처럼 확인하거나 brighter/darker를 덧붙여 확인하는 습관이 안전하다.\n- **homogeneous와 homogenous**: 맞춤법 검사기는 둘 다 통과시킨다. 보고서에서는 homogeneous(ho-mo-GEE-nee-us, 5음절). heterogeneous도 -geneous.\n- **echo의 복수형은 echoes**, 형용사는 echoic, 명사는 echogenicity(에코 정도). echogenicity를 \"echogenecity\"로 쓰는 철자 실수가 흔하다.\n- **septum 복수형은 septa**. \"septums\"는 틀리고, 보고서에서는 septations도 많이 쓴다. 복수형 규칙은 '단수·복수 변환 규칙' 주제.\n- **CT·MRI 묘사어 섞기**: hypodense(CT), hypointense(MRI)를 초음파 문장에 쓰지 않는다. 장비별 대응표는 '영상의학 장비 용어: X-ray·CT·MRI·핵의학·초음파' 주제.\n- **묘사와 진단 섞기**: 소노그래퍼의 기술 소견은 \"anechoic structure with posterior acoustic enhancement\"처럼 보이는 것을 쓰고, \"simple cyst\"처럼 진단명을 붙이는 것은 판독의의 영역인 것이 일반적이다(기관 방침에 따라 다름).\n\n## 6. 초음파 현장 연결\n- 갑상선 worksheet 예: \"Right lobe nodule, 1.2 x 0.9 x 0.8 cm, solid, hypoechoic relative to the adjacent thyroid parenchyma.\"\n- 복부 예: \"The spleen is normal in size with homogeneous echotexture.\"\n- 낭성 구조 예: \"Anechoic structure with thin septations and no internal flow on color Doppler.\"\n- 문장 조립 순서: 크기 → 성상(cystic, solid, complex) → 밝기(+비교 대상) → 분포(homogeneous/heterogeneous) → 내부 구조(septations, internal echoes) → 뒤쪽 현상(enhancement, shadowing) → 혈류.\n\n## 7. 분해 연습\n~~~text\nanechoic       = an- (없음) + ech/o (에코) + -ic (~한)\nisoechoic      = iso- (같은) + ech/o + -ic\nechogenicity   = ech/o + -genic (만들어 내는) + -ity (정도, 성질)\nheterogeneous  = hetero- (다른) + gene (종류) + -ous (~한)\nseptated       = sept/o (칸막이) + -ated (~이 있는)\n패턴: [hypo/iso/hyper]echoic + relative to + [비교 대상]\n~~~\n> 메타인지 포인트: '저에코 = hypoechoic'을 안다고 끝이 아니다. 비교 대상 없이 쓴 내 문장을 찾아낼 수 있는지, anechoic만 절대 표현인 이유(초음파에는 절대 밝기 눈금이 없음)를 한 문장으로 설명할 수 있는지 점검하라.",
 "sum": "에코 묘사어는 돌아온 에코의 세기를 말하며, anechoic(에코 없음)만 절대 표현이고 hypoechoic·isoechoic·hyperechoic은 반드시 비교 대상과 함께 쓴다. 밝기와 별도로 echotexture(homogeneous/heterogeneous), 내부 구조(septations, internal echoes), 뒤쪽 현상(through-transmission)을 순서대로 조립하면 기술 소견 문장이 된다.",
 "terms": [
  {
   "t": "anechoic",
   "parts": "an- (없음) + ech/o (에코) + -ic (~한)",
   "ko": "무에코 — 내부에서 돌아오는 에코가 없어 검게 보임",
   "pron": "an-ih-KOH-ik"
  },
  {
   "t": "hypoechoic",
   "parts": "hypo- (적은) + ech/o (에코) + -ic",
   "ko": "저에코 — 비교 대상보다 에코가 적어 어두움",
   "pron": "hy-poh-ih-KOH-ik"
  },
  {
   "t": "isoechoic",
   "parts": "iso- (같은) + ech/o (에코) + -ic",
   "ko": "등에코 — 비교 대상과 밝기가 같음",
   "pron": "eye-soh-ih-KOH-ik"
  },
  {
   "t": "hyperechoic",
   "parts": "hyper- (많은) + ech/o (에코) + -ic",
   "ko": "고에코 — 비교 대상보다 에코가 많아 밝음",
   "pron": "hy-per-ih-KOH-ik"
  },
  {
   "t": "echogenic",
   "parts": "ech/o (에코) + -genic (만들어 내는)",
   "ko": "에코를 만들어 내는, 밝게 보이는 — hyperechoic과 거의 같은 뜻으로 사용",
   "pron": "ek-oh-JEN-ik"
  },
  {
   "t": "echogenicity",
   "parts": "ech/o + -genic (만들어 내는) + -ity (정도)",
   "ko": "에코 정도 — 구조가 에코를 반사하는 정도",
   "pron": "ek-oh-juh-NIS-ih-tee"
  },
  {
   "t": "echotexture",
   "parts": "ech/o (에코) + texture (결)",
   "ko": "에코결 — 실질 내부 에코의 분포 양상",
   "pron": "EK-oh-teks-chur"
  },
  {
   "t": "homogeneous",
   "parts": "homo- (같은) + gene (종류) + -ous (~한)",
   "ko": "균질 — 내부 에코가 고르게 분포",
   "pron": "hoh-moh-JEE-nee-us"
  },
  {
   "t": "heterogeneous",
   "parts": "hetero- (다른) + gene (종류) + -ous (~한)",
   "ko": "불균질 — 밝기가 섞여 고르지 않음",
   "pron": "het-er-oh-JEE-nee-us"
  },
  {
   "t": "septated",
   "parts": "sept/o (칸막이) + -ated (~이 있는)",
   "ko": "격벽이 있는 — 내부가 얇은 벽으로 나뉨",
   "pron": "SEP-tay-tid"
  },
  {
   "t": "internal echoes",
   "parts": "internal (내부의) + echoes (에코들)",
   "ko": "내부 에코 — 액체 구조 안에 보이는 에코",
   "pron": "in-TER-nul EK-ohz"
  },
  {
   "t": "complex cystic and solid",
   "parts": "complex (복합) + cyst (주머니) + -ic + solid (고형)",
   "ko": "낭성·고형 혼합 — 액체와 고형 성분이 함께 있음",
   "pron": "KOM-pleks SIS-tik and SOL-id"
  },
  {
   "t": "through-transmission",
   "parts": "through (통과) + trans- (가로질러) + miss (보내다) + -ion",
   "ko": "투과 증가 — 액체를 통과해 뒤쪽이 밝아짐(posterior acoustic enhancement)",
   "pron": "THROO tranz-MISH-un"
  }
 ],
 "parts": [
  {
   "p": "ech/o",
   "k": "cf",
   "ko": "메아리, 반사된 소리",
   "ex": "echogenic"
  },
  {
   "p": "an-",
   "k": "prefix",
   "ko": "없음",
   "ex": "anechoic"
  },
  {
   "p": "hypo-",
   "k": "prefix",
   "ko": "아래, 적은",
   "ex": "hypoechoic"
  },
  {
   "p": "iso-",
   "k": "prefix",
   "ko": "같은",
   "ex": "isoechoic"
  },
  {
   "p": "hyper-",
   "k": "prefix",
   "ko": "위, 많은",
   "ex": "hyperechoic"
  },
  {
   "p": "-genic",
   "k": "suffix",
   "ko": "만들어 내는",
   "ex": "echogenic"
  },
  {
   "p": "homo-",
   "k": "prefix",
   "ko": "같은",
   "ex": "homogeneous"
  },
  {
   "p": "hetero-",
   "k": "prefix",
   "ko": "다른",
   "ex": "heterogeneous"
  },
  {
   "p": "sept/o",
   "k": "cf",
   "ko": "벽, 칸막이",
   "ex": "septated"
  },
  {
   "p": "-lucent",
   "k": "suffix",
   "ko": "통과하는, 비치는",
   "ex": "sonolucent"
  }
 ],
 "essay": {
  "q": "에코 묘사어(anechoic·hypoechoic·isoechoic·hyperechoic)의 구성 원리와 상대성을 설명하고, echotexture·내부 구조·뒤쪽 현상을 더해 기술 소견 문장을 조립하는 방법을 예문과 함께 서술하라.",
  "intro": "초음파 밝기는 돌아온 에코의 세기이며, 에코 묘사어는 접두사 an-·hypo-·iso-·hyper-에 ech/o와 -ic을 붙인 체계다.",
  "body": [
   "anechoic은 에코가 전혀 없다는 절대 표현이지만, hypoechoic·isoechoic·hyperechoic은 상대 표현이라 \"hypoechoic relative to the adjacent parenchyma\"처럼 비교 대상을 함께 써야 한다. 초음파에는 CT의 Hounsfield unit 같은 절대 눈금이 없기 때문이다.",
   "echogenic은 에코를 만들어 내는 밝은 구조를 뜻해 hyperechoic과 거의 같게 쓰이며, 간 밝기는 같은 화면의 오른쪽 신장 피질과 비교하는 일이 많다(정상 간은 보통 신장 피질보다 더 echogenic).",
   "밝기와 별개로 분포는 echotexture로 묘사한다: 고르면 homogeneous, 섞이면 heterogeneous. 내부 구조는 septated, internal echoes, complex cystic and solid로 표현한다.",
   "뒤쪽 현상인 through-transmission(posterior acoustic enhancement)과 Doppler 혈류 유무를 더하면 \"A 1.8 cm anechoic structure with posterior acoustic enhancement and no internal vascularity\" 같은 문장이 완성된다."
  ],
  "concl": "소노그래퍼는 이 체계로 보이는 것을 정확히 기술하고, 그것이 무엇인지 진단하는 것은 판독의의 몫이라는 구분을 지키는 것이 에코 언어의 핵심이다.",
  "kw": [
   "anechoic",
   "hypoechoic",
   "isoechoic",
   "hyperechoic",
   "echogenic",
   "echotexture",
   "heterogeneous",
   "septated",
   "through-transmission"
  ]
 },
 "rel": [
  "us-lesion-language",
  "us-artifacts",
  "us-modalities"
 ]
}
);
