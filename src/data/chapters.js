export const chapters = [
  {
    id: 1,
    title: '我的名字叫佳宜',
    range: '01—07',
    storyIds: [1, 2, 3, 4, 5, 6, 7],
    dateRange: '2026 年 8 月 — 9 月',
    theme: '从家走向学校的第一步',
    intro:
      '一个名字，一只书包，一间差点走错的教室。于佳宜的一年级，从认识自己、认识新同学开始。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '佳宜背着书包走向小学校门，爸爸妈妈在身后挥手',
    color: '#B98A3E',
    soft: '#FBF0D7'
  },
  {
    id: 2,
    title: '教室里的小宇宙',
    range: '08—14',
    storyIds: [8, 9, 10, 11, 12, 13, 14],
    dateRange: '2026 年 9 月 — 10 月',
    theme: '在课堂和课间慢慢长大',
    intro:
      '举得太高的手、失踪的橡皮、会喷泡泡的“火山”。教室只有一间，里面却装着一整个小宇宙。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '四个小朋友坐在洒满阳光的教室里，黑板和图书角隐约可见',
    color: '#4F7FA6',
    soft: '#E8F1F8'
  },
  {
    id: 3,
    title: '我们四个人的小队伍',
    range: '15—21',
    storyIds: [15, 16, 17, 18, 19, 20, 21],
    dateRange: '2026 年 10 月 — 11 月',
    theme: '朋友是每天都要见的人',
    intro:
      '四片叶子，四个小孩，一个小小的秘密。四叶草小队在大樟树下成立，也在误会和吵架里学会靠近。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '四个孩子在操场边的大樟树下把手叠在一起，落叶飘下',
    color: '#B56C67',
    soft: '#FAE8E5'
  },
  {
    id: 4,
    title: '校园里的大冒险',
    range: '22—28',
    storyIds: [22, 23, 24, 25, 26, 27, 28],
    dateRange: '2026 年 11 月 — 12 月',
    theme: '勇气、输赢和一句对不起',
    intro:
      '第一次站上讲台，第一次弄丢号码牌，第一次输掉比赛。冒险不一定在很远的地方，有时候就在下一节课。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '四个孩子奔跑在运动会跑道上，手里拿着号码牌和彩旗',
    color: '#5F7A57',
    soft: '#EDF2E8'
  },
  {
    id: 5,
    title: '冬天来了，我们长大了一点',
    range: '29—35',
    storyIds: [29, 30, 31, 32, 33, 34, 35],
    dateRange: '2026 年 12 月 — 2027 年 1 月',
    theme: '把一整个学期装进日记里',
    intro:
      '爸爸的程序会出错，妈妈也会忘带伞，窗台上的种子悄悄发芽。冬天很冷，但有一群人一起等春天。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '冬日的教室窗台上放着一盆小芽，四个孩子围在旁边微笑',
    color: '#5E8B7D',
    soft: '#E9F2EF'
  },
  {
    id: 6,
    title: '秋天，校园里的小秘密',
    range: '36—42',
    storyIds: [36, 37, 38, 39, 40, 41, 42],
    dateRange: '2026 年 9 月 — 10 月',
    theme: '与上学期同期发生的秋日故事',
    intro:
      '桂花香从操场飘来，银杏叶落进观察本，秋游那天佳宜走在最后。发生在这个秋天的小事，和前面的日记并肩放着。',
    cover: 'images/placeholder.svg',
    alt: '插图占位：秋天的校园，金黄的落叶落在教室窗台上',
    color: '#B98A3E',
    soft: '#FBF0D7'
  },
  {
    id: 7,
    title: '冬天，那些暖暖的小事',
    range: '43—49',
    storyIds: [43, 44, 45, 46, 47, 48, 49],
    dateRange: '2026 年 11 月 — 2027 年 1 月',
    theme: '与上学期同期发生的冬日故事',
    intro:
      '玻璃上的霜花、元旦的彩带、期末的一分钟。寒冷日子里，总有一些小事悄悄把人焐热。',
    cover: 'images/placeholder.svg',
    alt: '插图占位：冬天的走廊，阳光落在结着霜花的玻璃上',
    color: '#5E8B7D',
    soft: '#E9F2EF'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
