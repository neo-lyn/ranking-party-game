import type { Question } from "../party/types";
import type { Locale } from ".";

type SuggestedQuestion = Pick<Question, "title" | "type" | "options">;

const people = (title: string): SuggestedQuestion => ({ title, type: "people", options: [] });
const choice = (title: string, options: string[]): SuggestedQuestion => ({
  title,
  type: "choice",
  options,
});

type Content = {
  suggestedQuestions: SuggestedQuestion[];
  // 체험·첫 화면용 가상 인물. 마지막이 체험 모드의 '나'
  samplePeople: string[];
  demo: {
    partyName: string;
    questions: SuggestedQuestion[];
    // 가상 참가자의 고른 이유 (samplePeople 순서)
    reasons: string[];
    // 이유 필수인 객관식 질문에 쓰는 가상 이유
    anyReason: string;
  };
  landingPreview: { question: string; ranking: { name: string; votes: number }[]; quiz: string };
};

export const content: Record<Locale, Content> = {
  ko: {
    suggestedQuestions: [
      people("좀비 사태가 나면 가장 오래 살아남을 것 같은 사람은?"),
      people("무인도에 딱 한 명만 데려갈 수 있다면?"),
      people("10년 뒤 가장 의외의 직업을 갖고 있을 것 같은 사람은?"),
      people("갑자기 연락을 끊고 세계 여행을 떠날 것 같은 사람은?"),
      people("노래방에서 마이크를 끝까지 놓지 않을 사람은?"),
      people("로또 1등에 당첨되면 끝까지 비밀로 할 것 같은 사람은?"),
      people("첫인상과 지금이 가장 다른 사람은?"),
      people("길을 잃었을 때 믿고 따라갈 사람은?"),
      people("고민 상담을 가장 잘해 줄 것 같은 사람은?"),
      people("예능에 나가면 바로 뜰 것 같은 사람은?"),
      people("단체 사진에서 늘 눈을 감고 있을 것 같은 사람은?"),
      people("가장 먼저 결혼할 것 같은 사람은?"),
      choice("평생 하나만 먹어야 한다면?", ["치킨", "피자", "떡볶이", "라면"]),
      choice("여행 스타일은?", ["철저한 계획파", "완전 즉흥파", "따라가는 파"]),
      choice("초능력 하나를 고른다면?", ["순간이동", "투명인간", "마음 읽기", "시간 멈추기"]),
      choice("완벽한 휴일은?", ["집에서 뒹굴기", "맛집 탐방", "운동", "당일치기 여행"]),
      choice("중국집에서 고르는 메뉴는?", ["짜장면", "짬뽕", "볶음밥", "탕수육만"]),
      choice("우리 모임을 한 단어로 표현한다면?", ["가족", "먹방", "아무말 대잔치", "추억"]),
      choice("요즘 가장 빠져 있는 것은?", ["운동", "게임", "드라마·예능", "맛집 탐방"]),
      choice("올해 가장 잘한 소비는?", ["여행", "전자기기", "맛있는 음식", "취미 용품"]),
    ],
    samplePeople: ["지우", "서연", "민준", "하은", "도윤", "수아", "예준"],
    demo: {
      partyName: "체험용 파티",
      questions: [
        people("좀비 사태가 나면 가장 오래 살아남을 것 같은 사람은?"),
        choice("평생 하나만 먹어야 한다면?", ["치킨", "피자", "떡볶이", "라면"]),
        choice("우리 모임을 한 단어로 표현한다면?", ["가족", "먹방", "아무말 대잔치", "추억"]),
      ],
      reasons: [
        "평소에도 집 밖으로 안 나가서 이미 생존 모드",
        "쉬는 날에 등산을 가는 체력",
        "냉장고에 비상식량이 항상 꽉 차 있음",
        "겁이 많아서 위험한 곳엔 절대 안 감",
        "길치라서 좀비도 못 찾아올 듯",
        "눈치가 빨라서 제일 먼저 도망감",
        "운이 좋다. 뽑기는 늘 1등",
      ],
      anyReason: "그냥 이게 제일 끌렸어요",
    },
    landingPreview: {
      question: "무인도에 딱 한 명만 데려간다면?",
      ranking: [
        { name: "민준", votes: 3 },
        { name: "서연", votes: 2 },
        { name: "하은", votes: 1 },
      ],
      quiz: "퀴즈 · 2등은 누구?",
    },
  },

  en: {
    suggestedQuestions: [
      people("Who would survive a zombie apocalypse the longest?"),
      people("If you could take only one person to a desert island, who would it be?"),
      people("Who will have the most surprising job in ten years?"),
      people("Who is most likely to go off the grid and travel the world?"),
      people("Who would never let go of the mic at karaoke?"),
      people("Who would keep a lottery win secret forever?"),
      people("Whose first impression was furthest from who they really are?"),
      people("If you were lost, who would you follow?"),
      people("Who gives the best advice?"),
      people("Who would go viral on a reality show?"),
      people("Who always has their eyes closed in group photos?"),
      people("Who is most likely to get married first?"),
      choice("If you could eat only one food forever, what would it be?", [
        "Pizza",
        "Burgers",
        "Tacos",
        "Ramen",
      ]),
      choice("What's your travel style?", [
        "Plan everything",
        "Totally spontaneous",
        "Just tag along",
      ]),
      choice("Pick one superpower.", [
        "Teleportation",
        "Invisibility",
        "Mind reading",
        "Stopping time",
      ]),
      choice("What's the perfect day off?", ["Staying in", "Food tour", "Working out", "Day trip"]),
      choice("Best pizza topping?", ["Pepperoni", "Pineapple", "Mushrooms", "Just cheese"]),
      choice("Describe our group in one word.", ["Family", "Foodies", "Chaos", "Memories"]),
      choice("What are you obsessed with lately?", [
        "Working out",
        "Games",
        "TV shows",
        "Food spots",
      ]),
      choice("What's the best thing you bought this year?", [
        "A trip",
        "Gadgets",
        "Great food",
        "Hobby gear",
      ]),
    ],
    samplePeople: ["Alice", "Mary", "Asher", "Olive", "Alex", "Kai", "Aria"],
    demo: {
      partyName: "Demo party",
      questions: [
        people("Who would survive a zombie apocalypse the longest?"),
        choice("If you could eat only one food forever, what would it be?", [
          "Pizza",
          "Burgers",
          "Tacos",
          "Ramen",
        ]),
        choice("Describe our group in one word.", ["Family", "Foodies", "Chaos", "Memories"]),
      ],
      reasons: [
        "Never leaves the house anyway. Already in survival mode.",
        "Goes hiking on days off. The stamina is unreal.",
        "The fridge is always stocked like a bunker.",
        "Too scared to go anywhere dangerous.",
        "Gets lost so often the zombies would never find them.",
        "Always the first to sense trouble and leave.",
        "Ridiculously lucky. Wins every raffle.",
      ],
      anyReason: "It just felt right",
    },
    landingPreview: {
      question: "Who would you take to a desert island?",
      ranking: [
        { name: "Asher", votes: 3 },
        { name: "Mary", votes: 2 },
        { name: "Olive", votes: 1 },
      ],
      quiz: "Quiz · Who came 2nd?",
    },
  },
};
