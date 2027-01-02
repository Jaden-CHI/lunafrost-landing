const installGuide = {
  name: "Even Hub 설치 안내",
  url: "https://support.evenrealities.com/hc/en-us/articles/15688149217167-Even-Hub",
};

export const evenHubApps = [
  {
    id: "sayback",
    title: "통역 비서 (SayBack)",
    description: "영어·일본어·중국어 대화를 한국어로 번역하고, 안경에 추천 답변 두 가지와 한글 발음을 띄웁니다.",
    note: "실제 통역에는 본인의 OpenAI API 키가 필요합니다.",
    tech: ["Even Realities G2", "대화 통역", "답변 추천"],
    previewAlt: "통역 비서의 한국어 번역과 한글 발음이 붙은 추천 답변",
    links: [{ name: "SayBack 소개", url: "https://sayback-nine.vercel.app/" }, installGuide],
  },
  {
    id: "glass-navi",
    title: "Glass Navi",
    description: "안경에 다음 회전 방향과 남은 거리, 도착 예정 시각을 표시합니다. 도보·자전거·자동차 경로를 지원합니다.",
    tech: ["Even Realities G2", "GPS", "길 안내"],
    previewAlt: "Glass Navi의 300m 앞 우회전 화살표와 경로 지도",
    links: [installGuide],
  },
  {
    id: "focusline",
    title: "FocusLine",
    description: "발표 대본을 안경에 한 줄씩 보여 줍니다. 목표 시간에 맞춰 자동으로 넘기거나, 발표자의 목소리를 따라 읽는 위치를 맞춥니다.",
    note: "음성 따라가기 모드에만 개인 OpenAI 또는 Groq API 키가 필요합니다.",
    tech: ["Even Realities G2", "텔레프롬프터", "음성 인식"],
    previewAlt: "FocusLine이 발표자의 목소리에 맞춰 현재 읽는 줄을 강조하는 안경 화면",
    links: [{ name: "FocusLine 소개", url: "https://focusline-phi.vercel.app/" }, installGuide],
  },
].map((app) => ({
  ...app,
  status: "Even Hub 출시",
  icon: `/apps/${app.id}.png`,
  iconBackground: "#101722",
  preview: `/apps/${app.id}-display.png`,
}));
