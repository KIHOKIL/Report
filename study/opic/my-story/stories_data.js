window.OPIC_MY_STORIES = {
  "updated": "2026-12-26",
  "schema_version": "2.0-theme-questions",
  "total_themes": 11,
  "total_questions": 37,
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
    "source_seed": "오픽노잼 (1).pptx (134 slides 전수 반영) + YouTube 7강 Overall 80개 AL 표현 결합 1차 AL Baseline (v1.0)"
  },
  "stories": [
    {
      "id": "intro-kai",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "자기소개 (Self-Introduction)",
      "korean_outline": "Kai 소개 · 퇴근 후 클래식 음악 · 가족과 영화/여행 · 3-bedroom 아파트 거주.",
      "questions": [
        {
          "qid": "intro-q1",
          "qtype": "Q1 자기소개",
          "question": "Let's start the interview now. Tell me something about yourself.",
          "ih_draft": "Hi, nice to meet you. My name is Kai. You can just call me Kai since it's short and easy to pronounce. When it comes to hobbies, I usually listen to classical music at home after work, which helps me relax.",
          "slide_ref": "S005·S011",
          "yt_expressions_used": [
            "suit my mood",
            "wrap it all up"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "오프닝 · 이름 소개",
              "en": "Hi Eva, [nice to meet you]! / You can just call me [Kai], / since it's short and [super easy to pronounce].",
              "ko": "안녕 Eva, 만나서 반가워요! 짧고 발음하기 쉬우니까 그냥 Kai라고 불러주세요."
            },
            {
              "label": "취미 · 일상 루틴",
              "en": "When it comes to [unwinding after a long day], / I usually put on classical music that [suits my mood], / which really helps me [clear my head].",
              "ko": "긴 하루를 마치고 휴식할 때면 기분에 맞는 클래식 음악을 틀어놓는데, 머리를 식히는 데 정말 도움이 돼요."
            },
            {
              "label": "가족 · 마무리",
              "en": "To [wrap it all up], I live with my family in a cozy apartment, / and honestly, watching movies or traveling with my sons / are the moments I [truly treasure].",
              "ko": "정리하자면 가족들과 아늑한 아파트에 살고 있고, 아들들과 영화를 보거나 여행을 가는 게 제가 정말 소중히 여기는 순간들이에요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S005·S011 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "intro-q2-chatgpt-al",
          "qtype": "💬 ChatGPT · AL 자기소개",
          "question": "Hi, how are you? Can you tell me a little bit about yourself?",
          "ih_draft": "(ChatGPT AL 생성본 — 직장인·가족·클래식·사이클링 버전, 기존 Q1 보존 후 2번째 탭으로 추가)",
          "slide_ref": "ChatGPT AL",
          "yt_expressions_used": [
            "I'm really into ~",
            "talented people from different backgrounds",
            "family-oriented",
            "unwind (태엽을 풀다)",
            "clear my mind",
            "take a break from ~"
          ],
          "version": "v1.0 ChatGPT AL",
          "al_chunks": [
            {
              "label": "오프닝 · 직업 & 팀 리딩",
              "en": "Hi, nice to meet you! / Well, my name is [Kai], / and I'm a software engineer working for a [global IT company]. / I currently lead a team that develops mobile communication software. / It's a pretty challenging job, / but I enjoy solving problems and working with [talented people from different backgrounds].",
              "ko": "안녕하세요, 만나서 반갑습니다! 제 이름은 Kai이고, 글로벌 IT 기업에서 일하는 소프트웨어 엔지니어입니다. 현재 모바일 통신 소프트웨어를 개발하는 팀을 이끌고 있어요. 꽤 도전적인 일이지만, 문제를 해결하고 다양한 배경을 가진 유능한 사람들과 함께 일하는 걸 즐깁니다."
            },
            {
              "label": "가족 중심적인 일상",
              "en": "Outside of work, / I'm a [family-oriented] person. / I live with my wife and two sons, / and we enjoy spending time together, especially on weekends.",
              "ko": "일 밖에서는 가족 중심적인 사람이에요. 아내와 두 아들과 함께 살고 있고, 특히 주말에 다 같이 시간을 보내는 걸 좋아합니다."
            },
            {
              "label": "취미 · 클래식 음악 & 사이클링",
              "en": "As for my hobbies, / [I'm really into] classical music. / I usually listen to it at home after work / because it helps me [unwind] and [clear my mind]. / I'm also a big fan of cycling. / I love riding my bike outdoors, / especially when I need to [take a break from] my busy work schedule.",
              "ko": "취미로는 클래식 음악에 푹 빠져 있어요. 퇴근 후 집에서 자주 듣는데, 긴장을 풀고(태엽을 풀고) 머리를 식히는 데 정말 도움이 되거든요. 사이클링도 아주 좋아해서 바쁜 업무 일정에서 잠시 벗어나고 싶을 때 야외에서 자전거 타는 걸 즐깁니다."
            },
            {
              "label": "세련된 마무리",
              "en": "So, that's a little bit about me. / I guess I'm someone who enjoys both / a [challenging career] and a [relaxing personal life]!",
              "ko": "여기까지가 제 소개입니다. 저는 도전적인 커리어와 여유로운 개인 생활을 모두 즐기는 사람인 것 같아요!"
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 ChatGPT AL",
              "note": "ChatGPT AL 자기소개(Kai 통일 · 직장/가족/클래식/사이클링 + AL 핵심 표현 6종: unwind 등) 2번째 탭으로 영구 추가"
            }
          ]
        }
      ],
      "version": "v1.0 AL",
      "ih_script": "Hi, nice to meet you. My name is Kai. You can just call me Kai since it's short and easy to pronounce. When it comes to hobbies, I usually listen to classical music at home after work, which helps me relax.",
      "al_chunks": [
        {
          "label": "오프닝 · 이름 소개",
          "en": "Hi Eva, [nice to meet you]! / You can just call me [Kai], / since it's short and [super easy to pronounce].",
          "ko": "안녕 Eva, 만나서 반가워요! 짧고 발음하기 쉬우니까 그냥 Kai라고 불러주세요."
        },
        {
          "label": "취미 · 일상 루틴",
          "en": "When it comes to [unwinding after a long day], / I usually put on classical music that [suits my mood], / which really helps me [clear my head].",
          "ko": "긴 하루를 마치고 휴식할 때면 기분에 맞는 클래식 음악을 틀어놓는데, 머리를 식히는 데 정말 도움이 돼요."
        },
        {
          "label": "가족 · 마무리",
          "en": "To [wrap it all up], I live with my family in a cozy apartment, / and honestly, watching movies or traveling with my sons / are the moments I [truly treasure].",
          "ko": "정리하자면 가족들과 아늑한 아파트에 살고 있고, 아들들과 영화를 보거나 여행을 가는 게 제가 정말 소중히 여기는 순간들이에요."
        }
      ],
      "key_expressions": [
        "suit my mood",
        "wrap it all up"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S005·S011 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        }
      ]
    },
    {
      "id": "survey-movie",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "영화보기 (Movie — 4대 예상 질문)",
      "korean_outline": "백화점 영화관(집 바로 옆) · 연 2~3회 아들들과 방문 · 어벤져스 엔드게임 · 크리스마스 추첨 피규어 당첨 · OTT(넷플릭스/디즈니+) 변화.",
      "questions": [
        {
          "qid": "movie-q1",
          "qtype": "Q1 습관·장소",
          "question": "Do you like watching movies? Who do you usually go with, and where do you watch them?",
          "ih_draft": "To be honest, I don't watch movies that often. Maybe two or three times a year. I usually go with my sons. We live right next to a department store, and there's a movie theater inside, so it's pretty convenient.",
          "slide_ref": "S030·S031",
          "yt_expressions_used": [
            "I'd have to say",
            "What makes it special is"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "솔직한 빈도 오프닝",
              "en": "To be honest, [I'd have to say] I don't hit the theater all that often / — maybe [two or three times a year].",
              "ko": "솔직히 말씀드리면 영화관에 그렇게 자주 가지는 않아요. 일 년에 두세 번 정도죠."
            },
            {
              "label": "동행 · 집 옆 백화점 극장",
              "en": "Whenever I do go, though, I always go with [my sons]. / We live [right next to a department store] with a theater inside, / so it's [super convenient] to walk right over.",
              "ko": "그래도 갈 때마다 항상 아들들과 같이 가요. 집 바로 옆 백화점 안에 극장이 있어서 걸어가기 엄청 편하거든요."
            },
            {
              "label": "의미 마무리",
              "en": "[What makes it special is] not just the big screen, / it's the quality time with my kids that I [really treasure].",
              "ko": "그걸 특별하게 만드는 건 단순히 큰 화면이 아니라, 아이들과 보내는 정말 소중한 시간이에요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S030·S031 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "movie-q2",
          "qtype": "Q2 최근 본 영화",
          "question": "Tell me about the last movie you watched. What was it about and how did you feel?",
          "ih_draft": "The last movie I watched was Avengers: Endgame. I went to the theater with my sons, and it was a fantastic experience. The movie was full of action and emotional moments.",
          "slide_ref": "S032",
          "yt_expressions_used": [
            "The first thing that comes to mind",
            "beyond words / mind-blowing"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "도입 · 어벤져스 엔드게임",
              "en": "[The first thing that comes to mind] / is watching [Avengers: Endgame] at the theater with my sons.",
              "ko": "가장 먼저 떠오르는 건 아들들과 극장에서 어벤져스: 엔드게임을 본 거예요."
            },
            {
              "label": "장면 묘사 · 몰입감",
              "en": "The action scenes and visual effects were literally [mind-blowing], / and the emotional ending was [beyond words].",
              "ko": "액션 장면과 시각 효과가 말 그대로 입이 떡 벌어질 정도였고, 감동적인 결말은 말로 다 표현하기 어려웠어요."
            },
            {
              "label": "감상 마무리",
              "en": "We couldn't stop talking about our favorite heroes on the way home. / It was [an unforgettable family outing].",
              "ko": "집에 오는 내내 좋아하는 히어로 얘기를 멈출 수가 없었죠. 정말 잊지 못할 가족 나들이였어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S032 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "movie-q3",
          "qtype": "Q3 기억에 남는 경험",
          "question": "Tell me about a memorable experience you have had at a movie theater. What happened?",
          "ih_draft": "One memorable experience was when I joined a Christmas event at a theater. After the movie, there was a raffle, and surprisingly, I won a miniature hero figure. I gave it to my sons.",
          "slide_ref": "S033",
          "yt_expressions_used": [
            "What made the event more special was",
            "I felt really touched and happy"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "도입 · 크리스마스 극장 이벤트",
              "en": "Oh, I definitely have a fun story! / A while back, I joined a [Christmas event] at our neighborhood theater.",
              "ko": "아, 정말 재미있는 에피소드가 하나 있어요! 예전에 동네 영화관에서 크리스마스 이벤트에 참여했거든요."
            },
            {
              "label": "반전 · 추첨 피규어 당첨",
              "en": "[What made the event more special was] a surprise raffle right after the credits. / Believe it or not, I [actually won a miniature hero figure]!",
              "ko": "그 이벤트를 더 특별하게 만든 건 엔딩 크레딧 직후 깜짝 추첨이었어요. 믿거나 말거나 제가 미니어처 히어로 피규어에 당첨된 거예요!"
            },
            {
              "label": "감정 마무리",
              "en": "When I handed it to my sons, they were [over the moon], / and honestly, [I felt really touched and happy] seeing their big smiles.",
              "ko": "아들들에게 건네줬더니 날아갈 듯이 기뻐했고, 솔직히 활짝 웃는 얼굴을 보니 저도 정말 뭉클하고 행복했어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S033 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "movie-q4",
          "qtype": "Q4 비교·OTT 트렌드",
          "question": "Do you prefer watching movies at home or in the theater? How have movie habits changed compared to the past?",
          "ih_draft": "When I was younger, I had very limited options and had to go to the theater. These days, many people watch movies on Netflix or Disney+, and I also use those platforms because they are very convenient.",
          "slide_ref": "S034·S035",
          "yt_expressions_used": [
            "back in the day",
            "thanks to advances in technology",
            "has become much more popular"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "과거 시제 비교",
              "en": "[Back in the day], my options were [super limited]. / If I wanted to catch a new release, I [had to line up at the theater].",
              "ko": "예전에는 선택지가 정말 제한적이었어요. 신작을 보려면 무조건 극장에 가서 줄을 서야 했죠."
            },
            {
              "label": "현재 OTT 트렌드",
              "en": "Nowadays, [thanks to advances in technology], / streaming platforms like Netflix and Disney+ [have become much more popular].",
              "ko": "요즘에는 기술 발전 덕분에 넷플릭스나 디즈니+ 같은 스트리밍 플랫폼이 훨씬 더 대중화되었어요."
            },
            {
              "label": "결론 · 균형 의견",
              "en": "I still love the theater for big blockbusters, / but for everyday convenience, [streaming at home on the couch] is hard to beat.",
              "ko": "대작 블록버스터는 여전히 극장이 좋지만, 일상적인 편리함 면에서는 집 소파에서 스트리밍으로 보는 걸 따라올 게 없네요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S034·S035 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        }
      ],
      "version": "v1.0 AL",
      "ih_script": "To be honest, I don't watch movies that often. Maybe two or three times a year. I usually go with my sons. We live right next to a department store, and there's a movie theater inside, so it's pretty convenient.",
      "al_chunks": [
        {
          "label": "솔직한 빈도 오프닝",
          "en": "To be honest, [I'd have to say] I don't hit the theater all that often / — maybe [two or three times a year].",
          "ko": "솔직히 말씀드리면 영화관에 그렇게 자주 가지는 않아요. 일 년에 두세 번 정도죠."
        },
        {
          "label": "동행 · 집 옆 백화점 극장",
          "en": "Whenever I do go, though, I always go with [my sons]. / We live [right next to a department store] with a theater inside, / so it's [super convenient] to walk right over.",
          "ko": "그래도 갈 때마다 항상 아들들과 같이 가요. 집 바로 옆 백화점 안에 극장이 있어서 걸어가기 엄청 편하거든요."
        },
        {
          "label": "의미 마무리",
          "en": "[What makes it special is] not just the big screen, / it's the quality time with my kids that I [really treasure].",
          "ko": "그걸 특별하게 만드는 건 단순히 큰 화면이 아니라, 아이들과 보내는 정말 소중한 시간이에요."
        }
      ],
      "key_expressions": [
        "I'd have to say",
        "What makes it special is"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S030·S031 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        }
      ]
    },
    {
      "id": "survey-park",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "공원 · 조깅/걷기 (Park & Walking — 4대 예상 질문)",
      "korean_outline": "집에서 도보 10분 공원 · 조깅/걷기로 머리 식히기 · 아이들과 스케이트/자전거/배드민턴/캐치볼 · 과거 단순 공원 ➔ 현재 반려견/시설 확대.",
      "questions": [
        {
          "qid": "park-q1",
          "qtype": "Q1 공원 묘사·선호",
          "question": "Do you like going to parks? Describe the park you usually go to and why you like it.",
          "ih_draft": "Yes, I really enjoy going to parks. Luckily, there's a beautiful park just ten minutes from my home, so it's very convenient and I can save time. It's a great place to get light exercise like jogging or walking.",
          "slide_ref": "S038·S041",
          "yt_expressions_used": [
            "What I also love is that",
            "clear my head"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "위치 · 접근성",
              "en": "Oh, absolutely! Luckily, there's a gorgeous park / located [just a ten-minute walk from my home], / so I can [save tons of time] whenever I want to head out.",
              "ko": "그럼요, 정말 좋아해요! 다행히 집에서 걸어서 딱 10분 거리에 멋진 공원이 있어서 나가고 싶을 때마다 시간을 엄청 아낄 수 있어요."
            },
            {
              "label": "조깅·걷기 & 아이들과 활동",
              "en": "When I [go for a brisk walk or light jog] there, / I feel like I can [clear my head and forget all my stress]. / [What I also love is that] I can ride bikes, play badminton, or play catch with my kids.",
              "ko": "거기서 빠르게 걷거나 가볍게 조깅을 하면 스트레스를 다 잊고 머리를 식힐 수 있어요. 또 좋은 점은 아이들과 자전거를 타거나 배드민턴, 캐치볼을 할 수 있다는 거예요."
            },
            {
              "label": "마무리",
              "en": "Having a green space like that nearby / really [improves my quality of life].",
              "ko": "집 근처에 그런 녹지 공간이 있다는 게 삶의 질을 정말 높여주더라고요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S038·S041 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "park-q2",
          "qtype": "Q2 한국인 공원 활동",
          "question": "What do people in your country usually do when they go to parks?",
          "ih_draft": "In Korea, people do many different activities in parks. Some sit on the grass or benches looking at the trees, while others catch up with friends or use outdoor exercise equipment.",
          "slide_ref": "S039·S042",
          "yt_expressions_used": [
            "It really depends on",
            "on the go"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "도입 · 다양한 풍경",
              "en": "In Korea, parks are [always full of life], / and what people do [really depends on their age and mood].",
              "ko": "한국 공원은 항상 활기가 넘치는데, 사람들이 하는 일은 나이와 기분에 따라 정말 다양해요."
            },
            {
              "label": "휴식 vs 활동 묘사",
              "en": "Some folks just sit on the grass or benches, / sipping coffee and [catching up with friends]. / Meanwhile, others use the [outdoor exercise equipment] or jog along the river.",
              "ko": "어떤 사람들은 그냥 잔디나 벤치에 앉아 커피를 마시며 친구들과 수다를 떨고, 또 다른 사람들은 야외 운동기구를 쓰거나 강변을 따라 조깅을 해요."
            },
            {
              "label": "마무리",
              "en": "Even people who are constantly [on the go] / stop by parks to [take a breather].",
              "ko": "늘 바쁘게 움직이는 사람들도 잠깐 숨을 돌리러 공원에 들르곤 하죠."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S039·S042 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "park-q3",
          "qtype": "Q3 공원의 과거·현재 변화",
          "question": "How have parks in your country changed compared to the past?",
          "ih_draft": "In the past, parks were simpler, but these days I notice a lot of changes. Many people bring their dogs to the park, and facilities have become much better.",
          "slide_ref": "S043",
          "yt_expressions_used": [
            "back then",
            "has become much more common"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "과거 공원 회상",
              "en": "[Back then], neighborhood parks were [pretty basic] / — mostly just a few trees, benches, and a small playground.",
              "ko": "예전에는 동네 공원이 꽤 단순했어요. 대부분 나무 몇 그루에 벤치, 작은 놀이터 정도가 다였죠."
            },
            {
              "label": "현재 변화 (반려견·시설)",
              "en": "These days, though, walking dogs in the park [has become much more common], / and there are even [dedicated pet zones] and clean jogging tracks.",
              "ko": "하지만 요즘에는 공원에서 반려견을 산책시키는 게 훨씬 흔해졌고, 심지어 반려견 전용 구역이나 깔끔한 조깅 트랙까지 생겼어요."
            },
            {
              "label": "느낌 마무리",
              "en": "Overall, parks have evolved into [true community hubs] / for everyone — including pets!",
              "ko": "전반적으로 공원이 반려동물까지 포함한 모두를 위한 진정한 커뮤니티 공간으로 발전했어요!"
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S043 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        }
      ],
      "version": "v1.0 AL",
      "ih_script": "Yes, I really enjoy going to parks. Luckily, there's a beautiful park just ten minutes from my home, so it's very convenient and I can save time. It's a great place to get light exercise like jogging or walking.",
      "al_chunks": [
        {
          "label": "위치 · 접근성",
          "en": "Oh, absolutely! Luckily, there's a gorgeous park / located [just a ten-minute walk from my home], / so I can [save tons of time] whenever I want to head out.",
          "ko": "그럼요, 정말 좋아해요! 다행히 집에서 걸어서 딱 10분 거리에 멋진 공원이 있어서 나가고 싶을 때마다 시간을 엄청 아낄 수 있어요."
        },
        {
          "label": "조깅·걷기 & 아이들과 활동",
          "en": "When I [go for a brisk walk or light jog] there, / I feel like I can [clear my head and forget all my stress]. / [What I also love is that] I can ride bikes, play badminton, or play catch with my kids.",
          "ko": "거기서 빠르게 걷거나 가볍게 조깅을 하면 스트레스를 다 잊고 머리를 식힐 수 있어요. 또 좋은 점은 아이들과 자전거를 타거나 배드민턴, 캐치볼을 할 수 있다는 거예요."
        },
        {
          "label": "마무리",
          "en": "Having a green space like that nearby / really [improves my quality of life].",
          "ko": "집 근처에 그런 녹지 공간이 있다는 게 삶의 질을 정말 높여주더라고요."
        }
      ],
      "key_expressions": [
        "What I also love is that",
        "clear my head"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S038·S041 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        }
      ]
    },
    {
      "id": "survey-beach",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "해변가기 (Beach — 3대 예상 질문 + 차키 분실 썰)",
      "korean_outline": "부산 해운대 해수욕장(황금 모래·활기) · 과거 학생(무계획 수영/술) vs 현재 가족(5곳 명소·하루 10km) · 해운대 차키 분실 사건(경찰 도움).",
      "questions": [
        {
          "qid": "beach-q1",
          "qtype": "Q1 선호 해변 묘사",
          "question": "Do you like going to the beach? Describe your favorite beach and what makes it special.",
          "ih_draft": "Oh, absolutely! I love going to the beach. My favorite beach is Haeundae Beach in Busan. In summer it is crowded and lively, with clear water and wide golden sand.",
          "slide_ref": "S046·S049",
          "yt_expressions_used": [
            "What makes it special is",
            "gorgeous / beyond words"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "해운대 소개",
              "en": "Oh, absolutely! My favorite beach is [Haeundae Beach] down in Busan / — easily [one of the most famous beaches] in Korea.",
              "ko": "그럼요! 제가 제일 좋아하는 해변은 부산 해운대 해수욕장이에요. 한국에서 손꼽히는 유명한 해변이죠."
            },
            {
              "label": "시각적·분위기 묘사",
              "en": "In the summer, it's packed with families and tourists, / and the energy is just [electric]. / The wide golden sand and clear blue water are honestly [gorgeous].",
              "ko": "여름이면 가족들과 관광객들로 북적이고 활기가 넘쳐요. 넓은 황금빛 모래사장과 맑은 바다는 정말 눈부시게 멋져요."
            },
            {
              "label": "마무리",
              "en": "[What makes it special is] that you get both a [breathtaking ocean view] / and amazing city restaurants right behind you.",
              "ko": "해운대가 특별한 이유는 숨 막히는 바다 전망과 바로 뒤편의 멋진 도시 맛집들을 동시에 즐길 수 있다는 점이에요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S046·S049 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "beach-q2",
          "qtype": "Q2 과거 vs 현재 해변 비교",
          "question": "How was your beach experience in the past? How is it different now?",
          "ih_draft": "When I was a student, I went to the beach with friends without much planning, mainly swimming and drinking. Recently, I went to Busan with my family, stayed a few days, visited 5 attractions, and walked 10km each day.",
          "slide_ref": "S057·S130",
          "yt_expressions_used": [
            "looking back",
            "travel companion"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "과거 학생 시절",
              "en": "[Looking back], when I was a student, / I used to head to the beach with friends [without much planning at all]. / We'd mostly just swim and grab drinks.",
              "ko": "돌이켜보면 학생 시절에는 별 계획 없이 친구들과 해변에 가곤 했어요. 주로 수영하고 술 마시는 게 다였죠."
            },
            {
              "label": "현재 가족 부산 여행",
              "en": "Now that my family is my favorite [travel companion], it's [a whole different story]. / On our recent Busan trip, we visited [five different spots] / and walked nearly [10 kilometers a day]!",
              "ko": "이제 가족이 제 최고의 여행 메이트가 되면서 완전히 달라졌어요. 최근 부산 여행에서는 명소 5곳을 돌며 하루에 거의 10km씩 걸었거든요!"
            },
            {
              "label": "감정 마무리",
              "en": "My legs were pretty sore, / but we had [an unbelievable time] making memories together.",
              "ko": "다리는 꽤 아팠지만 함께 추억을 쌓으며 믿을 수 없을 만큼 멋진 시간을 보냈어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S057·S130 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "beach-q3",
          "qtype": "Q3 해변 문제 해결 (차키 분실)",
          "question": "Have you ever had an unexpected problem at the beach? How did you handle it?",
          "ih_draft": "Yes, one time I lost my car keys at Haeundae Beach. We searched the entire area, asked the police, and eventually solved it. It taught me to be much more careful.",
          "slide_ref": "S058",
          "yt_expressions_used": [
            "I was nervous and frustrated",
            "ended up ~ing",
            "It freaks me out"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "돌발 사건 발단 (차키 분실)",
              "en": "Oh man, just thinking about it still [freaks me out]! / One time, I actually [lost my car keys] right on the sand at Haeundae Beach.",
              "ko": "어휴, 지금 생각해도 아찔해요! 한 번은 해운대 모래사장에서 진짜로 차키를 잃어버린 적이 있거든요."
            },
            {
              "label": "위기 대응 · 감정",
              "en": "At first, [I was super nervous and frustrated]. / We [ended up searching] the entire beach for over an hour / and even went to ask the local police for help.",
              "ko": "처음엔 너무 초조하고 막막했어요. 결국 한 시간 넘게 해변 전체를 뒤지고, 근처 경찰분들께 도움까지 요청했죠."
            },
            {
              "label": "교훈 마무리",
              "en": "Thankfully, we managed to get it sorted out, / and since that day, I [always keep my keys zipped up safely]!",
              "ko": "다행히 무사히 해결하긴 했는데, 그날 이후로는 항상 차키를 지퍼 주머니에 꽁꽁 챙겨 다녀요!"
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S058 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        }
      ],
      "version": "v1.0 AL",
      "ih_script": "Oh, absolutely! I love going to the beach. My favorite beach is Haeundae Beach in Busan. In summer it is crowded and lively, with clear water and wide golden sand.",
      "al_chunks": [
        {
          "label": "해운대 소개",
          "en": "Oh, absolutely! My favorite beach is [Haeundae Beach] down in Busan / — easily [one of the most famous beaches] in Korea.",
          "ko": "그럼요! 제가 제일 좋아하는 해변은 부산 해운대 해수욕장이에요. 한국에서 손꼽히는 유명한 해변이죠."
        },
        {
          "label": "시각적·분위기 묘사",
          "en": "In the summer, it's packed with families and tourists, / and the energy is just [electric]. / The wide golden sand and clear blue water are honestly [gorgeous].",
          "ko": "여름이면 가족들과 관광객들로 북적이고 활기가 넘쳐요. 넓은 황금빛 모래사장과 맑은 바다는 정말 눈부시게 멋져요."
        },
        {
          "label": "마무리",
          "en": "[What makes it special is] that you get both a [breathtaking ocean view] / and amazing city restaurants right behind you.",
          "ko": "해운대가 특별한 이유는 숨 막히는 바다 전망과 바로 뒤편의 멋진 도시 맛집들을 동시에 즐길 수 있다는 점이에요."
        }
      ],
      "key_expressions": [
        "What makes it special is",
        "gorgeous / beyond words"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S046·S049 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        }
      ]
    },
    {
      "id": "survey-house-staycation",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "집 & 집에서 보내는 휴가 (House & Staycation — 4대 예상 질문)",
      "korean_outline": "3-bedroom 아파트(헬스장·도서관·편의점·학원) · 집돌이(homebody) 휴가 · 과거 vs 현재 아파트 편리성 · Q15 한국 주택시장/집값 이슈.",
      "questions": [
        {
          "qid": "house-q1",
          "qtype": "Q1 집 묘사",
          "question": "Can you describe your home? What do you like most about where you live?",
          "ih_draft": "I live with my family in a 3-bedroom apartment. Today's apartments have a gym, small library, convenience store, and academies right inside, and there is a department store and movie theater nearby.",
          "slide_ref": "S065·S066·S134",
          "yt_expressions_used": [
            "What I also love is that",
            "super convenient"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "집 구조 · 안식처",
              "en": "I live with my family in a [cozy 3-bedroom apartment], / and honestly, it's [my true safe haven].",
              "ko": "가족들과 아늑한 방 3개짜리 아파트에 살고 있는데, 솔직히 저에게는 진정한 안전한 안식처예요."
            },
            {
              "label": "단지·주변 편의시설",
              "en": "[What I also love is that] everything is [right at my doorstep] / — there's a gym, a small library, and a convenience store inside the complex, / plus a department store and theater nearby.",
              "ko": "또 좋은 점은 필요한 게 바로 문 앞에 다 있다는 거예요. 단지 안에 헬스장, 작은 도서관, 편의점이 있고 근처에 백화점과 영화관도 있거든요."
            },
            {
              "label": "마무리",
              "en": "It's [super convenient] for raising a family, / so I can't imagine moving anywhere else.",
              "ko": "가족이 살기에 너무 편리해서 다른 곳으로 이사 가는 건 상상도 안 돼요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S065·S066·S134 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "house-q2",
          "qtype": "Q2 집에서 보내는 휴가",
          "question": "How do you usually spend your vacation at home? Why do you enjoy staycations?",
          "ih_draft": "I'm such a homebody, so during my vacation I love lying around at home, resting, and spending time with my family without the stress of traveling.",
          "slide_ref": "S059·S073",
          "yt_expressions_used": [
            "I slept in",
            "Took a long nap / Rested up",
            "comfort food"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "집돌이 선언",
              "en": "Honestly, I'm [such a homebody]! / Traveling is fun, / but sometimes a [stress-free staycation] is exactly what I need.",
              "ko": "솔직히 제가 완전 집돌이거든요! 여행도 재밌지만 가끔은 스트레스 없는 홈캉스가 딱 필요할 때가 있어요."
            },
            {
              "label": "휴가 루틴 묘사",
              "en": "During my last break, [I slept in] until late morning, / [took a long nap] in the afternoon, / and enjoyed some [home-cooked comfort food] with my family.",
              "ko": "지난 휴가 때는 늦은 아침까지 푹 자고, 오후엔 길게 낮잠도 자면서 가족들과 맛있는 집밥을 즐겼어요."
            },
            {
              "label": "재충전 마무리",
              "en": "I really [rested up and recharged my batteries] / without dealing with any traffic or crowds.",
              "ko": "교통 체증이나 인파에 시달리지 않고 정말 푹 쉬면서 에너지를 재충전했죠."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S059·S073 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "house-q3",
          "qtype": "Q3 과거 vs 현재 주거 비교",
          "question": "Compare the homes people live in today with the homes people lived in the past in your country.",
          "ih_draft": "These days, most people, including myself, prefer to live in apartments because everything is right there inside the complex, unlike older standalone houses in the past.",
          "slide_ref": "S074",
          "yt_expressions_used": [
            "back in the day",
            "has become much more common",
            "thanks to advances in technology"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "과거 주택 회상",
              "en": "[Back in the day], a lot of Korean families lived in [standalone houses] / with small yards, and you had to walk far just to buy groceries.",
              "ko": "예전에는 많은 한국 가족들이 작은 마당이 있는 단독주택에 살았고, 장을 보려면 꽤 멀리 걸어가야 했어요."
            },
            {
              "label": "현재 스마트 아파트",
              "en": "Nowadays, high-rise apartments [have become much more common]. / [Thanks to advances in technology], / smart-home systems and all-in-one amenities make daily life [effortless].",
              "ko": "요즘에는 고층 아파트가 훨씬 더 흔해졌죠. 기술 발전 덕분에 스마트홈 시스템과 올인원 편의시설이 일상을 너무 편하게 해줘요."
            },
            {
              "label": "마무리",
              "en": "That's why most people, [including myself], / strongly prefer apartment living today.",
              "ko": "그래서 저를 포함한 대부분의 사람들이 오늘날 아파트 생활을 훨씬 선호하는 것 같아요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S074 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "house-q4",
          "qtype": "Q4 주택시장 이슈 (Q15)",
          "question": "What are some housing-related issues in your country today? What do you think about them?",
          "ih_draft": "Ah, yeah, this is a hot topic in Korea. Apartments in Seoul are incredibly expensive, so young people struggle to buy their own homes.",
          "slide_ref": "S010·S072",
          "yt_expressions_used": [
            "I'd have to say",
            "incredibly expensive"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "이슈 도입",
              "en": "Ah, yeah, [I'd have to say] that's easily [one of the hottest topics] in Korea right now.",
              "ko": "아, 네, 그건 지금 한국에서 단연 가장 뜨거운 이슈 중 하나라고 말씀드릴 수 있어요."
            },
            {
              "label": "핵심 문제 (서울 집값)",
              "en": "Simply put, apartments in and around Seoul have become [incredibly expensive]. / Because of that, a lot of young couples [really struggle to afford] a place of their own.",
              "ko": "간단히 말해 서울과 수도권 아파트가 믿을 수 없을 정도로 비싸졌거든요. 그래서 많은 젊은 부부들이 내 집 마련에 정말 큰 어려움을 겪고 있어요."
            },
            {
              "label": "의견 마무리",
              "en": "I really hope housing policies become [more balanced] / so that young families don't feel [so overwhelmed].",
              "ko": "젊은 가정들이 너무 부담을 느끼지 않도록 주택 정책이 좀 더 균형 있게 자리 잡았으면 좋겠어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S010·S072 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        }
      ],
      "version": "v1.0 AL",
      "ih_script": "I live with my family in a 3-bedroom apartment. Today's apartments have a gym, small library, convenience store, and academies right inside, and there is a department store and movie theater nearby.",
      "al_chunks": [
        {
          "label": "집 구조 · 안식처",
          "en": "I live with my family in a [cozy 3-bedroom apartment], / and honestly, it's [my true safe haven].",
          "ko": "가족들과 아늑한 방 3개짜리 아파트에 살고 있는데, 솔직히 저에게는 진정한 안전한 안식처예요."
        },
        {
          "label": "단지·주변 편의시설",
          "en": "[What I also love is that] everything is [right at my doorstep] / — there's a gym, a small library, and a convenience store inside the complex, / plus a department store and theater nearby.",
          "ko": "또 좋은 점은 필요한 게 바로 문 앞에 다 있다는 거예요. 단지 안에 헬스장, 작은 도서관, 편의점이 있고 근처에 백화점과 영화관도 있거든요."
        },
        {
          "label": "마무리",
          "en": "It's [super convenient] for raising a family, / so I can't imagine moving anywhere else.",
          "ko": "가족이 살기에 너무 편리해서 다른 곳으로 이사 가는 건 상상도 안 돼요."
        }
      ],
      "key_expressions": [
        "What I also love is that",
        "super convenient"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S065·S066·S134 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        }
      ]
    },
    {
      "id": "survey-music",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "음악감상 (Music — 3대 예상 질문)",
      "korean_outline": "과거 K-pop 댄스/발라드 따라 부름 ➔ 현재 퇴근 후 클래식 음악으로 힐링 · 스트리밍 시대의 음악 감상 변화.",
      "questions": [
        {
          "qid": "music-q1",
          "qtype": "Q1 음악 선호·습관",
          "question": "What kind of music do you usually listen to, and when do you listen to it?",
          "ih_draft": "I usually listen to classical music at home after work, which helps me relax. I like soothing piano pieces with calm melodies.",
          "slide_ref": "S005·S020·S022",
          "yt_expressions_used": [
            "suit my mood",
            "on the go"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "선호 장르 · 루틴",
              "en": "These days, I'm [really into classical music]. / After a hectic day, I put on calm piano melodies that [suit my mood].",
              "ko": "요즘 저는 클래식 음악에 푹 빠져 있어요. 정신없는 하루를 마치고 기분에 맞는 잔잔한 피아노 선율을 틀어놓죠."
            },
            {
              "label": "감상 시점 · 효과",
              "en": "I also listen to soft instrumentals [on the go] while commuting, / and it [instantly washes away my stress].",
              "ko": "출퇴근하며 이동할 때도 잔잔한 연주곡을 듣는데, 스트레스가 순식간에 씻겨 내려가요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S005·S020·S022 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "music-q2",
          "qtype": "Q2 음악 취향 변화",
          "question": "What kinds of music did you first like, and how has your interest in music changed over time?",
          "ih_draft": "In the past, I was really into K-pop. I used to sing along to the songs that my friends and family liked, especially dance and ballad songs. Now I prefer calm classical music.",
          "slide_ref": "S025",
          "yt_expressions_used": [
            "looking back",
            "has shifted quite a bit"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "과거 K-pop 시절",
              "en": "[Looking back], I used to be [totally hooked on K-pop]. / I'd sing along to catchy dance hits and ballads with my friends [all the time].",
              "ko": "돌이켜보면 예전에는 K-pop에 완전히 빠져 있었어요. 친구들과 중독성 있는 댄스곡과 발라드를 늘 따라 부르곤 했죠."
            },
            {
              "label": "현재로의 변화",
              "en": "However, my taste [has shifted quite a bit] as I got older. / Now I gravitate toward soothing classical music / that helps me [unwind and focus].",
              "ko": "하지만 나이가 들면서 취향이 꽤 바뀌었어요. 이제는 마음을 편하게 하고 집중하게 해주는 잔잔한 클래식 쪽으로 끌리더라고요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S025 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "music-q3",
          "qtype": "Q3 음악 듣는 방식 변화",
          "question": "Compare how people used to listen to music in the past and how they do now.",
          "ih_draft": "In the past people bought CDs or used MP3 players, but nowadays everyone streams music easily on their smartphones anywhere.",
          "slide_ref": "S024",
          "yt_expressions_used": [
            "back in the day",
            "thanks to advances in technology",
            "deal with tangled wires"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "과거 CD/MP3 시절",
              "en": "[Back in the day], we had to buy CDs or download MP3 files / and constantly [deal with tangled wires] on our earphones.",
              "ko": "예전에는 CD를 사거나 MP3 파일을 다운받아야 했고, 늘 꼬인 이어폰 줄과 씨름해야 했어요."
            },
            {
              "label": "현재 스트리밍·무선",
              "en": "Now, [thanks to advances in technology], / we have wireless earbuds and instant streaming apps / — literally [millions of songs at our fingertips]!",
              "ko": "지금은 기술 발전 덕분에 무선 이어폰과 즉시 스트리밍 앱으로 말 그대로 손끝에 수백만 곡이 있죠!"
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S024 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "survey-music-custom-4",
          "qtype": "여러 유형 포함",
          "question": "여러 질문 포함",
          "ih_draft": "(외부 LLM / 직접 입력 Q&A)",
          "slide_ref": "ChatGPT",
          "yt_expressions_used": [
            "ChatGPT"
          ],
          "version": "v1.0 Custom",
          "al_chunks": [
            {
              "label": "Part 1",
              "en": "35s 동안 처리함",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 2",
              "en": "좋아. 이번에는 네가 공유했던 「오픽노잼.pptx」의 음악 관련 원본 내용을 중심으로 AL 수준으로 다시 구성할게.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 3",
              "en": "단순히 클래식 음악을 좋아한다는 설명에 그치지 않고, 네 실제 경험이 답변 속에서 자연스럽게 드러나도록 만들자.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 4",
              "en": "네 음악 스토리에서 특히 좋은 소재는 네 가지야.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 5",
              "en": "* 친한 선배에게 받은 베토벤 피아노 소나타 CD를 계기로 클래식에 빠진 이야기",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 6",
              "en": "* 베토벤을 가장 좋아하는 작곡가로 꼽는 이유",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 7",
              "en": "* 사내 콘서트에서 바이올리니스트 아우구스틴 하델리히(Augustin Hadelich)의 연주를 본 경험",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 8",
              "en": "* 거실 소파에서 위스키를 마시며 음악을 듣다가 아내가 시끄럽다고 하면 헤드폰으로 바꾸는 일상적인 에피소드",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 9",
              "en": "이 네 가지를 중심으로 여러 질문에 재활용할 수 있는 답변을 만들겠어. 원본 PPT의 경험과 표현을 바탕으로 하고, AL 수준의 자연스러운 영어로 확장할게.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 10",
              "en": "### 1\\. 음악 취향과 감상 습관",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 11",
              "en": "Q1. What kind of music do you usually listen to, and why do you like it?",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 12",
              "en": "AL Model Answer",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 13",
              "en": "### Q1. What kind of music do you usually listen to, and why do you like it?",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 14",
              "en": "Well, these days, I'm really into classical music. I enjoy it because it gives me a sense of peace and inspiration, especially after a long and stressful day at work.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 15",
              "en": "You know, my job can be pretty demanding, so listening to classical music is one of my favorite ways to unwind. The melodies are beautiful, and depending on the piece, they can make me feel calm, emotional, or even energized.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 16",
              "en": "I usually listen to classical music for an hour or two after work. On weekends, I sometimes leave it playing in the background for hours.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 17",
              "en": "For me, classical music is more than just something to listen to. It's a great way to recharge and enjoy some quality time with myself.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 18",
              "en": "### Q2. How did you become interested in classical music?",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 19",
              "en": "Actually, my interest in classical music started with a small but memorable experience.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 20",
              "en": "A long time ago, I visited a senior colleague's house, and he gave me a CD as a gift. It was a Beethoven piano sonata. To be honest, I wasn't really into classical music at that time.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 21",
              "en": "But when I played the CD, I was blown away by the sound of the piano. It was so clear, beautiful, and emotional that I couldn't stop listening to it.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 22",
              "en": "That experience really opened my eyes to the world of classical music. Since then, I've gradually become more interested in different composers and performances.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 23",
              "en": "Looking back, it's amazing how one simple gift completely changed my taste in music.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 24",
              "en": "### Q3. Who is your favorite composer, and what do you like about his music?",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 25",
              "en": "My favorite composer is definitely Beethoven. I think his music is incredibly powerful and emotional.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 26",
              "en": "What I like most about his music is that it can express so many different feelings. Some parts are gentle and peaceful, while others are dramatic and full of energy.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 27",
              "en": "I especially enjoy his piano concertos and symphonies. And sometimes, I listen to different recordings of the same piece to compare how each pianist or orchestra interprets it.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 28",
              "en": "I find that really fascinating because the same piece of music can sound completely different depending on the performer.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 29",
              "en": "I also enjoy collecting classical music albums, so discovering a great new recording is always exciting for me.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 30",
              "en": "### Q4. How often and where do you usually listen to music?",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 31",
              "en": "I listen to music pretty much every day, mostly at home in my living room.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 32",
              "en": "On weekdays, I usually put on some classical music after work, especially when I've finished a big project or had a particularly stressful day. I just sit back on my sofa and let the music play.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 33",
              "en": "Sometimes, I pour myself a glass of my favorite whiskey and enjoy a symphony. It's one of my favorite ways to relax.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 34",
              "en": "There's just one little problem, though. My wife sometimes complains that I play the music too loudly, especially when I'm listening to a powerful orchestra. So, when that happens, I simply switch to my headphones.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 35",
              "en": "On weekends, I have more free time, so I can enjoy music for much longer. It's become a special part of my daily routine.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 36",
              "en": "### Q5. Tell me about the last concert or live performance you attended. What was it like?",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 37",
              "en": "One of the most memorable concerts I've attended was a special performance at my company's concert hall this spring.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 38",
              "en": "We had the opportunity to see Augustin Hadelich, a world-renowned violinist. I was really excited because I don't get many chances to see such an outstanding musician perform live.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 39",
              "en": "The performance was absolutely amazing. But something unexpected happened in the middle of the concert. One of the strings on his bow broke.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 40",
              "en": "I thought he might have to stop, but he stayed completely calm and managed to continue the performance beautifully. I was really impressed by his professionalism and passion.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 41",
              "en": "When the concert ended, the audience gave him a huge round of applause. You could really feel the excitement and energy in the room.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 42",
              "en": "I even had a chance to take a picture with him afterward. It's still one of my favorite memories, and whenever I see that photo, I remember how incredible the performance was.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 43",
              "en": "### Q6. Do you prefer listening to recorded music or going to live concerts?",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 44",
              "en": "Personally, I enjoy both, but if I had to choose, I'd say I prefer live concerts.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 45",
              "en": "Of course, listening to recorded music at home is much more convenient. I can play my favorite pieces whenever I want, sit comfortably on my sofa, and enjoy the music at my own pace.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 46",
              "en": "But live performances offer something that recordings simply can't capture. There's a special kind of energy in the concert hall. You can feel the atmosphere, watch the musicians perform right in front of you, and share that emotional experience with the audience.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 47",
              "en": "I still remember the concert by Augustin Hadelich. The audience's applause and the energy in the room made the whole experience unforgettable.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 48",
              "en": "So, although I listen to recorded music much more often, I think live concerts are something truly special.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 49",
              "en": "### 2\\. 과거와 현재의 음악 감상 방식 비교",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 50",
              "en": "Q7. How has the way people listen to music changed over the years?",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 51",
              "en": "Well, I think the biggest change is how easily we can access music these days.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 52",
              "en": "In the past, people used to listen to music through cassette tapes, CDs, or MP3 players. If you wanted to listen to a particular album, you usually had to buy it first. So, it took more time and effort to build your own music collection.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 53",
              "en": "But these days, things are completely different. Thanks to music streaming services, we can listen to almost any song we want with just a few taps on our smartphones.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 54",
              "en": "Another interesting change is that streaming platforms recommend music based on our listening habits and preferences. Sometimes, I discover really good pieces that I wouldn't have found on my own.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 55",
              "en": "Personally, I still enjoy collecting classical music albums because I like owning physical copies. But I also use digital services because they're so convenient.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 56",
              "en": "Overall, technology has made listening to music much easier and more personalized.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 57",
              "en": "### 3\\. 가정형·의견형 질문",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 58",
              "en": "Q8. What do you think are the benefits of listening to music?",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 59",
              "en": "I think music has several benefits, both mentally and emotionally.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 60",
              "en": "First of all, it helps people reduce stress and relax. For example, after a long day at work, I usually listen to classical music to clear my mind and forget about work for a while.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 61",
              "en": "Another benefit is that music can inspire us and bring out different emotions. Sometimes, a beautiful piece of music can move me deeply, even without a single word.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 62",
              "en": "I also think music can bring people together. When people attend a concert, they share the same experience and emotions, even if they don't know each other.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 63",
              "en": "So, to me, music isn't just entertainment. It's something that makes our everyday lives richer and more meaningful.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 64",
              "en": "Q9. If you could play a musical instrument, what would you choose and why?",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 65",
              "en": "If I could learn to play an instrument, I'd definitely choose the piano.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 66",
              "en": "The main reason is that I'm a big fan of Beethoven and his piano sonatas and concertos. Whenever I listen to a beautiful piano performance, I find myself wondering what it would feel like to play those pieces myself.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 67",
              "en": "I know learning the piano takes a lot of time and practice, especially if you want to play classical music well. But I think it would be a very rewarding hobby.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 68",
              "en": "I'd love to be able to sit down at a piano after work and play a piece of music to relax.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 69",
              "en": "Who knows? Maybe I'll finally take piano lessons someday!",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 70",
              "en": "### 4\\. AL을 위한 핵심 표현 10개",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 71",
              "en": "이 표현들은 음악 외에도 여행, 운동, 영화, 일상생활 주제에 재활용할 수 있어.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 72",
              "en": "| 표현 | 의미 | | ------------------------------------ | ---------------- | | I'm really into classical music. | 클래식 음악에 푹 빠져 있어. | | It gives me a sense of peace. | 마음에 평온함을 줘. | | I was blown away by the performance. | 그 연주에 완전히 감동했어. | | It opened my eyes to ~ | ~에 눈을 뜨게 해줬어. | | I couldn't stop listening to it. | 계속 듣지 않을 수 없었어. | | let the music play | 음악을 계속 틀어놓다 | | sit back and relax | 편하게 앉아 쉬다 | | stay completely calm | 침착함을 유지하다 | | a huge round of applause | 우레와 같은 박수 | | something truly special | 정말 특별한 것 |",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 73",
              "en": "### 5\\. AL 답변을 만들 때 기억할 점",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 74",
              "en": "네 음악 답변은 다음과 같은 하나의 스토리 구조로 연결하면 좋아.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 75",
              "en": "* Background",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 76",
              "en": "클래식 음악을 좋아하게 된 계기: 선배가 선물한 베토벤 CD",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 77",
              "en": "* Personal Preference",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 78",
              "en": "베토벤을 좋아하는 이유와 평소 음악 감상 습관",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 79",
              "en": "* Personal Experience",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 80",
              "en": "아우구스틴 하델리히의 사내 콘서트와 예상치 못한 상황",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 81",
              "en": "* Emotion and Reflection",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 82",
              "en": "음악이 주는 평온함, 감동, 영감",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 83",
              "en": "내가 특히 추천하는 전략은 Q2와 Q5를 완벽하게 연습하는 거야. 두 답변에는 개인적인 경험과 구체적인 사건, 감정이 들어 있어서 여러 돌발 질문에도 응용하기 좋거든.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 84",
              "en": "한 가지 더. AL은 답변을 길게 외운다고 받을 수 있는 등급이 아니야. 질문에 맞게 이야기를 선택하고, 자연스럽게 확장하며, 예상하지 못한 질문에도 대응하는 능력이 중요해.",
              "ko": "(직접 입력 영어 답변)"
            },
            {
              "label": "Part 85",
              "en": "다음에는 이 음악 주제로 실제 OPIc처럼 질문을 하나씩 던지고, 네 답변을 AL 기준으로 교정하는 방식으로 연습하자.",
              "ko": "(직접 입력 영어 답변)"
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 Custom",
              "note": "직접 입력 Q&A 등록 (ChatGPT)"
            }
          ]
        }
      ],
      "version": "v1.1 AL",
      "ih_script": "I usually listen to classical music at home after work, which helps me relax. I like soothing piano pieces with calm melodies.",
      "al_chunks": [
        {
          "label": "선호 장르 · 루틴",
          "en": "These days, I'm [really into classical music]. / After a hectic day, I put on calm piano melodies that [suit my mood].",
          "ko": "요즘 저는 클래식 음악에 푹 빠져 있어요. 정신없는 하루를 마치고 기분에 맞는 잔잔한 피아노 선율을 틀어놓죠."
        },
        {
          "label": "감상 시점 · 효과",
          "en": "I also listen to soft instrumentals [on the go] while commuting, / and it [instantly washes away my stress].",
          "ko": "출퇴근하며 이동할 때도 잔잔한 연주곡을 듣는데, 스트레스가 순식간에 씻겨 내려가요."
        }
      ],
      "key_expressions": [
        "suit my mood",
        "on the go"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S005·S020·S022 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        },
        {
          "date": "2026-12-26",
          "version": "v1.1 AL",
          "note": "💬 직접 입력 Q&A 추가: 여러 유형 포함 (ChatGPT)"
        }
      ]
    },
    {
      "id": "survey-overseas-travel",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "해외·국내여행 (Travel — 3대 예상 질문)",
      "korean_outline": "제주도(비행기 1시간·렌트카·오션뷰) · 가족 베트남 여행 · 해외여행 언어 장벽(친구가 식당에서 엉뚱한 음식 주문).",
      "questions": [
        {
          "qid": "travel-q1",
          "qtype": "Q1 좋아하는 여행지 (제주도)",
          "question": "Tell me about a favorite place you like to travel to. Why do you recommend it?",
          "ih_draft": "Korea is surrounded by sea on three sides, and Jeju Island is my favorite. It's a 1-hour flight, rental cars are super convenient, and it's easy to find ocean-view rooms.",
          "slide_ref": "S092·S093",
          "yt_expressions_used": [
            "get around",
            "What makes it special is"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "제주도 추천 도입",
              "en": "If I had to pick one favorite getaway, / it's definitely [Jeju Island]! / It's only an [hour-long flight], so it's [super easy to plan].",
              "ko": "최고의 여행지 한 곳을 꼽으라면 단연 제주도예요! 비행기로 딱 1시간 거리라 계획 짜기도 너무 편하거든요."
            },
            {
              "label": "렌트카·오션뷰 장점",
              "en": "Once you land, renting a car makes it [effortless to get around] wherever you want. / [What makes it special is] that you can find affordable [ocean-view rooms] almost everywhere.",
              "ko": "도착해서 렌트카를 빌리면 가고 싶은 어디든 편하게 다닐 수 있어요. 특히 어디서나 가성비 좋은 오션뷰 숙소를 쉽게 구할 수 있다는 게 매력적이죠."
            },
            {
              "label": "마무리",
              "en": "Honestly, it gives you that [true overseas vacation vibe] / without even leaving the country!",
              "ko": "솔직히 해외로 나가지 않고도 제대로 된 해외 휴양지 분위기를 만끽할 수 있어요!"
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S092·S093 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "travel-q2",
          "qtype": "Q2 기억에 남는 해외여행 (베트남)",
          "question": "Tell me about a memorable overseas trip you took. Who did you go with and what did you do?",
          "ih_draft": "My trip to Vietnam with my family was really fun and special. We enjoyed the food, scenery, and quality time together.",
          "slide_ref": "S096",
          "yt_expressions_used": [
            "travel companion",
            "beyond words",
            "I'm quite a foodie"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "베트남 가족 여행 도입",
              "en": "One trip that [really stands out] / is when I traveled to [Vietnam] with my family, / who are honestly my favorite [travel companions].",
              "ko": "정말 기억에 남는 여행은 제 최고의 여행 메이트인 가족들과 베트남에 갔을 때예요."
            },
            {
              "label": "음식·풍경 경험",
              "en": "Since [I'm quite a foodie], trying authentic local street food was [a total highlight], / and the tropical scenery was [beyond words].",
              "ko": "제가 꽤 미식가라 현지 로컬 길거리 음식을 맛보는 게 완전 하이라이트였고, 이국적인 풍경은 말로 다 못 할 만큼 멋졌어요."
            },
            {
              "label": "마무리",
              "en": "It really [washed away all my work stress] / and brought our family even closer together.",
              "ko": "업무 스트레스를 싹 씻어냈고 가족끼리 한층 더 가까워진 계기가 됐어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S096 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "travel-q3",
          "qtype": "Q3 여행 중 문제 (언어 장벽)",
          "question": "What challenges or problems do people face when traveling overseas? Give me a specific example.",
          "ih_draft": "One common problem when traveling overseas is the language barrier. For example, I once saw my friend order the wrong dish at a restaurant because he couldn't explain what he wanted.",
          "slide_ref": "S097",
          "yt_expressions_used": [
            "ended up ~ing",
            "thanks to advances in technology"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "언어 장벽 도입",
              "en": "One [super common challenge] when traveling abroad / is definitely the [language barrier].",
              "ko": "해외여행할 때 정말 흔히 겪는 어려움은 단연 언어 장벽이에요."
            },
            {
              "label": "친구 식당 주문 실수 일화",
              "en": "For example, I once saw my friend / [end up ordering a totally different dish] at a local restaurant / because he couldn't [get his point across] to the staff.",
              "ko": "예를 들어 예전에 제 친구가 직원에게 의사 전달을 못 해서 현지 식당에서 완전히 엉뚱한 음식을 시켜버린 걸 본 적이 있어요."
            },
            {
              "label": "번역 앱 해결 마무리",
              "en": "We [had a good laugh about it] afterward, / and luckily, [thanks to advances in technology], / translation apps make traveling [so much smoother] nowadays.",
              "ko": "나중엔 다 같이 한바탕 웃었고, 다행히 요즘엔 기술 발전 덕분에 번역 앱이 있어서 여행이 훨씬 수월해졌죠."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S097 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        }
      ],
      "version": "v1.0 AL",
      "ih_script": "Korea is surrounded by sea on three sides, and Jeju Island is my favorite. It's a 1-hour flight, rental cars are super convenient, and it's easy to find ocean-view rooms.",
      "al_chunks": [
        {
          "label": "제주도 추천 도입",
          "en": "If I had to pick one favorite getaway, / it's definitely [Jeju Island]! / It's only an [hour-long flight], so it's [super easy to plan].",
          "ko": "최고의 여행지 한 곳을 꼽으라면 단연 제주도예요! 비행기로 딱 1시간 거리라 계획 짜기도 너무 편하거든요."
        },
        {
          "label": "렌트카·오션뷰 장점",
          "en": "Once you land, renting a car makes it [effortless to get around] wherever you want. / [What makes it special is] that you can find affordable [ocean-view rooms] almost everywhere.",
          "ko": "도착해서 렌트카를 빌리면 가고 싶은 어디든 편하게 다닐 수 있어요. 특히 어디서나 가성비 좋은 오션뷰 숙소를 쉽게 구할 수 있다는 게 매력적이죠."
        },
        {
          "label": "마무리",
          "en": "Honestly, it gives you that [true overseas vacation vibe] / without even leaving the country!",
          "ko": "솔직히 해외로 나가지 않고도 제대로 된 해외 휴양지 분위기를 만끽할 수 있어요!"
        }
      ],
      "key_expressions": [
        "get around",
        "What makes it special is"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S092·S093 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        }
      ]
    },
    {
      "id": "survey-cafe-cooking",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "카페 & 요리하기 (Cafe & Cooking — 2대 예상 질문)",
      "korean_outline": "Survey 선택 항목(카페·요리) — 유튜브 7강 핵심 표현(앱 주문 실수 20분 허비 · wholesome 집밥/comfort food) 직결.",
      "questions": [
        {
          "qid": "cafe-q1",
          "qtype": "Q1 카페 습관 & 앱 주문 실수",
          "question": "Tell me about your favorite coffee shop or a memorable experience you had at a cafe.",
          "ih_draft": "I enjoy visiting cozy coffee shops near my home on weekends. Sometimes small funny mistakes happen when ordering with mobile apps.",
          "slide_ref": "S002 + YT강의",
          "yt_expressions_used": [
            "the other day",
            "ended up wasting",
            "nothing really special pops into my head"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "도입 · 자연스러운 전환",
              "en": "At first, [nothing really special pops into my head], / oh wait — actually, [something funny just came to mind]!",
              "ko": "처음엔 특별히 떠오르는 게 없는데, 아 잠깐 — 사실 재밌는 일이 하나 딱 생각났어요!"
            },
            {
              "label": "앱 주문 실수 일화 (유튜브 7강 이식)",
              "en": "[The other day], I was craving an iced coffee / and accidentally ordered from a [different branch] on the mobile app. / I had to walk all the way over and [ended up wasting] 20 minutes!",
              "ko": "요전 날 아이스 커피가 땡겨서 앱으로 주문했는데 실수로 다른 지점에 시켜버린 거예요. 거기까지 걸어가느라 20분이나 허비했죠!"
            },
            {
              "label": "마무리",
              "en": "It was a silly mistake, / but I still love stopping by my [cozy neighborhood cafe] to catch my breath.",
              "ko": "엉뚱한 실수였지만 여전히 동네 아늑한 카페에 들러 숨 돌리는 걸 정말 좋아해요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S002 + YT강의 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "cooking-q2",
          "qtype": "Q2 요리하기 · 가족 집밥",
          "question": "Do you like cooking? Tell me about a healthy or memorable meal you cooked or ate at home.",
          "ih_draft": "I enjoy cooking simple meals for my family on weekends. Home-cooked meals with fresh ingredients are healthy and comforting.",
          "slide_ref": "S002 + YT강의",
          "yt_expressions_used": [
            "wholesome / comfort food",
            "ended up pigging out",
            "I'm quite a foodie"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "도입 · 주말 요리",
              "en": "I'm [no professional chef], / but on weekends, I love [whipping up simple meals] for my family at home.",
              "ko": "제가 전문 셰프는 아니지만, 주말이면 집에서 가족들을 위해 간단한 식사를 뚝딱 만드는 걸 좋아해요."
            },
            {
              "label": "집밥 묘사 (유튜브 7강 이식)",
              "en": "There's nothing better than [wholesome, home-cooked comfort food] / made with fresh ingredients. / Last weekend, everything turned out so good that I [ended up pigging out]!",
              "ko": "신선한 재료로 만든 영양 만점 집밥만큼 좋은 게 없잖아요. 지난 주말엔 너무 맛있게 돼서 결국 엄청 과식해 버렸어요!"
            },
            {
              "label": "마무리",
              "en": "I guess [I'm quite a foodie] at heart, / and cooking together always makes our weekends [feel extra warm].",
              "ko": "역시 전 천생 미식가인가 봐요. 함께 요리하면 주말이 훨씬 따뜻하게 느껴지거든요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S002 + YT강의 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        }
      ],
      "version": "v1.0 AL",
      "ih_script": "I enjoy visiting cozy coffee shops near my home on weekends. Sometimes small funny mistakes happen when ordering with mobile apps.",
      "al_chunks": [
        {
          "label": "도입 · 자연스러운 전환",
          "en": "At first, [nothing really special pops into my head], / oh wait — actually, [something funny just came to mind]!",
          "ko": "처음엔 특별히 떠오르는 게 없는데, 아 잠깐 — 사실 재밌는 일이 하나 딱 생각났어요!"
        },
        {
          "label": "앱 주문 실수 일화 (유튜브 7강 이식)",
          "en": "[The other day], I was craving an iced coffee / and accidentally ordered from a [different branch] on the mobile app. / I had to walk all the way over and [ended up wasting] 20 minutes!",
          "ko": "요전 날 아이스 커피가 땡겨서 앱으로 주문했는데 실수로 다른 지점에 시켜버린 거예요. 거기까지 걸어가느라 20분이나 허비했죠!"
        },
        {
          "label": "마무리",
          "en": "It was a silly mistake, / but I still love stopping by my [cozy neighborhood cafe] to catch my breath.",
          "ko": "엉뚱한 실수였지만 여전히 동네 아늑한 카페에 들러 숨 돌리는 걸 정말 좋아해요."
        }
      ],
      "key_expressions": [
        "the other day",
        "ended up wasting",
        "nothing really special pops into my head"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S002 + YT강의 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        }
      ]
    },
    {
      "id": "unexpected-pack",
      "bucket": "unexpected",
      "bucket_label": "⚡ 돌발 3줄 방어",
      "topic": "돌발 주제 6대 방어 팩 (미용실 · 치과 · 스마트폰 · 산업 · 커뮤니티 · 재활용)",
      "korean_outline": "오픽노잼 원본 돌발 6종을 [솔직 도입 + 핵심 1가지 + 감정 마무리] 3줄 AL 공식으로 방어.",
      "questions": [
        {
          "qid": "unexp-hair",
          "qtype": "돌발 ① 미용실",
          "question": "Can you tell me about your favorite hair salon?",
          "ih_draft": "Oh man, I actually never really thought about this before, but my go-to hair salon is only about 10 minutes away by car, so it's very convenient.",
          "slide_ref": "S013",
          "yt_expressions_used": [
            "Could you give me a second to think about it?",
            "super convenient"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "도입 · 위치",
              "en": "Oh man, I [never really thought about this before]! / My go-to hair salon is [only 10 minutes away by car], / so it's [super convenient] to drop by whenever I need a trim.",
              "ko": "어휴, 사실 이런 건 한 번도 생각해 본 적 없는데! 제가 자주 가는 미용실이 차로 10분 거리라 머리 다듬을 때 들르기 엄청 편해요."
            },
            {
              "label": "마무리",
              "en": "The stylist knows my style well, / so I can just sit back and [leave it in good hands].",
              "ko": "디자이너분이 제 스타일을 잘 아셔서 그냥 편하게 믿고 맡길 수 있어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S013 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "unexp-dentist",
          "qtype": "돌발 ② 치과/병원",
          "question": "Tell me about the dental clinic or hospital you usually go to.",
          "ih_draft": "Sure! I think the dentist is the last place I want to go to. I usually make an appointment online at a clinic near my apartment, and it doesn't feel scary.",
          "slide_ref": "S015·S016",
          "yt_expressions_used": [
            "I haven't really had any serious problems"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "솔직한 리액션",
              "en": "Sure — though honestly, the dentist is [the last place I want to go to]! / Luckily, there's a clean clinic [right near my apartment].",
              "ko": "물론이죠, 솔직히 치과가 제일 가기 싫은 곳이긴 하지만요! 다행히 아파트 바로 근처에 깔끔한 병원이 있어요."
            },
            {
              "label": "예약·안심 마무리",
              "en": "I always [book an appointment online] in advance, / and since it doesn't feel scary at all, / [I haven't really had any serious problems] going for checkups.",
              "ko": "항상 미리 온라인으로 예약하고 가는데, 전혀 무서운 분위기가 아니라 검진 가는 데 큰 어려움은 없어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S015·S016 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "unexp-phone",
          "qtype": "돌발 ③ 스마트폰 중독",
          "question": "Do you think people rely too much on smartphones? Share an experience.",
          "ih_draft": "I gotta say, people are addicted to their smartphones, and honestly I'm no exception. Once I was on my phone way too much at dinner and ended up arguing with a friend.",
          "slide_ref": "S112",
          "yt_expressions_used": [
            "I'd have to say",
            "ended up ~ing"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "동의 · 자기 고백",
              "en": "[I'd have to say] people are [totally glued to their smartphones] these days, / and honestly, [I'm no exception].",
              "ko": "요즘 사람들이 스마트폰에 완전히 붙어 산다고 말할 수밖에 없고, 솔직히 저도 예외는 아니에요."
            },
            {
              "label": "저녁 자리 일화",
              "en": "Once, I was out having dinner with a friend, / but I kept checking my screen and [ended up upsetting him]. / Since then, I try to [put my phone face-down] during meals.",
              "ko": "예전에 친구와 저녁을 먹는데 계속 화면만 보다가 결국 친구를 서운하게 만들었어요. 그 뒤로는 식사할 때 폰을 뒤집어 두려고 노력해요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S112 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "unexp-industry",
          "qtype": "돌발 ④ 산업/트렌드",
          "question": "What are some major or promising industries in your country?",
          "ih_draft": "Wow, this is a difficult question. Korea's largest industries include electronics, automobiles, tourism, and not to mention K-pop.",
          "slide_ref": "S075 + YT강의",
          "yt_expressions_used": [
            "profession / career",
            "goes viral",
            "thanks to advances in technology"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "시간 벌기 · 핵심 산업",
              "en": "Wow, [that's a tough one] — let me see! / Korea's biggest industries include [electronics, automobiles, and tourism], / [not to mention] K-pop.",
              "ko": "와, 이건 좀 어렵네요 — 잠깐만요! 한국의 대표 산업은 전자, 자동차, 관광, 그리고 말할 것도 없이 K-pop이죠."
            },
            {
              "label": "트렌드 마무리",
              "en": "[Thanks to advances in technology] and social media where K-culture [goes viral] globally, / these industries are opening up [exciting new career paths] too.",
              "ko": "기술 발전과 K-컬처가 전 세계적으로 바이럴되는 SNS 덕분에, 이런 산업들이 흥미로운 새 커리어 기회도 많이 열고 있어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S075 + YT강의 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "unexp-community",
          "qtype": "돌발 ⑤ 커뮤니티·SNS",
          "question": "How have community events changed compared to the past?",
          "ih_draft": "In the past community events were usually small and simple, but these days they have become bigger and more organized, especially with social media.",
          "slide_ref": "S014 + YT강의",
          "yt_expressions_used": [
            "back then",
            "goes viral",
            "has become much more popular"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "과거 vs 현재 비교",
              "en": "[Back then], local community events were [pretty small and simple]. / Nowadays, they've become [much bigger and better organized], / especially when local festivals [go viral on social media].",
              "ko": "예전에는 지역 커뮤니티 행사가 꽤 소소하고 단순했어요. 요즘엔 훨씬 크고 체계적으로 바뀌었고, 특히 지역 축제가 SNS에서 입소문을 타면 엄청 커지죠."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S014 + YT강의 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "unexp-recycling",
          "qtype": "돌발 ⑥ 재활용",
          "question": "How do people recycle in your country?",
          "ih_draft": "In Korea, recycling is very strict and well-organized. At my apartment, we sort plastics, paper, glass, and food waste into separate bins.",
          "slide_ref": "S131·S134",
          "yt_expressions_used": [
            "has become much more common",
            "wrap it all up"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "아파트 분리수거",
              "en": "Recycling in Korea is [super thorough]. / At my apartment complex, we carefully sort [plastics, paper, glass, and food waste] into separate bins every week.",
              "ko": "한국의 분리수거는 정말 철저해요. 저희 아파트 단지에서도 매주 플라스틱, 종이, 유리, 음식물 쓰레기를 깔끔하게 나눠 버려요."
            },
            {
              "label": "마무리",
              "en": "It takes a bit of effort, / but to [wrap it all up], it's a great habit for the environment.",
              "ko": "약간 손이 가긴 하지만, 정리하자면 환경을 위한 정말 좋은 습관이에요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S131·S134 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        }
      ],
      "version": "v1.0 AL",
      "ih_script": "Oh man, I actually never really thought about this before, but my go-to hair salon is only about 10 minutes away by car, so it's very convenient.",
      "al_chunks": [
        {
          "label": "도입 · 위치",
          "en": "Oh man, I [never really thought about this before]! / My go-to hair salon is [only 10 minutes away by car], / so it's [super convenient] to drop by whenever I need a trim.",
          "ko": "어휴, 사실 이런 건 한 번도 생각해 본 적 없는데! 제가 자주 가는 미용실이 차로 10분 거리라 머리 다듬을 때 들르기 엄청 편해요."
        },
        {
          "label": "마무리",
          "en": "The stylist knows my style well, / so I can just sit back and [leave it in good hands].",
          "ko": "디자이너분이 제 스타일을 잘 아셔서 그냥 편하게 믿고 맡길 수 있어요."
        }
      ],
      "key_expressions": [
        "Could you give me a second to think about it?",
        "super convenient"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S013 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        }
      ]
    },
    {
      "id": "roleplay-master",
      "bucket": "roleplay",
      "bucket_label": "🎭 Role Play",
      "topic": "Role Play 만능 템플릿 (Q11~Q12 — 4대 상황)",
      "korean_outline": "Q11(영화 표 예매 · 새 중식당 초대) + Q12(출장 취소 대안 · 배송/제품 문제 해결).",
      "questions": [
        {
          "qid": "rp-q11-ticket",
          "qtype": "RP Q11 표 예매",
          "question": "Call a movie theater and ask 3~4 questions to book tickets for this weekend.",
          "ih_draft": "Hi, I'd like to book two tickets for Endgame this Saturday at 7 p.m. Could you check if you have seats available, the ticket price, and parking?",
          "slide_ref": "S110",
          "yt_expressions_used": [
            "Around like 7-ish"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "인사 · 예매 요청",
              "en": "Hi there! I'd like to [book two tickets] for this Saturday [around like 7-ish]. / Could you check if there are [any good seats left]?",
              "ko": "안녕하세요! 이번 토요일 7시쯤 영화 표 2장 예매하고 싶은데요. 좋은 좌석이 남아 있는지 확인해 주실 수 있나요?"
            },
            {
              "label": "가격 · 주차 추가 질문",
              "en": "Awesome! Also, how much are the tickets, / and do you offer [free parking] for moviegoers? / Thanks so much for your help!",
              "ko": "좋네요! 그리고 표 가격은 얼마인지, 영화 관람객에게 무료 주차가 제공되는지도 알려주실 수 있을까요? 도와주셔서 감사합니다!"
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S110 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "rp-q11-invite",
          "qtype": "RP Q11 새 음식점 초대",
          "question": "Call your friend and invite them to try a brand-new restaurant in your neighborhood.",
          "ih_draft": "Hey it's Kai! How are you today? Actually, I'm kind of craving Chinese food and I heard there's a brand-new Chinese restaurant in my neighborhood. I'd love to check it out with you.",
          "slide_ref": "S108",
          "yt_expressions_used": [
            "I'm quite a foodie",
            "Around like 7-ish"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "친구 안부 · 제안",
              "en": "Hey, it's Kai! How's it going? / Actually, I'm [kind of craving] Chinese food, / and I heard a [brand-new spot] just opened in my neighborhood.",
              "ko": "안녕, 나 Kai야! 잘 지내? 사실 중식이 좀 땡기는데, 우리 동네에 완전 새로 생긴 맛집이 열렸대."
            },
            {
              "label": "시간 약속 마무리",
              "en": "You know [I'm quite a foodie], so I really wanna [check it out together]! / Are you free this Saturday [around like 7-ish]?",
              "ko": "나 미식가인 거 알잖아, 그래서 꼭 같이 가보고 싶어! 이번 토요일 7시쯤 시간 괜찮아?"
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S108 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "rp-q12-cancel",
          "qtype": "RP Q12 약속/출장 취소",
          "question": "Explain that you cannot make an upcoming trip or appointment, and suggest 2~3 alternatives.",
          "ih_draft": "Hi Mr. Lee, this is Kai. I have some bad news about the upcoming business trip. I haven't been feeling well. Could we postpone it or send someone else instead?",
          "slide_ref": "S111",
          "yt_expressions_used": [
            "I'm really sorry about the short notice"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "사과 · 상황 설명",
              "en": "Hi, this is Kai. [I'm really sorry about the short notice], / but I have [some bad news to share] about our upcoming trip. / I've been feeling [under the weather] all week.",
              "ko": "안녕하세요, Kai입니다. 급하게 말씀드려 정말 죄송한데, 다가오는 일정에 안 좋은 소식이 있어요. 이번 주 내내 컨디션이 너무 안 좋네요."
            },
            {
              "label": "대안 2가지 제시",
              "en": "Would it be possible to [postpone it to next week], / or [have someone else cover for me instead]? / I'll make sure everything is [smoothly handed over].",
              "ko": "혹시 다음 주로 연기하거나 다른 분이 대신 가주실 수 있을까요? 인수인계는 문제없이 꼼꼼히 해두겠습니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S111 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "rp-q12-problem",
          "qtype": "RP Q12 제품/배송 문제",
          "question": "Call customer service about a broken or wrongly delivered item and ask for a solution.",
          "ih_draft": "Hi, is this customer service? I ordered an electronic device online, and there's a problem I need you to resolve. Could I get a replacement or a full refund?",
          "slide_ref": "S123·S124",
          "yt_expressions_used": [
            "electronic gadget",
            "nervous and frustrated"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "문제 제기",
              "en": "Hi, is this customer service? / I ordered an [electronic gadget] from your store, / but when it arrived, it [wasn't working properly]. / Honestly, I'm [pretty frustrated] since I need it soon.",
              "ko": "안녕하세요, 고객센터죠? 매장에서 전자기기를 주문했는데 도착해 보니 제대로 작동하지 않네요. 곧 써야 해서 솔직히 좀 난감해요."
            },
            {
              "label": "해결 대안 요청",
              "en": "Could you please [send me a replacement] right away, / or process a [full refund] if it's out of stock? / I'd really appreciate your quick help.",
              "ko": "바로 새 제품으로 교환해 주시거나, 재고가 없다면 전액 환불 처리해 주실 수 있을까요? 빠른 도움 부탁드립니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S123·S124 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        }
      ],
      "version": "v1.0 AL",
      "ih_script": "Hi, I'd like to book two tickets for Endgame this Saturday at 7 p.m. Could you check if you have seats available, the ticket price, and parking?",
      "al_chunks": [
        {
          "label": "인사 · 예매 요청",
          "en": "Hi there! I'd like to [book two tickets] for this Saturday [around like 7-ish]. / Could you check if there are [any good seats left]?",
          "ko": "안녕하세요! 이번 토요일 7시쯤 영화 표 2장 예매하고 싶은데요. 좋은 좌석이 남아 있는지 확인해 주실 수 있나요?"
        },
        {
          "label": "가격 · 주차 추가 질문",
          "en": "Awesome! Also, how much are the tickets, / and do you offer [free parking] for moviegoers? / Thanks so much for your help!",
          "ko": "좋네요! 그리고 표 가격은 얼마인지, 영화 관람객에게 무료 주차가 제공되는지도 알려주실 수 있을까요? 도와주셔서 감사합니다!"
        }
      ],
      "key_expressions": [
        "Around like 7-ish"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S110 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        }
      ]
    },
    {
      "id": "toolkit-fillers-escape",
      "bucket": "toolkit",
      "bucket_label": "🧩 만능 무기함",
      "topic": "AL 만능 필러 · 위기탈출 · 콤보 연결 (3대 무기)",
      "korean_outline": "막힐 때 시간 벌기(Filler) · 콤보 자연스럽게 연결 · 전혀 모르는 질문 위기탈출.",
      "questions": [
        {
          "qid": "tool-filler",
          "qtype": "무기 ① 필러·시간벌기",
          "question": "Use these whenever you need 2~3 seconds to think naturally like a native speaker.",
          "ih_draft": "Well, umm, let me see. Oh yeah! What was I talking about?",
          "slide_ref": "S006·S128",
          "yt_expressions_used": [
            "Could you give me a second to think about it?",
            "nothing really special pops into my head"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "자연스러운 시간 벌기",
              "en": "Well, [let me think for a second]... / [Could you give me a second to think about it]? / Oh yeah! [What was I talking about]? Something just [came to mind]!",
              "ko": "음, 잠깐만 생각해 볼게요... 잠깐만 생각할 시간 주실 수 있나요? 아 맞다! 내가 무슨 얘기 하고 있었지? 방금 딱 떠올랐어요!"
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S006·S128 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "tool-combo",
          "qtype": "무기 ② 콤보 연결·마무리",
          "question": "Use these to smoothly connect Q1 -> Q2 -> Q3 and close like an AL speaker.",
          "ih_draft": "My answer is actually related to what I mentioned earlier. Let me elaborate a bit more.",
          "slide_ref": "S019·S129·S132",
          "yt_expressions_used": [
            "wrap it all up"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "앞 답변 연결 · 확장",
              "en": "My answer is actually [related to what I mentioned earlier]. / Let me [elaborate a bit more] on that — / [long story short], to [wrap it all up], it turned out awesome!",
              "ko": "제 답변은 사실 아까 말씀드린 내용과 연결돼요. 거기에 대해 좀 더 자세히 말씀드리자면 — 길게 말할 것 없이 정리하자면 결과가 정말 최고였어요!"
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S019·S129·S132 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        },
        {
          "qid": "tool-escape",
          "qtype": "무기 ③ 돌발 위기탈출",
          "question": "Use these when you get a totally unexpected question you have zero idea about.",
          "ih_draft": "Honestly, I haven't thought about this before. I have no idea about this, so I'll try my best on the next question.",
          "slide_ref": "S081·S090",
          "yt_expressions_used": [
            "I'm not the type of person who...",
            "I'd have to say"
          ],
          "version": "v1.0 AL",
          "al_chunks": [
            {
              "label": "당황하지 않고 넘기기",
              "en": "Wow, [that's a tough one]! / Honestly, [I'm not the type of person who] pays much attention to that, / so I might be [a little off], / but [if I had to guess], [I'd have to say]...",
              "ko": "와, 이건 좀 어렵네요! 솔직히 제가 그런 쪽에 큰 관심을 두는 타입은 아니라 좀 빗나갈 수도 있지만, 굳이 추측해 보자면..."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v1.0 AL",
              "note": "오픽노잼 S081·S090 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
            }
          ]
        }
      ],
      "version": "v1.0 AL",
      "ih_script": "Well, umm, let me see. Oh yeah! What was I talking about?",
      "al_chunks": [
        {
          "label": "자연스러운 시간 벌기",
          "en": "Well, [let me think for a second]... / [Could you give me a second to think about it]? / Oh yeah! [What was I talking about]? Something just [came to mind]!",
          "ko": "음, 잠깐만 생각해 볼게요... 잠깐만 생각할 시간 주실 수 있나요? 아 맞다! 내가 무슨 얘기 하고 있었지? 방금 딱 떠올랐어요!"
        }
      ],
      "key_expressions": [
        "Could you give me a second to think about it?",
        "nothing really special pops into my head"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S006·S128 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        }
      ]
    }
  ]
};
