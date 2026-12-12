export const chapters = [
  {
    id: 1,
    title: '我的名字叫佳宜',
    range: '01—08',
    storyIds: [1, 2, 3, 4, 5, 6, 7, 8],
    dateRange: '2026 年 8 月 — 9 月',
    theme: '从家走向学校的第一步',
    intro:
      '一个名字，一只书包，一间差点走错的教室，还有操场边第一阵桂花香。于佳宜的一年级，从认识自己、认识新同学开始。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '佳宜背着书包走向小学校门，爸爸妈妈在身后挥手',
    color: '#B98A3E',
    soft: '#FBF0D7'
  },
  {
    id: 2,
    title: '教室里的小宇宙',
    range: '09—19',
    storyIds: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
    dateRange: '2026 年 9 月 — 10 月',
    theme: '在课堂和课间慢慢长大',
    intro:
      '举得太高的手、失踪的橡皮、会喷泡泡的“火山”，还有课桌底下的小世界。教室只有一间，里面却装着一整个小宇宙。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '四个小朋友坐在洒满阳光的教室里，黑板和图书角隐约可见',
    color: '#4F7FA6',
    soft: '#E8F1F8'
  },
  {
    id: 3,
    title: '我们四个人的小队伍',
    range: '20—28',
    storyIds: [20, 21, 22, 23, 24, 25, 26, 27, 28],
    dateRange: '2026 年 10 月 — 11 月',
    theme: '朋友是每天都要见的人',
    intro:
      '四片叶子，四个小孩，一次有人走在最后的秋游，一本装满秋天的收藏册。四叶草小队在大樟树下成立，也在误会和吵架里学会靠近。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '四个孩子在操场边的大樟树下把手叠在一起，落叶飘下',
    color: '#B56C67',
    soft: '#FAE8E5'
  },
  {
    id: 4,
    title: '校园里的大冒险',
    range: '29—37',
    storyIds: [29, 30, 31, 32, 33, 34, 35, 36, 37],
    dateRange: '2026 年 11 月 — 12 月',
    theme: '勇气、输赢和一句对不起',
    intro:
      '第一次站上讲台，第一次弄丢号码牌，第一次输掉比赛，还有冬天玻璃上悄悄长出的霜花。冒险不一定在很远的地方，有时候就在下一节课。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '四个孩子奔跑在运动会跑道上，手里拿着号码牌和彩旗',
    color: '#5F7A57',
    soft: '#EDF2E8'
  },
  {
    id: 5,
    title: '冬天来了，我们长大了一点',
    range: '38—49',
    storyIds: [38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49],
    dateRange: '2026 年 12 月 — 2027 年 1 月',
    theme: '把一整个学期装进日记里',
    intro:
      '爸爸的程序会出错，妈妈也会忘带伞，说好的雪没有来，元旦的彩带有点歪。冬天很冷，但有一群人一起等春天。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '冬日的教室窗台上放着一盆小芽，四个孩子围在旁边微笑',
    color: '#5E8B7D',
    soft: '#E9F2EF'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
