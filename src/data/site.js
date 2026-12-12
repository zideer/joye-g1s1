export const site = {
  title: '于佳宜的成长日记',
  english: "Joye's Little Big World",
  tagline: '记录一个普通女孩不普通的成长。',
  description:
    '原创中文儿童校园成长故事系列。六岁女孩于佳宜用日记记下一年级的小事：名字、同桌、朋友、运动会、一场雨，还有窗台上的一颗小种子。',
  semester: '一年级上学期',
  semesterCode: 'G1-S1',
  schoolYear: '2026—2027 学年',
  storyCount: 49,
  chapterCount: 5,
  friendCount: 4,
  baseUrl: 'https://zideer.github.io/joye-g1s1',
  repoName: 'joye-g1s1',
  copyrightYear: 2026,
  ageRange: '6—8 岁 · 亲子共读 / 独立阅读',
  theme: '让每一次校园经历，都成为成长的一小步。',
  motto: '你好，一年级！我是于佳宜。'
};

const gradeNames = ['一年级', '二年级', '三年级', '四年级', '五年级', '六年级'];

const published = { 'G1-S1': 49 };

export const seriesPlan = gradeNames.flatMap((grade, index) =>
  ['S1', 'S2'].map((half, halfIndex) => {
    const code = `G${index + 1}-${half}`;
    const count = published[code] ?? null;
    return {
      code,
      grade,
      semester: `${grade}${halfIndex === 0 ? '上' : '下'}学期`,
      status: count ? 'done' : 'planned',
      stories: count,
      note: count ? '已发布' : '规划中',
      countLabel: count ? `${count} 篇` : null
    };
  })
);
