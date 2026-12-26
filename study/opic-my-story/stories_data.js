window.OPIC_MY_STORIES = {
  "updated": "2026-12-26",
  "survey_profile": {
    "persona_name": "Kai",
    "background": [
      "일 경험 없음 (Survey 설정)",
      "학생 아님 · 수강 후 5년 경과",
      "가족과 함께 거주 (3-bedroom 아파트)"
    ],
    "selected_topics": [
      "영화보기 (Movie)",
      "공원가기 (Park)",
      "해변가기 (Beach)",
      "카페/커피전문점 (Cafe)",
      "음악감상 (Music)",
      "요리하기 (Cooking)",
      "조깅 (Jogging)",
      "걷기 (Walking)",
      "집에서 보내는 휴가 (Staycation/House)",
      "해외여행 (Overseas Travel)"
    ],
    "source_seed": "오픽노잼 (1).pptx (134 slides, 1차 IH 달성 대본 정제 + 문법 교정 + 익명화)"
  },
  "stories": [
    {
      "id": "intro-kai",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "자기소개 (Self-Introduction)",
      "version": "v1.1 AL",
      "korean_outline": "영어 이름 Kai 소개 → 퇴근 후 클래식 음악으로 힐링 → 가족과 보내는 소중한 시간(영화·여행).",
      "ih_script": "Hi, nice to meet you. My name is Kai. You can just call me Kai since it's short and easy to pronounce. When it comes to hobbies, I usually listen to classical music at home after work, which helps me relax. Watching movies and traveling with my family are moments I really treasure.",
      "al_chunks": [
        {
          "label": "자연스러운 오프닝",
          "en": "Hi Eva, [nice to meet you]! / You can just call me [Kai], / since it's short and [super easy to pronounce].",
          "ko": "안녕 Eva, 만나서 반가워요! 짧고 발음하기 쉬우니까 그냥 Kai라고 불러주세요."
        },
        {
          "label": "취미 · 일상 루틴",
          "en": "When it comes to [unwinding after a long day], / I usually put on some [classical music] at home, / which really helps me [clear my head].",
          "ko": "긴 하루를 마치고 휴식할 때면, 저는 보통 집에서 클래식 음악을 틀어놓는데 머리를 식히는 데 정말 도움이 돼요."
        },
        {
          "label": "가족 · 마무리",
          "en": "On top of that, I live with my family in an apartment, / and honestly, [watching movies or going on trips with them] / are the moments I [truly treasure].",
          "ko": "게다가 가족들과 아파트에 살고 있는데, 솔직히 가족들과 영화를 보거나 여행을 가는 게 제가 정말 소중히 여기는 순간들이에요."
        }
      ],
      "key_expressions": [
        "unwinding after a long day",
        "clear my head",
        "moments I truly treasure"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 IH",
          "note": "오픽노잼 (1).pptx S005/S011 기반 Seed 추출 (실명 익명화 완료)"
        },
        {
          "date": "2026-12-26",
          "version": "v1.1 AL",
          "note": "AL 필러(When it comes to, On top of that) 및 감정 표현(clear my head) 보강"
        }
      ],
      "grammar_audit": []
    },
    {
      "id": "survey-music",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "음악감상 (Music — 취향 변화 & 힐링)",
      "version": "v1.1 AL",
      "korean_outline": "과거엔 친구·가족들과 K-pop 댄스/발라드 따라 부름 → 현재는 퇴근 후 집에서 클래식 음악으로 스트레스 해소.",
      "ih_script": "In the past, I was really into K-pop. I used to sing along to the songs that my friends and family liked, and I especially enjoyed popular dance and ballad music. These days, I usually listen to classical music at home after work because it helps me relax.",
      "al_chunks": [
        {
          "label": "과거 시제 회상 (K-pop)",
          "en": "Looking back, / I [used to be totally into] K-pop. / I would [sing along to] upbeat dance tracks and ballads / with my friends and family [all the time].",
          "ko": "돌이켜보면 예전에는 K-pop에 완전히 빠져 있었어요. 친구들, 가족들과 늘 신나는 댄스곡이나 발라드를 따라 부르곤 했죠."
        },
        {
          "label": "현재로의 자연스러운 전환",
          "en": "However, my taste in music has [shifted quite a bit] over the years. / Nowadays, I'm [much more into] calm classical music.",
          "ko": "하지만 세월이 흐르면서 음악 취향이 꽤 바뀌었어요. 요즘에는 잔잔한 클래식 음악에 훨씬 더 빠져 있어요."
        },
        {
          "label": "감정 · 마무리",
          "en": "Whenever I feel [stressed out or drained], / turning on a soothing piano piece / [instantly lifts my mood] and helps me recharge.",
          "ko": "스트레스를 받거나 지칠 때마다 잔잔한 피아노 곡을 틀면 기분이 즉시 좋아지고 재충전이 되더라고요."
        }
      ],
      "key_expressions": [
        "Looking back, I used to be totally into",
        "shifted quite a bit",
        "instantly lifts my mood"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 IH",
          "note": "오픽노잼 (1).pptx S020~S025 음악감상 대본 Seed 추출"
        },
        {
          "date": "2026-12-26",
          "version": "v1.1 AL",
          "note": "과거(used to/would) ↔ 현재완료(has shifted) AL 시제 대비 강화"
        }
      ],
      "grammar_audit": []
    },
    {
      "id": "survey-movie",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "영화보기 (Movie — 크리스마스 추첨 피규어 에피소드)",
      "version": "v1.1 AL",
      "korean_outline": "가족과 영화관 방문 → 크리스마스 이벤트 추첨 당첨(미니어처 히어로 피규어) → 아들들에게 선물해 잊지 못할 추억.",
      "ih_script": "One memorable experience was when I joined a Christmas event at a theater. After the movie, there was a raffle, and surprisingly, I won a miniature hero figure. I gave it to my sons, and watching movies with my family is a moment I really treasure.",
      "al_chunks": [
        {
          "label": "도입 · 기억에 남는 사건",
          "en": "Oh, [the first thing that pops into my head] / is a Christmas event I joined at a movie theater / [a while back].",
          "ko": "아, 가장 먼저 머릿속에 떠오르는 건 예전에 영화관에서 참여했던 크리스마스 이벤트예요."
        },
        {
          "label": "반전 · 추첨 당첨 에피소드",
          "en": "Right after the movie ended, they held a [surprise raffle]. / I didn't expect much at all, / but [believe it or not], I actually won a [miniature hero figure]!",
          "ko": "영화가 끝나자마자 깜짝 추첨이 있었거든요. 전혀 기대 안 했는데 믿거나 말거나 제가 미니어처 히어로 피규어에 당첨된 거예요!"
        },
        {
          "label": "가족 감정 마무리",
          "en": "I brought it home and gave it to my sons, / and they were [completely over the moon]. / Watching movies together like that / is a moment [I'll never forget].",
          "ko": "집에 가져와서 아들들에게 줬더니 완전히 날아갈 듯이 기뻐했어요. 그렇게 함께 영화를 보는 게 절대 잊지 못할 순간이에요."
        }
      ],
      "key_expressions": [
        "the first thing that pops into my head",
        "believe it or not",
        "completely over the moon"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 IH",
          "note": "오픽노잼 (1).pptx S028~S035 크리스마스 피규어 당첨 썰 추출"
        },
        {
          "date": "2026-12-26",
          "version": "v1.1 AL",
          "note": "반전 필러(believe it or not) 및 감정 강조(over the moon) 업그레이드"
        }
      ],
      "grammar_audit": []
    },
    {
      "id": "survey-park",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "공원가기 · 조깅/걷기 (Park & Walking)",
      "version": "v1.1 AL",
      "korean_outline": "집 근처 호수/강변 공원·한강 → 운동기구와 산책로 완비 → 가족과 걷거나 가볍게 조깅하며 리프레시.",
      "ih_script": "There is a nice riverside park near my home. The Han River park is also one of the most popular parks in Korea. It is a wonderful place to run or walk along the riverside, and it has a lot of great facilities like exercise equipment.",
      "al_chunks": [
        {
          "label": "공원 묘사 · 위치",
          "en": "My [go-to park] is a spacious riverside park / located [just a short walk from my place]. / It's honestly [one of the best spots] to get some fresh air.",
          "ko": "제가 자주 가는 공원은 집에서 걸어서 금방인 널찍한 강변 공원이에요. 신선한 공기를 쐬기에 정말 최고의 장소 중 하나죠."
        },
        {
          "label": "시설 · 활동 (걷기/조깅)",
          "en": "It's [well-equipped with] clean walking trails, benches, and outdoor exercise machines. / On weekends, I usually [go for a brisk walk] or do some light jogging along the water.",
          "ko": "깔끔한 산책로와 벤치, 야외 운동기구가 잘 갖춰져 있어요. 주말이면 보통 강변을 따라 빠르게 걷거나 가볍게 조깅을 해요."
        },
        {
          "label": "느낌 · 마무리",
          "en": "Just [soaking up the scenery] and stretching my legs / makes me feel [totally refreshed].",
          "ko": "그냥 풍경을 만끽하면서 다리를 좀 풀어주는 것만으로도 완전히 상쾌해지는 기분이 들어요."
        }
      ],
      "key_expressions": [
        "go-to park",
        "well-equipped with",
        "go for a brisk walk",
        "soaking up the scenery"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 IH",
          "note": "오픽노잼 (1).pptx S036~S044 공원 + Survey 조깅/걷기 통합 (one of the most popular parks 문법 교정)"
        },
        {
          "date": "2026-12-26",
          "version": "v1.1 AL",
          "note": "장소 묘사 및 감각 동사(soaking up the scenery) 보강"
        }
      ],
      "grammar_audit": []
    },
    {
      "id": "survey-beach",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "해변가기 (Beach — 과거 친구 vs 현재 가족 부산 여행)",
      "version": "v1.1 AL",
      "korean_outline": "학생 땐 친구들과 계획 없이 수영·술 → 지금은 가족과 부산 해변 여행(5곳 명소 방문, 하루 10km 걸으며 맛집 탐방).",
      "ih_script": "When I was a student, I usually went to the beach with friends without much planning. We mainly swam or drank and rarely visited nearby restaurants. Recently, I had a special trip with my family to Busan. We stayed for a few days, visited 5 different attractions, and walked around 10 kilometers each day.",
      "al_chunks": [
        {
          "label": "과거 학생 시절 비교",
          "en": "Back when I was a student, / I used to [head to the beach] with friends / [without much planning at all]. / We'd mostly just swim, hang out, and grab drinks.",
          "ko": "학생 시절에는 별 계획 없이 친구들과 해변으로 떠나곤 했어요. 주로 그냥 수영하고 어울리면서 술 한잔하는 게 다였죠."
        },
        {
          "label": "현재 · 가족 부산 여행 (숫자 디테일)",
          "en": "Now that I have a family, it's [a whole different story]. / Last summer, we took a [couple of days off] and went down to Busan. / We hit [five different spots] and walked nearly [10 kilometers a day]!",
          "ko": "이제 가족이 생기니까 완전히 이야기가 달라졌어요. 지난여름에 며칠 휴가를 내서 부산에 내려갔는데, 명소 5곳을 돌며 하루에 거의 10km씩 걸었거든요!"
        },
        {
          "label": "감정 · 결론",
          "en": "My feet were [pretty sore], / but the ocean view was [breathtaking] / and we had [an unbelievable time] together.",
          "ko": "발은 꽤 아팠지만 바다 전망이 숨 막히게 멋졌고, 함께 믿을 수 없을 만큼 멋진 시간을 보냈어요."
        }
      ],
      "key_expressions": [
        "a whole different story",
        "took a couple of days off",
        "breathtaking",
        "an unbelievable time"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 IH",
          "note": "오픽노잼 (1).pptx S057 + S130 부산 여행 결합 (a unbelievable -> an unbelievable 문법 교정)"
        },
        {
          "date": "2026-12-26",
          "version": "v1.1 AL",
          "note": "비교 전환(a whole different story) 및 구체적 숫자 스토리텔링 반영"
        }
      ],
      "grammar_audit": []
    },
    {
      "id": "survey-house-staycation",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "집 & 집에서 보내는 휴가 (House & Staycation)",
      "version": "v1.1 AL",
      "korean_outline": "3-bedroom 아파트(헬스장·작은 도서관·편의점 완비) → 집돌이(homebody)의 안전한 안식처(safe haven)에서 휴가 보내기.",
      "ih_script": "These days, most people, including myself, prefer to live in apartments because everything is right there. You can use a gym, a small library, and even a convenience store within the complex. My home is my safe haven, and I'm such a homebody during my vacation.",
      "al_chunks": [
        {
          "label": "아파트 묘사 · 편리함",
          "en": "These days, most people in Korea, [including myself], / prefer living in apartments because [everything you need is right at your doorstep].",
          "ko": "요즘 저를 포함한 대부분의 한국 사람들은 필요한 게 바로 문 앞에 다 있어서 아파트에 사는 걸 선호해요."
        },
        {
          "label": "단지 시설 · 집돌이 휴가",
          "en": "In my 3-bedroom apartment complex, / there's a gym, a small library, and even a convenience store. / Honestly, I'm [such a homebody], / so during my vacation, I love just [lying around at home] with zero stress.",
          "ko": "저희 방 3개짜리 아파트 단지 안에는 헬스장, 작은 도서관, 심지어 편의점까지 있어요. 솔직히 제가 완전 집돌이라 휴가 땐 스트레스 없이 집에서 빈둥거리는 게 최고예요."
        },
        {
          "label": "안식처 마무리",
          "en": "To me, my place is [truly my safe haven] / — the [ultimate spot] to recharge my batteries.",
          "ko": "저에게 집은 정말 안전한 안식처예요. 에너지를 재충전할 수 있는 최고의 장소죠."
        }
      ],
      "key_expressions": [
        "right at your doorstep",
        "such a homebody",
        "lying around at home",
        "truly my safe haven"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 IH",
          "note": "오픽노잼 (1).pptx S059/S074/S134 집·집휴가 대본 통합"
        },
        {
          "date": "2026-12-26",
          "version": "v1.1 AL",
          "note": "원어민 관용어(right at your doorstep, recharge my batteries) 추가"
        }
      ],
      "grammar_audit": []
    },
    {
      "id": "survey-overseas-travel",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "해외여행 (Overseas Travel — 언어 장벽 해프닝)",
      "version": "v1.1 AL",
      "korean_outline": "해외여행의 설렘과 대표적 어려움(언어 장벽) → 친구가 식당에서 설명을 못해 엉뚱한 음식을 주문했던 일화 → 번역 앱으로 대처.",
      "ih_script": "One common problem when traveling overseas is the language barrier. For example, I once saw my friend order the wrong dish at a restaurant because he couldn't explain what he wanted. Now we use translation apps to handle it.",
      "al_chunks": [
        {
          "label": "도입 · 해외여행 흔한 문제",
          "en": "I love traveling abroad, / but [one tricky challenge] everyone runs into / is definitely the [language barrier].",
          "ko": "해외여행을 정말 좋아하지만, 누구나 겪는 까다로운 문제 중 하나는 단연 언어 장벽이에요."
        },
        {
          "label": "구체적 일화 (식당 주문 실수)",
          "en": "For instance, I once saw my friend / [end up ordering a totally different dish] at a local restaurant / simply because he [couldn't get his point across] to the server.",
          "ko": "예를 들어, 예전에 제 친구가 직원에게 의사 전달을 제대로 못 해서 현지 식당에서 완전히 엉뚱한 음식을 주문해 버린 걸 본 적이 있어요."
        },
        {
          "label": "해결 · 마무리",
          "en": "At the time it was [a bit awkward], / but we [had a good laugh about it] later. / Nowadays, translation apps make things [so much smoother].",
          "ko": "그때는 좀 당황스러웠지만 나중엔 다 같이 한바탕 웃었어요. 요즘은 번역 앱 덕분에 훨씬 수월해졌죠."
        }
      ],
      "key_expressions": [
        "one tricky challenge",
        "couldn't get his point across",
        "had a good laugh about it"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 IH",
          "note": "오픽노잼 (1).pptx S091~S097 해외여행 언어장벽 대본 추출"
        },
        {
          "date": "2026-12-26",
          "version": "v1.1 AL",
          "note": "동사구(get his point across, end up ~ing) 및 감정 리액션 강화"
        }
      ],
      "grammar_audit": []
    },
    {
      "id": "survey-cafe-cooking",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "카페 & 요리하기 (Cafe & Cooking — 보강 씨앗)",
      "version": "v1.0 Seed",
      "korean_outline": "Survey 선택 항목(카페/요리) 기본 뼈대 — 주말 가족 집밥(comfort food) & 동네 카페에서 커피 한잔 + 앱 주문 해프닝(강의 표현 이식).",
      "ih_script": "I enjoy visiting cozy coffee shops near my home and sometimes cooking simple meals for my family on weekends. Home-cooked meals are always comforting and healthy.",
      "al_chunks": [
        {
          "label": "카페 · 일상 습관",
          "en": "On weekends, I love stopping by a [cozy neighborhood cafe] / to grab an iced coffee and [catch my breath].",
          "ko": "주말이면 동네 아늑한 카페에 들러 아이스 커피 한잔 마시며 숨을 돌리는 걸 좋아해요."
        },
        {
          "label": "요리 · 가족 집밥",
          "en": "And when it comes to cooking, / I'm [no professional chef], / but making simple [home-cooked comfort food] for my family / is actually [pretty therapeutic].",
          "ko": "요리 얘기를 하자면 제가 전문 셰프는 아니지만, 가족들을 위해 간단한 집밥을 만드는 게 꽤 힐링이 되더라고요."
        },
        {
          "label": "확장 슬롯 (매일 생각 추가용)",
          "en": "Honestly, whether it's [brewing a cup of coffee] or [whipping up a quick meal], / it's the little routines that [make my weekend].",
          "ko": "솔직히 커피 한잔을 내리든 간단한 식사를 뚝딱 만들든, 이런 소소한 루틴이 제 주말을 완성해 줘요."
        }
      ],
      "key_expressions": [
        "catch my breath",
        "home-cooked comfort food",
        "whipping up a quick meal"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 Seed",
          "note": "Survey S002 선택 항목(카페·요리) 보강용 초기 AL 씨앗 생성 (강의 표현 comfort food 접목)"
        }
      ],
      "grammar_audit": []
    },
    {
      "id": "unexpected-3line-defense",
      "bucket": "unexpected",
      "bucket_label": "⚡ 돌발 3줄 방어",
      "topic": "돌발 3줄 방어 팩 (미용실 · 치과 · 스마트폰 중독 · 산업)",
      "version": "v1.1 AL",
      "korean_outline": "비선택 돌발 주제는 길게 외우지 않고 [도입 핑계 + 핵심 사실 1개 + 감정 마무리] 3줄 공식으로 방어.",
      "ih_script": "Oh man, I actually never really thought about this before, but my go-to hair salon is only 10 minutes away by car. For the dentist, it's the last place I want to go to, and I usually book online. Also, people are addicted to smartphones, and I'm no exception.",
      "al_chunks": [
        {
          "label": "미용실 (Hair Salon — 3줄)",
          "en": "Oh man, I [never really thought about this before], / but my go-to hair salon is [only 10 minutes away by car], / so it's [super convenient] to drop by whenever I need a trim.",
          "ko": "어휴, 사실 이런 건 한 번도 생각해 본 적 없는데, 제가 자주 가는 미용실이 차로 10분 거리라 머리 다듬을 때 들르기 엄청 편해요."
        },
        {
          "label": "치과/병원 (Dentist — 3줄)",
          "en": "Sure, though the dentist is honestly [the last place I want to go to]. / I usually [make an appointment online] at a clinic near my apartment, / and luckily, it doesn't feel like a [typical scary dentist's office].",
          "ko": "물론이죠, 사실 치과가 제일 가기 싫은 곳이긴 하지만요. 보통 아파트 근처 병원에 온라인 예약을 하는데, 다행히 전형적인 무서운 치과 분위기가 아니에요."
        },
        {
          "label": "스마트폰 중독 (Smartphone — 3줄)",
          "en": "I gotta say, people are [glued to their smartphones], / and honestly, [I'm no exception]. / Once, I was on my phone way too much at dinner / and [ended up upsetting] my friend.",
          "ko": "솔직히 사람들이 스마트폰에 완전히 붙어 사는데, 저도 예외는 아니에요. 예전에 저녁 자리에서 폰을 너무 많이 보다가 결국 친구를 서운하게 만든 적이 있어요."
        }
      ],
      "key_expressions": [
        "never really thought about this before",
        "the last place I want to go to",
        "glued to their smartphones",
        "I'm no exception"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 IH",
          "note": "오픽노잼 (1).pptx S013(미용실)·S015(치과)·S112(스마트폰) 3줄 방어 압축 (상호명 익명화)"
        },
        {
          "date": "2026-12-26",
          "version": "v1.1 AL",
          "note": "원어민 구어체(glued to, drop by) 적용"
        }
      ],
      "grammar_audit": []
    },
    {
      "id": "roleplay-master",
      "bucket": "roleplay",
      "bucket_label": "🎭 Role Play",
      "topic": "Role Play 만능 템플릿 (예약 · 초대 · 취소 · 문제해결 #11~12)",
      "version": "v1.1 AL",
      "korean_outline": "Q11(표 예매·새 음식점 초대) + Q12(출장 취소·배송/제품 문제 해결 대안 제시) 핵심 문장 3단 압축.",
      "ih_script": "Hi, I'd like to make a reservation for two tickets this Saturday at 7 p.m. Could you tell me if you have seats available and parking? Also, hi Mr. Lee, this is Kai. I have some bad news about the upcoming business trip. Could we postpone it or send someone else instead?",
      "al_chunks": [
        {
          "label": "Q11. 예매/문의 (영화·식당)",
          "en": "Hi! I'd like to [book two tickets] for this Saturday at 7 p.m. / Could you check if there are [any seats available], / and also let me know about [the ticket price and parking]?",
          "ko": "안녕하세요! 이번 토요일 저녁 7시 표 2장 예매하고 싶은데요. 남은 좌석이 있는지 확인해 주시고, 가격과 주차 안내도 부탁드릴 수 있을까요?"
        },
        {
          "label": "Q11. 친구 초대 (새 음식점)",
          "en": "Hey, it's Kai! How's it going? / Actually, I'm [kind of craving] Chinese food, / and I heard there's a [brand-new spot] in my neighborhood. / Wanna [check it out together] this weekend?",
          "ko": "안녕, 나 Kai야! 잘 지내? 사실 중식이 좀 땡기는데, 우리 동네에 새로 생긴 맛집이 있대. 이번 주말에 같이 가볼래?"
        },
        {
          "label": "Q12. 취소/문제 대안 제시",
          "en": "Hi, this is Kai. I'm sorry, but I have [some bad news to share] / about our upcoming plan. / Would it be possible to [postpone it to next week], / or [have someone else cover for me instead]?",
          "ko": "안녕하세요, Kai입니다. 죄송하지만 다가오는 일정에 안 좋은 소식이 있어요. 혹시 다음 주로 미루거나 다른 사람이 대신 갈 수 있을까요?"
        }
      ],
      "key_expressions": [
        "kind of craving",
        "check it out together",
        "some bad news to share",
        "cover for me instead"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 IH",
          "note": "오픽노잼 (1).pptx S108/S110/S111/S124 Role Play 만능 템플릿 정제 (특정 회사명 익명화)"
        },
        {
          "date": "2026-12-26",
          "version": "v1.1 AL",
          "note": "자연스러운 전화 톤 & 대안 제시 표현(cover for me instead) 보강"
        }
      ],
      "grammar_audit": []
    },
    {
      "id": "toolkit-fillers-escape",
      "bucket": "toolkit",
      "bucket_label": "🧩 만능 무기함",
      "topic": "AL 필러 · 위기탈출 · 콤보 연결 만능 문장",
      "version": "v1.1 AL",
      "korean_outline": "생각 안 날 때 시간 벌기(Filler), 전혀 모르는 돌발 탈출(Escape), 콤보 자연스럽게 이어가기 핵심 무기.",
      "ih_script": "Well, umm, let me see. Oh yeah! What was I talking about? Honestly, I haven't thought about this before. I'm sorry, I have no idea about this, so I'll try my best to answer your next question.",
      "al_chunks": [
        {
          "label": "시간 벌기 · 자연스러운 필러",
          "en": "Well, [let me think for a second]... / Oh yeah! [What was I talking about]? / Actually, [now that I think about it], / something just came to mind!",
          "ko": "음, 잠깐만 생각해 볼게요... 아 맞다! 내가 무슨 얘기 하고 있었지? 사실 지금 생각해 보니 딱 떠오르는 게 있어요!"
        },
        {
          "label": "콤보 연결 · 확장 멘트",
          "en": "My answer is actually [related to what I mentioned earlier]. / Let me [elaborate a bit more] on that / — [long story short], it turned out great.",
          "ko": "제 답변은 사실 아까 말씀드린 내용과 연결돼요. 거기에 대해 좀 더 자세히 설명해 드리자면 — 길게 말할 것 없이 결과가 아주 좋았어요."
        },
        {
          "label": "완전 막힐 때 위기탈출",
          "en": "Wow, [that's a tough one]! / Honestly, I [haven't really thought about this] before, / so I might be [a little off], / but [if I had to guess], I'd say...",
          "ko": "와, 이건 좀 어렵네요! 솔직히 예전에 이런 걸 깊이 생각해 본 적이 없어서 조금 빗나갈 수도 있지만, 굳이 추측해 보자면..."
        }
      ],
      "key_expressions": [
        "now that I think about it",
        "elaborate a bit more",
        "long story short",
        "if I had to guess"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 IH",
          "note": "오픽노잼 (1).pptx S006/S081~S090/S129~S132 필러·위기탈출 무기함 정제"
        },
        {
          "date": "2026-12-26",
          "version": "v1.1 AL",
          "note": "AL 채점 포인트인 자연스러운 연결어·자발적 수정 표현 보강"
        }
      ],
      "grammar_audit": []
    }
  ]
};
