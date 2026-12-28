window.OPIC_MY_STORIES = {
  "updated": "2026-12-28",
  "schema_version": "2.0-theme-questions",
  "total_themes": 11,
  "total_questions": 122,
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
    "source_seed": "1순위: 본인 원본 + ChatGPT AL 스크립트 (자기소개·음악20·영화15·공원15·해변15·카페12·집/휴가12·국내6+해외6+대만5) + YouTube 90개 AL 표현 | 2순위: 오픽노잼 (1).pptx (134 slides) + YouTube AL 표현 Baseline",
    "merge_policy": {
      "priority_1": "ChatGPT 개인화 AL 스크립트 + YouTube 추천 AL 표현 (Overall Expression Bank)",
      "priority_2": "1순위 입력이 없는 테마는 오픽노잼 PPT(134 slides) + YouTube AL 표현 Baseline 자동 유지"
    }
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
          "qid": "intro-q2-chatgpt-al",
          "qtype": "Q1 · 💬 ChatGPT AL 자기소개★",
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
        },
        {
          "qid": "intro-q1",
          "qtype": "Q2 · 📜 오픽노잼 PPT 원본 AL",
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
        }
      ],
      "version": "v2.0 ChatGPT+YT AL",
      "ih_script": "Hi, nice to meet you. My name is Kai. You can just call me Kai since it's short and easy to pronounce. When it comes to hobbies, I usually listen to classical music at home after work, which helps me relax.",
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
      "key_expressions": [
        "I'm really into ~",
        "talented people from different backgrounds",
        "family-oriented",
        "unwind (태엽을 풀다)",
        "clear my mind",
        "take a break from ~"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S005·S011 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        }
      ],
      "source_priority": "🥇 Priority 1 · ChatGPT + YT AL",
      "strategy_sheet": {
        "core_stories": [
          {
            "title": "1분 AL 자기소개 4단 구조",
            "summary": "직업·팀 리딩(모바일 통신 SW) ➔ 가족 중심 일상(아내·두 아들) ➔ 취미(퇴근 후 클래식 음악·사이클링) ➔ 커리어와 휴식의 균형 마무리",
            "apply_to": "Q1 자기소개"
          }
        ],
        "power_sentences": [
          {
            "en": "I'm really into classical music.",
            "ko": "클래식 음악에 푹 빠져 있어요."
          },
          {
            "en": "I enjoy working with talented people from different backgrounds.",
            "ko": "다양한 배경을 가진 유능한 사람들과 일하는 걸 즐깁니다."
          },
          {
            "en": "Outside of work, I'm a family-oriented person.",
            "ko": "일 밖에서는 가족 중심적인 사람이에요."
          },
          {
            "en": "It helps me unwind and clear my mind.",
            "ko": "긴장을 풀고(태엽을 풀듯) 머리를 식히는 데 도움이 돼요."
          },
          {
            "en": "I love riding my bike when I need to take a break from my busy work schedule.",
            "ko": "바쁜 업무 일정에서 잠시 벗어나고 싶을 때 자전거 타는 걸 좋아해요."
          }
        ],
        "applied_questions": [],
        "study_strategy": [
          "핵심 표현 포인트: unwind = wind up(태엽을 감다)의 반대말로 '감긴 태엽을 풀다 ➔ 퇴근 후 긴장을 풀다' 뉘앙스 살리기.",
          "이름은 발음하기 쉬운 'Kai'로 통일해 첫인상을 깔끔하게 전달."
        ]
      }
    },
    {
      "id": "survey-movie",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "영화보기 (Movie — 15대 AL 질문 · 5 Categories)",
      "korean_outline": "연 2~3회 두 아들과 집 근처 백화점 영화관 · 슈퍼히어로/액션 선호 · 어벤져스: 엔드게임 · 크리스마스 추첨 미니어처 피규어 당첨★ · 중학교 다이하드 ➔ 현재 OTT(넷플릭스/디즈니+) 변화.",
      "questions": [
        {
          "qid": "movie-q1",
          "qtype": "1·Q1 취향·장르",
          "question": "Do you like watching movies? What kind of movies do you usually watch?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "not a huge movie fan",
            "go for (YT)",
            "the pace is fast",
            "courage, sacrifice, and justice"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, to be honest, I'm [not a huge movie fan], and I don't watch movies that often. Maybe two or three times a year.",
              "ko": "솔직히 엄청난 영화광은 아니라 연 2~3회 정도 보지만, 볼 때는 주로 슈퍼히어로 액션 영화를 고릅니다."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "But whenever I do watch a movie, I usually go for action movies, especially superhero movies. I enjoy them because the stories are easy to follow, [the pace is fast], and the special effects are absolutely amazing.",
              "ko": "전개가 빠르고 특수효과가 놀라울 뿐 아니라 용기·희생·정의 같은 의미 있는 메시지가 담겨 있어 정말 좋아해요."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "You know, I find it really exciting to watch heroes fight against villains and save the world. What I like even more is that these movies often have meaningful messages about [courage, sacrifice, and justice].",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "So, even though I don't watch movies very often, action movies are definitely my favorite.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q2",
          "qtype": "1·Q2 동반·장소",
          "question": "Who do you usually watch movies with, and where do you watch them?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "spend quality time (YT)",
            "large bucket of popcorn",
            "make happy memories"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I usually watch movies with my two sons. Actually, it's one of the activities we really enjoy doing together as a family.",
              "ko": "주로 두 아들과 함께 아파트 근처 백화점 안 영화관에 가요. 가까워서 이동이 아주 편합니다."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "Luckily, there's a movie theater inside a department store near our apartment, so it's very convenient for us to go there. We don't have to drive very far or spend much time getting there.",
              "ko": "항상 라지 팝콘을 사고 끝나면 외식을 하기도 하는데, 단순한 관람을 넘어 아이들과 의미 있는 시간(spend quality time)을 보내는 소중한 기회예요."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "Whenever we go to the theater, we always buy a [large bucket of popcorn] because we all love it. Sometimes, after the movie, we go out for dinner together.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "For me, it's not just about watching a movie. It's also a great opportunity to [spend quality time] with my kids and [make happy memories].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q3",
          "qtype": "1·Q3 빈도",
          "question": "How often do you go to the movie theater?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "I'd say (YT)",
            "take a break from",
            "daily routine",
            "on the big screen"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, I don't go to the movie theater very often. I'd say maybe two or three times a year.",
              "ko": "업무로 바빠서 연 2~3회 정도만 극장에 가지만, 시간이 날 때 아들들과 근처 영화관에서 액션 영화를 봅니다."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "Since I'm usually pretty busy with work, I don't have much free time to watch movies. But when I do have some time, I sometimes take my sons to a nearby theater.",
              "ko": "거창한 계획 없이도 일상에서 잠시 벗어나(take a break from) 가족과 즐거운 시간을 보내기 좋아요."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "We usually choose an action movie, buy some popcorn, and enjoy the movie [on the big screen].",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I think going to the theater is a nice way to [take a break from] our [daily routine]. It's also a simple way to spend time together without having to plan anything special.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q4",
          "qtype": "1·Q4 선호 배우",
          "question": "Who is your favorite actor or actress? Why do you like them?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "tend to like (YT)",
            "make their characters believable",
            "bring a lot of energy"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Actually, I don't really follow a particular actor or actress. I'm more interested in the story and the overall quality of a movie than in who stars in it.",
              "ko": "특정 배우 팬이라기보다 스토리와 작품 완성도를 더 중요하게 봐요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "Since I enjoy action and superhero movies, I tend to like actors who can [make their characters believable] and [bring a lot of energy] to the screen.",
              "ko": "캐릭터에 생동감과 에너지를 불어넣고 용기와 희생을 보여주는 영웅 서사를 특히 좋아합니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "I especially enjoy watching characters who show courage, protect others, and make sacrifices for the people they care about.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I guess that's why I enjoy superhero movies so much. For me, a good character and a meaningful story are much more important than having a famous actor.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q5",
          "qtype": "2·Q5 최근 영화★",
          "question": "Tell me about the last movie you watched. What was it about?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "spectacular action scenes",
            "touching storyline",
            "sacrifice themselves",
            "great family experience"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "One movie that I remember watching with my sons was Avengers: Endgame. / We went to a movie theater near our home, and it was a fantastic experience. The movie had [spectacular action scenes], impressive special effects, and a really [touching storyline].",
              "ko": "아들들과 집 근처 극장에서 본 '어벤져스: 엔드게임'이 기억에 남아요. 화려한 액션과 감동적인 스토리가 정말 훌륭했습니다."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "What impressed me most was how the superheroes worked together and were willing to [sacrifice themselves] to protect others. / I thought that was a really powerful message. It reminded me that teamwork, courage, and responsibility are important in real life, too.",
              "ko": "영웅들이 팀워크로 뭉쳐 타인을 위해 희생하는 모습이 현실의 책임감과 용기를 떠올리게 했고, 영화 후 아들들과 최애 장면을 얘기하며 멋진 가족 추억을 만들었어요."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "My sons and I really enjoyed the movie, and we talked about our favorite scenes afterward. It was definitely more than just an entertaining movie. It was a [great family experience].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q6",
          "qtype": "2·Q6 크리스마스 추첨★",
          "question": "Tell me about a memorable movie experience you have had. Why was it special?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "win a raffle",
            "my number was called",
            "absolutely thrilled",
            "turned into a special family memory"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Oh, I have a really fun memory related to a movie theater. / A while ago, I went to a special Christmas event at a movie theater. After the movie, they held a raffle for the audience.",
              "ko": "크리스마스 특별 영화관 이벤트에서 관람 후 관객 추첨(raffle)이 있었는데, 평소 뽑기 운이 없는데도 제 번호가 불려 미니어처 슈퍼히어로 피규어에 당첨됐어요!"
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "I didn't really expect anything because I'm usually not lucky when it comes to these kinds of events. But surprisingly, [my number was called], and I won a miniature superhero figure! / I was so excited, and I decided to give it to my sons as a little gift. They were [absolutely thrilled] when I gave it to them.",
              "ko": "아들들에게 선물했더니 너무 기뻐했고, 당첨 그 자체보다 아이들의 환한 표정이 훨씬 더 행복했습니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "You know, seeing their happy faces made me feel even better than winning the prize itself. / That's why I still remember that day. It wasn't just about watching a movie. It [turned into a special family memory].",
              "ko": "단순한 영화 관람이 특별한 가족 추억으로 바뀐 잊지 못할 날이에요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q7",
          "qtype": "3·Q7 집 vs 극장",
          "question": "Do you prefer watching movies at home or in a movie theater? Why?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "from time to time",
            "when it comes to",
            "make a huge difference",
            "nothing beats"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, these days, a lot of people prefer watching movies at home through streaming services like Netflix or Disney+. I use those services [from time to time], too. / They're really convenient because I can watch a movie whenever I want, even on my smartphone.",
              "ko": "넷플릭스·디즈니+ 같은 스트리밍도 가끔 이용하지만, 특히 액션 영화는 여전히 극장을 선호해요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "But personally, I still prefer going to a movie theater, especially [when it comes to] action movies. / The big screen, powerful sound, and exciting atmosphere [make a huge difference]. I also enjoy watching movies with my sons because we can share the excitement and talk about the scenes afterward.",
              "ko": "큰 화면과 강렬한 사운드, 그리고 아들들과 현장감을 공유하고 감상을 나누는 경험은 집에서 따라올 수 없거든요(nothing beats)."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "So, although watching movies at home is more convenient, I think [nothing beats] the experience of watching a great action movie on the big screen.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q8",
          "qtype": "3·Q8 관람 전후 루틴",
          "question": "What do you usually do before or after watching a movie?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "almost a must",
            "sit back and relax",
            "favorite scenes",
            "simple but meaningful way"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, whenever I go to the movies with my sons, buying popcorn is [almost a must]. / We usually arrive a little early, get our tickets, and buy a large bucket of popcorn and some drinks before going into the theater.",
              "ko": "아들들과 영화관에 가면 조금 일찍 도착해 티켓과 라지 팝콘·음료를 사는 게 필수 루틴이에요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "During the movie, we just sit back, relax, and enjoy the show. / Afterward, we sometimes talk about our [favorite scenes] or the most exciting parts of the movie. If we're not in a hurry, we usually go out for dinner together.",
              "ko": "편하게 앉아(sit back and relax) 영화를 즐긴 뒤엔 최애 장면을 이야기하고 여유가 있으면 함께 저녁 식사를 합니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "I really enjoy this little routine because it makes the whole movie experience more enjoyable. It's a [simple but meaningful way] to spend time with my family.",
              "ko": "소박하지만 가족과 함께하는 의미 있는 루틴이에요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q9",
          "qtype": "3·Q9 관람 감정",
          "question": "How do you feel when you watch your favorite type of movie?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "keep me on the edge of my seat",
            "fast-paced scenes",
            "recharge my energy"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I usually feel excited and energized when I watch action movies. / I love the [fast-paced scenes], dramatic music, and amazing special effects. They really [keep me on the edge of my seat].",
              "ko": "빠른 전개와 극적인 음악, 특수효과가 손에 땀을 쥐게(on the edge of my seat) 해서 신나고 활력이 생겨요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "But there's another reason I enjoy them. A lot of action movies have inspiring stories about heroes who overcome difficult situations and protect the people they love. / Sometimes, those stories make me think about real life, especially the importance of courage and sacrifice.",
              "ko": "역경을 이겨내고 사랑하는 사람을 지키는 영웅 이야기를 보며 현실의 용기와 희생을 떠올리고, 업무 스트레스를 잊으며 재충전합니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "So, watching an action movie is a great way for me to forget about work for a while, have fun, and [recharge my energy].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q10",
          "qtype": "4·Q10 과거·현재 변화",
          "question": "How have your movie-watching habits changed over the years?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "got me interested in",
            "thanks to advances in technology (YT)",
            "back in the day (YT)",
            "changed quite a bit"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, my movie-watching habits have [changed quite a bit] over the years. / When I was younger, I had very limited options. If I wanted to watch a newly released movie, I had to go to a movie theater.",
              "ko": "중학생 때 친구와 극장에서 '다이하드'를 보고 액션 영화에 빠졌던 예전엔 극장에 가야만 신작을 볼 수 있었어요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "I still remember watching Die Hard with a friend when I was in middle school. That movie really [got me interested in] action films. / But nowadays, [thanks to] advances in technology and streaming services like Netflix and Disney+, we can watch movies anytime and almost anywhere, even on our smartphones.",
              "ko": "요즘은 기술 발전과 OTT 덕분에(thanks to advances in technology) 언제 어디서나 보지만, 여전히 액션 영화는 큰 화면의 극장을 즐깁니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "Even though streaming is much more convenient, I still enjoy going to the theater near my home. The big screen and powerful sound make action movies much more exciting. / So, technology has changed the way I watch movies, but my love for action films hasn't really changed.",
              "ko": "보는 방식은 달라졌어도 액션 영화에 대한 애정은 변함없어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q11",
          "qtype": "4·Q11 혼자 vs 함께",
          "question": "Do you prefer watching movies alone or with other people?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "share the experience",
            "much more meaningful",
            "whenever we have time"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I definitely prefer watching movies with other people, especially with my sons.",
              "ko": "혼자 조용히 보는 것도 편하지만, 웃긴 장면과 액션 장면의 감동을 함께 나누고 이야기할 수 있어서 두 아들과 같이 보는 걸 훨씬 선호합니다."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "For me, watching a movie is more enjoyable when I can [share the experience] with someone. We can laugh at funny scenes, get excited during action scenes, and talk about the story afterward.",
              "ko": ""
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "Of course, watching a movie alone can be relaxing, especially when I want some quiet time.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "But I think sharing those moments with my family makes the experience [much more meaningful]. That's why I usually choose to go to the theater with my sons [whenever we have time].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q12",
          "qtype": "5·Q12 한국 인기 영화",
          "question": "What kind of movies are popular in your country these days?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "wide variety of",
            "become much more popular (YT)",
            "unique cultural elements"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I think people in Korea enjoy a [wide variety of] movies, but action movies, superhero movies, thrillers, and dramas are quite popular.",
              "ko": "한국에서는 액션·슈퍼히어로·스릴러·드라마가 고루 인기고, 최근 한국 영화 자체도 독특한 스토리와 문화 요소로 전 세계에서 큰 인기를 얻고 있어요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "One reason is that people have different tastes, so there's always something for everyone.",
              "ko": "개인적으로는 가족과 함께 즐기기 좋은 액션 영화를 제일 좋아합니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "Also, Korean movies have become much more popular around the world. Many people are interested in Korean stories, actors, and [unique cultural elements].",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Personally, I enjoy action movies the most because they're exciting and easy to enjoy with my family. I think the movie industry will continue to offer more diverse stories and experiences in the future.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q13",
          "qtype": "5·Q13 영화 출연 가정",
          "question": "If you could appear in any movie, what kind of role would you want to play?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "sounds a little childish",
            "never gives up",
            "intelligence and teamwork"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Oh, that's an interesting question! / If I could appear in a movie, I'd love to play a superhero. I know it [sounds a little childish], but I've always enjoyed action and superhero movies.",
              "ko": "조금 유치하게 들릴 수도 있지만 슈퍼히어로 역할을 해보고 싶어요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "I'd like to play a character who protects his family and friends and [never gives up], even when things get really difficult. / I don't necessarily have to be the strongest character. I'd rather be someone who uses his [intelligence and teamwork] to solve problems.",
              "ko": "힘만 가장 센 캐릭터보다는 지혜와 팀워크로 문제를 해결하며 가족과 친구를 끝까지 지키는 영웅이 되고 싶고, 아마 아들들이 저보다 더 신나할 거예요!"
            },
            {
              "label": "감정 · AL 마무리",
              "en": "I think that would be a really fun experience. And honestly, my sons would probably be more excited about it than I would!",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q14",
          "qtype": "5·Q14 타문화 이해",
          "question": "Do you think watching movies is a good way to learn about other cultures?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "most enjoyable ways",
            "show the full picture",
            "broaden our perspective"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Absolutely. I think movies are one of the easiest and [most enjoyable ways] to learn about other cultures. / When we watch a movie from another country, we can naturally learn about its lifestyle, traditions, food, and social values.",
              "ko": "외국 영화를 보면 생활 방식·전통·음식·가족 문화를 자연스럽게 접할 수 있어 타문화를 배우는 가장 즐거운 방법이라고 생각해요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "For example, movies often show how people communicate with each other, how families spend time together, and how people deal with everyday problems. / Of course, movies don't always [show the full picture] of a culture, but they can definitely give us a starting point.",
              "ko": "전부를 다 보여주진 못해도 좋은 출발점이 되고, 시야를 넓히는(broaden our perspective) 데 큰 도움이 됩니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "So, I think watching movies is not only entertaining but also a great way to [broaden our perspective].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "movie-q15",
          "qtype": "5·Q15 집 관람 장점",
          "question": "What are the advantages of watching movies at home compared to going to the theater?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "in advance",
            "depends on the situation",
            "pause the movie whenever"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I think the biggest advantage of watching movies at home is convenience. / You don't have to worry about traffic, parking, or buying tickets [in advance]. You can simply sit on your sofa, choose a movie, and start watching whenever you want.",
              "ko": "집에서 보는 가장 큰 장점은 교통·주차·예매 걱정 없이 소파에서 원할 때 보고 일시정지할 수 있는 편리함이에요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "Another advantage is that you can [pause the movie whenever] you need to. That's especially useful when you're watching with your family. / On the other hand, movie theaters offer a much bigger screen and better sound, which makes action movies more exciting.",
              "ko": "반면 극장은 큰 화면과 사운드가 압도적이라, 편리함이 필요할 땐 집, 아들들과 특별한 경험을 원할 땐 극장을 선택합니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "So, I think it really [depends on the situation]. If I want convenience, I'd watch a movie at home. But if I want a special movie experience with my sons, I'd definitely choose the theater.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        }
      ],
      "version": "v2.1 AL",
      "ih_script": "To be honest, I don't watch movies that often. Maybe two or three times a year. I usually go with my sons. We live right next to a department store, and there's a movie theater inside, so it's pretty convenient.",
      "al_chunks": [
        {
          "label": "도입 · 핵심 답변",
          "en": "Well, to be honest, I'm [not a huge movie fan], and I don't watch movies that often. Maybe two or three times a year.",
          "ko": "솔직히 엄청난 영화광은 아니라 연 2~3회 정도 보지만, 볼 때는 주로 슈퍼히어로 액션 영화를 고릅니다."
        },
        {
          "label": "구체적 상황 · 전개",
          "en": "But whenever I do watch a movie, I usually go for action movies, especially superhero movies. I enjoy them because the stories are easy to follow, [the pace is fast], and the special effects are absolutely amazing.",
          "ko": "전개가 빠르고 특수효과가 놀라울 뿐 아니라 용기·희생·정의 같은 의미 있는 메시지가 담겨 있어 정말 좋아해요."
        },
        {
          "label": "디테일 · 감정 확장",
          "en": "You know, I find it really exciting to watch heroes fight against villains and save the world. What I like even more is that these movies often have meaningful messages about [courage, sacrifice, and justice].",
          "ko": ""
        },
        {
          "label": "AL 마무리 · 정리",
          "en": "So, even though I don't watch movies very often, action movies are definitely my favorite.",
          "ko": ""
        }
      ],
      "key_expressions": [
        "not a huge movie fan",
        "the pace is fast",
        "on the edge of my seat",
        "win a raffle",
        "my number was called",
        "nothing beats",
        "spend quality time (YT)",
        "broaden our perspective",
        "thanks to advances in technology (YT)"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S030·S031 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        },
        {
          "date": "2026-12-26",
          "version": "v2.0 ChatGPT+YT AL",
          "note": "1순위 Merge 규칙 적용: ChatGPT 영화 15대 AL 질문(5 Categories) + 유튜브 AL 표현 결합 완료"
        },
        {
          "date": "2026-12-26",
          "version": "v2.1 AL",
          "note": "✨ AI AL 답변 추가 생성 (영화 관람 습관 심화 묘사)"
        }
      ],
      "source_priority": "🥇 Priority 1 · ChatGPT + YT AL",
      "al_variants": [
        {
          "id": "var_20261226_1",
          "angle": "영화 관람 습관 심화 묘사",
          "created": "2026-12-26",
          "question": "How often do you usually go to the movies, and what kind of movies do you and your movie companions typically enjoy watching together?",
          "chunks": [
            {
              "label": " 도입 및 빈도 언급",
              "en": "To be completely honest with you, / [I don't get to go to the movies all that often] these days, / maybe just two or three times a year at most. /",
              "ko": "솔직히 말씀드리면, 요즘 영화관에 그렇게 자주 가지는 못해요, 기해봐야 일년에 두세 번 정도죠."
            },
            {
              "label": " 동반자 및 장소 설명",
              "en": "Whenever I do go, / [I'm almost always accompanied by my two boys], / since we live right next to a department store that has a fantastic theater inside. /",
              "ko": "영화관에 갈 때마다, 거의 항상 두 아들과 함께 가요, 백화점 바로 옆에 살고 그 안에 멋진 영화관이 있거든요."
            },
            {
              "label": " 선호하는 장르 및 변화",
              "en": "We [tend to gravitate toward action-packed blockbuster movies] like superhero flicks, / though we've also started streaming a lot more content at home lately. /",
              "ko": "우리는 슈퍼히어로 영화 같은 액션 블록버스터에 끌리는 편이에요, 물론 요즘은 집에서 스트리밍으로 콘텐츠를 훨씬 더 많이 보게 되었지만요."
            }
          ],
          "key_expressions": [
            "I don't get to go to the movies all that often",
            "I'm almost always accompanied by my two boys",
            "tend to gravitate toward action-packed blockbuster movies"
          ]
        }
      ],
      "strategy_sheet": {
        "core_stories": [
          {
            "title": "Story 1. Avengers: Endgame",
            "summary": "두 아들과 집 근처 극장에서 본 영화. 화려한 액션과 영웅들의 희생·팀워크 메시지 ➔ 최근 본 영화/좋아하는 영화/추천",
            "apply_to": "Q1, Q5, Q9"
          },
          {
            "title": "Story 2. 크리스마스 영화관 추첨 이벤트★",
            "summary": "관람 후 추첨(raffle)에서 미니어처 슈퍼히어로 피규어 당첨 ➔ 아들에게 선물하며 느낀 행복 ➔ 기억에 남는 경험 최우선!",
            "apply_to": "Q6"
          },
          {
            "title": "Story 3. Die Hard ➔ OTT 변화",
            "summary": "중학교 시절 친구와 극장에서 본 '다이하드'로 액션 영화 입문 ➔ 현재 넷플릭스/디즈니+ 변화",
            "apply_to": "Q7, Q10, Q15"
          }
        ],
        "power_sentences": [
          {
            "en": "I'm not a huge movie fan, so I go maybe two or three times a year.",
            "ko": "영화광은 아니라서 연 2~3회 정도만 가요."
          },
          {
            "en": "The fast-paced scenes really keep me on the edge of my seat.",
            "ko": "빠른 전개 장면이 손에 땀을 쥐며 긴장하게 만들어요."
          },
          {
            "en": "My number was called, and I won a miniature superhero figure!",
            "ko": "제 번호가 호명되어 미니어처 슈퍼히어로 피규어에 당첨됐어요!"
          },
          {
            "en": "Seeing their happy faces made me feel even better than winning the prize itself.",
            "ko": "아이들의 환한 표정을 보니 당첨 자체보다 훨씬 더 기뻤어요."
          },
          {
            "en": "Nothing beats watching a great action movie on the big screen.",
            "ko": "큰 화면으로 멋진 액션 영화를 보는 것만 한 게 없어요."
          },
          {
            "en": "Watching movies is a great way to broaden our perspective.",
            "ko": "영화 관람은 시야를 넓히는 훌륭한 방법이에요."
          }
        ],
        "applied_questions": [],
        "study_strategy": [
          "최우선 연습: Q6 크리스마스 추첨 이벤트! 예상치 못한 당첨 ➔ 아들 선물 ➔ 아이 반응 ➔ 감정으로 이어지는 완벽한 AL 스토리.",
          "참고: 최근 본 영화(Q5)는 실제 최근 관람작이 바뀌면 영화 제목만 교체해서 그대로 활용 가능."
        ]
      }
    },
    {
      "id": "survey-park",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "공원 · 조깅/걷기 (Parks — 15대 AL 질문 · 5 Categories)",
      "korean_outline": "집 10분 거리 동네 공원 · 주말 가족 자전거/배드민턴/캐치볼/간식 · 클래식 피아노 음악 분수 쇼★(마법 같은 야경) · 봄 벚꽃/가을 단풍 · 도시 공원의 가치와 워라밸 재충전.",
      "questions": [
        {
          "qid": "park-q1",
          "qtype": "1·Q1 선호·이유",
          "question": "Do you like going to parks? Why or why not?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "go for a walk",
            "run around and have fun",
            "recharge both physically and mentally",
            "feel fully recharged (YT)"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Yes, absolutely! I really enjoy spending time in parks, especially when I need a break from my busy [daily routine]. / Luckily, there's a beautiful park about ten minutes from my home, so it's really convenient to get there.",
              "ko": "집에서 10분 거리에 예쁜 공원이 있어 바쁜 일상에서 잠시 쉬고 싶을 때 자주 가요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "I usually [go for a walk] or do some light exercise. Sometimes I take my kids with me, and we ride bikes, play badminton, or just [run around and have fun]. / One thing I really love about parks is the atmosphere. I can see beautiful trees, colorful flowers, and even cute dogs and cats. It just makes me feel relaxed and refreshed.",
              "ko": "산책이나 가벼운 운동을 하거나 아이들과 자전거·배드민턴을 즐기며 나무와 꽃, 귀여운 반려동물을 보면 몸과 마음이 동시에 재충전됩니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "So, for me, going to a park is one of the easiest ways to [recharge both physically and mentally].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q2",
          "qtype": "1·Q2 한국인 활동",
          "question": "What do people usually do at parks in your country?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "get some fresh air",
            "become really popular lately (YT)",
            "something for everyone"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, people in Korea enjoy doing all kinds of activities in parks. / Some people simply sit on the grass or on a bench, enjoy the fresh air, and chat with their friends or family.",
              "ko": "한국 사람들은 공원에서 잔디밭이나 벤치에 앉아 쉬기도 하고, 산책·조깅·자전거·야외 운동기구로 활기차게 운동해요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "Others go there to stay active. They take walks, go jogging, ride bikes, or use outdoor exercise equipment. / Actually, I've noticed that running groups have become really popular lately. It's quite common to see groups of people jogging together, especially in the evenings.",
              "ko": "특히 요즘 저녁엔 러닝 크루가 많이 보이고, 봄·가을엔 풍경과 사진을 즐기는 가족들로 가득해 남녀노소 모두에게 사랑받는 공간입니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "Also, while spring and fall, many families visit parks to enjoy the beautiful scenery and take pictures. I think parks are popular because they offer [something for everyone], whether you want to exercise, relax, or spend time with your loved ones.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q3",
          "qtype": "1·Q3 동네 공원 묘사",
          "question": "Is there a park near your house? Can you describe it?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "a little escape from city life",
            "in full bloom",
            "peaceful atmosphere"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Yes, there's a lovely park in my neighborhood, and it's only about ten minutes away from my apartment. / It's a pretty spacious park with walking paths, green areas, and plenty of trees and flowers.",
              "ko": "아파트에서 10분 거리에 산책로와 녹지가 넉넉한 평화로운 동네 공원이 있어요. 도심 주거지 안에서도 작은 도피처(escape from city life) 같은 느낌을 줍니다."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "One of the things I like most is that it has a really [peaceful atmosphere]. Even though it's located in a busy residential area, it feels like [a little escape from city life]. / There are also many people walking their dogs, jogging, or spending time with their families.",
              "ko": "봄에 벚꽃이 만개할 때(in full bloom) 가족들과 사진을 찍곤 하는데, 집 가까이에 이런 공원이 있어 행운이라고 느껴요."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "In spring, the cherry blossoms make the park especially beautiful. My family sometimes takes pictures together when the flowers are [in full bloom]. I feel lucky to have such a nice park so close to home.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q4",
          "qtype": "2·Q4 최근 방문",
          "question": "Tell me about the last time you went to a park. What did you do there?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "get some fresh air",
            "nothing too fancy",
            "make a big difference"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, the last time I went to a park was on a weekend with my family. / We wanted to [get some fresh air] and spend some time outdoors because we'd been staying indoors quite a lot during the week.",
              "ko": "최근 주말에 실내 생활이 많았던 가족들과 바람을 쐬러 동네 공원에 갔어요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "When we got there, my kids started riding their bikes and playing around. I took a relaxing walk along the walking trail and enjoyed the fresh air. / After a while, we found a nice spot to sit down and have some snacks that we had brought from home.",
              "ko": "아이들은 자전거를 타고 저는 산책로를 걸은 뒤, 집에서 챙겨온 간식을 나눠 먹었습니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "It wasn't anything fancy, but we had a really nice time together. You know, sometimes you don't need to go on an expensive trip to have a good weekend. Just spending a few hours at a nearby park can [make a big difference].",
              "ko": "거창하거나 비싼 여행이 아니어도(nothing too fancy) 가까운 공원에서 보낸 몇 시간이 주말을 훨씬 풍요롭게 만들어 줬어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q5",
          "qtype": "2·Q5 음악분수쇼★",
          "question": "Tell me about a memorable experience you had at a park.",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "move along with the rhythm",
            "colorful lights illuminated the fountain",
            "almost magical",
            "What made the experience even more special was (YT)"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Oh, I remember one particularly beautiful evening at a park. / There was a musical fountain show, and classical piano music was playing while the water moved along with the rhythm.",
              "ko": "공원에서 클래식 피아노 음악 리듬에 맞춰 물줄기가 춤추던 음악 분수 쇼가 가장 기억에 남아요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "As it got darker, [colorful lights illuminated the fountain], and the whole place started to look almost magical. / What [made the experience even more special] was the atmosphere. People around me were smiling, taking pictures, and enjoying the show.",
              "ko": "어두워지며 화려한 조명이 분수를 비추자 공간 전체가 마법처럼(almost magical) 변했고, 주변 사람들의 미소가 분위기를 더욱 특별하게 만들었습니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "As someone who really loves classical music, I was especially impressed by how beautifully the music and the water went together. / After the show, we stopped by a nearby café and enjoyed some food and drinks. It was such a peaceful and memorable evening. I still remember how beautiful the whole scene was.",
              "ko": "클래식 애호가로서 음악과 물의 조화에 깊이 감동했고, 공연 후 근처 카페에서 여운을 즐긴 평화로운 저녁이었어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q6",
          "qtype": "2·Q6 가족·친구 방문",
          "question": "Have you ever gone to a park with your family or friends? What was it like?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "spend quality time (YT)",
            "mean a lot to me",
            "what family time is all about"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Of course! Actually, going to a park with my family is something we enjoy doing quite often. / Since my wife and I both have busy schedules during the week, weekends are a great opportunity to [spend quality time] together.",
              "ko": "평일에 부부 모두 바빠서 주말에 가족과 공원에 가는 게 소중한 시간(spend quality time)이에요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "When we visit a park, my kids usually ride their bikes or play badminton. Sometimes we play catch or just walk around and explore the area. / They also love bringing small lunch boxes and eating snacks outdoors. It's nothing special, but they seem to enjoy it so much.",
              "ko": "아이들이 스마트폰에서 벗어나 자전거·배드민턴·캐치볼을 하고 야외에서 도시락 간식을 먹는 소소한 순간들이 가족 시간의 진정한 의미라고 느낍니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "I also like watching them play freely instead of spending all their time indoors with their smartphones or computers. Those little moments [mean a lot to me]. I think that's [what family time is all about].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q7",
          "qtype": "3·Q7 공원 감정",
          "question": "How do you usually feel when you spend time in a park?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "leave my work behind",
            "incredibly relaxing (YT)",
            "much lighter and more energetic"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I usually feel relaxed and refreshed. / You know, my job can be quite stressful because I have to deal with a lot of technical issues and manage different projects and people.",
              "ko": "기술 이슈와 프로젝트·조직을 관리하는 업무 스트레스가 큰 편이라, 공원에 가면 일을 잠시 내려놓고(leave my work behind) 휴대폰도 보지 않은 채 자연을 즐깁니다."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "So, whenever I get a chance to visit a park, I try to [leave my work behind] and enjoy the moment. / I love walking along the trails, looking at the trees, and breathing in the fresh air. Sometimes I don't even listen to music or check my phone. I just enjoy the peaceful surroundings.",
              "ko": "잠시 걷고 나면 몸과 마음이 훨씬 가벼워지고 활력이 돌아 공원의 소중함을 실감해요."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "After spending some time there, I usually feel [much lighter and more energetic]. I guess that's why I think parks are so important in our daily lives.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q8",
          "qtype": "3·Q8 선호 공원 유형",
          "question": "What kind of park do you like the most — a quiet park, a big park, or one with lots of facilities?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "plenty of green space",
            "definitely a plus",
            "nothing too fancy"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Personally, I prefer a large park with [plenty of green space] and walking trails. / I like having enough room to walk around without feeling crowded.",
              "ko": "붐비지 않게 걸을 수 있는 넓은 녹지와 산책로가 있으면서도 자전거 도로·운동기구 같은 기본 시설이 갖춰진 공원을 선호해요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "At the same time, I think it's great when a park has some basic facilities, such as bike paths, outdoor exercise equipment, and places to sit and relax. / Since I sometimes visit parks with my kids, having different activities available is [definitely a plus].",
              "ko": "화려할 필요는 없고(nothing too fancy), 가족과 쾌적하고 평화롭게 시간을 보낼 수 있는 환경이 가장 중요합니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "But I don't need anything too fancy. What matters most to me is having a clean, peaceful environment where my family can enjoy spending time together.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q9",
          "qtype": "3·Q9 선호 계절",
          "question": "What time of year do you enjoy going to parks the most? Why?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "in full bloom",
            "freezing cold (YT)",
            "shades of red and yellow"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I'd say spring and fall are my favorite seasons for visiting parks. / In spring, the cherry blossoms and colorful flowers make everything look so beautiful. I especially enjoy taking pictures with my family when the flowers are [in full bloom].",
              "ko": "벚꽃과 꽃이 만개하는(in full bloom) 봄과, 선선한 날씨에 단풍이 물드는 가을이 공원 가기에 가장 좋아요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "Fall is also wonderful because the weather is cool and comfortable, and the leaves turn beautiful [shades of red and yellow]. / Unlike summer, it's not too hot, and unlike winter, it's not freezing cold. So, we can walk around for quite a long time without getting tired.",
              "ko": "여름처럼 덥거나 겨울처럼 몹시 춥지(freezing cold) 않아 지치지 않고 오래 산책할 수 있습니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "I think spring and fall are perfect seasons to enjoy the outdoors, and that's when I visit parks most often.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q10",
          "qtype": "4·Q10 습관 변화",
          "question": "Has your habit of going to parks changed over the years? How?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "maintain a good work-life balance",
            "stay healthy",
            "meaningful part of my lifestyle"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Yes, definitely. My habits have changed quite a bit over the years. / When I was younger, I didn't really think much about visiting parks. I usually preferred staying indoors or meeting friends at cafés and restaurants.",
              "ko": "어릴 땐 실내나 카페를 선호했지만, 요즘은 건강과 워라밸(work-life balance)을 중시하게 되어 야외 산책이 꼭 필요하다고 느껴요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "But these days, I care more about staying healthy and maintaining a good [work-life balance]. / Since I spend most of my working hours indoors, I feel that getting outside and walking around is really important.",
              "ko": "두 아들과 시간을 보내는 좋은 방법이기도 해서, 가끔 하던 활동이 이제는 제 라이프스타일의 중요한 일부가 되었습니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "Also, now that I have two sons, going to parks has become a great way to spend time with my family. So, what used to be just an occasional activity has become a [meaningful part of my lifestyle].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q11",
          "qtype": "4·Q11 과거·현재 공원",
          "question": "How are parks today different from those in the past?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "much more convenient and diverse",
            "be pet-friendly",
            "important social spaces"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I think parks have become [much more convenient and diverse] than they used to be. / In the past, parks were mostly places where people could take a walk, sit on a bench, or enjoy some fresh air.",
              "ko": "과거엔 단순 산책과 휴식 위주였지만, 요즘 공원은 자전거길·놀이터·야외 공연장까지 시설이 훨씬 다양해지고 반려동물 친화적(pet-friendly)으로 변했어요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "But these days, many parks have much better facilities, including bike paths, exercise equipment, playgrounds, and even outdoor performance spaces. / Another thing I've noticed is that parks have become more [pet-friendly]. It's very common to see people walking their dogs.",
              "ko": "주변에 카페와 식당도 많아져 운동 후 식사까지 즐기는 중요한 커뮤니티·소셜 공간으로 진화했습니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "Also, cafés and restaurants have opened around many popular parks, so people can enjoy a meal or a cup of coffee after exercising. I think parks are no longer just places for relaxation. They've become [important social spaces] where people can enjoy different activities.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q12",
          "qtype": "4·Q12 한국 인기 공원",
          "question": "What kinds of parks are popular in your country these days?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "riverside parks",
            "easy to access",
            "without leaving the city"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I think [riverside parks] and large urban parks are especially popular in Korea.",
              "ko": "한국에서는 주말에 자전거·피크닉을 즐기는 한강공원 같은 수변 공원과, 멀리 가지 않아도 되는 동네 공원이 특히 인기예요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "For example, parks along the Han River in Seoul attract a lot of people, especially on weekends. People go there to ride bikes, jog, have picnics, or simply enjoy the river view.",
              "ko": "도시를 벗어나지 않고도 자연을 누릴 수 있고 접근성이 좋은 공원을 개인적으로 가장 좋아합니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "Another popular type is a neighborhood park. These parks are smaller, but they're very convenient because people can visit them without traveling far.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Personally, I prefer parks that are [easy to access] and have enough space for walking and cycling. It's great to have a place where you can enjoy nature [without leaving the city].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q13",
          "qtype": "5·Q13 꿈의 공원 설계",
          "question": "If you could design your own park, what would it look like?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "family-friendly green space",
            "separate bike path",
            "people of all ages"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "That's an interesting question! If I could design my own park, I'd make it a large, [family-friendly green space] with a combination of nature and modern facilities.",
              "ko": "자연과 현대 시설이 조화된 가족 친화적 대형 녹지 공원을 만들고 싶어요. 안전한 보행로·자전거길 분리와 놀이터·작은 도서관을 두고 싶습니다."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "First, I'd include a beautiful walking trail and a [separate bike path] so people could exercise safely. I'd also add a large playground for children, a small library, and plenty of benches where people could sit and relax.",
              "ko": "특히 클래식 애호가로서 저녁마다 클래식 음악이 흐르는 음악 분수를 꼭 넣고 싶고, 모든 세대가 함께 쉬고 운동하는 공간으로 꾸미고 싶어요."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "One thing I'd really love to include is a musical fountain that plays classical music in the evening. Since I'm a big fan of classical music, I think it would be wonderful to enjoy beautiful music while watching colorful lights and water.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Most importantly, I'd make sure the park had lots of trees and green areas. I want it to be a place where [people of all ages] can relax, exercise, and enjoy spending time together.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q14",
          "qtype": "5·Q14 도시 공원 중요성",
          "question": "Do you think parks are important in cities? Why or why not?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "On top of that (YT)",
            "get some fresh air",
            "an essential part of a healthy city"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Absolutely. I think parks are essential in modern cities.",
              "ko": "실내 생활이 길고 도시가 점점 붐비고 스트레스가 커지는(On top of that) 현대 도시에서 녹지 공간은 필수예요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "These days, people spend so much time indoors, either working in offices or studying at school. [On top of that], cities are getting more crowded and stressful. That's why having green spaces is so important.",
              "ko": "신선한 공기와 운동·휴식을 제공할 뿐 아니라 도시 환경까지 개선해 주는 건강한 도시의 핵심 요소입니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "Parks give people a chance to [get some fresh air], exercise, and [take a break from] their busy lives. They also provide a safe and comfortable place for families, children, and older people to spend time outdoors.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Another important benefit is that trees and plants help improve the urban environment. So, I believe parks are not just nice places to have. They're an essential part of a healthy and livable city.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "park-q15",
          "qtype": "5·Q15 공원의 장점",
          "question": "What are the advantages of spending time in a park compared to other places?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "end up spending money (YT)",
            "for free",
            "much more refreshing"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I think the biggest advantage is that parks allow people to relax and enjoy nature without spending much money.",
              "ko": "쇼핑몰이나 카페는 결국 돈을 쓰게 되지만(end up spending money), 공원은 무료로 자연과 휴식을 누릴 수 있다는 게 가장 큰 장점이에요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "For example, if you go to a shopping mall or a café, you usually end up spending money on food, drinks, or shopping. But at a park, you can simply take a walk, sit on the grass, or enjoy the scenery [for free].",
              "ko": "야외 활동 공간이 넓고 실내보다 훨씬 상쾌해서, 부담 없이 재충전하고 싶을 때 최고의 선택지입니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "Another advantage is that parks offer plenty of space for physical activities. You can walk, jog, ride a bike, or play sports with your family.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Personally, I also find parks [much more refreshing] than indoor places because I can enjoy fresh air and natural surroundings. So, if I want to relax and recharge without spending too much money, a park is definitely one of my favorite choices.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        }
      ],
      "version": "v2.0 ChatGPT+YT AL",
      "ih_script": "Yes, I really enjoy going to parks. Luckily, there's a beautiful park just ten minutes from my home, so it's very convenient and I can save time. It's a great place to get light exercise like jogging or walking.",
      "al_chunks": [
        {
          "label": "도입 · 핵심 답변",
          "en": "Yes, absolutely! I really enjoy spending time in parks, especially when I need a break from my busy [daily routine]. / Luckily, there's a beautiful park about ten minutes from my home, so it's really convenient to get there.",
          "ko": "집에서 10분 거리에 예쁜 공원이 있어 바쁜 일상에서 잠시 쉬고 싶을 때 자주 가요."
        },
        {
          "label": "구체적 디테일 · 이유",
          "en": "I usually [go for a walk] or do some light exercise. Sometimes I take my kids with me, and we ride bikes, play badminton, or just [run around and have fun]. / One thing I really love about parks is the atmosphere. I can see beautiful trees, colorful flowers, and even cute dogs and cats. It just makes me feel relaxed and refreshed.",
          "ko": "산책이나 가벼운 운동을 하거나 아이들과 자전거·배드민턴을 즐기며 나무와 꽃, 귀여운 반려동물을 보면 몸과 마음이 동시에 재충전됩니다."
        },
        {
          "label": "감정 · AL 마무리",
          "en": "So, for me, going to a park is one of the easiest ways to [recharge both physically and mentally].",
          "ko": ""
        }
      ],
      "key_expressions": [
        "get some fresh air",
        "leave my work behind",
        "in full bloom",
        "almost magical",
        "spend quality time (YT)",
        "work-life balance",
        "pet-friendly",
        "nothing too fancy",
        "On top of that (YT)"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S038·S041 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        },
        {
          "date": "2026-12-26",
          "version": "v2.0 ChatGPT+YT AL",
          "note": "1순위 Merge 규칙 적용: ChatGPT 공원 15대 AL 질문(5 Categories) + 유튜브 AL 표현 결합 완료"
        }
      ],
      "source_priority": "🥇 Priority 1 · ChatGPT + YT AL",
      "strategy_sheet": {
        "core_stories": [
          {
            "title": "Story 1. 가족과 공원에서 보내는 주말",
            "summary": "집 10분 거리 동네 공원 · 아이들과 자전거/배드민턴/캐치볼 + 집에서 챙겨온 간식",
            "apply_to": "Q1, Q4, Q6, Q9"
          },
          {
            "title": "Story 2. 클래식 피아노 음악 분수 쇼★",
            "summary": "클래식 피아노 리듬에 맞춰 춤추는 물줄기와 야간 조명 — 음악 주제와 Cross-Topic 연결되는 최강 스토리!",
            "apply_to": "Q5, Q7, Q13"
          },
          {
            "title": "Story 3. 도시 속 공원의 가치 & 워라밸",
            "summary": "바쁜 직장 생활에서 벗어나 걷고 운동하며 재충전하는 무료 도심 휴식처",
            "apply_to": "Q7, Q10, Q12, Q14, Q15"
          }
        ],
        "power_sentences": [
          {
            "en": "The whole place started to look almost magical.",
            "ko": "(핵심 암기 문장) 공간 전체가 마치 마법처럼 아름답게 변하기 시작했어요."
          },
          {
            "en": "Going to a park is the easiest way to recharge both physically and mentally.",
            "ko": "공원은 몸과 마음을 동시에 재충전하는 가장 쉬운 방법이에요."
          },
          {
            "en": "Even in a busy residential area, it feels like a little escape from city life.",
            "ko": "번화한 주거지 안에서도 도시 생활에서 벗어나는 작은 도피처 같아요."
          },
          {
            "en": "Whenever I visit a park, I try to leave my work behind and enjoy the moment.",
            "ko": "공원에 가면 일을 잠시 내려놓고 그 순간을 즐기려고 해요."
          },
          {
            "en": "My family takes pictures together when the cherry blossoms are in full bloom.",
            "ko": "벚꽃이 활짝 만개할 때 가족들과 사진을 찍어요."
          },
          {
            "en": "I don't need anything too fancy.",
            "ko": "특별하거나 화려할 필요는 없어요."
          }
        ],
        "applied_questions": [],
        "study_strategy": [
          "최우선 추천: Q5 음악 분수 쇼! ① 구체적 사건, ② 음악·물·조명·관객 반응의 오감 묘사, ③ 클래식 음악 Survey와 자연스러운 시너지.",
          "핵심 문장 'The whole place started to look almost magical.'은 공원·해변·여행 야경 어디든 재활용 가능!"
        ]
      }
    },
    {
      "id": "survey-beach",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "해변가기 (Beach — 15대 AL 질문 · 5 Categories)",
      "korean_outline": "연 1회 여름휴가 부산 해운대 · 가족 바비큐 & 불꽃놀이★ · 학생 시절 즉흥 여행 vs 현재 가족 계획 여행 · 해운대 자동차 키 분실 ➔ 해산물 식당 연락으로 극적 해결★.",
      "questions": [
        {
          "qid": "beach-q1",
          "qtype": "1·Q1 선호·빈도",
          "question": "Do you like going to the beach? How often do you go there?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "unwind and clear my head",
            "cool sea breeze",
            "pretty demanding (YT)",
            "helps me recharge"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Oh, absolutely! I love going to the beach. It's one of my favorite places to [unwind and clear my head].",
              "ko": "해변은 긴장을 풀고 머리를 식히기에(unwind and clear my head) 가장 좋아하는 곳이라 여름휴가 때 연 1회 정도 부산 해운대에 갑니다."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "I usually visit Haeundae Beach in Busan, which is probably one of the most famous beaches in Korea. I try to go there about once a year, usually during summer vacation.",
              "ko": "파도 소리와 시원한 바닷바람을 느끼며 바쁜 업무를 잠시 잊고 재충전하는 소박하지만 큰 즐거움이에요."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "What I love most is the sound of the waves and the [cool sea breeze]. Just looking at the ocean and breathing in the fresh air makes me feel relaxed.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "You know, my work can be pretty demanding, so going to the beach gives me a chance to forget about my daily responsibilities for a while. It's a simple pleasure, but it really [helps me recharge].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q2",
          "qtype": "1·Q2 해변 활동",
          "question": "What do you usually do when you go to the beach?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "kick back and do nothing (YT)",
            "check out nearby seafood restaurants",
            "take my time"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, I enjoy a mix of outdoor activities and relaxing.",
              "ko": "해변 산책과 비치체어에서 아무것도 안 하며 쉬기(do absolutely nothing), 가족사진 촬영과 신선한 해산물 맛집 탐방을 고루 즐겨요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "First, I like taking a walk along the beach and enjoying the ocean view. Sometimes I just sit on the sand or a beach chair, listen to the waves, and do absolutely nothing.",
              "ko": "빡빡한 일정 없이 서두르지 않고(take my time) 순간을 누릴 수 있다는 게 가장 좋습니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "When I visit with my family, we take lots of pictures and enjoy some snacks together. I also love checking out nearby seafood restaurants because the seafood is usually really fresh.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "If the weather is nice, swimming or trying other water activities can be fun, too. For me, the best part is that I don't have to follow a tight schedule. I can just [take my time] and enjoy the moment.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q3",
          "qtype": "1·Q3 해운대 묘사",
          "question": "Is there a beach near your hometown or where you live? Can you describe it?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "wide stretch of golden sand",
            "What makes Haeundae special (YT)",
            "definitely worth visiting"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, I don't live near the coast, but one of my favorite beaches in Korea is Haeundae Beach in Busan. / It's a very famous beach, and it's especially popular during the summer vacation season.",
              "ko": "바닷가에 살진 않지만 넓게 펼쳐진 황금빛 모래사장(wide stretch of golden sand)과 멋진 바다 풍경을 지닌 부산 해운대를 가장 좋아해요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "The beach has a [wide stretch of golden sand] and beautiful ocean views. It's usually full of families, tourists, and people enjoying their summer vacation. / Another thing I like is the area around the beach. There are lots of cozy cafés, seafood restaurants, and modern hotels. You can also enjoy street performances and take a relaxing walk along the waterfront.",
              "ko": "아늑한 카페·해산물 식당·호텔·거리 공연까지 자연과 즐길 거리가 모두 어우러져 꼭 가볼 만한 곳입니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "What makes Haeundae special to me is that it offers both beautiful natural scenery and plenty of things to do nearby. It's [definitely worth visiting].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q4",
          "qtype": "2·Q4 해변 감정",
          "question": "How do you usually feel when you spend time at the beach?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "stretching out in front of me",
            "gets a fresh start",
            "incredibly relaxing (YT)"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I usually feel peaceful and refreshed. / You know, when I'm at work, I spend most of my time indoors, looking at computer screens and dealing with all kinds of problems.",
              "ko": "평소 실내에서 모니터만 보며 일하다가 눈앞에 넓게 펼쳐진(stretching out in front of me) 바다와 파도 소리를 마주하면 머리가 새로 시작되는(fresh start) 기분이에요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "But when I get to the beach, everything feels different. I can hear the waves, feel the sea breeze, and watch the ocean [stretching out in front of me]. It's almost like my mind [gets a fresh start]. / Sometimes I just sit there without doing anything. I don't even check my phone. I simply enjoy the moment.",
              "ko": "휴대폰도 보지 않고 그저 앉아 있으면 스트레스가 씻겨 내려가 훨씬 가벼워집니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "After spending some time by the ocean, I feel much lighter and less stressed. I think that's the real beauty of going to the beach.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q5",
          "qtype": "2·Q5 조용 vs 활기",
          "question": "What kind of beach do you like the most — a quiet one or a lively one? Why?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "nice balance between",
            "something interesting going on",
            "sit back"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Personally, I prefer a beach that has a [nice balance between] a peaceful atmosphere and convenient facilities.",
              "ko": "해운대처럼 활기차고 즐길 거리가 많은 것도 좋지만, 너무 붐비지 않고 편히 앉아 파도 소리를 들을 수 있는 균형 잡힌 해변을 선호해요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "I don't mind a lively beach like Haeundae because there's always [something interesting going on]. You can enjoy street performances, visit cafés, and try different kinds of food.",
              "ko": "아름다운 풍경과 깨끗한 모래, 적당한 카페·식당이 있는 곳이 이상적입니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "But at the same time, I don't like places that are too crowded or noisy. I want to have enough space to [sit back], enjoy the ocean view, and listen to the waves.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "So, my ideal beach would be somewhere with beautiful scenery, clean sand, and a few nice restaurants and cafés nearby, but not too many people.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q6",
          "qtype": "2·Q6 선호 계절",
          "question": "What time of year do you enjoy visiting the beach the most?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "full of energy",
            "part of the atmosphere",
            "go perfectly together"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Summer is definitely my favorite time to visit the beach. / The weather is warm, the days are long, and the whole area feels [full of energy].",
              "ko": "따뜻하고 낮이 길며 활기가 넘치는(full of energy) 여름이 해변 가기에 최고예요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "I especially enjoy visiting the beach during summer vacation with my family. We can walk along the shore, enjoy some outdoor activities, and have delicious seafood nearby. / I also love watching the sunset or enjoying the ocean view at night. Of course, summer beaches can get pretty crowded, but I think that's [part of the atmosphere].",
              "ko": "가족과 여름휴가를 보내며 해변 산책, 맛있는 해산물, 일몰과 야경을 즐기는 건 여름과 찰떡궁합입니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "For me, summer and the beach just [go perfectly together].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q7",
          "qtype": "3·Q7 불꽃놀이 경험★",
          "question": "Tell me about a memorable experience you had at the beach. What made it special?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "lit up the night sky",
            "reflection on the ocean",
            "absolutely magical",
            "far away from everyday life",
            "spend quality time (YT)"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Oh, I have a really special memory from Haeundae Beach in Busan. / I remember spending an evening there with my family. We were having a barbecue and enjoying some delicious food when a beautiful fireworks show started.",
              "ko": "부산 해운대에서 가족과 바비큐를 즐기던 저녁, 밤하늘을 수놓은 불꽃놀이가 바다에 비쳐(reflection on the ocean) 마법처럼 아름다웠던 기억이 있어요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "The fireworks [lit up the night sky], and the [reflection on the ocean] made the whole scene look absolutely magical. / My kids were especially excited. They were running around, laughing, and enjoying every moment.",
              "ko": "아이들이 신나게 뛰어놀고 사진을 잔뜩 찍으며, 잠시나마 일상을 멀리 떠난 해외 리조트에 온 기분이었습니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "We took tons of pictures together, and honestly, I was just happy to see everyone having such a wonderful time. / For a moment, I felt like we were staying at a beautiful resort somewhere in Asia, far away from our busy everyday lives.",
              "ko": "속도를 늦추고 가족과 소중한 시간을 보내는 가치를 깨닫게 해준 최고의 휴가 추억이에요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "That evening reminded me how important it is to slow down and [spend quality time] with family. It's still one of my favorite vacation memories.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q8",
          "qtype": "3·Q8 과거 해변 여행",
          "question": "Tell me about a beach trip you took in the past. What did you do there?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "didn't have to rush",
            "take my time",
            "feeling refreshed"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "One beach trip I remember quite well was a visit to Haeundae Beach in Busan. / I went there with my family, and we spent most of our time enjoying the ocean and the surrounding area.",
              "ko": "가족과 해운대에 가서 해변 산책, 가족사진, 신선한 해산물 식사를 즐겼던 여행이 기억에 남아요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "We took a walk along the beach, enjoyed the beautiful scenery, and took plenty of family pictures. We also visited a seafood restaurant nearby and had some really fresh seafood. / What I liked most was that we [didn't have to rush] from one place to another. We just took our time and enjoyed whatever we felt like doing.",
              "ko": "이곳저곳 서두르지 않고 여유롭게(took our time) 원하는 대로 쉬고 돌아와 푹 재충전됐습니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "It was a really relaxing trip, and I came back home [feeling refreshed].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q9",
          "qtype": "3·Q9 가장 아름다운 풍경",
          "question": "What is the most beautiful thing you have seen at a beach?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "completely different charm",
            "breathtaking (YT)",
            "shades of orange and red"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "For me, it would be the night view of the ocean. / I remember looking out at the sea at night and seeing the moonlight and colorful lights reflected on the water. The waves were gently moving, and the whole atmosphere was so peaceful.",
              "ko": "달빛과 화려한 불빛이 잔잔한 파도 위에 비치는 밤바다 풍경과 주황·붉은빛으로 물드는 노을이 가장 아름다워요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "During the day, beaches can be full of people and activities, but at night, they have a [completely different charm]. / I also love watching the sunset because the sky changes into beautiful [shades of orange and red].",
              "ko": "낮과는 완전히 다른 매력(different charm)이 있고, 어떤 화면보다도 압도적인 자연의 감동을 줍니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "I think these natural scenes are much more impressive than anything you can see on a screen. That's one of the reasons I enjoy visiting beaches so much.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q10",
          "qtype": "4·Q10 과거·현재 여행 비교",
          "question": "How was your beach experience in the past? How is it different now?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "without much planning",
            "back in the day (YT)",
            "look up (YT)",
            "organized traveler"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Actually, my beach trips have changed quite a bit over the years. / When I was a student, I usually went to the beach with my friends [without much planning]. We'd just decide to go, pack a few things, and head out.",
              "ko": "학생 시절엔 친구들과 별다른 계획 없이(without much planning) 즉흥적으로 떠나 수영하고 놀기만 했어요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "We mainly swam, hung out, and enjoyed ourselves. We didn't really care about visiting famous restaurants or tourist attractions nearby. / But these days, things are very different because I usually travel with my family. I plan things in advance, such as what to bring, where to eat, and which places to visit. I sometimes look up nearby markets, museums, and tourist attractions before the trip.",
              "ko": "지금은 가족 여행이라 준비물·맛집·주변 시장과 박물관까지 미리 조사하고(look up) 다양한 체험을 즐기는 체계적인 여행자가 됐습니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "We also enjoy more activities, like taking pictures, sightseeing, walking along the beach, and trying local food. I guess I've become a more [organized traveler] as I've gotten older.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q11",
          "qtype": "4·Q11 과거·현재 해변 변화",
          "question": "How are beaches today different from those in the past?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "tourist-friendly facilities",
            "noticeable change",
            "complete vacation experience"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I think beaches have become much more convenient and tourist-friendly than they used to be. / In the past, beaches were mainly places where people went swimming, sunbathing, or simply relaxing.",
              "ko": "예전엔 수영·일광욕 위주였지만, 요즘 해변은 호텔·카페·쇼핑·야외 공연과 계절 축제까지 갖춘 관광객 친화적(tourist-friendly) 공간으로 발전했어요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "But these days, many popular beaches have modern hotels, restaurants, cafés, and various recreational facilities nearby. For example, around Haeundae Beach, there are plenty of places where visitors can enjoy food, shopping, and entertainment. / Another [noticeable change] is that beaches offer more activities and events, such as outdoor performances and seasonal festivals.",
              "ko": "특히 가족 단위에게 수영 이상의 완성형 휴가 경험을 제공합니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "I think these changes have made beach trips more enjoyable, especially for families. Nowadays, visiting a beach is not just about swimming. It's more like enjoying a [complete vacation experience].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q12",
          "qtype": "4·Q12 한국 인기 해변",
          "question": "What kinds of beaches are popular among people in your country these days?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "lively atmosphere",
            "all in one place",
            "attract so many visitors"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I think beaches that offer beautiful scenery and convenient facilities are especially popular in Korea.",
              "ko": "한국에서는 해운대처럼 아름다운 바다 풍경과 호텔·카페·맛집 같은 편리한 시설을 한곳에서 모두 누릴 수 있는 해변이 가장 인기예요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "Haeundae Beach in Busan is a great example. It's famous for its beautiful ocean view, wide sandy beach, and [lively atmosphere]. Many people visit with their families or friends during summer vacation.",
              "ko": "휴식·미식·사진·다양한 체험을 한 번에 즐기려는 트렌드 때문이라고 생각합니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "Another reason people like these beaches is that there are plenty of hotels, cafés, and restaurants nearby. So, they can enjoy more than just swimming or sunbathing.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Personally, I think people today want a beach where they can relax, enjoy good food, take pictures, and have different experiences [all in one place]. That's probably why popular beach destinations [attract so many visitors].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q13",
          "qtype": "5·Q13 차키 분실 해결★",
          "question": "Have you ever had a problem at the beach? How did you solve it?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "retrace our steps",
            "about to give up",
            "It turned out (YT)",
            "I was so relieved",
            "stay calm"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Oh, yes! I once had a pretty stressful experience at Haeundae Beach. I actually lost my car keys there. / At first, I thought I had simply left them somewhere nearby, so my family and I started looking around the places we'd visited.",
              "ko": "해운대에서 자동차 키를 잃어버려 해변을 뒤지고 경찰·안전요원에게 도움까지 청하며 왔던 길을 되짚어 봤지만(retrace our steps) 찾지 못해 막막했어요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "We searched the beach area and even asked the police and lifeguards for help. We also tried to [retrace our steps], but we couldn't find the keys anywhere. / I was getting more and more worried because I had no idea how we were going to get home. I was [about to give up], but something unexpected happened.",
              "ko": "포기하려던 찰나(about to give up) 저녁에 낮에 갔던 해산물 식당에서 전화가 왔는데, 열쇠고리에 적어둔 제 번호를 보고 연락해 주신 거였죠!"
            },
            {
              "label": "감정 · AL 마무리",
              "en": "In the evening, a seafood restaurant we'd visited earlier called me. It [turned out] that I'd left my keys there, and luckily, I'd written my phone number on the keychain! / [I was so relieved]. I couldn't believe how lucky I was. That experience taught me to keep my important belongings in a safe place and, most importantly, to stay calm when something unexpected happens.",
              "ko": "정말 안도했고(so relieved), 귀중품 보관과 예상치 못한 상황에서 침착함을 유지하는 교훈을 얻었습니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q14",
          "qtype": "5·Q14 꿈의 해변 설계",
          "question": "If you could design your perfect beach, what would it look like?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "cozy cafés",
            "separate area",
            "there's nothing better than"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "That's an interesting question! If I could design my perfect beach, I'd make it clean, peaceful, and not too crowded.",
              "ko": "깨끗하고 너무 붐비지 않으며 고운 백사장과 맑은 바다, 아늑한 카페, 가족용 안전한 바비큐 구역과 놀이터, 수상 스포츠 구역이 분리된 해변을 만들고 싶어요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "First of all, I'd want soft white sand and clear blue water. I'd also add comfortable beach chairs and some [cozy cafés] where people could enjoy drinks and listen to relaxing music.",
              "ko": "무엇보다 파도 소리를 들으며 아름다운 노을을 감상할 수 있는 뷰만큼 좋은 건 없다(there's nothing better than)고 생각합니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "For families, I'd create a safe barbecue area and a playground for children. I'd also include a [separate area] for water activities like kayaking and swimming.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "But there's one thing I'd really want to have: a beautiful sunset view. I think [there's nothing better than] sitting by the ocean, watching the sunset, and enjoying the sound of the waves. That would be my perfect beach.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "beach-q15",
          "qtype": "5·Q15 휴식 효과 의견",
          "question": "Do you think going to the beach is a good way to relax? Why?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "calming effect",
            "forget about your daily stress",
            "just being there is enough"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Absolutely! I think going to the beach is one of the best ways to relax.",
              "ko": "파도 소리와 바닷바람, 바다 풍경 자체가 마음을 진정시키는 효과가 있어 일상 스트레스를 잊기에 최고예요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "First of all, the natural environment has a [calming effect] on people. The sound of the waves, the sea breeze, and the beautiful ocean view can help you [forget about your daily stress].",
              "ko": "활기차게 수영하거나 조용히 독서·산책하는 등 원하는 방식으로 즐길 수 있고, 복잡한 준비 없이 그곳에 있는 것만으로도 행복하고 상쾌해집니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "Another great thing is that you can enjoy the beach in different ways. If you're feeling energetic, you can go swimming or try some water activities. But if you just want to relax, you can sit on the sand, read a book, or simply enjoy the scenery.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Personally, I love taking a walk along the shore and listening to the waves. I think beaches are special because you don't need to do anything complicated to enjoy them. Sometimes, [just being there is enough] to make you feel happy and refreshed.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        }
      ],
      "version": "v2.0 ChatGPT+YT AL",
      "ih_script": "Oh, absolutely! I love going to the beach. My favorite beach is Haeundae Beach in Busan. In summer it is crowded and lively, with clear water and wide golden sand.",
      "al_chunks": [
        {
          "label": "도입 · 핵심 답변",
          "en": "Oh, absolutely! I love going to the beach. It's one of my favorite places to [unwind and clear my head].",
          "ko": "해변은 긴장을 풀고 머리를 식히기에(unwind and clear my head) 가장 좋아하는 곳이라 여름휴가 때 연 1회 정도 부산 해운대에 갑니다."
        },
        {
          "label": "구체적 상황 · 전개",
          "en": "I usually visit Haeundae Beach in Busan, which is probably one of the most famous beaches in Korea. I try to go there about once a year, usually during summer vacation.",
          "ko": "파도 소리와 시원한 바닷바람을 느끼며 바쁜 업무를 잠시 잊고 재충전하는 소박하지만 큰 즐거움이에요."
        },
        {
          "label": "디테일 · 감정 확장",
          "en": "What I love most is the sound of the waves and the [cool sea breeze]. Just looking at the ocean and breathing in the fresh air makes me feel relaxed.",
          "ko": ""
        },
        {
          "label": "AL 마무리 · 정리",
          "en": "You know, my work can be pretty demanding, so going to the beach gives me a chance to forget about my daily responsibilities for a while. It's a simple pleasure, but it really [helps me recharge].",
          "ko": ""
        }
      ],
      "key_expressions": [
        "unwind and clear my head",
        "wide stretch of golden sand",
        "take my time",
        "lit up the night sky",
        "retrace our steps",
        "about to give up",
        "I was so relieved",
        "It turned out (YT)",
        "there's nothing better than"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S046·S049 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        },
        {
          "date": "2026-12-26",
          "version": "v2.0 ChatGPT+YT AL",
          "note": "1순위 Merge 규칙 적용: ChatGPT 해변 15대 AL 질문(5 Categories) + 유튜브 AL 표현 결합 완료"
        }
      ],
      "source_priority": "🥇 Priority 1 · ChatGPT + YT AL",
      "strategy_sheet": {
        "core_stories": [
          {
            "title": "Story 1. 해운대 가족 바비큐 & 불꽃놀이★",
            "summary": "가족과 바비큐 중 밤하늘을 수놓은 불꽃놀이와 바다 수면 반사 · 해외 리조트 같은 감동",
            "apply_to": "Q7, Q8, Q9"
          },
          {
            "title": "Story 2. 학생 시절 즉흥 여행 vs 현재 가족 여행",
            "summary": "예전엔 친구들과 무계획 즉흥 방문 ➔ 지금은 맛집·시장·박물관까지 미리 계획하는 체계적 가족 여행",
            "apply_to": "Q10, Q11, Q12"
          },
          {
            "title": "Story 3. 해운대 자동차 키 분실 사건★",
            "summary": "분실 ➔ 경찰·안전요원 도움 요청·동선 되짚기 ➔ 포기 직전 해산물 식당 전화로 극적 해결 ➔ 침착함 교훈",
            "apply_to": "Q13"
          }
        ],
        "power_sentences": [
          {
            "en": "I was about to give up, but something unexpected happened.",
            "ko": "(극적 전환 필수 문장) 막 포기하려던 찰나 예상치 못한 일이 일어났어요."
          },
          {
            "en": "It's one of my favorite places to unwind and clear my head.",
            "ko": "긴장을 풀고 머리를 식히기에 가장 좋아하는 곳 중 하나예요."
          },
          {
            "en": "The beach has a wide stretch of golden sand and a cool sea breeze.",
            "ko": "넓게 펼쳐진 황금빛 모래사장과 시원한 바닷바람이 있어요."
          },
          {
            "en": "The fireworks lit up the night sky, and the reflection on the ocean looked absolutely magical.",
            "ko": "불꽃이 밤하늘을 밝혔고 바다에 비친 모습이 정말 마법 같았어요."
          },
          {
            "en": "We tried to retrace our steps, and when the restaurant called, I was so relieved.",
            "ko": "왔던 길을 되짚어 봤고, 식당에서 전화가 왔을 때 정말 안도했어요."
          },
          {
            "en": "There's nothing better than watching the sunset and listening to the waves.",
            "ko": "파도 소리를 들으며 노을을 보는 것만큼 좋은 건 없어요."
          }
        ],
        "applied_questions": [],
        "study_strategy": [
          "최우선 연습 2문항: Q7 불꽃놀이(장면·가족 반응·감정 묘사) + Q13 자동차 키 분실(문제 발생 ➔ 해결 시도 ➔ 극적 전환 ➔ 교훈).",
          "Q13의 'I was about to give up, but something unexpected happened.'는 돌발/문제해결 모든 주제에 쓰는 만능 전환 문장!"
        ]
      }
    },
    {
      "id": "survey-house-staycation",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "집 & 집에서 보내는 휴가 (Vacation at Home — 12대 AL 질문 · 4 Combos)",
      "korean_outline": "방 3개 아파트 & TV 없는 클래식 거실(우리만의 안식처) · 도보 5분 편의시설 · 무계획 집콕 휴가(늦잠/음악/홈바디) · 주말 로드 사이클링 & 가족 일상 · 19층 한밤중 화재 오경보 계단 대피 사건★★ · 가치관 변화.",
      "questions": [
        {
          "qid": "house-q1",
          "qtype": "C1·Q1 집 묘사★",
          "question": "Please describe your home.",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "three-bedroom apartment",
            "got rid of",
            "spend quality time (YT)",
            "our little sanctuary"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, I live in a [three-bedroom apartment] in a modern tech city near Seoul with my wife and our two sons.",
              "ko": "아내와 두 아들과 함께 수도권 IT 신도시의 방 3개짜리 아파트에 살고 있어요."
            },
            {
              "label": "상황 전개 · 디테일",
              "en": "One thing I really like about our apartment is that it feels [spacious and comfortable]. We have a cozy living room, which is probably my favorite part of the house. It has a big sofa, a bookshelf, and a nice audio system.",
              "ko": "넓고 편안한 거실에 큰 소파, 책장, 좋은 오디오 시스템이 있는 점이 가장 마음에 들어요."
            },
            {
              "label": "감정 · 차별화 포인트",
              "en": "Actually, I [got rid of] our TV a while ago because I wanted to [spend more quality time] with my family instead of just watching television. Now, we have more room for books and music.",
              "ko": "TV만 보는 대신 가족과 의미 있는 시간(spend quality time)을 보내려고 얼마 전 TV를 없애고 책과 음악 공간을 넓혔습니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Overall, our apartment is not just a place to sleep. It's [our little sanctuary] where we can relax, enjoy music, and spend time together as a family.",
              "ko": "우리 집은 단순한 잠자리가 아니라 쉬고 음악을 즐기며 가족이 함께하는 작은 안식처(little sanctuary)예요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용 · Speaking Point: 마지막 'our little sanctuary'로 단순 구조 묘사를 넘어 집의 개인적 의미를 표현!"
            }
          ]
        },
        {
          "qid": "house-q2",
          "qtype": "C1·Q2 최애 공간(거실)★",
          "question": "What is your favorite room in your home? Why do you like it?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "I'm really into",
            "relaxing atmosphere",
            "encourage my family to talk",
            "unwind after a long day"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "My favorite room is definitely the living room. It's where I spend most of my free time.",
              "ko": "가장 좋아하는 공간은 여가 시간을 대부분 보내는 거실이에요. 오디오 시스템과 클래식 음반 컬렉션이 있어 특별합니다."
            },
            {
              "label": "상황 전개 · 디테일",
              "en": "What makes it special is our audio system and my collection of classical music albums. [I'm really into] classical music, so I love sitting on the sofa, putting on a good recording, and just enjoying the music.",
              "ko": "예전엔 TV가 있었지만 편안한 분위기를 만들고 가족 간 대화를 늘리려고 과감히 없앴어요."
            },
            {
              "label": "감정 · 차별화 포인트",
              "en": "Actually, we used to have a TV in the living room, but I decided to remove it. I wanted to create a more [relaxing atmosphere] and [encourage my family to talk] to each other more.",
              "ko": "책장과 오디오 덕분에 훨씬 평화롭고 개인적인 공간이 되어 긴 하루 후 긴장을 푸는(unwind) 최고의 장소입니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "So, instead of a TV, we have a bookshelf and an audio system. I think it was a great decision because our living room has become a much more personal and peaceful space. It's definitely my favorite place to [unwind after a long day].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용 · Speaking Point: TV를 없앤 이유 ➔ 그 결과 바뀐 가족 분위기를 연결하는 차별화 스토리!"
            }
          ]
        },
        {
          "qid": "house-q3",
          "qtype": "C1·Q3 동네 장점",
          "question": "What do you like most about the neighborhood where you live?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "well known for",
            "get some fresh air",
            "Another great thing is",
            "get almost everything I need"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I would say the best thing about my neighborhood is its convenience.",
              "ko": "우리 동네의 최고 장점은 편리함이에요. IT 기업과 스타트업이 모여 활기차면서도 쉴 공간이 충분한 동네입니다."
            },
            {
              "label": "상황 전개 · 디테일",
              "en": "I live in a modern tech city near Seoul, which is [well known for] its IT companies and startups. It's a pretty lively area, but at the same time, it has plenty of places where I can relax.",
              "ko": "근처에 백화점·대형마트·영화관·맛집·카페와 산책할 공원이 모두 있어요."
            },
            {
              "label": "감정 · 차별화 포인트",
              "en": "For example, there's a department store, a large supermarket, a movie theater, and lots of restaurants and cafés nearby. There's also a park where I can take a walk or [get some fresh air].",
              "ko": "게다가 지하철역과 통근 셔틀 정류장이 도보 5분 거리라 멀리 나가지 않고도 필요한 거의 모든 것을 해결할 수 있습니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "[Another great thing is] transportation. The subway station and my company shuttle bus stop are only about a five-minute walk from my apartment. So, I don't have to travel far to [get almost everything I need]. That's probably why I enjoy living here so much.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용 · Speaking Point: 동네 특징 ➔ 생활 편의시설 ➔ 'Another great thing is...'로 교통 장점 자연스럽게 확장!"
            }
          ]
        },
        {
          "qid": "house-q4",
          "qtype": "C2·Q4 집콕 휴가 활동★",
          "question": "What do you usually do when you spend your vacation at home?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "fixed schedule",
            "sleep in (YT)",
            "kick back (YT)",
            "recharging my batteries"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Honestly, I don't have a very [fixed schedule] when I spend my vacation at home. That's actually the best part of it.",
              "ko": "집에서 보내는 휴가의 최고 장점은 정해진 일정이 없다는 거예요(don't have a fixed schedule)."
            },
            {
              "label": "상황 전개 · 디테일",
              "en": "First of all, I love [sleeping in] and [taking my time] in the morning. I don't have to rush anywhere or worry about work.",
              "ko": "아침에 늦잠을 자고(sleeping in) 서두르지 않으며, 낮에는 클래식 음악·독서·소파에서 편히 쉬기(kick back)나 가족과 동네 산책·카페를 즐깁니다."
            },
            {
              "label": "감정 · 차별화 포인트",
              "en": "During the day, I usually listen to classical music, read books, or just [kick back] on the sofa. Sometimes, I spend time with my wife and kids, and we might go for a walk or visit a nearby café.",
              "ko": "특별한 이벤트가 아니라 속도를 늦추고 소박한 일상 속에서 에너지를 재충전(recharging my batteries)하는 시간이에요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I also enjoy having some time to myself because my everyday life is pretty busy. For me, a vacation at home isn't about doing something special. It's about slowing down, enjoying simple things, and [recharging my batteries].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용 · Speaking Point: 첫 문장(무계획) + 마지막 문장(recharging my batteries)으로 집콕 휴가의 본질 전달!"
            }
          ]
        },
        {
          "qid": "house-q5",
          "qtype": "C2·Q5 집콕 선호 이유★",
          "question": "Why do you prefer staying at home rather than traveling during your vacation?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "Don't get me wrong",
            "follow a tight schedule",
            "more of a homebody",
            "peace of mind",
            "sleep in (YT)"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, I think it's mainly because both my wife and I have pretty busy work schedules. During the week, we have so many things to take care of, both at work and at home. So, when vacation comes around, the last thing I want is another busy schedule.",
              "ko": "부부 모두 평일 업무와 집안일이 너무 바빠서, 휴가 때만큼은 또 다른 빡빡한 일정을 피하고 싶어요."
            },
            {
              "label": "상황 전개 · 디테일",
              "en": "[Don't get me wrong]. I enjoy traveling, but sometimes planning a trip, packing, driving, and following a tight schedule can be exhausting.",
              "ko": "오해하지 마세요(Don't get me wrong), 여행도 좋아하지만 계획·짐 싸기·운전·빡빡한 일정이 때론 지치거든요."
            },
            {
              "label": "감정 · 차별화 포인트",
              "en": "On the other hand, when I stay home, I can [sleep in], listen to my favorite music, and [spend quality time] with my family without any pressure.",
              "ko": "반면 집에 있으면 아무 부담 없이 늦잠·음악·가족 시간을 즐길 수 있어, 나이가 들며 홈바디(homebody)가 되어 화려한 곳보다 마음의 평온(peace of mind)을 더 중시하게 됐습니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I guess I've become [more of a homebody] as I've gotten older. These days, I value [peace of mind] and genuine relaxation more than going somewhere fancy.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용 · Speaking Point: 'Don't get me wrong. I enjoy traveling, but...'으로 균형 잡힌 AL 논리 전개!"
            }
          ]
        },
        {
          "qid": "house-q6",
          "qtype": "C2·Q6 이상적인 집콕 휴가",
          "question": "Describe your ideal vacation at home.",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "without an alarm clock",
            "space to myself",
            "find a good balance",
            "incredibly relaxing (YT)"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "My ideal vacation at home would be one with absolutely no pressure and no strict schedule.",
              "ko": "전혀 부담이나 빡빡한 일정 없이 알람 없이 자연스럽게 깨어나 커피 한 잔과 클래식 음악으로 시작하는 휴가가 이상적이에요."
            },
            {
              "label": "상황 전개 · 디테일",
              "en": "I'd love to wake up naturally [without an alarm clock], have a nice cup of coffee, and enjoy some classical music in the living room.",
              "ko": "독서와 휴식, 가족과 공원 산책·맛있는 식사를 즐기면서도 나만의 시간과 공간(space to myself)도 꼭 챙기고 싶습니다."
            },
            {
              "label": "감정 · 차별화 포인트",
              "en": "I would spend part of the day reading a book or simply relaxing on the sofa. I also want to have enough time to do things with my family, like going for a walk in the park or having a nice meal together.",
              "ko": "결국 완벽한 집콕 휴가는 가족 시간과 개인 시간의 좋은 균형을 찾는 거예요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "But I think having some personal time is just as important. Even though I love spending time with my family, I sometimes need a little [space to myself]. At the end of the day, my perfect vacation is all about finding a [good balance] between family time and personal time.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용 · Speaking Point: 'Even though I love spending time with my family...'로 가족 시간과 개인 시간의 균형 강조!"
            }
          ]
        },
        {
          "qid": "house-q7",
          "qtype": "C3·Q7 주말 보내는 법",
          "question": "How do you usually spend your weekends at home?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "a mix of A and B",
            "road cycling",
            "clear my head",
            "take it easy"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "My weekends are usually a mix of relaxing at home and doing some activities outside.",
              "ko": "주말엔 집에서 쉬는 것과 야외 활동을 섞어 보내요. 토요일 아침엔 아이들과 단지 헬스장에서 운동하거나 공원을 걷고, 친구들과 로드 사이클링으로 머리를 식힙니다(clear my head)."
            },
            {
              "label": "상황 전개 · 디테일",
              "en": "On Saturday mornings, I sometimes work out at the gym in my apartment complex with my kids. If the weather is nice, we also enjoy taking a walk in a nearby park. I also enjoy cycling with my friends. I'm quite into [road cycling], so it's a great way to stay active and [clear my head].",
              "ko": "일요일엔 좀 더 느긋하게 도서관에 가거나 가족 식사·음악 감상을 해요."
            },
            {
              "label": "감정 · 차별화 포인트",
              "en": "On Sundays, I usually prefer a slower pace. I might visit a library with my family, have a nice meal together, or just spend time at home listening to music.",
              "ko": "바쁜 한 주를 보낸 뒤엔 너무 많은 계획 없이 여유롭게(take it easy) 쉬는 게 좋습니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I don't really like having too many plans on weekends. After a busy week, I just want to [take it easy] and enjoy my free time.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용 · Speaking Point: 실제 취미(로드 사이클링) + clear my head로 신체 활동과 정신 재충전을 연결!"
            }
          ]
        },
        {
          "qid": "house-q8",
          "qtype": "C3·Q8 가족과 집에서 하는 일",
          "question": "What do you usually do with your family at home?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "quite a bit of patience",
            "be distracted by",
            "stay connected as a family",
            "spend quality time (YT)"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, our family has a pretty simple but enjoyable routine at home.",
              "ko": "우리 가족은 소박하지만 즐거운 집 루틴이 있어요. 가끔 인내심이 필요하지만(takes quite a bit of patience) 아이들 수학 공부를 도와주는 시간을 즐깁니다."
            },
            {
              "label": "상황 전개 · 디테일",
              "en": "One thing I often do is help my kids with their math studies. Sometimes it takes [quite a bit of patience], but I actually enjoy spending that time with them.",
              "ko": "거실에 TV가 없어 휴대폰이나 TV에 방해받지 않고 서로의 일상을 나누기 쉬워요."
            },
            {
              "label": "감정 · 차별화 포인트",
              "en": "We also try to spend time together without being [distracted by] our phones or television. As I mentioned, we don't have a TV in our living room anymore, so it's easier for us to talk and share what's going on in our lives. On weekends, we sometimes work out together or visit a nearby library.",
              "ko": "특별해 보이지 않을지 몰라도 이런 소소한 순간들이 가족의 유대감을 지켜준다고 생각합니다(stay connected)."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I think these little everyday moments are really important. They may not seem like anything special, but they help us [stay connected as a family].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용 · Speaking Point: 'They may not seem like anything special, but...'로 평범한 일상에 AL급 의미 부여!"
            }
          ]
        },
        {
          "qid": "house-q9",
          "qtype": "C3·Q9 집에서 스트레스 해소",
          "question": "What do you do to relax and relieve stress at home?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "relieve stress",
            "particularly fond of",
            "more than just a hobby",
            "clear my mind"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "For me, listening to classical music is probably the best way to [relieve stress].",
              "ko": "저에게 최고의 스트레스 해소법은 퇴근 후 소파에 앉아 오디오로 클래식 음악을 듣는 거예요."
            },
            {
              "label": "상황 전개 · 디테일",
              "en": "After a long day at work, I usually sit on my sofa, turn on my audio system, and listen to a piece of music that I really enjoy.",
              "ko": "잠시 속도를 늦추고 일을 잊게 해주고, 여유가 있을 땐 독서나 영어 공부도 즐깁니다."
            },
            {
              "label": "감정 · 차별화 포인트",
              "en": "I'm [particularly fond of] classical music because it helps me slow down and forget about work for a while. Sometimes, I listen to a whole album without doing anything else. I just focus on the music and enjoy the moment. I also like reading books or studying English when I have some extra time.",
              "ko": "음악은 단순한 취미 그 이상(more than just a hobby)으로 머리를 비우고 에너지를 되찾는 최고의 방법이에요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I guess everyone has their own way of dealing with stress, but for me, music is [more than just a hobby]. It's a great way to [clear my mind] and get my energy back.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용 · Speaking Point: 음악 취미와 감정을 연결하고 'more than just a hobby'로 힘 있게 마무리!"
            }
          ]
        },
        {
          "qid": "house-q10",
          "qtype": "C4·Q10 기억 경험(19층 화재경보)★★",
          "question": "Tell me about a memorable experience you had at home.",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "fire alarm went off",
            "evacuate the building",
            "pretty startled",
            "it turned out that (YT)",
            "false alarm"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "One experience I will never forget happened in the middle of the night when my family and I were living in an apartment on the 19th floor.",
              "ko": "19층 아파트에 살던 시절 한밤중에 갑자기 화재 경보가 울려(fire alarm went off) 건물 대피 방송이 나왔던 기억을 절대 잊을 수 없어요."
            },
            {
              "label": "상황 전개 · 디테일",
              "en": "Suddenly, the [fire alarm went off], and we heard an announcement telling everyone to [evacuate the building].",
              "ko": "너무 놀랐지만(pretty startled) 서둘러 가족을 챙겨 엘리베이터 대신 계단으로 내려갔습니다."
            },
            {
              "label": "감정 · 차별화 포인트",
              "en": "To be honest, I was [pretty startled] because it was completely unexpected. I quickly got my family together, and we went down the stairs instead of taking the elevator.",
              "ko": "알고 보니(It turned out that) 건물 시스템 오작동으로 인한 오경보(false alarm)였지만, 비상구 확인과 위기 시 침착함의 중요성을 배운 값진 경험이었어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "It [turned out that] the alarm had been triggered by a malfunction in the building's system. So, fortunately, there was no actual fire. Even though it was a [false alarm], the experience was quite stressful. But it taught us an important lesson about emergency exits and how to stay calm in an unexpected situation.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용 · Speaking Point: 상황(19층) ➔ 사건(화재경보) ➔ 행동(계단 대피) ➔ 결과·교훈(오경보·침착함) 4단 공식!"
            }
          ]
        },
        {
          "qid": "house-q11",
          "qtype": "C4·Q11 집 돌발 문제 해결★",
          "question": "Have you ever experienced an unexpected problem at home? What happened?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "all of a sudden",
            "follow the instructions",
            "malfunction",
            "safety procedures",
            "be prepared"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Yes, I have. Actually, I remember one incident that happened late at night in our apartment building.",
              "ko": "늦은 밤 갑자기(All of a sudden) 아파트 화재 경보가 울려 즉시 대피하라는 방송이 나온 돌발 상황이 있었어요."
            },
            {
              "label": "상황 전개 · 디테일",
              "en": "[All of a sudden], the fire alarm started ringing, and an announcement told residents to leave the building immediately. My family was obviously worried, but we tried to stay calm and [follow the instructions]. We left our apartment and used the stairs to get outside safely.",
              "ko": "가족 모두 걱정했지만 침착하게 안내에 따라 계단으로 안전하게 대피했고, 나중에 시스템 오작동(malfunctioned)으로 밝혀졌습니다."
            },
            {
              "label": "감정 · 차별화 포인트",
              "en": "Later, we found out that it wasn't a real emergency. The building's fire alarm system had malfunctioned. It was definitely an unexpected and stressful experience, especially because it happened in the middle of the night.",
              "ko": "그 일 이후 비상구와 안전 절차(safety procedures)에 더 신경 쓰게 되었고, 당황하기보다 미리 대비하는 게 훨씬 낫다고 느꼈어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Since then, I've paid more attention to emergency exits and [safety procedures]. I think it's always better to [be prepared] than to panic when something unexpected happens.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용 · Speaking Point: Q10과 같은 사건이지만 '돌발 문제에 침착하게 대응한 과정'에 초점을 맞춘 변형 전략!"
            }
          ]
        },
        {
          "qid": "house-q12",
          "qtype": "C4·Q12 주거 라이프스타일 변화★",
          "question": "How has your lifestyle at home changed over the years?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "getting rid of the TV",
            "priorities have changed",
            "personal growth",
            "I used to..., but now..."
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "My lifestyle at home has changed quite a bit over the years, especially after I got married and had kids.",
              "ko": "결혼하고 아이를 낳은 뒤 집에서의 생활 방식이 많이 바뀌었어요. 어릴 땐 그저 TV를 보며 쉬기만 했습니다."
            },
            {
              "label": "상황 전개 · 디테일",
              "en": "When I was younger, I didn't really think much about how I used my free time at home. I just wanted to relax and watch TV.",
              "ko": "하지만 지금은 거실 TV를 없애고 책장과 오디오를 두어 클래식·독서·가족 대화에 더 많은 시간을 써요."
            },
            {
              "label": "감정 · 차별화 포인트",
              "en": "But these days, I try to spend more meaningful time with my family. One interesting change we made was [getting rid of the TV] in our living room. Instead, we put in a bookshelf and an audio system. Now, I spend more time listening to classical music, reading, and talking with my family.",
              "ko": "나이가 들면서 우선순위가 바뀌어(priorities have changed) 단순 오락보다 가족 시간·개인 성장·평화로운 가정을 훨씬 더 소중히 여기게 됐습니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I think my [priorities have changed] as I've gotten older. I used to focus more on entertainment, but now I value family time, [personal growth], and a peaceful home environment much more.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용 · Speaking Point: 단순 집 구조 변화가 아닌 삶의 가치관 변화('I used to..., but now...')로 AL 격상!"
            }
          ]
        }
      ],
      "version": "v2.0 ChatGPT+YT AL",
      "ih_script": "I live with my family in a 3-bedroom apartment. Today's apartments have a gym, small library, convenience store, and academies right inside, and there is a department store and movie theater nearby.",
      "al_chunks": [
        {
          "label": "도입 · 핵심 답변",
          "en": "Well, I live in a [three-bedroom apartment] in a modern tech city near Seoul with my wife and our two sons.",
          "ko": "아내와 두 아들과 함께 수도권 IT 신도시의 방 3개짜리 아파트에 살고 있어요."
        },
        {
          "label": "상황 전개 · 디테일",
          "en": "One thing I really like about our apartment is that it feels [spacious and comfortable]. We have a cozy living room, which is probably my favorite part of the house. It has a big sofa, a bookshelf, and a nice audio system.",
          "ko": "넓고 편안한 거실에 큰 소파, 책장, 좋은 오디오 시스템이 있는 점이 가장 마음에 들어요."
        },
        {
          "label": "감정 · 차별화 포인트",
          "en": "Actually, I [got rid of] our TV a while ago because I wanted to [spend more quality time] with my family instead of just watching television. Now, we have more room for books and music.",
          "ko": "TV만 보는 대신 가족과 의미 있는 시간(spend quality time)을 보내려고 얼마 전 TV를 없애고 책과 음악 공간을 넓혔습니다."
        },
        {
          "label": "AL 마무리 · 정리",
          "en": "Overall, our apartment is not just a place to sleep. It's [our little sanctuary] where we can relax, enjoy music, and spend time together as a family.",
          "ko": "우리 집은 단순한 잠자리가 아니라 쉬고 음악을 즐기며 가족이 함께하는 작은 안식처(little sanctuary)예요."
        }
      ],
      "key_expressions": [
        "our little sanctuary",
        "get rid of the TV",
        "homebody",
        "Don't get me wrong",
        "sleep in (YT)",
        "kick back (YT)",
        "peace of mind",
        "fire alarm went off",
        "false alarm",
        "it turned out that (YT)",
        "priorities have changed"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S065·S066·S134 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        },
        {
          "date": "2026-12-27",
          "version": "v2.0 ChatGPT+YT AL",
          "note": "1순위 Merge 규칙 적용: ChatGPT 집에서 보내는 휴가 12대 AL 질문(4 Combos + 19층 화재 오경보★★ + 전략 치트시트) 결합 완료"
        }
      ],
      "source_priority": "🥇 Priority 1 · ChatGPT + YT AL",
      "strategy_sheet": {
        "core_stories": [
          {
            "title": "Combo 1. TV 없는 거실 & 우리만의 안식처",
            "summary": "방 3개 아파트 · 거실 TV 제거 ➔ 책장+오디오+클래식 음반 배치 · 도보 5분 교통/편의시설",
            "apply_to": "Q1, Q2, Q3, Q12"
          },
          {
            "title": "Combo 2. 무계획 집콕 휴가 & 홈바디",
            "summary": "맞벌이 바쁜 평일 ➔ 휴가엔 알람 없이 늦잠·클래식·독서·가족 산책 · 가족 시간 vs 개인 시간 균형",
            "apply_to": "Q4, Q5, Q6"
          },
          {
            "title": "Combo 3. 가족 일상 & 로드 사이클링",
            "summary": "토요일 단지 헬스장·로드 사이클링 · 아이들 수학 공부 지도 · TV 없이 대화하는 소소한 일상",
            "apply_to": "Q7, Q8, Q9"
          },
          {
            "title": "Combo 4. 19층 한밤중 화재 오경보 대피★★",
            "summary": "19층 한밤중 화재 경보 ➔ 계단 대피 ➔ 시스템 오작동 오경보 판명 ➔ 비상구·침착함 교훈",
            "apply_to": "Q10, Q11"
          }
        ],
        "power_sentences": [
          {
            "en": "I'm such a homebody.",
            "ko": "나는 집에 있는 걸 정말 좋아해. (Q4, Q5)"
          },
          {
            "en": "I don't have a fixed schedule.",
            "ko": "정해진 일정이 없다. (Q4, Q6)"
          },
          {
            "en": "Don't get me wrong. I enjoy traveling, but following a tight schedule can be exhausting.",
            "ko": "오해하지 마, 여행도 좋아하지만 빡빡한 일정은 지칠 수 있어. (Q5)"
          },
          {
            "en": "I love sleeping in, kicking back on the sofa, and recharging my batteries.",
            "ko": "늦잠 자고 소파에 편히 쉬며 에너지를 재충전하는 걸 좋아해. (Q4, Q6)"
          },
          {
            "en": "It's our little sanctuary where we can unwind after a long day.",
            "ko": "긴 하루 후 긴장을 풀 수 있는 우리만의 작은 안식처야. (Q1, Q2)"
          },
          {
            "en": "They may not seem like anything special, but they help us stay connected as a family.",
            "ko": "특별해 보이지 않지만 가족의 유대감을 유지해 주는 소중한 순간들이야. (Q8)"
          },
          {
            "en": "Suddenly, the fire alarm went off, and we had to evacuate the building.",
            "ko": "갑자기 화재 경보가 울려 건물에서 대피해야 했어. (Q10, Q11)"
          },
          {
            "en": "It turned out that it was a false alarm, but it taught us how to stay calm.",
            "ko": "알고 보니 오경보였지만 침착함을 유지하는 교훈을 얻었어. (Q10, Q11)"
          },
          {
            "en": "As I've gotten older, I value peace of mind more than going somewhere fancy.",
            "ko": "나이가 들면서 화려한 곳에 가는 것보다 마음의 평온을 더 중시하게 됐어. (Q5, Q12)"
          },
          {
            "en": "I used to focus on entertainment, but now I value family time and personal growth.",
            "ko": "예전엔 오락에 집중했지만 지금은 가족 시간과 개인 성장을 더 소중히 여겨. (Q12)"
          }
        ],
        "applied_questions": [
          {
            "q": "주거 환경 변화 / 가족과 보내는 시간 / 집안 돌발 사고",
            "angle": "Q12(TV 제거·가치관 변화) · Q8(가족 대화·수학 지도) · Q10~11(19층 화재 오경보) 재활용!"
          }
        ],
        "study_strategy": [
          "4단계 연습 전략: ① 12개 스토리 이해 ➔ ② 핵심 단어 4~5개만 보고 말하기(키워드/Blind 모드) ➔ ③ 질문 변형 응용 ➔ ④ 돌발 질문은 [상황 ➔ 행동 ➔ 결과 ➔ 느낌] 4단 공식 적용.",
          "핵심 최우선 암기(★): Q1(우리만의 안식처), Q2(TV 제거 거실), Q4~5(무계획 홈바디 + Don't get me wrong), Q10~11(19층 화재 오경보 4단 공식), Q12(I used to..., but now...)."
        ]
      }
    },
    {
      "id": "survey-music",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "음악감상 (Music — 20대 AL 질문 · 7 Combos)",
      "korean_outline": "바흐 골드베르크 변주곡 선물 계기 · 베토벤(5번/황제)/바흐/말러/브루크너 · 평일 퇴근 후 1~2시간/주말 온종일 · 거실 TV 제거 + JBL 4312G + CD/LP 컬렉션 · 가족 공유 & 친구와 위스키+클래식 저녁.",
      "questions": [
        {
          "qid": "music-q1",
          "qtype": "C1·Q1 취향·장르★",
          "question": "What kind of music do you usually listen to? What is your favorite genre?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "I'm really into",
            "more than just a hobby",
            "never get tired of",
            "when it comes to",
            "suit my mood (YT)",
            "genuinely appreciate"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, I'm really into classical music. Actually, it's [more than just a hobby] for me. It's become a big part of my daily life. / I especially enjoy listening to composers like Bach, Beethoven, Mahler, and Bruckner. Each composer has a very different style, so I [never get tired of] exploring their music.",
              "ko": "클래식 음악에 푹 빠져 있고, 단순한 취미를 넘어 일상의 큰 부분을 차지해요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "For example, I love Bach's beautiful and well-organized melodies. On the other hand, I enjoy Beethoven's powerful and dramatic compositions. And [when it comes to] Mahler, his symphonies are incredibly emotional and grand. / I think what I love most about classical music is that it can completely suit my mood and change how I feel. Sometimes it helps me relax after a stressful day, and other times it gives me energy.",
              "ko": "바흐·베토벤·말러·브루크너처럼 각기 다른 스타일의 작곡가를 탐구해도 질리지 않아요."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "So, I'd say classical music is not just something I listen to. It's something I [genuinely enjoy] and appreciate.",
              "ko": "바흐의 정교한 멜로디, 베토벤의 강렬함, 말러의 웅장하고 감정적인 교향곡이 기분에 딱 맞게(suit my mood) 분위기를 바꿔줘서 진심으로 좋아합니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q2",
          "qtype": "C1·Q2 시간·장소",
          "question": "When and where do you usually listen to music?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "hectic (YT)",
            "let the music fill the room",
            "set up a listening space",
            "focus on the music",
            "unwind"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I usually listen to music in my living room, especially after work. / You know, my weekdays can be pretty [hectic] because I have a lot of responsibilities at work. So, when I get home, I like to sit comfortably on my sofa, put on a classical album, and just [let the music fill the room].",
              "ko": "주로 퇴근 후 거실에서 음악을 들어요. 평일 업무가 정신없이 바빠서(hectic) 집에 오면 소파에 앉아 클래식 음반을 틀어 방 안을 음악으로 채웁니다."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "I usually listen to music for about one or two hours on weekdays. But on weekends, I can spend much more time enjoying it. / Actually, I've set up a small listening space in my living room. I have a nice audio system, a pair of JBL speakers, and a bookshelf where I display my classical music albums.",
              "ko": "평일엔 1~2시간, 주말엔 훨씬 오래 즐겨요. 거실에 JBL 스피커와 오디오 시스템, 클래식 음반 진열 책장으로 감상 공간을 마련해 두었어요."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "I don't always do something special while listening. Sometimes I just close my eyes and [focus on the music]. Other times, I read a book or simply enjoy a quiet moment. / It's probably my favorite way to [unwind] after a long day.",
              "ko": "눈을 감고 집중하거나 책을 읽으며 긴 하루의 긴장을 푸는(unwind) 최고의 방법입니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q3",
          "qtype": "C1·Q3 감상 시간",
          "question": "How much time do you spend listening to music?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "daily routine",
            "completely different story",
            "from beginning to end",
            "recharge my batteries",
            "feel fully recharged (YT)"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I listen to music quite a lot, actually. / On weekdays, I usually spend around one or two hours listening to classical music after work. It's almost like a [daily routine] for me.",
              "ko": "평일 퇴근 후 1~2시간은 거의 매일 루틴처럼 클래식을 듣고, 주말엔 훨씬 여유로워서 하루 종일 몇 시간씩 즐깁니다."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "But on weekends, it's a [completely different story]. I have much more free time, so I can listen to music for several hours throughout the day. / Sometimes I play an entire symphony [from beginning to end]. I really enjoy following how the music develops, from a quiet opening to a powerful and emotional ending.",
              "ko": "가끔은 교향곡 전 악장을 처음부터 끝까지 감상하며 고요한 도입부에서 강렬한 피날레로 전개되는 흐름을 따라가요."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "I think listening to a full piece is a very different experience from just playing random songs. / For me, it's a great way to slow down, forget about work for a while, and [recharge my batteries].",
              "ko": "잠시 속도를 늦추고 업무를 잊은 채 에너지를 재충전(recharge my batteries)하는 최고의 방법이에요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q4",
          "qtype": "C2·Q4 빠진 계기★",
          "question": "How did you become interested in music?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "give it a try",
            "open the door to a whole new world",
            "looking back (YT)",
            "musical taste"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, I didn't grow up as a serious classical music fan. / Actually, my interest in classical music started when I received a recording of Bach's Goldberg Variations as a gift.",
              "ko": "어릴 때부터 클래식 팬은 아니었는데, 바흐의 골드베르크 변주곡 음반을 선물받으면서 관심이 시작됐어요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "At first, I didn't really know much about the piece or the composer. But I decided to [give it a try], and surprisingly, I found the music very fascinating. / The more I listened to it, the more I started noticing the details in the melodies and the way the music was structured.",
              "ko": "처음엔 잘 몰랐지만 한번 들어보니(give it a try) 들을수록 멜로디 디테일과 구조가 매혹적이었죠."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "That experience opened the door to a whole new world for me. / After that, I started exploring other composers, especially Beethoven, Mahler, and Bruckner.",
              "ko": "그 경험이 완전히 새로운 세계로 가는 문을 열어주었고, 베토벤·말러·브루크너로 확장됐어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Now, classical music has become such an important part of my life. [Looking back], it's amazing how one simple gift completely changed my [musical taste].",
              "ko": "돌이켜 보면(looking back) 작은 선물 하나가 제 음악 취향을 완전히 바꾼 게 참 놀라워요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q5",
          "qtype": "C2·Q5 취향 변화",
          "question": "Has your taste in music changed over time?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "changed quite a bit",
            "tend to prefer (YT)",
            "large-scale orchestral works",
            "pay attention to every detail"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Definitely! My musical taste has [changed quite a bit] over the years. / When I was younger, I didn't pay much attention to classical music. I mostly listened to popular music because that's what people around me were listening to.",
              "ko": "예전엔 주변 사람들처럼 대중음악을 주로 들었지만, 바흐 골드베르크 변주곡을 계기로 클래식에 깊이 빠졌습니다."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "But after I got interested in Bach's Goldberg Variations, I gradually started exploring more classical music. / These days, I tend to prefer [large-scale orchestral works], especially symphonies by Beethoven, Mahler, and Bruckner.",
              "ko": "요즘은 베토벤·말러·브루크너의 대규모 관현악 교향곡을 선호하고, 배경음악이 아닌 앉아서 디테일에 집중해 듣는 습관으로 바뀌었어요."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "I think my listening habits have also changed. I used to listen to music casually in the background, but now I really enjoy sitting down and paying attention to every detail. / It's interesting how your taste can change as you get older. I guess I have become more patient and curious about music over time.",
              "ko": "나이가 들며 음악에 더 인내심과 호기심이 생긴 것 같아 흥미로워요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q6",
          "qtype": "C3·Q6 작곡가★",
          "question": "Who is your favorite composer? Why do you like him?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "grabs your attention right away",
            "What makes him special (YT)",
            "wide range of emotions",
            "held a special place in my heart"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "That's a tough question because I have several favorite composers. But if I had to choose one, I'd probably say Beethoven. / What I love about his music is its incredible power and emotional depth.",
              "ko": "좋아하는 작곡가가 많지만 한 명을 꼽자면 강렬한 힘과 감정적 깊이를 지닌 베토벤이에요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "His Fifth Symphony is one of my all-time favorites. The opening is so dramatic and powerful that it [grabs your attention right away]. / I also love his Piano Concerto No. 5, which is often called the Emperor Concerto. It's grand, elegant, and full of energy.",
              "ko": "교향곡 5번의 도입부는 단번에 귀를 사로잡고, 피아노 협주곡 5번 '황제'는 웅장하고 우아하며 에너지가 넘칩니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "What makes Beethoven special to me is that his music feels very human. You can hear a [wide range of emotions], from struggle and frustration to hope and triumph. / Whenever I listen to his music, I feel inspired and energized.",
              "ko": "고뇌와 좌절에서 희망과 승리로 이어지는 인간적인 감정이 담겨 있어 들을 때마다 영감을 받아요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "That's why Beethoven has always [held a special place in my heart].",
              "ko": "그래서 베토벤은 제 마음속에 늘 특별한 자리를 차지하고 있습니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q7",
          "qtype": "C3·Q7 좋아하는 곡",
          "question": "Tell me about a piece of music that you particularly enjoy.",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "most recognizable musical themes",
            "intense and dramatic (YT)",
            "never get tired of",
            "without using any words"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "One piece I really enjoy is Beethoven's Fifth Symphony. / I'm sure many people recognize its famous opening. It's one of the [most recognizable musical themes] in the world.",
              "ko": "특히 좋아하는 곡은 베토벤 교향곡 5번이에요. 전 세계가 아는 짧은 도입부 모티브에서 교향곡 전체가 전개되는 방식이 매혹적입니다."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "But what I find fascinating is the way the entire symphony develops from that short opening idea. / The music goes through so many different moods. Some parts are intense and dramatic, while others are much softer and more hopeful.",
              "ko": "격렬하고 극적인 부분과 부드럽고 희망찬 분위기가 교차하고, 마지막 악장은 승리와 전율을 줘요."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "And the final movement is especially powerful. It gives me a strong feeling of victory and excitement. / I [never get tired of] listening to this piece because I notice something new every time.",
              "ko": "들을 때마다 새로운 디테일이 들려 질리지 않으며, 말 없이도 강렬한 이야기를 들려주는 완벽한 작품입니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "For me, it's a perfect example of how classical music can tell a powerful story [without using any words].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q8",
          "qtype": "C3·Q8 음반 수집",
          "question": "Do you have a favorite recording or album?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "There's something special about",
            "pay close attention to (YT)",
            "comparing different interpretations",
            "over and over again"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Yes, I do. Actually, I'm quite interested in classical music recordings, not just the music itself. / I enjoy collecting both CDs and LPs. [There's something special about] owning a physical album, looking at the cover, reading the notes, and carefully choosing what to listen to.",
              "ko": "음악 자체뿐 아니라 CD와 LP 음반을 수집하는 것도 좋아해요. 커버를 보고 해설지를 읽으며 들을 음반을 고르는 특별함이 있죠."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "I also pay attention to the conductor, the orchestra, and the recording quality because different performances can give you completely different impressions of the same piece. / For example, when I listen to a symphony, I enjoy [comparing different interpretations]. Some conductors emphasize the dramatic side, while others bring out the softer and more emotional parts.",
              "ko": "같은 곡이라도 지휘자·오케스트라·녹음 품질에 따라 완전히 다른 인상을 주기 때문에 다양한 해석을 비교하며 듣습니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "I think that's one of the most exciting things about classical music. / You can listen to the same composition [over and over again] and still discover something new.",
              "ko": "같은 곡을 반복해서 들어도 늘 새로운 점을 발견할 수 있다는 게 클래식의 가장 큰 매력이에요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q9",
          "qtype": "C4·Q9 감상 공간★",
          "question": "Describe the place where you usually listen to music.",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "removing the TV",
            "spend quality time (YT)",
            "my own little sanctuary",
            "can't think of a better place"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "My favorite place to listen to music is definitely my living room. / Actually, I've made a few changes to make it more comfortable for listening to classical music.",
              "ko": "가장 좋아하는 감상 공간은 거실이에요. 가장 큰 변화는 TV를 없애고 책장과 오디오 시스템을 배치한 것입니다."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "One of the biggest changes was [removing the TV]. Instead, I put a bookshelf and an audio system in that space. I wanted to create a more relaxing atmosphere where my family and I could spend time together without being distracted by television. / I also display my classical music collection on the bookshelf, so it almost feels like a small music library.",
              "ko": "TV에 방해받지 않고 가족과 여유롭게 시간을 보내고 싶었고, 책장에 클래식 음반을 진열해 작은 음악 도서관처럼 꾸몄어요."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "The best part is my comfortable sofa and my JBL speakers. I can sit back, choose an album, and enjoy the beautiful sound. / It's not a professional music room, but it's [my own little sanctuary].",
              "ko": "편안한 소파와 JBL 스피커 덕분에 전문 음악실은 아니어도 저만의 작은 안식처(sanctuary)가 되었습니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Honestly, I [can't think of a better place] to spend my free time.",
              "ko": "솔직히 여가 시간을 보내기에 이보다 더 좋은 곳은 생각나지 않아요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q10",
          "qtype": "C4·Q10 오디오 장비",
          "question": "Do you have any special equipment for listening to music?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "makes a big difference",
            "from the soft strings to the powerful brass",
            "worth investing in",
            "genuinely enjoy"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Yes, I do. I'm quite interested in audio equipment, especially speakers. / I currently use JBL 4312G speakers, which I really enjoy. They are a great match for my listening habits.",
              "ko": "오디오 장비, 특히 스피커에 관심이 많아 현재 JBL 4312G 스피커와 CD/LP 오디오 시스템을 쓰고 있어요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "I also have an audio system that allows me to enjoy my CD and LP collection. / You know, I think good audio equipment [makes a big difference], especially when you're listening to classical music.",
              "ko": "클래식 대편성 오케스트라를 들을 때 부드러운 현악기부터 강렬한 금관악기까지 또렷하게 분리되어 들리면 큰 차이를 느낍니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "For example, when I listen to a large orchestra, I love being able to hear the different instruments clearly, [from the soft strings to the powerful brass] section. / It's not just about making the music louder. It's about enjoying the details and the overall atmosphere of the performance.",
              "ko": "단순히 소리를 키우는 게 아니라 연주의 디테일과 분위기를 온전히 즐기는 일이라 진심으로 좋아하는 취미에 투자할 가치가 있어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I know high-end audio equipment can be quite expensive, but I think it's [worth investing in] something you [genuinely enjoy].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q11",
          "qtype": "C4·Q11 꿈의 음악방",
          "question": "What would your dream music-listening room look like?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "dedicated music room",
            "soundproof",
            "disconnect from my busy daily routine",
            "personal retreat"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "If I had enough space and money, I'd love to have a [dedicated music room] at home. / First of all, I'd like to make it [soundproof] so that I could listen to music without disturbing my family or worrying about the neighbors.",
              "ko": "공간과 여유가 된다면 가족이나 이웃 걱정 없이 음악을 즐길 수 있는 방음 전용 음악방을 갖고 싶어요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "I'd also want to install a high-quality audio system with excellent speakers and comfortable seating. / Of course, I'd need plenty of shelves for my CD and LP collection.",
              "ko": "뛰어난 스피커·오디오 시스템과 편안한 의자, CD/LP 컬렉션을 넉넉히 보관할 책장을 두고 앨범 커버와 아트워크로 아늑하게 꾸미고 싶습니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "I'd probably decorate the room with album covers and some music-related artwork to create a cozy atmosphere. / Most importantly, I want it to be a place where I can completely [disconnect from my busy daily routine].",
              "ko": "바쁜 일상에서 완전히 벗어나 커피 한 잔과 교향곡을 즐기는 완벽한 개인 휴식처(personal retreat)를 상상하곤 해요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I can already imagine myself sitting in a comfortable chair, listening to a beautiful symphony with a cup of coffee. / That would be my perfect [personal retreat].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q12",
          "qtype": "C5·Q12 혼자 vs 함께",
          "question": "Do you usually listen to music alone or with other people?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "fully concentrate on",
            "invite a close friend over",
            "incredibly relaxing (YT)",
            "even more meaningful"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, I actually enjoy both, but I usually listen to classical music by myself. / When I'm alone, I can [fully concentrate on] the music and pay attention to all the little details. It's a very personal experience.",
              "ko": "둘 다 즐기지만 보통은 혼자 클래식을 들으며 세세한 디테일에 온전히 집중하는 편이에요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "But I also enjoy sharing music with my family and close friends. / For example, sometimes I [invite a close friend over] to my place. We order some food, have a glass of whiskey, and listen to classical music together.",
              "ko": "하지만 가끔 친한 친구를 집에 초대해 음식을 시키고 위스키 한 잔과 함께 클래식을 들으며 인생과 음악 이야기를 나누는 시간도 정말 좋아합니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "We talk about music, life, and all kinds of things. / I really enjoy those moments because music gives us something interesting to share.",
              "ko": "혼자 듣는 건 편안하고, 누군가와 함께 나누면 그 경험이 훨씬 더 의미 있어져요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I think listening to music alone is relaxing, but sharing it with someone makes the experience [even more meaningful].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q13",
          "qtype": "C5·Q13 가족 공유",
          "question": "Do you share your favorite music with your family?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "I'm really into",
            "expose my children to",
            "bring family members together",
            "develop an interest in"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Yes, sometimes I do. / My family knows that [I'm really into] classical music because I play it quite often at home.",
              "ko": "가족들도 제가 클래식에 푹 빠진 걸 잘 알아요. 똑같은 취향을 강요하진 않지만 아이들이 어릴 때부터 다양한 음악을 접하는 건 좋다고 생각합니다."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "I don't expect everyone in my family to have exactly the same taste as mine, of course. / But I think it's nice to [expose my children to] different kinds of music from an early age.",
              "ko": "거실에서 쉴 때 설명을 덧붙이지 않고 자연스럽게 아름다운 곡을 틀어주면 집안 분위기도 좋아지고 가족이 더 가까워져요."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "Sometimes I play a beautiful piece while we're relaxing in the living room. I don't necessarily explain the composer or the background. I just let them enjoy the music naturally. / I think music can create a nice atmosphere at home and [bring family members together].",
              "ko": "언젠가 아이들도 클래식에 관심을 갖게 된다면 정말 기쁠 것 같아요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "And who knows? Maybe one day my children will [develop an interest in] classical music, too. / That would make me really happy.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q14",
          "qtype": "C5·Q14 기억 경험★",
          "question": "Tell me about a memorable experience you had while listening to music.",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "take a break and catch up",
            "What made the evening special was (YT)",
            "ended up chatting (YT)",
            "more valuable than fancy activities"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "One of my favorite memories is having a relaxing evening with a close friend at my home. / We had both been quite busy with work, so we wanted to [take a break and catch up].",
              "ko": "가장 기억에 남는 경험은 바쁜 업무를 잠시 내려놓고 친한 친구와 집에서 여유로운 저녁을 보낸 날이에요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "Instead of going out, we decided to stay at my place. We ordered some delicious food, opened a bottle of whiskey, and played some classical music on my audio system. / I remember sitting comfortably on the sofa and listening to the music while chatting about all kinds of things.",
              "ko": "밖에 나가지 않고 맛있는 음식을 주문해 위스키를 열고 제 오디오 시스템으로 클래식을 틀며 소파에 앉아 온갖 이야기를 나눴습니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "What [made the evening special] was the atmosphere. The music was playing softly in the background, and we didn't have to rush anywhere. / It was such a simple evening, but I really enjoyed it.",
              "ko": "그날 밤을 특별하게 만든 건(What made the evening special was) 서두를 필요 없는 아늑한 분위기였어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I guess those little moments are sometimes more valuable than expensive trips or fancy activities. / It's definitely something I'd like to do again.",
              "ko": "소박하지만 비싼 여행보다 값진 순간이었고, 꼭 다시 그런 시간을 보내고 싶습니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q15",
          "qtype": "C6·Q15 집 vs 공연장",
          "question": "Do you prefer listening to music at home or going to live concerts?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "at my own pace",
            "have their own charm",
            "nothing beats",
            "incredibly relaxing (YT)"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, I enjoy both, but if I had to choose, I'd probably prefer listening to music at home. / The main reason is that I can listen to music whenever I want and [at my own pace].",
              "ko": "둘 다 좋지만 하나를 고르자면 제 페이스대로 원하는 음반을 고르고 반복 감상할 수 있는 집이 더 좋아요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "I can choose a particular recording, adjust the volume, and even listen to the same part several times if I want to. / Also, I have my own audio system and a growing collection of classical albums, so I really enjoy the sound quality at home.",
              "ko": "제 오디오 시스템과 음반 컬렉션이 있어 집에서도 음질을 충분히 즐길 수 있거든요."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "Of course, I understand that live concerts offer something recordings can't fully capture. / The atmosphere of a concert hall, the energy of the orchestra, and the feeling of sharing the experience with hundreds of other people must be amazing.",
              "ko": "물론 콘서트홀의 현장감과 오케스트라 에너지만의 매력이 있지만, 일상 감상으로는 집에서 편하게 듣는 것만 한 게(nothing beats) 없어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "So, I think both [have their own charm]. But for my everyday listening, [nothing beats] relaxing at home with my favorite music.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q16",
          "qtype": "C6·Q16 감상 방식 변화",
          "question": "How has the way people listen to music changed over the years?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "changed dramatically",
            "thanks to advances in technology (YT)",
            "lost along the way",
            "physical albums"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I think the way people listen to music has [changed dramatically] over the years. / When I was younger, people usually listened to music through CDs, radio, or other physical media.",
              "ko": "예전엔 CD나 라디오로 들었지만, 요즘은 기술 발전 덕분에(thanks to advances in technology) 대부분 스마트폰 스트리밍을 씁니다."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "But these days, [thanks to] advances in technology, almost everyone uses music streaming services on their smartphones. / The biggest advantage is convenience. You can listen to almost any song whenever and wherever you want.",
              "ko": "언제 어디서나 듣는 편리함이 크지만, 실물 음반의 커버와 해설지를 보며 고르는 개인적인 경험이 사라진 아쉬움도 있어요."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "However, I think something has been [lost along the way]. / For example, when you buy a physical album, you usually spend some time looking at the cover, reading the booklet, and choosing what to listen to. It feels like a more personal experience.",
              "ko": "그래서 저는 여전히 CD와 LP를 수집하며, 음악을 진심으로 사랑하는 사람들에게 실물 음반의 가치는 사라지지 않을 거라 믿어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "That's one reason why I still enjoy collecting CDs and LPs. I know streaming is convenient, but I don't think [physical albums] will completely lose their value, especially for people who truly love music.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q17",
          "qtype": "C6·Q17 스트리밍 vs 음반",
          "question": "Do you prefer listening to music on streaming services or buying albums?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "special preference for",
            "when it comes to",
            "building my own collection",
            "collecting memories"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Actually, I use both, but I have a [special preference for] physical albums. / Streaming services are incredibly convenient. They give me access to a huge library of music, and I can discover new composers and performances very easily.",
              "ko": "스트리밍과 실물 음반을 둘 다 쓰지만, 좋아하는 클래식 작품은 CD나 LP로 소장하는 걸 특히 선호해요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "But [when it comes to] my favorite classical pieces, I prefer owning CDs or LPs. / There's something satisfying about holding a physical album in your hands, checking the cover, and reading about the performers.",
              "ko": "스트리밍은 방대한 라이브러리에서 새 작곡가를 탐색하기 편하지만, 실물 음반을 손에 쥐고 컬렉션을 쌓는 건 추억을 모으는 기분입니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "I also like [building my own collection] over time. It's almost like [collecting memories] because every album reminds me of a particular moment or a musical discovery. / So, I would say streaming is great for convenience, but physical albums offer a more personal and enjoyable experience.",
              "ko": "편리함은 스트리밍, 개인적이고 깊은 즐거움은 실물 음반이 최고예요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q18",
          "qtype": "C6·Q18 일상 역할",
          "question": "What role does music play in your daily life?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "demanding and stressful (YT)",
            "switch off after work",
            "boost of energy",
            "maintain a healthy balance"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Music plays a pretty important role in my daily life. / As someone who leads a software development team, I have a fairly demanding job. There are always projects to manage, technical issues to solve, and decisions to make.",
              "ko": "소프트웨어 개발 팀을 이끄는 꽤 바쁘고 도전적인(demanding) 일을 하다 보니 퇴근 후 스위치를 꺼줄 무언가가 꼭 필요해요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "So, I need something that helps me [switch off after work]. For me, classical music does exactly that. / When I get home, I usually sit on my sofa, turn on my audio system, and listen to my favorite pieces.",
              "ko": "피곤할 땐 잔잔한 곡을, 활력이 필요할 땐 강렬한 교향곡을 들으며 에너지를 얻습니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "Sometimes I listen to something calm and peaceful, especially when I'm tired. Other times, I choose a powerful symphony if I need a little [boost of energy]. / I think music helps me [maintain a healthy balance] between my professional and personal life. Without it, my daily routine would probably feel a lot less enjoyable.",
              "ko": "음악 덕분에 일과 개인 생활의 건강한 균형을 유지할 수 있고, 음악 없는 일상은 훨씬 덜 즐거울 거예요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q19",
          "qtype": "C7·Q19 감정 영향★",
          "question": "Does music affect your mood? How?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "huge impact on my mood",
            "exhausted (YT)",
            "put into words",
            "like a good friend"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Absolutely. Music has a [huge impact on my mood]. / One thing I love about classical music is that different compositions can create completely different feelings.",
              "ko": "음악은 제 기분에 아주 큰 영향을 줍니다. 스트레스를 받거나 지칠 땐 바흐의 평온한 곡을, 에너지가 필요할 땐 베토벤 교향곡을 들어요."
            },
            {
              "label": "구체적 상황 · 전개",
              "en": "For example, when I'm feeling stressed or exhausted, I prefer listening to something gentle and peaceful, such as Bach. / On the other hand, when I need some energy or motivation, I often choose Beethoven's powerful symphonies.",
              "ko": "말러의 감정적이고 극적인 음악은 삶을 깊이 돌아보게 만들고, 말로 표현하기 어려운(hard to put into words) 감정을 대변해 줍니다."
            },
            {
              "label": "디테일 · 감정 확장",
              "en": "I also find Mahler's music very fascinating because it's so emotional and dramatic. Sometimes it makes me think deeply about life. / I guess that's the beauty of music. It can express feelings that are sometimes difficult to [put into words].",
              "ko": "위로와 영감, 나만의 시간이 필요할 때마다 곁에 있는 좋은 친구 같은 존재예요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "For me, music is [like a good friend]. It's always there when I need comfort, inspiration, or simply a little time for myself.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        },
        {
          "qid": "music-q20",
          "qtype": "C7·Q20 입문자 추천",
          "question": "What kind of music would you recommend to someone who doesn't listen to classical music?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "great introduction to",
            "easy to recognize",
            "approach it with an open mind"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I'd probably recommend starting with Beethoven's Fifth Symphony. / I think it's a [great introduction to] classical music because the opening is so powerful and [easy to recognize].",
              "ko": "클래식 입문자에게는 강렬하고 친숙한 도입부의 베토벤 교향곡 5번 전 악장을 추천하고 싶어요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "You don't need to understand music theory or know anything about classical composers to enjoy it. I'd also suggest listening to the entire symphony rather than just the famous opening. / Another good choice would be Bach's Goldberg Variations, especially if the person prefers something more peaceful and thoughtful.",
              "ko": "좀 더 차분하고 사색적인 분위기를 좋아한다면 바흐의 골드베르크 변주곡도 훌륭한 선택입니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "My advice would be not to force yourself to understand every detail. Just relax, listen to the music, and see how it makes you feel. / I think the best way to enjoy classical music is to [approach it with an open mind].",
              "ko": "음악 이론을 억지로 이해하려 애쓰지 말고, 열린 마음으로 편하게 감정을 느껴보는 게 클래식을 즐기는 최고의 방법이에요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-26",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 개인화 AL 스크립트 + 유튜브 추천 AL 표현 결합"
            }
          ]
        }
      ],
      "version": "v2.0 ChatGPT+YT AL",
      "ih_script": "I usually listen to classical music at home after work, which helps me relax. I like soothing piano pieces with calm melodies.",
      "al_chunks": [
        {
          "label": "도입 · 핵심 답변",
          "en": "Well, I'm really into classical music. Actually, it's [more than just a hobby] for me. It's become a big part of my daily life. / I especially enjoy listening to composers like Bach, Beethoven, Mahler, and Bruckner. Each composer has a very different style, so I [never get tired of] exploring their music.",
          "ko": "클래식 음악에 푹 빠져 있고, 단순한 취미를 넘어 일상의 큰 부분을 차지해요."
        },
        {
          "label": "구체적 디테일 · 이유",
          "en": "For example, I love Bach's beautiful and well-organized melodies. On the other hand, I enjoy Beethoven's powerful and dramatic compositions. And [when it comes to] Mahler, his symphonies are incredibly emotional and grand. / I think what I love most about classical music is that it can completely suit my mood and change how I feel. Sometimes it helps me relax after a stressful day, and other times it gives me energy.",
          "ko": "바흐·베토벤·말러·브루크너처럼 각기 다른 스타일의 작곡가를 탐구해도 질리지 않아요."
        },
        {
          "label": "감정 · AL 마무리",
          "en": "So, I'd say classical music is not just something I listen to. It's something I [genuinely enjoy] and appreciate.",
          "ko": "바흐의 정교한 멜로디, 베토벤의 강렬함, 말러의 웅장하고 감정적인 교향곡이 기분에 딱 맞게(suit my mood) 분위기를 바꿔줘서 진심으로 좋아합니다."
        }
      ],
      "key_expressions": [
        "I'm really into classical music",
        "never get tired of it",
        "unwind",
        "open the door to a whole new world",
        "grabs your attention right away",
        "held a special place in my heart",
        "my own little sanctuary",
        "nothing beats",
        "suit my mood (YT)",
        "looking back (YT)",
        "thanks to advances in technology (YT)"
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
        },
        {
          "date": "2026-12-26",
          "version": "v2.0 ChatGPT+YT AL",
          "note": "1순위 Merge 규칙 적용: ChatGPT 클래식 애호가 20대 AL 질문(7 Combos) + 유튜브 AL 표현 결합 완료"
        }
      ],
      "source_priority": "🥇 Priority 1 · ChatGPT + YT AL",
      "strategy_sheet": {
        "core_stories": [
          {
            "title": "1. The Beginning",
            "summary": "바흐의 골드베르크 변주곡 음반을 선물받으면서 클래식 음악에 관심을 갖게 된 계기",
            "apply_to": "Q4, Q5, Q20"
          },
          {
            "title": "2. My Musical Taste",
            "summary": "베토벤(교향곡 5번·황제 협주곡), 바흐, 말러, 브루크너의 각기 다른 스타일 탐구",
            "apply_to": "Q1, Q6, Q7"
          },
          {
            "title": "3. My Daily Routine",
            "summary": "평일 퇴근 후 1~2시간, 주말에는 온종일 교향곡 전 악장을 감상하는 생활",
            "apply_to": "Q2, Q3, Q18"
          },
          {
            "title": "4. My Personal Space",
            "summary": "거실 TV를 없애고 JBL 4312G 스피커·오디오 시스템·LP/CD 책장으로 꾸민 나만의 안식처",
            "apply_to": "Q8, Q9, Q10, Q11"
          },
          {
            "title": "5. Sharing Music",
            "summary": "가족에게 자연스럽게 음악을 들려주고, 친한 친구와 음식·위스키·클래식을 나누는 저녁",
            "apply_to": "Q12, Q13, Q14"
          },
          {
            "title": "6. My Philosophy",
            "summary": "바쁜 직장 생활에서 스위치를 끄고(switch off) 삶의 균형을 찾게 해주는 좋은 친구 같은 존재",
            "apply_to": "Q15, Q16, Q17, Q19"
          }
        ],
        "power_sentences": [
          {
            "en": "I'm really into classical music.",
            "ko": "클래식 음악에 푹 빠져 있어."
          },
          {
            "en": "It's become part of my daily routine.",
            "ko": "일상의 일부가 되었어."
          },
          {
            "en": "I never get tired of it.",
            "ko": "아무리 들어도 질리지 않아."
          },
          {
            "en": "It grabs my attention right away.",
            "ko": "처음부터 단번에 내 관심을 사로잡아."
          },
          {
            "en": "It gives me goosebumps.",
            "ko": "소름이 돋을 정도야."
          },
          {
            "en": "It takes me to another world.",
            "ko": "나를 다른 세계로 데려가."
          },
          {
            "en": "It helps me unwind and clear my head.",
            "ko": "긴장을 풀고 머리를 맑게 해줘."
          },
          {
            "en": "It gives me a boost of energy.",
            "ko": "에너지를 북돋워 줘."
          },
          {
            "en": "It's hard to put into words.",
            "ko": "말로 표현하기 어려워."
          },
          {
            "en": "It holds a special place in my heart.",
            "ko": "내 마음속에 특별한 의미가 있어."
          },
          {
            "en": "There's something special about it.",
            "ko": "거기에는 특별한 무언가가 있어."
          },
          {
            "en": "I can't think of a better way to relax.",
            "ko": "이보다 더 좋은 휴식 방법은 생각나지 않아."
          },
          {
            "en": "It has its own charm.",
            "ko": "나름의 매력이 있어."
          },
          {
            "en": "I genuinely enjoy every moment of it.",
            "ko": "매 순간을 진심으로 즐겨."
          },
          {
            "en": "After a hectic day at work, I just want to sit back, put on my favorite symphony, and let the music take me away.",
            "ko": "(AL 업그레이드 예문) 바쁜 하루 끝에 편히 앉아 최애 교향곡을 틀고 음악에 푹 빠지고 싶어."
          }
        ],
        "applied_questions": [
          {
            "q": "Tell me about a musician you admire.",
            "angle": "Q6 Beethoven의 인간적 감정과 음악적 특징 재활용"
          },
          {
            "q": "What was the last album you bought?",
            "angle": "Q8 CD/LP 실물 음반 수집 & 해설지·해석 비교"
          },
          {
            "q": "Do you listen to music while working?",
            "angle": "Q18 업무 집중 vs 퇴근 후 스위치 오프 휴식"
          },
          {
            "q": "Have you ever recommended music to someone?",
            "angle": "Q20 베토벤 5번·바흐 골드베르크 입문자 추천"
          },
          {
            "q": "What makes a good musical performance?",
            "angle": "Q8 지휘자·오케스트라·녹음 품질과 해석의 차이"
          },
          {
            "q": "How do you discover new music?",
            "angle": "Q17 스트리밍 탐색 ➔ 마음에 들면 CD/LP 소장"
          },
          {
            "q": "Why do people enjoy music?",
            "angle": "Q19 감정 공유·위로·스트레스 해소"
          }
        ],
        "study_strategy": [
          "최우선 암기 (★ 6문항): Q1 음악 취향 · Q4 빠진 계기(골드베르크) · Q6 좋아하는 작곡가(베토벤) · Q9 감상 공간(TV 제거/JBL) · Q14 기억 경험(친구·위스키) · Q19 음악과 감정.",
          "확장 연습 (6문항): Q5 취향 변화 · Q8 음반 수집 · Q10 오디오 장비 · Q15 집 vs 공연장 · Q16 감상 방식 변화 · Q18 일상 역할.",
          "AL 핵심 비결: 어려운 단어 대신 구체적 상황+감정 연결. 20개를 따로 외우지 말고 6단계 통합 스토리를 변형해 2분간 자연스럽게 말하기."
        ]
      }
    },
    {
      "id": "survey-overseas-travel",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "해외·국내·대만 여행 (국내 6 + 해외 6 + 대만 5 — 17대 AL 질문)",
      "korean_outline": "[국내 6] 제주도(1시간 비행/렌터카/봄·가을/오션뷰 카페·시장) · 강원도 가족여행★★(등대 야경·불꽃놀이·킹크랩/대게/회 & Sauvignon Blanc·교통체증) | [해외 6] 일본(정시 교통·USJ 슈퍼 닌텐도 월드·정성 레스토랑) · 베트남(리조트 2~3일·수영/카약/스노클링·해산물 조식·바비큐·전통 마사지) | [대만 5] 지우펀(엽서 풍경) · 날씨 급변 대처 · 카발란 위스키/우롱차/누가크래커/우육면 · 깨끗한 도시 & TSMC 반도체 · 마지막 날 가족 시간★★.",
      "questions": [
        {
          "qid": "dom-q1",
          "qtype": "국내·Q1 국내여행 선호 이유",
          "question": "Do you like traveling within your country? Why or why not?",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "You might think..., but...",
            "at my own pace",
            "a proper vacation",
            "take a break from"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "Absolutely! I really enjoy traveling within Korea. You might think Korea is a relatively small country, but there's actually a lot more to explore than people might expect.",
              "ko": "한국이 작아 보일지 몰라도 생각보다 탐험할 곳이 정말 많아요(a lot more to explore)."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "One thing I particularly love is the variety of scenery. Since Korea is surrounded by the sea on three sides, there are plenty of beautiful coastal areas and islands to visit. Jeju Island, for example, almost feels like an overseas destination because of its stunning ocean views and unique atmosphere.",
              "ko": "삼면이 바다라 아름다운 해안과 섬이 많고, 특히 제주도는 멋진 오션뷰와 독특한 분위기로 해외여행 같은 기분이 듭니다."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "Another big advantage is convenience. I can easily book a flight, rent a car, and explore different parts of the island [at my own pace]. Plus, there are so many great restaurants, cafés, and local markets to check out.",
              "ko": "항공편 예약 후 렌터카로 제 속도대로(at my own pace) 맛집·카페·시장을 편하게 둘러볼 수 있어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "What I really like about domestic travel is that I can enjoy [a proper vacation] without spending too much time or money on complicated travel arrangements. So, whenever I need a break from my busy daily routine, domestic travel is always a great option.",
              "ko": "복잡한 준비나 큰 비용 없이 제대로 된 휴가(proper vacation)를 즐길 수 있어 바쁜 일상에서 쉬고 싶을 때 최고의 선택입니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 상대 예상 전환(You might think..., but...) + 삼면이 바다/제주도 + 편의성"
            }
          ]
        },
        {
          "qid": "dom-q2",
          "qtype": "국내·Q2 최근 제주도 여행★",
          "question": "When was the last time you traveled somewhere in Korea? Describe that trip in detail.",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "doesn't take much effort",
            "countless cafés",
            "forget about my everyday responsibilities",
            "keep wanting to go back"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "The last domestic trip I took was to Jeju Island, which is actually one of my favorite travel destinations in Korea. What I love about Jeju is that it [doesn't take much effort] to get there. It's only about an hour away by plane, and once I arrive, I can easily rent a car and explore the island [at my own pace].",
              "ko": "최근 국내여행은 비행기로 1시간이면 갈 수 있고 렌터카로 여유롭게 둘러보기 좋은 제주도였어요."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "I especially love visiting Jeju in spring or fall. The weather is just perfect. There's a cool ocean breeze, the sunlight isn't too strong, and the flowers and trees make the whole island look absolutely beautiful.",
              "ko": "특히 봄·가을은 시원한 바닷바람과 적당한 햇살, 꽃과 나무가 어우러져 날씨가 정말 완벽합니다."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "Another thing I really enjoy is the variety of things to do. There are [countless cafés] with ocean views, seafood restaurants, museums, exhibitions, and traditional markets. My family and I usually spend a lot of time taking pictures, trying local food, and looking around the markets for local specialties and souvenirs.",
              "ko": "셀 수 없이 많은(countless) 오션뷰 카페·해산물 식당·박물관·전통시장에서 가족과 사진 찍고 특산물을 구경해요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "You know, whenever I visit Jeju, I almost feel like I've traveled abroad. It has that special vacation atmosphere that makes me [forget about my everyday responsibilities]. That's why I [keep wanting to go back].",
              "ko": "일상의 책임과 부담을 잊게 해주는(forget about my everyday responsibilities) 해외 같은 휴가 분위기 덕분에 계속 다시 가고 싶어집니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 제주도 1시간 비행·렌터카·봄/가을·오션뷰 카페/시장·해외 같은 휴양 분위기"
            }
          ]
        },
        {
          "qid": "dom-q3",
          "qtype": "국내·Q3 기억에 남는 강원도 가족여행★★",
          "question": "Tell me about a memorable domestic trip you took with your family or friends.",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "immediately comes to mind",
            "quite vividly",
            "freeze that moment in time",
            "the only downside",
            "hold on to"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "Oh, there's one trip that [immediately comes to mind]. It was a family trip to Gangwon-do last fall. We booked a hotel right by the beach because we wanted to enjoy the ocean view. One evening, we decided to take a walk and visit a nearby lighthouse.",
              "ko": "가장 먼저 떠오르는(immediately comes to mind) 건 지난가을 강원도 해변가 숙소에서 보낸 가족여행이에요."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "I still remember that moment [quite vividly]. The lighthouse was shining over the ocean, and its light was reflecting beautifully on the water. It was such a peaceful and romantic scene. And then, [something unexpected happened]. Some people nearby started setting off fireworks. Honestly, it made the whole atmosphere even more magical. My family and I started taking tons of pictures because we didn't want to forget that moment.",
              "ko": "저녁 산책길에 등대 불빛이 바다에 비치는 평화로운 장면 위로 예상치 못한 불꽃놀이까지 터져 마법 같았고, 사진을 잔뜩 찍었습니다."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "Later that evening, we went to a seafood restaurant and had king crab, snow crab, and fresh sashimi. We had also brought a bottle of Sauvignon Blanc, and it paired beautifully with the seafood. I was so happy that I actually wished I could [freeze that moment in time].",
              "ko": "이후 킹크랩·대게·신선한 회에 준비해 간 소비뇽 블랑(Sauvignon Blanc)을 곁들이며 너무 행복해 그 순간을 영원히 멈춰두고(freeze that moment in time) 싶었어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "[The only downside] was the terrible traffic on our way home. But even that couldn't ruin the trip. Whenever I think about that vacation, I still smile. It was one of those simple family moments that you really want to [hold on to].",
              "ko": "돌아오는 길 심한 교통체증이 유일한 단점(the only downside)이었지만, 지금도 떠올리면 미소가 지어지는 오래 간직하고 싶은(hold on to) 가족 추억입니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 강원도 등대 야경 + 예상치 못한 불꽃놀이 + 킹크랩/대게/회 & Sauvignon Blanc + 교통체증"
            }
          ]
        },
        {
          "qid": "dom-q4",
          "qtype": "국내·Q4 국내여행 주요 활동",
          "question": "What kinds of things do you usually do when you travel within Korea?",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "a little bit of everything",
            "regional specialties",
            "hands-on activities",
            "catches our attention"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "When I travel around Korea, I usually try to experience [a little bit of everything] rather than focusing on just one activity.",
              "ko": "국내여행에서는 한 가지만 하기보다 이것저것 다양하게(a little bit of everything) 경험하려고 해요."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "First of all, my family and I love exploring local markets. I think markets are one of the best places to experience the local atmosphere. You can find all kinds of fresh food, seafood, and [regional specialties] there. We usually walk around, try some local snacks, and buy a few souvenirs for our family and friends.",
              "ko": "우선 지역 특산물과 신선한 음식이 가득한 전통 시장을 둘러보며 간식과 기념품을 삽니다."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "We also enjoy visiting museums, exhibitions, and places where we can participate in [hands-on activities]. My family loves taking pictures, so we often look for beautiful spots, especially near the ocean or in the mountains. And of course, we never miss a chance to visit popular local restaurants or cafés with nice views.",
              "ko": "박물관·전시회·체험 활동(hands-on activities)과 멋진 바다/산 포토 스팟, 뷰 좋은 카페와 맛집도 빼놓지 않아요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I guess what makes domestic travel so enjoyable for us is the combination of food, nature, and local culture. We don't necessarily have to follow a strict schedule. We just explore whatever [catches our attention] and enjoy spending time together.",
              "ko": "엄격한 일정 없이 눈길을 끄는 곳(whatever catches our attention)을 자유롭게 탐험하며 음식·자연·지역 문화를 함께 즐깁니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 전통시장·특산물·박물관/체험·포토스팟·뷰 카페·자유로운 일정"
            }
          ]
        },
        {
          "qid": "dom-q5",
          "qtype": "국내·Q5 외국인 친구에게 제주도 추천",
          "question": "If a foreign friend visited Korea, what domestic travel destination would you recommend and why?",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "unique volcanic landscapes",
            "gorgeous (YT)",
            "get a feel for",
            "fall in love with"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "I'd definitely recommend Jeju Island. In fact, I think it's one of the best places to experience the natural beauty of Korea. The island is surrounded by the ocean and has everything from beautiful beaches to mountains and [unique volcanic landscapes].",
              "ko": "한국의 자연미를 느끼기엔 해변·산·독특한 화산 지형(unique volcanic landscapes)을 모두 갖춘 제주도를 강력 추천해요."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "If I were planning a trip for my friend, I'd suggest visiting in spring or fall because the weather is mild and the scenery is absolutely gorgeous. I'd also recommend renting a car. That way, they could explore the island freely instead of depending on public transportation.",
              "ko": "날씨가 온화한 봄·가을에 렌터카로 대중교통에 얽매이지 않고 자유롭게 다니라고 권하고 싶습니다."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "There are so many things to enjoy. They could visit famous attractions, check out traditional markets, and try local specialties like black pork barbecue and fresh seafood. One thing I wouldn't want them to miss is the local market experience. It's a great way to [get a feel for] the local culture and try authentic regional food.",
              "ko": "흑돼지 바비큐와 신선한 해산물, 그리고 현지 문화를 직접 느낄 수 있는(get a feel for) 전통 시장은 꼭 놓치지 말라고 하겠어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I think Jeju has the perfect combination of natural beauty, great food, and a relaxing atmosphere. I'm pretty sure my friend would [fall in love with] the island just like I did.",
              "ko": "자연·음식·여유로운 분위기가 완벽해 저처럼 제주도에 푹 빠질(fall in love with) 거라 확신합니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 제주도 화산 지형·봄/가을·렌터카·흑돼지/전통시장 추천"
            }
          ]
        },
        {
          "qid": "dom-q6",
          "qtype": "국내·Q6 국내 vs 해외여행 비교",
          "question": "Compare domestic and overseas travel. Which do you prefer and why?",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "offer completely different kinds of experiences",
            "relaxing getaway",
            "getting out of my comfort zone",
            "on the other hand"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "I enjoy both, but they [offer completely different kinds of experiences]. Domestic travel is definitely more convenient. I don't have to worry about language barriers, currency exchange, or complicated travel arrangements. I can just pack my bags and head to places like Jeju Island or Gangwon-do.",
              "ko": "국내여행은 언어·환전·복잡한 준비 걱정 없이 짐만 싸서 제주도나 강원도로 떠나 익숙한 음식과 풍경을 즐길 수 있어 편리해요."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "Another thing I love about traveling within Korea is that I can enjoy familiar food and beautiful scenery without having to travel too far.",
              "ko": "반면 해외여행은 베트남의 열대 리조트나 일본의 효율적인 교통·식문화처럼 완전히 다른 문화와 일상을 체험하는 설렘이 있습니다."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "Overseas travel, [on the other hand], is more exciting because it gives me a chance to experience different cultures and lifestyles. For example, when I visit Vietnam, I enjoy the tropical atmosphere and relaxing beach resorts. Japan is completely different. I love its efficient transportation system, clean streets, and interesting food culture.",
              "ko": "편안한 짧은 휴식(relaxing getaway)이 필요할 땐 국내, 익숙한 환경을 벗어나(getting out of my comfort zone) 새로운 자극을 원할 땐 해외를 고르게 됩니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "If I had to choose, I'd probably prefer domestic travel when I need a [relaxing getaway]. But when I feel like experiencing something new and [getting out of my comfort zone], I'd definitely choose overseas travel. I guess the best choice really depends on what kind of experience I'm looking for.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 국내(제주/강원) 편리함 vs 해외(베트남/일본) 이색 문화 비교"
            }
          ]
        },
        {
          "qid": "ov-q1",
          "qtype": "해외·Q1 최근 일본 가족여행★",
          "question": "When was the last time you traveled abroad? Where did you go and what did you do?",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "impressed me right away",
            "well-maintained",
            "we had a blast",
            "a lot of care went into preparing"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "My most recent overseas trip was to Japan with my family, and it was a really enjoyable experience. One thing that [impressed me right away] was how clean and well-organized everything was. We mainly traveled by train and subway, and the transportation system was incredibly convenient. The trains were clean, comfortable, and always seemed to run on time.",
              "ko": "최근 가족과 일본에 다녀왔는데, 깨끗하고 정돈된 환경과 정시에 오는 편리한 열차·지하철이 처음부터 깊은 인상을 주었어요(impressed me right away)."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "I was also impressed by how well the streets and public areas were maintained. Even the supermarkets had a great selection of fresh food and high-quality seafood.",
              "ko": "거리 관리도 훌륭했고 슈퍼마켓조차 신선한 식재료와 질 좋은 해산물이 가득했습니다."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "Of course, we couldn't miss Universal Studios Japan. [We had a blast] riding some thrilling attractions and exploring Super Nintendo World. My kids were especially excited, and it was great seeing them having so much fun.",
              "ko": "유니버설 스튜디오 재팬과 슈퍼 닌텐도 월드에서 정말 신나게 놀았고(had a blast), 아이들이 기뻐하는 모습을 보는 게 행복했어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Another highlight was the food. We visited several restaurants, and I could really tell that [a lot of care went into preparing] and presenting each dish. Overall, Japan was a great combination of sightseeing, entertainment, and good food. It was a trip that my whole family thoroughly enjoyed.",
              "ko": "음식 하나하나 정성이 담긴 레스토랑까지 관광·엔터테인먼트·미식이 완벽히 어우러진 가족 여행이었습니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 일본 정시 교통·깨끗한 거리/마트·USJ 슈퍼 닌텐도 월드·정성스러운 음식"
            }
          ]
        },
        {
          "qid": "ov-q2",
          "qtype": "해외·Q2 최애 해외여행지(베트남)★",
          "question": "Tell me about one of your favorite overseas travel destinations.",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "great value for money",
            "wide variety of food",
            "get rid of all the travel fatigue",
            "spend quality time (YT)"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "I'd say Vietnam is one of my favorite overseas travel destinations, especially when I'm traveling with my family. What makes Vietnam so special is its relaxed tropical atmosphere and the [great value for money].",
              "ko": "가족 여행으로 가장 좋아하는 해외여행지는 여유로운 열대 분위기와 뛰어난 가성비(great value for money)를 갖춘 베트남이에요."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "Unlike some other trips where I spend most of my time sightseeing, I usually prefer staying at a beach resort in Vietnam. We normally spend the first two or three days just enjoying the resort. There's a large swimming pool where my kids can play, and we can also enjoy activities like kayaking and snorkeling.",
              "ko": "처음 2~3일은 비치 리조트에서 수영·카약·스노클링을 즐기며 푹 쉽니다."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "One of my favorite parts is definitely the breakfast buffet. It offers such a [wide variety of food], especially fresh seafood, so everyone in my family can find something they like. In the evening, we sometimes order barbecue and enjoy it with a glass of wine or beer. It's such a wonderful way to end the day.",
              "ko": "신선한 해산물이 가득한 조식 뷔페와 와인·맥주를 곁들인 저녁 바비큐는 하루를 마무리하는 최고의 순간이에요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "After a few days of relaxation, we go out to explore local markets and cultural attractions. I also love getting traditional massages there because they're affordable and help me [get rid of all the travel fatigue]. Honestly, Vietnam is the perfect place for my family to relax, have fun, and enjoy some [quality time] together.",
              "ko": "충분히 쉰 뒤엔 현지 시장과 문화 관광을 즐기고, 합리적인 가격의 전통 마사지로 여행 피로를 말끔히 풉니다(get rid of all the travel fatigue)."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 베트남 리조트 2~3일 휴양·수영/카약/스노클링·조식 해산물·저녁 바비큐·전통 마사지"
            }
          ]
        },
        {
          "qid": "ov-q3",
          "qtype": "해외·Q3 해외여행 주요 활동",
          "question": "What kind of things do you usually do when you travel abroad?",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "packed schedule",
            "get a better sense of their culture",
            "almost never skip",
            "unwind"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "Well, when I travel abroad, I usually try to balance relaxation and sightseeing. Actually, my travel style depends on the destination. If I'm going to a beach destination like Vietnam, I prefer spending the first few days at a resort.",
              "ko": "해외여행에선 휴양과 관광의 균형을 맞추려고 해요. 베트남 같은 휴양지라면 첫 며칠은 빡빡한 일정(packed schedule) 없이 리조트에서 푹 재충전합니다."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "I don't want to rush around or follow a [packed schedule]. Instead, I enjoy swimming, kayaking, snorkeling, and simply relaxing by the pool. It's a great way to recharge after working so hard.",
              "ko": "충분히 쉰 뒤엔 전통 시장·현지 음식·문화 투어를 하며 현지 문화를 더 깊이 이해해요(get a better sense of their culture)."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "After getting enough rest, I like exploring the local area. I usually visit traditional markets, try authentic local food, and take part in cultural tours. I think visiting local markets is especially interesting because I can see how people live and [get a better sense of their culture].",
              "ko": "베트남에서 절대 빼놓지 않는(almost never skip) 마사지로 긴장을 풀고(unwind), 가족과 휴식·현지 체험을 고루 즐기는 게 제 이상적인 해외여행입니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "And there's one activity I [almost never skip] when I'm in Vietnam: getting a massage. It's affordable, relaxing, and a perfect way to unwind. So, I would say my ideal overseas trip is a combination of relaxation, local experiences, and [quality time] with my family.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 휴양+관광 밸런스 · 리조트 초반 휴식 ➔ 전통시장/문화투어/마사지"
            }
          ]
        },
        {
          "qid": "ov-q4",
          "qtype": "해외·Q4 해외여행 문제 해결(베트남 택시)",
          "question": "Talk about a problem you faced while traveling abroad and how you handled it.",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "have trouble communicating",
            "avoid any confusion",
            "Looking back (YT)",
            "make sure to have ready"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "Fortunately, I haven't had any major problems while traveling abroad, but I remember having a little trouble communicating with a taxi driver in Vietnam. We were trying to get to a particular place, but the driver didn't speak English very well. I tried explaining our destination, but he couldn't quite understand what I was saying.",
              "ko": "베트남에서 영어가 잘 안 통하는 택시 기사님과 목적지 의사소통에 어려움을 겪은(trouble communicating) 적이 있어요."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "At first, I felt a little frustrated because I didn't know how to explain it properly.",
              "ko": "처음엔 제대로 설명할 방법이 막막해 약간 답답했지만, 스마트폰 번역 앱으로 주소를 보여드리고 혼란을 피하기 위해(avoid any confusion) 구글 지도 위치도 함께 보여드렸습니다."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "Then I realized I could simply use my smartphone. I opened a translation app, entered the address, and showed him the translated version. I also showed him the location on Google Maps to [avoid any confusion]. Luckily, he understood immediately, and we were able to get to our destination without any trouble.",
              "ko": "돌이켜 보면(Looking back) 큰일은 아니었지만 해외여행에서 기술의 유용함을 실감해 늘 번역 앱과 지도 앱을 미리 준비해 둡니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "[Looking back], it wasn't a serious problem at all. But it reminded me how useful technology can be when you're traveling in a foreign country. Now, whenever I travel abroad, I always make sure to have a translation app and a map application ready on my phone.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 베트남 택시 언어장벽 ➔ 번역앱+구글 지도 해결 ➔ 디지털 준비 교훈"
            }
          ]
        },
        {
          "qid": "ov-q5",
          "qtype": "해외·Q5 베트남 vs 일본 여행 비교★",
          "question": "Compare your overseas trips to Vietnam and Japan. What are the differences?",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "be more about A than B",
            "laid-back atmosphere",
            "completely forget about my daily routine",
            "have their own charm"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "My trips to Vietnam and Japan were quite different, even though I enjoyed both of them. Vietnam was more of a relaxing vacation, while Japan was more about sightseeing and exploring the city.",
              "ko": "베트남과 일본 모두 좋았지만 결이 완전히 달랐어요. 베트남은 여유로운 비치 리조트에서 일상을 완전히 잊는 휴양형 여행이었습니다."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "When I went to Vietnam, my family and I spent most of our time at a beach resort. We enjoyed swimming, kayaking, snorkeling, and having delicious seafood. The atmosphere was very laid-back, and I could [completely forget about my daily routine].",
              "ko": "반면 일본은 열차와 지하철로 도시를 누비고 유니버설 스튜디오와 정돈된 거리·미식을 즐기는 관광형 여행이었어요."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "Japan, on the other hand, gave me a completely different experience. We traveled around by train and subway, visited Universal Studios, and explored the city. What impressed me most about Japan was how clean and organized everything was. The transportation system was especially convenient, and I really enjoyed the local food as well.",
              "ko": "재충전은 베트남, 현대 도시 탐험은 일본처럼 각자만의 매력(have their own charm)이 있어 둘 다 꼭 다시 가고 싶습니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "So, if I want to relax and recharge, I'd choose Vietnam. But if I want to explore a modern city and experience a different culture, Japan would be my choice. I think both countries [have their own charm], and that's why I'd love to visit both again.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 휴양형 베트남 vs 도시·교통·관광형 일본 직접 비교"
            }
          ]
        },
        {
          "qid": "ov-q6",
          "qtype": "해외·Q6 첫 해외여행지 추천(일본)",
          "question": "If a friend wanted to travel abroad for the first time, what country would you recommend and why?",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "get around (YT)",
            "easy to navigate",
            "have so much to offer",
            "wide range of experiences"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "If a friend of mine were planning their first overseas trip, I'd probably recommend Japan. The biggest reason is its location. Since Japan is relatively close to Korea, the flight is short, and getting there is pretty convenient.",
              "ko": "첫 해외여행지로는 비행시간이 짧고 가까운 일본을 추천해요."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "Another major advantage is its transportation system. Even if you're visiting for the first time, it's relatively easy to get around by train or subway. Everything is well organized, and the stations are generally clean and [easy to navigate].",
              "ko": "초행자도 기차·지하철로 이동하기(get around) 쉽고 역이 깨끗해 길 찾기가 편합니다(easy to navigate)."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "Japan also has [so much to offer]. You can enjoy modern cities, visit traditional temples, explore shopping districts, and try all kinds of delicious local food. If my friend were traveling with their family, I'd definitely recommend Universal Studios Japan. It's a fantastic place where both adults and children can have a great time.",
              "ko": "현대 도시·전통 사찰·쇼핑·미식·가족이라면 USJ까지 즐길 거리가 풍부해(so much to offer) 입문자에게 최고예요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Most importantly, I think Japan is a great destination for beginners because it's convenient, comfortable, and offers a [wide range of experiences]. I'm sure my friend would have a wonderful time and probably start planning their next overseas trip as soon as they got back!",
              "ko": "돌아오자마자 다음 해외여행을 계획할 만큼 멋진 시간을 보낼 거라 확신합니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 첫 해외여행 입문자에게 일본 추천 (거리·교통·USJ·폭넓은 경험)"
            }
          ]
        },
        {
          "qid": "tw-q1",
          "qtype": "대만·Q1 가장 기억에 남는 해외여행(대만)★★",
          "question": "Tell me about one of your most memorable overseas trips. Where did you go and why was it special?",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "the weather changed dramatically",
            "breathtaking (YT)",
            "looked like a postcard",
            "clean and refreshing",
            "spend quality time (YT)"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "One of my most memorable overseas trips was a recent family trip to Taiwan. It was winter in Korea, but Taiwan was much warmer, almost like autumn. So, I was looking forward to enjoying various outdoor activities.",
              "ko": "최근 가족과 다녀온 대만 여행이 가장 기억에 남아요. 한국은 겨울인데 대만은 가을처럼 따뜻해 야외 활동을 기대했습니다."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "Actually, the first two days were a little disappointing because it was rainy and windy. It felt more like early winter than autumn. But luckily, [the weather changed dramatically] on the third day. The sky was clear, and we finally got some beautiful sunshine. That day, we visited Jiufen, a beautiful hillside town famous for its traditional streets and its atmosphere, which reminds many people of the movie Spirited Away. The scenery was absolutely breathtaking. Every picture we took [looked like a postcard].",
              "ko": "첫 이틀은 비바람이 불어 아쉬웠지만 셋째 날 날씨가 극적으로 개어(changed dramatically) '센과 치히로' 분위기의 지우펀을 찾았고, 찍는 사진마다 엽서 같았어요(looked like a postcard)."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "We also enjoyed Taiwanese food and drinks. I tried different kinds of Kavalan whisky, and I was surprised by how affordable it was. I heard that the tax system for whisky is mainly based on its alcohol content, so I had a chance to compare several different flavors and aromas. I also enjoyed Taiwanese oolong tea. It tasted [clean and refreshing], and I felt like my mind became clearer and my body felt lighter.",
              "ko": "도수 기반 주세 덕분에 합리적 가격의 카발란 위스키를 다양하게 비교 시음하고, 깔끔하고 상쾌한(clean and refreshing) 우롱차를 마시니 몸과 머리가 맑아지는 기분이었습니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Of course, we couldn't miss the local food. We had famous nougat crackers, beef noodle soup, and lots of fresh seafood. Overall, it was a wonderful trip because we enjoyed beautiful scenery, delicious food, and [quality time] together as a family. It was exactly the kind of break I needed.",
              "ko": "누가크래커·우육면·신선한 해산물과 가족과의 소중한 시간까지, 저에게 꼭 필요했던 완벽한 휴식이었어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 대만 중심 답변: 겨울➔가을 날씨 반전 · 지우펀 · 카발란 위스키 · 우롱차 · 누가크래커/우육면/해산물"
            }
          ]
        },
        {
          "qid": "tw-q2",
          "qtype": "대만·Q2 대만에서 주로 한 활동",
          "question": "What did you mainly do during your trip to Taiwan?",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "One of the highlights",
            "coastal hiking trails",
            "great combination of history, nature, food"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "During our trip to Taiwan, we tried to experience as many different things as possible. We visited night markets, traditional temples, and historical buildings. I really enjoyed walking around those places because they gave me a chance to experience Taiwan's history and local culture.",
              "ko": "대만에서는 야시장·전통 사찰·역사 건물을 걸으며 대만의 역사와 현지 문화를 체험하고, 한국과 다른 풍경의 해안 트레킹 코스도 걸었어요."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "We also explored some [coastal hiking trails]. The scenery was quite different from what I usually see in Korea, so it was refreshing.",
              "ko": "하이라이트는 좁은 골목과 전통 상점, 산과 바다가 어우러진 특별한 분위기의 지우펀이었습니다."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "[One of the highlights] was visiting Jiufen. It has narrow streets, traditional shops, and beautiful views of the surrounding mountains and sea. The whole place had a special atmosphere.",
              "ko": "우육면·누가크래커·해산물·카발란 위스키·우롱차까지 역사·자연·미식·현지 문화가 훌륭히 어우러진 여행이었어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "And, of course, food was a big part of our trip. We tried beef noodle soup, nougat crackers, and fresh seafood. I also tasted several kinds of Kavalan whisky and enjoyed Taiwanese oolong tea. I think the best part of traveling is experiencing things that are different from your everyday life. Taiwan offered a [great combination of history, nature, food], and local culture.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 야시장·사찰·해안 트레킹·지우펀·대만 미식/위스키/우롱차"
            }
          ]
        },
        {
          "qid": "tw-q3",
          "qtype": "대만·Q3 예상치 못한 상황(날씨 급변)★",
          "question": "Did anything unexpected happen during your trip to Taiwan? How did you handle it?",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "adjust our plans",
            "Looking back (YT)",
            "stay flexible",
            "make the most of the situation"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "One unexpected thing during our trip to Taiwan was the weather. Before the trip, I expected Taiwan to be warm and pleasant because it was much warmer than Korea in winter.",
              "ko": "대만 여행 중 예상치 못했던 건 날씨였어요. 따뜻할 줄 알았는데 첫 이틀은 비바람이 불어 초겨울처럼 추웠습니다."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "However, the first two days were rainy and windy. It was colder than I expected, almost like early winter. So, we had to [adjust our plans] a little and spend more time visiting indoor attractions, temples, and local markets.",
              "ko": "그래서 계획을 조금 조정해(adjust our plans) 실내 명소·사찰·시장 위주로 먼저 둘러보았어요."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "Fortunately, the weather improved on the third day. It suddenly became sunny, and the sky was incredibly clear. We decided to visit Jiufen that day, and I think we made the right choice. The beautiful scenery and clear sky made the whole experience unforgettable.",
              "ko": "다행히 셋째 날 맑게 개어 지우펀을 다녀온 게 신의 한 수였고, 맑은 하늘과 풍경이 잊지 못할 추억이 됐습니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Looking back, I actually think the unexpected weather made the trip more memorable. It reminded me that things don't always go as planned when you travel, but you can still have a great time if you [stay flexible] and [make the most of the situation].",
              "ko": "돌이켜 보면 유연하게 대처하고 주어진 상황을 최대한 즐기면(make the most of the situation) 계획대로 안 돼도 멋진 여행이 된다는 걸 배웠어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 첫 이틀 비바람 ➔ 실내 일정 조정 ➔ 셋째 날 맑은 지우펀 ➔ 유연함 교훈"
            }
          ]
        },
        {
          "qid": "tw-q4",
          "qtype": "대만·Q4 대만에서 가장 인상 깊었던 점(도시·TSMC)★",
          "question": "What impressed you the most about Taiwan?",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "conscious of the environment",
            "caught my attention",
            "broadening my perspective",
            "at the same time"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "One thing that really impressed me about Taiwan was its urban environment and people's attitude toward public spaces. The cities I visited seemed quite clean and well-maintained. I also got the impression that people were very [conscious of the environment] and public manners. It made me think that there are many things we can learn from Taiwan.",
              "ko": "대만에서 가장 인상 깊었던 첫 번째는 깨끗하고 잘 관리된 도시 환경과 시민들의 높은 환경·공공 예절 의식이었어요."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "Another thing that [caught my attention] was Taiwan's semiconductor industry. As someone who works in the mobile communication software field, I'm naturally interested in technology.",
              "ko": "또 하나 눈길을 끈 건 대만의 반도체 산업이었습니다. 모바일 통신 SW 분야에서 일하다 보니 자연스럽게 기술에 관심이 많거든요."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "I know that TSMC is one of the most important companies in the global semiconductor industry. So, while traveling around Taiwan, I found myself reading about its history, economy, and technology industry.",
              "ko": "글로벌 핵심 기업 TSMC를 떠올리며 여행 내내 대만의 역사·경제·기술 산업을 찾아보게 되었고, 시야가 넓어졌습니다(broadening my perspective)."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "It was interesting because I wasn't just enjoying the trip. I was also learning something new and [broadening my perspective]. I think that's one of the great things about traveling. You can relax, enjoy yourself, and learn something [at the same time].",
              "ko": "휴식과 배움을 동시에 얻을 수 있다는 게 여행의 큰 매력이라고 느꼈어요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 깨끗한 도시/시민 의식 + 모바일 통신 SW 종사자 관점의 TSMC·반도체 산업 시야 확장"
            }
          ]
        },
        {
          "qid": "tw-q5",
          "qtype": "대만·Q5 여행 마지막 날 기분 & 가족 시간★",
          "question": "How did you feel on the last day of your family trip? What did the trip mean to you?",
          "ih_draft": "(1순위 본인 원본 여행 경험 + ChatGPT AL + YouTube 추천 AL 표현)",
          "slide_ref": "My Original + ChatGPT AL",
          "yt_expressions_used": [
            "focus on the present moment",
            "looked after one another",
            "recharge my batteries",
            "tackle challenging projects"
          ],
          "version": "v2.2 AL Master",
          "al_chunks": [
            {
              "label": "도입 · 여행지/상황",
              "en": "Tomorrow is our flight back home, so today is actually the last full day of our family trip. To be honest, I started feeling a little stressed because I knew I had to return to work soon. I have quite a few challenging projects waiting for me.",
              "ko": "귀국 전 마지막 날이라 곧 복귀해 맡아야 할 도전적인 프로젝트들 생각에 살짝 스트레스가 올라왔어요."
            },
            {
              "label": "구체적 활동 · 장면",
              "en": "But I didn't want to waste our last day thinking about work. Instead, I decided to [focus on the present moment] and enjoy every minute with my family.",
              "ko": "하지만 일 걱정으로 마지막 날을 낭비하고 싶지 않아 지금 이 순간에 집중하며(focus on the present moment) 가족과 매 순간을 즐기기로 했습니다."
            },
            {
              "label": "인상적 포인트 · 감정",
              "en": "We took our time, enjoyed the beautiful weather, had delicious food, and took lots of pictures. More importantly, we [looked after one another], laughed together, and made some wonderful memories. I think that's what a good vacation should be about. It's not just about visiting famous places or taking pictures. It's about spending meaningful time with the people you love.",
              "ko": "서로를 챙기고 함께 웃으며 추억을 만들었고, 좋은 휴가는 유명 관광지보다 사랑하는 사람들과 의미 있는 시간을 보내는 것임을 느꼈어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I really hope this trip helps me [recharge my batteries]. When I get back to work, I want to feel refreshed and ready to [tackle all those challenging projects]. I know I'll miss this trip, but I'm also happy that we made the most of our time together.",
              "ko": "이번 여행으로 에너지를 재충전해(recharge my batteries) 복귀 후 어려운 프로젝트들에 힘차게 도전(tackle challenging projects)하고 싶습니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-28",
              "version": "v2.2 AL Master",
              "note": "원본 국내/해외/대만 여행 마스터 반영: 복귀 스트레스 ➔ 현재 순간 집중 & 가족 사랑 ➔ 재충전 후 도전적 프로젝트 복귀"
            }
          ]
        }
      ],
      "version": "v2.2 AL Master",
      "ih_script": "Korea is surrounded by sea on three sides, and Jeju Island is my favorite. It's a 1-hour flight, rental cars are super convenient, and it's easy to find ocean-view rooms.",
      "al_chunks": [
        {
          "label": "도입 · 여행지/상황",
          "en": "Absolutely! I really enjoy traveling within Korea. You might think Korea is a relatively small country, but there's actually a lot more to explore than people might expect.",
          "ko": "한국이 작아 보일지 몰라도 생각보다 탐험할 곳이 정말 많아요(a lot more to explore)."
        },
        {
          "label": "구체적 활동 · 장면",
          "en": "One thing I particularly love is the variety of scenery. Since Korea is surrounded by the sea on three sides, there are plenty of beautiful coastal areas and islands to visit. Jeju Island, for example, almost feels like an overseas destination because of its stunning ocean views and unique atmosphere.",
          "ko": "삼면이 바다라 아름다운 해안과 섬이 많고, 특히 제주도는 멋진 오션뷰와 독특한 분위기로 해외여행 같은 기분이 듭니다."
        },
        {
          "label": "인상적 포인트 · 감정",
          "en": "Another big advantage is convenience. I can easily book a flight, rent a car, and explore different parts of the island [at my own pace]. Plus, there are so many great restaurants, cafés, and local markets to check out.",
          "ko": "항공편 예약 후 렌터카로 제 속도대로(at my own pace) 맛집·카페·시장을 편하게 둘러볼 수 있어요."
        },
        {
          "label": "AL 마무리 · 정리",
          "en": "What I really like about domestic travel is that I can enjoy [a proper vacation] without spending too much time or money on complicated travel arrangements. So, whenever I need a break from my busy daily routine, domestic travel is always a great option.",
          "ko": "복잡한 준비나 큰 비용 없이 제대로 된 휴가(proper vacation)를 즐길 수 있어 바쁜 일상에서 쉬고 싶을 때 최고의 선택입니다."
        }
      ],
      "key_expressions": [
        "freeze that moment in time",
        "the weather changed dramatically",
        "looked like a postcard",
        "had a blast",
        "great value for money",
        "adjust our plans",
        "make the most of the situation",
        "focus on the present moment",
        "tackle challenging projects"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S092·S093 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        },
        {
          "date": "2026-12-27",
          "version": "v2.0 ChatGPT+YT AL",
          "note": "1순위 Merge 규칙 적용: ChatGPT 해외·국내여행 6대 AL 질문(일본 USJ · 베트남 리조트/택시 · 국내 vs 해외 비교 + 전략 치트시트) 결합 완료"
        },
        {
          "date": "2026-12-26",
          "version": "v2.1 AL",
          "note": "일본 여행 중 택시 과다 청구(overcharged) 경험과 우버 앱을 통한 환급 신청 에피소드를 Q6 답변에 자연스럽게 녹여내어 생생한 현지 팁을 보완함."
        },
        {
          "date": "2026-12-28",
          "version": "v2.1 AL",
          "note": "국내여행 단독 콤보 5문항(Q7 제주도 · Q8 강원도 드라이브 · Q9 준비물 · Q10 부산 불꽃놀이 · Q11 차키 분실) 보강 완료"
        },
        {
          "date": "2026-12-28",
          "version": "v2.2 AL Master",
          "note": "2025-10-20 본인 원본 국내(6)·해외(6) + 최근 대만 가족여행(5) 총 17대 AL 질문 마스터 통합 완료"
        }
      ],
      "source_priority": "🥇 Priority 1 · 본인 원본 + ChatGPT + YT AL",
      "strategy_sheet": {
        "core_stories": [
          {
            "title": "Story 1. 제주도 국내여행 (일반/추천)",
            "summary": "비행기 1시간·렌터카·봄/가을 시원한 바닷바람·오션뷰 카페·흑돼지/해산물·전통시장·해외 같은 분위기",
            "apply_to": "국내 Q1, Q2, Q4, Q5, Q6"
          },
          {
            "title": "Story 2. 강원도 가족여행★★ (기억에 남는 국내)",
            "summary": "가을 해변 숙소·등대 불빛 바다 반사·예상치 못한 불꽃놀이·킹크랩/대게/회 & Sauvignon Blanc·귀가 교통체증",
            "apply_to": "국내 Q3, 아름다운 장소"
          },
          {
            "title": "Story 3. 베트남 해외여행 (휴양/가족)",
            "summary": "가성비 비치 리조트 2~3일·수영/카약/스노클링·조식 해산물 뷔페·저녁 바비큐·현지 시장·전통 마사지 + 택시 번역앱",
            "apply_to": "해외 Q2, Q3, Q4, Q5"
          },
          {
            "title": "Story 4. 일본 가족여행 (도시/교통/추천)",
            "summary": "짧은 비행·정시 열차/지하철·깨끗한 거리/마트·USJ 슈퍼 닌텐도 월드·정성스러운 레스토랑",
            "apply_to": "해외 Q1, Q5, Q6"
          },
          {
            "title": "Story 5. 최근 대만 가족여행★★ (최강 통합 스토리)",
            "summary": "첫 이틀 비바람➔셋째 날 맑은 지우펀(엽서 풍경)·카발란 위스키(도수 주세)/우롱차/누가크래커/우육면·깨끗한 도시/TSMC 반도체·마지막 날 가족 재충전",
            "apply_to": "대만 Q1~Q5, 해외 기억/돌발/인상"
          }
        ],
        "power_sentences": [
          {
            "en": "I was so happy that I actually wished I could freeze that moment in time.",
            "ko": "(강원도 AL 결정타!) 너무 행복해서 그 순간을 영원히 멈춰두고 싶었어요."
          },
          {
            "en": "The only downside was the terrible traffic on our way home, but even that couldn't ruin the trip.",
            "ko": "유일한 단점은 귀가 교통체증이었지만 그것도 여행을 망칠 순 없었어요."
          },
          {
            "en": "The weather changed dramatically on the third day, and every picture we took looked like a postcard.",
            "ko": "셋째 날 날씨가 극적으로 바뀌었고 찍는 사진마다 엽서 같았어요. (대만 지우펀)"
          },
          {
            "en": "We had to adjust our plans, stay flexible, and make the most of the situation.",
            "ko": "일정을 조정하고 유연하게 대처하며 주어진 상황을 최대한 즐겼어요. (돌발 만능)"
          },
          {
            "en": "I decided to focus on the present moment and recharge my batteries to tackle challenging projects.",
            "ko": "지금 이 순간에 집중해 재충전하고, 복귀 후 도전적인 프로젝트에 맞서기로 했어요."
          },
          {
            "en": "We had a blast exploring Super Nintendo World, and a lot of care went into every dish.",
            "ko": "슈퍼 닌텐도 월드에서 정말 신나게 놀았고, 모든 음식에 정성이 담겨 있었어요."
          },
          {
            "en": "Vietnam offers great value for money and traditional massages that get rid of all travel fatigue.",
            "ko": "베트남은 가성비가 뛰어나고 전통 마사지로 여행 피로를 말끔히 풀 수 있어요."
          },
          {
            "en": "When I want to get out of my comfort zone, I choose overseas travel.",
            "ko": "익숙한 환경에서 벗어나고 싶을 땐 해외여행을 선택해요."
          }
        ],
        "applied_questions": [
          {
            "q": "What do you prefer, sightseeing, shopping, or relaxing?",
            "angle": "해외 Q2, Q3 (베트남 휴양 + 관광 밸런스)"
          },
          {
            "q": "Tell me about a memorable overseas trip.",
            "angle": "대만 Q1 (지우펀·카발란·우롱차) 또는 해외 Q1 (일본 USJ)"
          },
          {
            "q": "What are the differences between Vietnam and Japan?",
            "angle": "해외 Q5 (휴양형 베트남 vs 도시·교통형 일본)"
          },
          {
            "q": "What do you usually buy at local markets?",
            "angle": "국내 Q4 (지역 특산물·간식·기념품)"
          },
          {
            "q": "What season do you prefer for domestic travel?",
            "angle": "국내 Q2 (제주도 봄·가을)"
          },
          {
            "q": "Describe a beautiful place you visited.",
            "angle": "국내 Q3 (강원도 등대 야경·불꽃놀이) 또는 대만 Q1 (지우펀)"
          },
          {
            "q": "What do you usually do with your family on vacation?",
            "angle": "국내 Q3 (강원도) · 해외 Q2 (베트남) · 대만 Q5 (마지막 날 가족 시간)"
          }
        ],
        "study_strategy": [
          "1단계 핵심 5대 스토리 마스터: 제주도(국내 일반) · 강원도(등대/불꽃놀이/와인★★) · 베트남(리조트 휴양) · 일본(도시/USJ) · 대만(지우펀/카발란/TSMC/마지막날★★).",
          "IH ➔ AL 핵심 전환: 'We had seafood and wine. It was delicious.' 대신 'I was so happy that I actually wished I could freeze that moment in time.'처럼 당시 감정과 의미를 전달!",
          "대만 팁: '대만 Q1(가장 기억에 남는 해외여행)'을 중심 축으로 익힌 뒤, 날씨(Q3)·도시/TSMC(Q4)·마지막 날(Q5)을 질문에 맞게 꺼내 쓰기."
        ]
      },
      "grammar_audit": []
    },
    {
      "id": "survey-cafe-cooking",
      "bucket": "survey",
      "bucket_label": "🎯 Survey 핵심",
      "topic": "카페 & 요리하기 (Cafe 12 AL + Cooking)",
      "korean_outline": "혼자(아메리카노·핸드드립·원두정보·조용한 분위기) · 동료(그룹장 업무 고민·해결책 공감) · 가족(여행 중 케이크·빵·예쁜 인테리어 힐링) · 10년 만에 미국 유학 친구와 카페 재회(AI/통신 트렌드·번아웃 위로★★) + 가족 집밥.",
      "questions": [
        {
          "qid": "cafe-q1",
          "qtype": "Q1 커피 취향★",
          "question": "What kind of coffee do you usually drink? What do you like about it?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "rich aroma",
            "pour-over coffee",
            "freshly brewed coffee",
            "little ritual",
            "tend to look for (YT)"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, I'm a big fan of Americano. I know some people prefer sweet coffee drinks, but I personally enjoy the [rich aroma] and slightly bitter taste of a good cup of coffee.",
              "ko": "저는 아메리카노 팬이에요. 달콤한 음료보다 좋은 커피의 풍부한 향(rich aroma)과 은은한 씁쓸함을 즐깁니다."
            },
            {
              "label": "상황 전개 · 스토리",
              "en": "Actually, I'm quite interested in the quality of coffee beans. When I visit a coffee shop by myself, I tend to look for places that serve good [pour-over coffee] and provide information about their beans.",
              "ko": "혼자 카페에 갈 땐 핸드드립(pour-over coffee)을 잘 내리고 원두 정보를 제공하는 곳을 찾아요."
            },
            {
              "label": "감정 · 공감 포인트",
              "en": "I enjoy learning about where the beans come from and what makes their flavor different.",
              "ko": "원두의 산지와 풍미 차이를 알아가는 게 참 흥미롭습니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "You know, there's something really satisfying about taking a sip of [freshly brewed coffee] and enjoying its rich aroma. For me, drinking coffee isn't just about getting caffeine. It's more like a [little ritual] that helps me relax and enjoy my own time.",
              "ko": "갓 내린 커피 한 모금의 향을 즐기는 건 단순한 카페인 섭취가 아니라 휴식과 나만의 시간을 주는 작은 의식(little ritual)이에요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 카페 3-Persona(혼자/동료/가족) & 10년 만의 재회 AL 스크립트 + 유튜브 표현 결합"
            }
          ]
        },
        {
          "qid": "cafe-q2",
          "qtype": "Q2 선호 카페 묘사",
          "question": "Describe the kind of coffee shop you like to visit.",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "pour-over coffee",
            "flavor characteristics",
            "peaceful atmosphere",
            "sit back"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I'm particularly fond of quiet and cozy coffee shops. / When I go to a café alone, I prefer places that specialize in good-quality coffee, especially places that serve [pour-over coffee].",
              "ko": "조용하고 아늑한 카페를 특히 좋아해요. 혼자 갈 땐 핸드드립 등 커피 품질에 집중하는 스페셜티 카페를 선호합니다."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "I also like cafés that provide information about their coffee beans, such as their origin and [flavor characteristics]. I find that kind of information quite interesting because it helps me appreciate the coffee even more. / Another important thing is the atmosphere. I don't really like noisy or crowded places when I'm alone. I'd rather find a quiet corner, [sit back], and enjoy my coffee without being disturbed.",
              "ko": "원두의 원산지와 풍미 특성 정보를 제공하면 커피를 더 깊이 음미할 수 있어 흥미로워요."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "I guess what I'm looking for is a place where I can enjoy both good coffee and some peaceful time to myself. That's my idea of a perfect coffee shop.",
              "ko": "시끄러운 곳보다 조용한 구석에 편히 앉아(sit back) 방해받지 않고 좋은 커피와 평화로운 시간을 함께 누리는 게 제 이상적인 카페입니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 카페 3-Persona(혼자/동료/가족) & 10년 만의 재회 AL 스크립트 + 유튜브 표현 결합"
            }
          ]
        },
        {
          "qid": "cafe-q3",
          "qtype": "Q3 방문 3가지 이유★",
          "question": "Why do you like going to coffee shops?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "rich aroma",
            "have a lot in common",
            "work-related challenges",
            "spend quality time (YT)"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, there are actually three main reasons why I enjoy visiting coffee shops. / First, I sometimes go there by myself. I really enjoy the [rich aroma] of coffee, especially a good Americano or freshly brewed drip coffee. I like finding a quiet café where I can enjoy my own coffee preferences and organize my thoughts.",
              "ko": "카페를 즐기는 세 가지 이유가 있어요. 첫째, 혼자 조용한 카페에서 아메리카노·드립 커피 향을 즐기며 생각을 정리합니다."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "Second, I sometimes visit cafés with my coworkers, especially people who have similar roles and responsibilities at work. We [have a lot in common], so we can talk openly about our [work-related challenges] and share ideas on how to deal with them. It's actually quite helpful because we can learn from each other's experiences. / And finally, I love visiting cafés with my family. My wife and kids aren't really into coffee as much as I am. They prefer cakes, pastries, and other sweet treats. So we usually look for cozy and beautiful cafés where everyone can enjoy something they like.",
              "ko": "둘째, 비슷한 직무·보직의 동료들과 업무상 어려움(work-related challenges)을 솔직히 나누고 해결책을 함께 고민해요."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "So, as you can see, I enjoy coffee shops for different reasons. They give me a chance to relax, connect with my coworkers, and [spend quality time] with my family.",
              "ko": "셋째, 케이크와 빵을 좋아하는 아내·아이들과 예쁘고 아늑한 카페에서 소중한 가족 시간(spend quality time)을 보냅니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 카페 3-Persona(혼자/동료/가족) & 10년 만의 재회 AL 스크립트 + 유튜브 표현 결합"
            }
          ]
        },
        {
          "qid": "cafe-q4",
          "qtype": "Q4 혼자 vs 함께",
          "question": "Do you prefer going to coffee shops alone or with other people?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "specialty coffee",
            "own little escape",
            "work-related concerns",
            "take my time (YT)"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Actually, I enjoy both, but the experience is quite different depending on who I'm with. / When I go alone, I prefer quiet [specialty coffee] shops. I usually order an Americano or pour-over coffee and take my time enjoying its aroma and flavor. It's my [own little escape] from a busy work schedule.",
              "ko": "누구와 가느냐에 따라 완전히 다른 매력이 있어 둘 다 즐겨요. 혼자 갈 땐 조용한 스페셜티 카페가 바쁜 업무에서 벗어나는 작은 도피처가 됩니다."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "When I go with my coworkers, I usually choose a comfortable café where we can have a good conversation. Since we have similar job responsibilities, we can share our [work-related concerns] and give each other useful advice. / But when I go with my family, things are a little different. My wife and kids love cakes and pastries, so we tend to choose pretty and cozy cafés with a nice selection of desserts.",
              "ko": "동료와 갈 땐 대화하기 편한 곳에서 업무 고민과 조언을 나누고, 가족과 갈 땐 디저트가 맛있고 예쁜 카페를 골라요."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "So, I wouldn't say I prefer one over the other. Each experience gives me something different, and that's what makes visiting cafés enjoyable.",
              "ko": "각각 다른 즐거움을 주기 때문에 어느 한쪽만 고르기 어렵습니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 카페 3-Persona(혼자/동료/가족) & 10년 만의 재회 AL 스크립트 + 유튜브 표현 결합"
            }
          ]
        },
        {
          "qid": "cafe-q5",
          "qtype": "Q5 동료와 대화",
          "question": "What do you usually do when you visit a coffee shop with your coworkers?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "quite demanding (YT)",
            "share our experiences",
            "come up with practical solutions (YT)",
            "what you're going through",
            "recharge both mentally and emotionally"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Well, I sometimes visit coffee shops with coworkers who have similar roles and responsibilities to mine. / You know, working in the mobile communications industry can be [quite demanding]. As group leaders, we have to deal with all kinds of challenges, from technical problems to managing people and meeting project deadlines.",
              "ko": "모바일 통신 업계에서 그룹장으로서 기술 문제·인력 관리·마감 등 까다로운 과제(quite demanding)를 다루는 비슷한 보직 동료들과 카페에 자주 가요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "So, when we get together at a café, we often talk about the difficulties we're facing at work. / What's interesting is that we can really understand each other's situations because we have similar responsibilities. We [share our experiences], exchange ideas, and sometimes even [come up with practical solutions].",
              "ko": "입장이 비슷해 서로 상황을 깊이 이해하고, 경험을 나누다 보면 실용적인 해결책(come up with practical solutions)이 나오기도 합니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "It's not always about work, though. We also talk about our families and everyday lives. / I think these conversations are really valuable because sometimes all you need is someone who understands [what you're going through]. In that sense, having coffee with coworkers is a great way to [recharge both mentally and emotionally].",
              "ko": "가족과 일상 이야기도 나누며 내 상황을 이해해 주는 사람과 대화하는 것만으로 정신적·감정적으로 큰 재충전이 돼요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 카페 3-Persona(혼자/동료/가족) & 10년 만의 재회 AL 스크립트 + 유튜브 표현 결합"
            }
          ]
        },
        {
          "qid": "cafe-q6",
          "qtype": "Q6 10년 만의 재회★★",
          "question": "Tell me about a memorable experience you had at a coffee shop.",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "catch up on",
            "What made the meeting even more interesting (YT)",
            "go through burnout",
            "relate to each other's situations",
            "looking back (YT)"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Oh, I have a really memorable experience I'd like to share. / A while ago, I met one of my close friends at a coffee shop. He had spent many years studying and working in the United States, so we hadn't seen each other in almost ten years. Can you imagine that? Ten whole years!",
              "ko": "미국 유학과 직장 생활을 마친 친한 친구를 무려 10년 만에 카페에서 재회한 기억이 가장 남아요."
            },
            {
              "label": "상황 전개 · 스토리",
              "en": "We had so much to [catch up on]. We talked about our families, our daily lives, and what had happened over the years. / But what made the meeting even more interesting was that we were both working as group leaders in different technology fields. He's in the AI field, while I'm in mobile communications. So naturally, we spent quite a bit of time discussing the latest technology trends and what the future might look like.",
              "ko": "밀린 가족·일상 이야기를 나누다 보니, 친구는 AI 분야·저는 모바일 통신 분야의 그룹장으로 일하고 있어 자연스럽게 최신 기술 트렌드를 깊이 토론했습니다."
            },
            {
              "label": "감정 · 공감 포인트",
              "en": "But there was something even more meaningful about that conversation. He told me that he had recently gone through a [period of burnout], which was surprisingly similar to what I had been experiencing. / As a result, we could really [relate to each other's situations]. It was comforting to realize that I wasn't the only one going through that kind of experience.",
              "ko": "무엇보다 친구가 최근 겪은 번아웃(period of burnout)이 제 경험과 놀랍도록 닮아 서로의 상황에 깊이 공감(relate to each other's situations)하며 혼자가 아니라는 큰 위로를 받았어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I left the café feeling much better and more encouraged. [Looking back], it wasn't just a coffee meeting. It was a meaningful conversation with an old friend who truly understood me. That's definitely one of my most memorable coffee shop experiences.",
              "ko": "돌이켜 보면(looking back) 단순한 커피 만남을 넘어 나를 진심으로 이해해 주는 오랜 친구에게 큰 힘을 얻은 최고의 기억입니다."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 카페 3-Persona(혼자/동료/가족) & 10년 만의 재회 AL 스크립트 + 유튜브 표현 결합"
            }
          ]
        },
        {
          "qid": "cafe-q7",
          "qtype": "Q7 가족·여행 힐링",
          "question": "What do you enjoy about visiting coffee shops with your family?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "specialty coffee",
            "take a break from sightseeing",
            "incredibly relaxing (YT)",
            "creating little memories"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I really enjoy visiting cozy and beautiful coffee shops with my wife and kids, especially when we're traveling. / Actually, my family has a slightly different taste in cafés compared to me. I'm more interested in coffee itself, especially Americano and [specialty coffee]. But my wife and kids are more into cakes, pastries, and other sweet desserts.",
              "ko": "저는 커피 자체를 좋아하지만 아내와 아이들은 케이크·빵 등 달콤한 디저트를 좋아해, 함께 갈 땐 디저트가 맛있고 인테리어가 아늑한 카페를 찾아요."
            },
            {
              "label": "구체적 디테일 · 이유",
              "en": "So, when we choose a café together, we usually look for a place with delicious desserts, a comfortable atmosphere, and a nice interior. / You know, when we're traveling, visiting a beautiful café gives us a chance to [take a break from sightseeing] and just enjoy the moment. We can sit down, have some delicious treats, take pictures, and talk about our trip.",
              "ko": "특히 여행 중 관광하다 잠시 쉬며(take a break from sightseeing) 디저트를 먹고 사진 찍고 여행 이야기를 나누는 순간이 정말 힐링됩니다."
            },
            {
              "label": "감정 · AL 마무리",
              "en": "I find those moments really relaxing and healing. For me, it's not just about having coffee or dessert. It's about [creating little memories] with my family.",
              "ko": "단순히 커피와 디저트를 먹는 게 아니라 가족과 소소한 추억을 만드는 시간이에요."
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 카페 3-Persona(혼자/동료/가족) & 10년 만의 재회 AL 스크립트 + 유튜브 표현 결합"
            }
          ]
        },
        {
          "qid": "cafe-q8",
          "qtype": "Q8 의미 있는 대화",
          "question": "Tell me about a time when you had a meaningful conversation at a coffee shop.",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "catch up on",
            "stuck with me",
            "work-related stress",
            "feel understood",
            "reconnecting with an old friend"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I remember meeting an old friend at a coffee shop after almost ten years. He had been living in the United States for many years, studying and working there, so we had a lot to [catch up on].",
              "ko": "미국에서 오래 지내다 10년 만에 만난 오랜 친구와 가족·근황에 이어 AI와 모바일 통신 분야 그룹장으로서의 커리어와 최신 기술을 이야기했어요."
            },
            {
              "label": "상황 전개 · 스토리",
              "en": "At first, we talked about our families and how our lives had changed over the years. Then we started talking about our careers and the latest developments in technology. Interestingly, we're both group leaders now, although we work in different fields. He's involved in AI, and I'm working in mobile communications.",
              "ko": "가장 기억에 남은(stuck with me) 건 업무 스트레스와 번아웃에 대한 대화였는데, 비슷한 시기를 겪은 친구 덕분에 이해받고 혼자가 아니라는 느낌(feel understood)을 받았습니다."
            },
            {
              "label": "감정 · 공감 포인트",
              "en": "One thing that really stuck with me was our conversation about [work-related stress]. He shared his recent [experience with burnout], and I realized that he had gone through something very similar to what I was experiencing. That made me feel understood and less alone.",
              "ko": "다른 사람에겐 쉽게 못 할 속마음을 털어놓을 수 있었던 정말 값진 재회였어요."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I think that's one of the best things about [reconnecting with an old friend]. You can share things that you might not easily talk about with other people. It was a really meaningful meeting, and I'm glad we had that chance to [catch up].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 카페 3-Persona(혼자/동료/가족) & 10년 만의 재회 AL 스크립트 + 유튜브 표현 결합"
            }
          ]
        },
        {
          "qid": "cafe-q9",
          "qtype": "Q9 카페 문화 변화",
          "question": "How have coffee shops changed over the years?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "specialty coffee",
            "brewing methods",
            "become much more popular (YT)",
            "important part of our lifestyle"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "I think coffee shops have changed quite a lot over the years. In the past, people mainly visited cafés to have a quick cup of coffee or meet their friends for a casual conversation.",
              "ko": "과거엔 간단히 커피를 마시거나 수다 떠는 공간이었지만, 요즘은 원두 원산지와 추출 방식에 집중하는 스페셜티 카페와 가족·여행객을 위한 대형 디저트 카페로 크게 발전했어요."
            },
            {
              "label": "상황 전개 · 스토리",
              "en": "But these days, coffee shops offer much more than that. For example, there are [specialty coffee] shops that focus on the quality of their beans and [brewing methods]. They even provide detailed information about where the beans come from and how they taste.",
              "ko": "각자의 취향과 목적에 맞춰 카페를 고를 수 있게 된 변화가 좋고, 이제 카페는 우리 라이프스타일의 중요한 일부가 되었습니다."
            },
            {
              "label": "감정 · 공감 포인트",
              "en": "Also, many cafés have become popular places for families and travelers. They offer beautiful interiors, comfortable seating, and all kinds of desserts.",
              "ko": ""
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Personally, I really like this change because people can now choose a café based on their own interests and preferences. Some people want a quiet place to relax, while others want to enjoy desserts with their families or [catch up] with friends. I think coffee shops have become an [important part of our lifestyle].",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 카페 3-Persona(혼자/동료/가족) & 10년 만의 재회 AL 스크립트 + 유튜브 표현 결합"
            }
          ]
        },
        {
          "qid": "cafe-q10",
          "qtype": "Q10 카페의 의미",
          "question": "What makes a coffee shop special to you?",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "aromatic coffee",
            "more than enough",
            "create meaningful memories",
            "just as much as"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "For me, a special coffee shop is not necessarily a famous or expensive one. It really depends on the experience I have there.",
              "ko": "유명하거나 비싼 곳보다 그곳에서 하는 경험이 카페를 특별하게 만들어요. 혼자일 땐 향긋한 커피와 고요함이면 충분합니다(more than enough)."
            },
            {
              "label": "상황 전개 · 스토리",
              "en": "When I'm alone, a good cup of [aromatic coffee] and a quiet atmosphere are [more than enough] to make me happy.",
              "ko": "동료와는 서로를 지지하는 소통, 가족과는 달콤한 디저트와 휴식이 특별함을 만들어 주죠."
            },
            {
              "label": "감정 · 공감 포인트",
              "en": "When I'm with my coworkers, it's the opportunity to share our challenges and support each other that makes the experience special. And when I'm with my family, it's all about enjoying delicious desserts and spending relaxing time together.",
              "ko": "결국 커피 자체만큼이나 함께하는 사람과 분위기가 중요하며, 평범한 일상 속에서 의미 있는 추억을 만드는 공간이 좋은 카페입니다."
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Actually, I think the people you're with and the atmosphere of the place matter [just as much as] the coffee itself. That's why I believe a good coffee shop is a place where you can [create meaningful memories], even through simple everyday moments.",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 카페 3-Persona(혼자/동료/가족) & 10년 만의 재회 AL 스크립트 + 유튜브 표현 결합"
            }
          ]
        },
        {
          "qid": "cafe-q11",
          "qtype": "RP·Q11 카페 문의",
          "question": "Call a coffee shop and ask three or four questions about its coffee and atmosphere.",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "I just had a couple of quick questions (YT)",
            "pour-over coffee",
            "flavor profiles",
            "peaceful atmosphere"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Hello! I heard that your café serves [specialty coffee], and I'm interested in visiting. I just had a couple of quick questions.",
              "ko": "안녕하세요! 스페셜티 커피를 판다고 해서 몇 가지 여쭤보려고(just had a couple of quick questions) 전화드렸습니다."
            },
            {
              "label": "상황 전개 · 스토리",
              "en": "First, do you serve [pour-over coffee] as well as regular Americano? Also, do you provide information about the coffee beans, such as their origin and [flavor profiles]? I'm quite interested in trying different kinds of coffee beans.",
              "ko": "일반 아메리카노 외에 핸드드립 커피도 있는지, 원두 산지와 풍미 특성(flavor profiles) 정보도 제공하시는지 궁금해요."
            },
            {
              "label": "감정 · 공감 포인트",
              "en": "And one more thing. Is your café usually quiet, especially during the afternoon? I prefer a [peaceful atmosphere] where I can enjoy my coffee.",
              "ko": "그리고 오후 시간대에 보통 조용한 편인가요? 평화로운 분위기에서 커피를 즐기고 싶거든요. 안내 감사합니다, 곧 방문할게요!"
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "Oh, that sounds great! Thank you so much for the information. I hope to visit your café soon. Have a great day!",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 카페 3-Persona(혼자/동료/가족) & 10년 만의 재회 AL 스크립트 + 유튜브 표현 결합"
            }
          ]
        },
        {
          "qid": "cafe-q12",
          "qtype": "RP·Q12 주문 오류 해결",
          "question": "You ordered a coffee, but received the wrong drink. Explain the problem and suggest a solution.",
          "ih_draft": "(1순위 ChatGPT AL + 유튜브 추천 AL 표현 결합 스크립트)",
          "slide_ref": "ChatGPT AL + YT",
          "yt_expressions_used": [
            "a little mistake with my order",
            "Would you mind checking",
            "replace it with",
            "I really appreciate it"
          ],
          "version": "v2.0 ChatGPT+YT AL",
          "al_chunks": [
            {
              "label": "도입 · 핵심 답변",
              "en": "Excuse me! I think there might be [a little mistake with my order]. I actually ordered an Americano, but I received a latte instead.",
              "ko": "실례합니다! 주문에 작은 착오가 있는 것 같아요. 아메리카노를 주문했는데 라떼가 나왔습니다."
            },
            {
              "label": "상황 전개 · 스토리",
              "en": "I'm sorry, but I don't think this is what I ordered. [Would you mind checking] my order again?",
              "ko": "주문을 다시 한 번 확인해 주실 수 있을까요? 가능하면 아메리카노로 바꿔 주시면 감사하겠습니다."
            },
            {
              "label": "감정 · 공감 포인트",
              "en": "If possible, could you [replace it with] an Americano? I understand that mistakes can happen, so there's no problem at all.",
              "ko": "실수는 누구나 할 수 있으니 괜찮아요. 새로 만들어 주시는 동안 기꺼이 기다리겠습니다. 도와주셔서 정말 감사해요!"
            },
            {
              "label": "AL 마무리 · 정리",
              "en": "I'll be happy to wait while you prepare the correct drink. Thanks for your help. [I really appreciate it]!",
              "ko": ""
            }
          ],
          "evolution_log": [
            {
              "date": "2026-12-27",
              "version": "v2.0 ChatGPT+YT AL",
              "note": "1순위 Merge 규칙 적용: ChatGPT 카페 3-Persona(혼자/동료/가족) & 10년 만의 재회 AL 스크립트 + 유튜브 표현 결합"
            }
          ]
        },
        {
          "qid": "cooking-q2",
          "qtype": "요리·Q13 가족 집밥 (PPT)",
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
      "version": "v2.0 ChatGPT+YT AL",
      "ih_script": "I enjoy visiting cozy coffee shops near my home on weekends. Sometimes small funny mistakes happen when ordering with mobile apps.",
      "al_chunks": [
        {
          "label": "도입 · 핵심 답변",
          "en": "Well, I'm a big fan of Americano. I know some people prefer sweet coffee drinks, but I personally enjoy the [rich aroma] and slightly bitter taste of a good cup of coffee.",
          "ko": "저는 아메리카노 팬이에요. 달콤한 음료보다 좋은 커피의 풍부한 향(rich aroma)과 은은한 씁쓸함을 즐깁니다."
        },
        {
          "label": "상황 전개 · 스토리",
          "en": "Actually, I'm quite interested in the quality of coffee beans. When I visit a coffee shop by myself, I tend to look for places that serve good [pour-over coffee] and provide information about their beans.",
          "ko": "혼자 카페에 갈 땐 핸드드립(pour-over coffee)을 잘 내리고 원두 정보를 제공하는 곳을 찾아요."
        },
        {
          "label": "감정 · 공감 포인트",
          "en": "I enjoy learning about where the beans come from and what makes their flavor different.",
          "ko": "원두의 산지와 풍미 차이를 알아가는 게 참 흥미롭습니다."
        },
        {
          "label": "AL 마무리 · 정리",
          "en": "You know, there's something really satisfying about taking a sip of [freshly brewed coffee] and enjoying its rich aroma. For me, drinking coffee isn't just about getting caffeine. It's more like a [little ritual] that helps me relax and enjoy my own time.",
          "ko": "갓 내린 커피 한 모금의 향을 즐기는 건 단순한 카페인 섭취가 아니라 휴식과 나만의 시간을 주는 작은 의식(little ritual)이에요."
        }
      ],
      "key_expressions": [
        "rich aroma",
        "pour-over coffee",
        "specialty coffee",
        "work-related challenges",
        "relate to each other's situations",
        "go through burnout",
        "feel understood",
        "catch up on",
        "take a break from sightseeing",
        "create meaningful memories"
      ],
      "evolution_log": [
        {
          "date": "2026-12-26",
          "version": "v1.0 AL",
          "note": "오픽노잼 S002 + YT강의 IH 원본 + 유튜브 7강 AL 표현 결합 1차 AL Baseline 생성"
        },
        {
          "date": "2026-12-27",
          "version": "v2.0 ChatGPT+YT AL",
          "note": "1순위 Merge 규칙 적용: ChatGPT 카페 12대 AL 질문(혼자/동료/가족 + 10년 만의 재회★★ + RP 2종) + 유튜브 표현 결합 완료"
        }
      ],
      "source_priority": "🥇 Priority 1 · ChatGPT + YT AL (카페 12 + 요리 PPT)",
      "strategy_sheet": {
        "core_stories": [
          {
            "title": "Story 1. My Coffee, My Time (혼자)",
            "summary": "아메리카노·핸드드립(pour-over)·원두 산지/풍미 정보·조용한 스페셜티 카페에서 나만의 의식(little ritual)",
            "apply_to": "Q1, Q2, Q3, Q4, Q10, Q11"
          },
          {
            "title": "Story 2. Coffee and Connection (동료 & 10년 만의 친구★★)",
            "summary": "비슷한 보직 그룹장 동료와 업무 고민·해결책 공감 + 미국 유학 후 10년 만에 재회한 AI 그룹장 친구와 번아웃 공감·위로",
            "apply_to": "Q5, Q6, Q8"
          },
          {
            "title": "Story 3. Coffee and Family Time (가족 & 여행)",
            "summary": "케이크·빵을 좋아하는 아내와 아이들을 위한 예쁘고 아늑한 디저트 카페 · 여행 중 관광 후 힐링",
            "apply_to": "Q3, Q4, Q7, Q10"
          }
        ],
        "power_sentences": [
          {
            "en": "It's more about the experience than the coffee itself.",
            "ko": "커피 자체보다 그 경험이 더 중요하다."
          },
          {
            "en": "I really enjoy the rich aroma of freshly brewed coffee.",
            "ko": "갓 내린 커피의 풍부한 향을 정말 좋아한다."
          },
          {
            "en": "We can openly share the challenges we're facing at work.",
            "ko": "직장에서 겪는 어려움을 솔직하게 공유할 수 있다."
          },
          {
            "en": "We could really relate to each other's situations.",
            "ko": "우리는 서로의 상황에 깊이 공감할 수 있었다."
          },
          {
            "en": "It was comforting to know that I wasn't alone.",
            "ko": "나만 그런 것이 아니라는 사실이 위로가 되었다."
          },
          {
            "en": "We had almost ten years of stories to catch up on.",
            "ko": "거의 10년 동안 쌓인 이야기가 있었다."
          },
          {
            "en": "It's a nice way to unwind and recharge.",
            "ko": "긴장을 풀고 재충전하기 좋은 방법이다."
          },
          {
            "en": "It's all about creating little memories with my family.",
            "ko": "가족과 소소한 추억을 만드는 것이 전부다."
          }
        ],
        "applied_questions": [
          {
            "q": "친구 / 사람들과의 만남 / 스트레스 해소 / 기억에 남는 대화",
            "angle": "Q6 '10년 만의 재회 ➔ AI/통신 기술 ➔ 번아웃 공감 ➔ 위로' 5단 스토리 그대로 재활용!"
          }
        ],
        "study_strategy": [
          "최강 1순위 암기: Q6 '10년 만의 재회' 5단 공식 ➔ Situation(10년 만의 재회) ➔ Connection(AI/통신 그룹장) ➔ Conversation(기술·가족) ➔ Turning Point(비슷한 번아웃) ➔ Feeling(이해·위로·용기).",
          "캐릭터 차별화: '누구와 가느냐(혼자 / 동료 / 가족)'에 따라 카페 선택 기준과 경험이 달라지는 3-Persona 구조가 AL 고득점 포인트!"
        ]
      }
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
      ],
      "source_priority": "🥈 Priority 2 · 오픽노잼 PPT + YT AL"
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
      ],
      "source_priority": "🥈 Priority 2 · 오픽노잼 PPT + YT AL"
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
      ],
      "source_priority": "🥈 Priority 2 · 오픽노잼 PPT + YT AL"
    }
  ]
};
