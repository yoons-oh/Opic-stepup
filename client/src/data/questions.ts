import type { Question } from '../types';

export const questions: Question[] = [
  // === DAILY / 일상생활 ===
  {
    id: 'daily-01', topic: 'daily', level: 'IL', difficulty: 1, type: 'describe',
    question: 'Describe your typical morning routine.',
    questionKo: '아침 루틴을 설명해보세요.',
    sampleAnswer: 'I usually wake up at 7 o\'clock. First, I wash my face and brush my teeth. Then I eat breakfast, usually toast and coffee. After that, I check my phone for messages. I leave home around 8:30 to go to work.',
    keywords: ['wake up', 'routine', 'breakfast', 'morning'],
    hints: ['시간 표현 사용 (first, then, after that)', '구체적인 시간 포함'],
    expectedDuration: 60,
  },
  {
    id: 'daily-02', topic: 'daily', level: 'IM2', difficulty: 2, type: 'experience',
    question: 'Tell me about your most memorable shopping experience.',
    questionKo: '가장 기억에 남는 쇼핑 경험을 말해보세요.',
    sampleAnswer: 'I remember when I went shopping for my first apartment. I spent the whole day at a furniture store with my friend. We tried out every sofa in the store and finally found the perfect one. It was exhausting but really fun because it felt like I was truly starting my own life.',
    keywords: ['shopping', 'memorable', 'experience', 'furniture'],
    hints: ['언제, 어디서, 누구와', '감정 표현 포함'],
    expectedDuration: 75,
  },
  {
    id: 'daily-03', topic: 'daily', level: 'IM3', difficulty: 3, type: 'compare',
    question: 'How has your daily routine changed over the past few years?',
    questionKo: '지난 몇 년간 일상이 어떻게 바뀌었나요?',
    sampleAnswer: 'My daily routine has changed quite a bit. Before, I used to commute to the office every day, which took about an hour each way. But since working from home, I have more time in the morning, so I started exercising regularly. I also cook more now instead of eating out.',
    keywords: ['changed', 'used to', 'since', 'habit'],
    hints: ['used to + 동사로 과거 표현', 'now/these days로 현재'],
    expectedDuration: 75,
  },
  {
    id: 'daily-04', topic: 'daily', level: 'IH', difficulty: 4, type: 'advanced',
    question: 'What do you think is the most challenging aspect of maintaining a healthy work-life balance?',
    questionKo: '일과 삶의 균형 유지에서 가장 어려운 점은 무엇인가요?',
    sampleAnswer: 'I think the most challenging aspect is setting clear boundaries between work and personal time, especially now that technology keeps us constantly connected. Many people feel obligated to respond to work messages even after hours. To address this, some companies have adopted "right to disconnect" policies, which I believe are quite valuable.',
    keywords: ['work-life balance', 'boundaries', 'technology', 'disconnect'],
    hints: ['구체적 예시 필수', '해결책도 언급'],
    expectedDuration: 90,
  },

  // === TRAVEL / 여행 ===
  {
    id: 'travel-01', topic: 'travel', level: 'IL', difficulty: 1, type: 'describe',
    question: 'Tell me about a place you have visited.',
    questionKo: '방문했던 장소에 대해 이야기해보세요.',
    sampleAnswer: 'I visited Jeju Island last summer. It is a beautiful island in Korea. I went there with my family. We saw Hallasan Mountain and beautiful beaches. The food was also very delicious. I really enjoyed the trip.',
    keywords: ['visited', 'beautiful', 'enjoyed', 'trip'],
    hints: ['언제, 누구와, 무엇을 봤는지'],
    expectedDuration: 60,
  },
  {
    id: 'travel-02', topic: 'travel', level: 'IM1', difficulty: 2, type: 'describe',
    question: 'Describe your favorite type of travel and why you enjoy it.',
    questionKo: '선호하는 여행 유형과 이유를 설명하세요.',
    sampleAnswer: 'My favorite type of travel is backpacking. I love it because it gives me the freedom to explore without a fixed schedule. I can stay longer in places I enjoy and move on quickly from places I don\'t. It\'s also much more affordable than package tours.',
    keywords: ['backpacking', 'freedom', 'explore', 'affordable'],
    hints: ['이유를 2가지 이상 설명', 'because/since 활용'],
    expectedDuration: 60,
  },
  {
    id: 'travel-03', topic: 'travel', level: 'IM3', difficulty: 3, type: 'compare',
    question: 'Compare traveling alone versus traveling with a group.',
    questionKo: '혼자 여행 vs 그룹 여행을 비교해보세요.',
    sampleAnswer: 'Both types of travel have their merits. When traveling alone, you have complete freedom to set your own schedule and explore at your own pace. It\'s also a great way to build confidence. However, it can get lonely. Group travel is more fun and social, but requires compromise.',
    keywords: ['alone', 'group', 'freedom', 'compare', 'compromise'],
    hints: ['on the other hand 사용', '각각 장단점 균형 있게'],
    expectedDuration: 75,
  },
  {
    id: 'travel-04', topic: 'travel', level: 'IH', difficulty: 5, type: 'advanced',
    question: 'How has social media influenced the way people travel and experience destinations?',
    questionKo: '소셜 미디어가 여행 방식에 어떤 영향을 미쳤나요?',
    sampleAnswer: 'Social media has profoundly transformed travel culture. Platforms like Instagram have made it easier to discover hidden gems. However, there\'s a trend of visiting places primarily for a good photo rather than genuine cultural immersion. This has led to overtourism at photogenic spots.',
    keywords: ['social media', 'overtourism', 'authenticity', 'Instagram'],
    hints: ['긍정 + 부정 균형', '구체적 플랫폼 언급'],
    expectedDuration: 90,
  },
  {
    id: 'travel-05', topic: 'travel', level: 'AL', difficulty: 6, type: 'advanced',
    question: 'Analyze the economic and cultural impacts of mass tourism on local communities.',
    questionKo: '대중 관광이 지역 사회에 미치는 경제적, 문화적 영향을 분석하세요.',
    sampleAnswer: 'Mass tourism presents a complex paradox. Economically, it generates revenue and employment, yet rising real estate costs force locals out of their neighborhoods, as seen in Barcelona. Culturally, while tourism fosters exchange, commercialization risks turning authentic traditions into superficial performances.',
    keywords: ['mass tourism', 'economic', 'cultural', 'Barcelona', 'commercialization'],
    hints: ['도시 사례 인용', '문제-해결 구조'],
    expectedDuration: 90,
  },

  // === WORK / 직장 ===
  {
    id: 'work-01', topic: 'work', level: 'IL', difficulty: 1, type: 'describe',
    question: 'Describe your job or the job you would like to have.',
    questionKo: '현재 직업 또는 원하는 직업을 설명하세요.',
    sampleAnswer: 'I work as a software developer at a tech company. My job is to write computer programs. I usually work from 9 to 6. I like my job because I can solve problems and create useful things.',
    keywords: ['job', 'work', 'company', 'responsibility'],
    hints: ['직업명, 주요 업무, 좋은 점'],
    expectedDuration: 60,
  },
  {
    id: 'work-02', topic: 'work', level: 'IM2', difficulty: 3, type: 'experience',
    question: 'Describe a challenging project you handled at work and how you resolved it.',
    questionKo: '어려웠던 업무 프로젝트와 해결 방법을 설명하세요.',
    sampleAnswer: 'A few months ago, I was given a project with a very tight deadline. We had to launch a new feature in two weeks with many technical issues. I organized the team into smaller groups, each focusing on a specific problem. In the end, we launched on time. It taught me the importance of prioritization.',
    keywords: ['challenge', 'deadline', 'team', 'prioritization'],
    hints: ['문제→과정→결과 순서', 'I learned that... 마무리'],
    expectedDuration: 75,
  },
  {
    id: 'work-03', topic: 'work', level: 'IM3', difficulty: 4, type: 'compare',
    question: 'How has remote work changed workplace culture and team dynamics?',
    questionKo: '원격 근무가 직장 문화와 팀 역학에 어떤 변화를 가져왔나요?',
    sampleAnswer: 'Remote work has fundamentally shifted how teams collaborate. While it granted employees greater flexibility, it created challenges in building team cohesion. Spontaneous interactions are largely lost. Companies now invest in virtual team-building and digital tools. A hybrid model strikes the best balance.',
    keywords: ['remote work', 'collaboration', 'hybrid', 'flexibility'],
    hints: ['장단점 모두', '개인 의견으로 마무리'],
    expectedDuration: 75,
  },
  {
    id: 'work-04', topic: 'work', level: 'IH', difficulty: 5, type: 'advanced',
    question: 'How is artificial intelligence reshaping employment landscapes?',
    questionKo: '인공지능이 고용 환경을 어떻게 재편하고 있나요?',
    sampleAnswer: 'AI is disrupting labor markets, automating not just routine tasks but increasingly complex cognitive work. While new jobs are emerging—AI trainers, data ethicists—the transition creates significant displacement. Companies have a responsibility to provide robust retraining programs and transitional support.',
    keywords: ['AI', 'automation', 'displacement', 'retraining', 'responsibility'],
    hints: ['다양한 관점 분석', '해결책 제시'],
    expectedDuration: 90,
  },

  // === HOBBIES / 취미 ===
  {
    id: 'hobbies-01', topic: 'hobbies', level: 'IL', difficulty: 1, type: 'describe',
    question: 'What is your favorite hobby and why do you enjoy it?',
    questionKo: '가장 좋아하는 취미와 이유를 말해보세요.',
    sampleAnswer: 'My favorite hobby is reading books. I enjoy it because I can learn new things and it helps me relax. I usually read for about one hour before bed. I especially like fantasy novels.',
    keywords: ['hobby', 'enjoy', 'relax', 'reading'],
    hints: ['취미, 이유, 언제 얼마나'],
    expectedDuration: 60,
  },
  {
    id: 'hobbies-02', topic: 'hobbies', level: 'IM2', difficulty: 2, type: 'experience',
    question: 'How did you get into your current hobby and how has it changed your life?',
    questionKo: '취미를 어떻게 시작하게 됐고 삶이 어떻게 변했나요?',
    sampleAnswer: 'I got into photography about three years ago when a friend lent me their camera for a trip to Japan. I was amazed by how differently the world looked through a lens. It has truly changed how I observe the world—I now notice light and shadows everywhere I go.',
    keywords: ['photography', 'started', 'changed', 'observe'],
    hints: ['시작 계기→과정→현재 영향'],
    expectedDuration: 75,
  },
  {
    id: 'hobbies-03', topic: 'hobbies', level: 'IH', difficulty: 4, type: 'advanced',
    question: 'Do you think hobbies are important for mental health? Why or why not?',
    questionKo: '취미가 정신 건강에 중요하다고 생각하나요?',
    sampleAnswer: 'Absolutely. Hobbies provide a crucial psychological refuge in our performance-driven society. Research shows engaging in meaningful leisure activities reduces cortisol levels and enhances mood. For me, playing piano serves as a form of active meditation.',
    keywords: ['mental health', 'wellbeing', 'cortisol', 'meditation'],
    hints: ['개인 경험 + 일반적 근거', '연구 언급으로 신뢰도'],
    expectedDuration: 90,
  },

  // === TECHNOLOGY / 기술 ===
  {
    id: 'tech-01', topic: 'technology', level: 'IL', difficulty: 1, type: 'describe',
    question: 'What technology do you use most in your daily life?',
    questionKo: '일상에서 가장 많이 사용하는 기술은 무엇인가요?',
    sampleAnswer: 'I use my smartphone the most every day. I use it to call and text friends and family. I also check news and watch videos on it. I cannot imagine life without my smartphone.',
    keywords: ['smartphone', 'technology', 'daily', 'apps'],
    hints: ['구체적인 앱이나 사용법 포함'],
    expectedDuration: 60,
  },
  {
    id: 'tech-02', topic: 'technology', level: 'IM2', difficulty: 3, type: 'compare',
    question: 'How has technology changed the way people communicate?',
    questionKo: '기술이 사람들의 소통 방식을 어떻게 변화시켰나요?',
    sampleAnswer: 'Technology dramatically transformed human communication. We can now instantly reach anyone worldwide through messaging apps and video calls. This made long-distance relationships much easier. However, digital communication lacks the emotional richness of face-to-face interaction.',
    keywords: ['communication', 'digital', 'instant', 'social media'],
    hints: ['긍정적 측면과 우려 균형'],
    expectedDuration: 75,
  },
  {
    id: 'tech-03', topic: 'technology', level: 'IH', difficulty: 5, type: 'advanced',
    question: 'What are the potential risks of society becoming overly dependent on AI?',
    questionKo: '사회가 AI에 지나치게 의존하면 어떤 위험이 있을까요?',
    sampleAnswer: 'Over-reliance on AI carries profound risks. First, it creates systemic fragility—a single failure can cascade into widespread disruption. Second, it risks eroding human skills. Third, algorithmic bias can amplify inequalities. Addressing this requires diversification of AI infrastructure and robust digital education.',
    keywords: ['AI dependency', 'risks', 'bias', 'human skills'],
    hints: ['위험 요소를 카테고리별로', '해결 방안도 언급'],
    expectedDuration: 90,
  },

  // === HEALTH / 건강 ===
  {
    id: 'health-01', topic: 'health', level: 'IL', difficulty: 1, type: 'describe',
    question: 'How do you stay healthy?',
    questionKo: '건강을 유지하기 위해 어떤 것을 하나요?',
    sampleAnswer: 'I try to stay healthy in different ways. I exercise three times a week—usually jogging. I eat healthy foods like vegetables and fruits, and drink a lot of water. I also sleep at least 7 hours every night.',
    keywords: ['exercise', 'healthy', 'diet', 'sleep'],
    hints: ['구체적인 활동 나열'],
    expectedDuration: 60,
  },
  {
    id: 'health-02', topic: 'health', level: 'IM3', difficulty: 3, type: 'experience',
    question: 'How has the COVID-19 pandemic affected people\'s health habits?',
    questionKo: '코로나가 사람들의 건강 습관에 어떤 영향을 미쳤나요?',
    sampleAnswer: 'The pandemic has profoundly changed health awareness. People became more conscious of hygiene. There was a surge in immunity-boosting habits—vitamins, exercise, better sleep. Telemedicine became mainstream. However, lockdowns led to increased sedentary behavior and mental health challenges.',
    keywords: ['pandemic', 'hygiene', 'telemedicine', 'mental health'],
    hints: ['긍정적 변화와 부정적 변화 모두'],
    expectedDuration: 75,
  },
  {
    id: 'health-03', topic: 'health', level: 'IH', difficulty: 5, type: 'advanced',
    question: 'Should mental health be given the same priority as physical health? What changes are needed?',
    questionKo: '정신 건강은 신체 건강과 동등한 우선순위를 가져야 할까요?',
    sampleAnswer: 'Absolutely. The separation between mental and physical health is outdated—chronic stress causes physical illness and chronic pain causes depression. Yet mental healthcare receives far less funding. Achieving parity requires integrating mental health into primary care and reducing the stigma that treats mental illness as a moral failing.',
    keywords: ['mental health', 'parity', 'stigma', 'healthcare'],
    hints: ['현재 불평등의 이유', '변화를 위한 구체적 제안'],
    expectedDuration: 90,
  },

  // === CULTURE / 문화 ===
  {
    id: 'culture-01', topic: 'culture', level: 'IM2', difficulty: 2, type: 'compare',
    question: 'How is Korean culture different from other cultures you know?',
    questionKo: '한국 문화는 다른 문화와 어떻게 다른가요?',
    sampleAnswer: 'Korean culture has distinctive characteristics. One notable aspect is the strong emphasis on respect for elders, reflected in honorifics. The concept of "nunchi"—reading the room—is deeply ingrained. Korean culture also tends to be more collectivist compared to more individualistic Western cultures.',
    keywords: ['Korean culture', 'respect', 'nunchi', 'collectivist'],
    hints: ['문화적 특징 2-3가지 깊이 있게'],
    expectedDuration: 75,
  },
  {
    id: 'culture-02', topic: 'culture', level: 'AL', difficulty: 6, type: 'advanced',
    question: 'To what extent is the Korean Wave a form of cultural soft power?',
    questionKo: '한류는 어느 정도 문화적 소프트 파워인가요?',
    sampleAnswer: 'Hallyu has evolved from regional entertainment into a sophisticated instrument of cultural diplomacy. BTS, Parasite, and Squid Game repositioned Korea as a cultural innovator. However, sustainable soft power requires that the lived reality of Korean society aligns with the aspirational image projected globally.',
    keywords: ['Hallyu', 'soft power', 'diplomacy', 'BTS', 'sustainability'],
    hints: ['Joseph Nye의 soft power 개념', '비판적 시각 포함'],
    expectedDuration: 90,
  },

  // === EDUCATION / 교육 ===
  {
    id: 'edu-01', topic: 'education', level: 'IL', difficulty: 1, type: 'describe',
    question: 'What was your favorite subject in school and why?',
    questionKo: '학교에서 좋아했던 과목은 무엇이고 왜인가요?',
    sampleAnswer: 'My favorite subject was science. I liked it because we did many interesting experiments. I enjoyed learning how things work in nature. I still remember making a volcano model in class.',
    keywords: ['subject', 'school', 'science', 'experiments'],
    hints: ['과목, 이유, 구체적인 기억'],
    expectedDuration: 60,
  },
  {
    id: 'edu-02', topic: 'education', level: 'IM3', difficulty: 3, type: 'advanced',
    question: 'Does the current education system adequately prepare students for the real world?',
    questionKo: '현 교육 시스템이 학생들을 실제 세계에 잘 준비시키고 있나요?',
    sampleAnswer: 'The education system has strengths but significant gaps. While it builds foundational knowledge, it often fails to teach critical thinking, financial literacy, and emotional intelligence. Students graduate knowing calculus but not how to file taxes or manage stress. A more balanced approach incorporating life skills would better serve students.',
    keywords: ['education', 'critical thinking', 'life skills', 'reform'],
    hints: ['강점과 약점 명확히 구분'],
    expectedDuration: 75,
  },

  // === SOCIAL / 사회 ===
  {
    id: 'social-01', topic: 'social', level: 'IM2', difficulty: 2, type: 'experience',
    question: 'How important is it to maintain friendships as adults? What challenges make it difficult?',
    questionKo: '성인의 우정 유지는 얼마나 중요하고 왜 어려운가요?',
    sampleAnswer: 'Maintaining friendships as an adult is incredibly important yet progressively harder. Unlike school, adult life offers fewer organic opportunities to connect. Busy careers and family responsibilities create barriers. I\'ve found maintaining friendships requires intentional effort—scheduling regular calls rather than waiting for spontaneous encounters.',
    keywords: ['friendship', 'adult', 'intentional', 'barriers'],
    hints: ['중요성과 어려움 구체적 예로'],
    expectedDuration: 75,
  },
  {
    id: 'social-02', topic: 'social', level: 'IH', difficulty: 4, type: 'advanced',
    question: 'How is social media changing the nature of social relationships and community?',
    questionKo: '소셜 미디어는 사회적 관계와 공동체를 어떻게 바꾸고 있나요?',
    sampleAnswer: 'Social media has redefined what we mean by community. It enables people to connect around niche interests transcending geography. However, algorithms create filter bubbles reinforcing existing beliefs and deepening polarization. Ironically, highly "connected" people may feel lonelier due to curated, performative relationships.',
    keywords: ['social media', 'filter bubble', 'polarization', 'loneliness'],
    hints: ['알고리즘의 역할 언급'],
    expectedDuration: 90,
  },

  // === ENVIRONMENT / 환경 ===
  {
    id: 'env-01', topic: 'environment', level: 'IM1', difficulty: 2, type: 'describe',
    question: 'What do you do in your personal life to help protect the environment?',
    questionKo: '환경 보호를 위해 개인적으로 어떤 일을 하나요?',
    sampleAnswer: 'I try to live more sustainably. I use public transportation instead of driving, bring reusable bags, and recycle carefully. I\'ve also reduced meat consumption, eating vegetarian a few days a week. I think individual actions matter, though systemic change from governments is equally important.',
    keywords: ['recycle', 'sustainable', 'public transport', 'vegetarian'],
    hints: ['구체적인 행동 목록으로'],
    expectedDuration: 60,
  },
  {
    id: 'env-02', topic: 'environment', level: 'IH', difficulty: 4, type: 'advanced',
    question: 'Are economic development and environmental protection fundamentally at odds?',
    questionKo: '경제 발전과 환경 보호는 근본적으로 상충하나요?',
    sampleAnswer: 'I disagree. The narrative that we must choose between growth and environment is outdated. The green economy—renewable energy, circular manufacturing—is itself a driver of innovation. Countries like Denmark show aggressive environmental policies can coexist with strong economic performance.',
    keywords: ['green economy', 'Denmark', 'renewable', 'sustainable growth'],
    hints: ['명확한 입장, 충분한 근거', '국가 사례 인용'],
    expectedDuration: 90,
  },
];

export const getQuestionsByLevel = (level: string) =>
  questions.filter(q => q.level === level);

export const getQuestionsByLevelAndDifficulty = (level: string, difficulty: number) =>
  questions.filter(q => q.level === level && q.difficulty === difficulty);

export const getQuestionsByTopic = (topic: string) =>
  questions.filter(q => q.topic === topic);

export const getFilteredQuestions = (opts: {
  level?: string;
  difficulty?: number;
  topic?: string;
  type?: string;
}) =>
  questions.filter(q => {
    if (opts.level && q.level !== opts.level) return false;
    if (opts.difficulty && q.difficulty !== opts.difficulty) return false;
    if (opts.topic && q.topic !== opts.topic) return false;
    if (opts.type && q.type !== opts.type) return false;
    return true;
  });
