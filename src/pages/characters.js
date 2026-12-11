import { friends, grownups, cloverRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ${friend.name}` : friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${friend.id === 'joye' ? '出现在全部 35 篇日记里' : '从第 04 篇起，故事里一直有他'}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

const leafMap = [
  { name: '好奇', owner: '于佳宜', color: '#B98A3E', soft: '#FBF0D7' },
  { name: '行动', owner: '王恒之', color: '#4F7FA6', soft: '#E8F1F8' },
  { name: '观察', owner: '李梓墨', color: '#7C649C', soft: '#F1EAF7' },
  { name: '热情', owner: '张一瀚', color: '#B56C67', soft: '#FAE8E5' }
];

export const charactersPage = {
  title: '四叶草小队',
  description: '认识于佳宜、王恒之、李梓墨、张一瀚，以及《于佳宜的成长日记》里的大人们与四叶草小队约定。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>青禾小学 · 一年级（3）班</p>
            <h1>四叶草小队</h1>
            <p class="characters-hero__subtitle">四个人，四片不一样的小叶子。碰到一起，就有了很多很多一天。</p>
            <div class="characters-hero__meta">
              <span>${icon('clover')} 秘密集合点：大樟树下</span>
              <span>${icon('user')} 队长：轮值</span>
            </div>
            <a class="button button--primary" href="#/stories/15">读小队成立的那一天 ${icon('arrowRight')}</a>
          </div>
          <div class="characters-hero__collage" aria-label="四叶草小队四人合影">
            ${friends
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 四叶草小队</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">他们不是四个“完美小孩”。有人着急，有人嘴快，有人太在意别人怎么看。</p>
          <p>但他们会在大樟树下等彼此，会在吵架三分钟后想办法和好，也会在朋友需要的时候，把害怕先放一放，站到旁边去。</p>
        </section>

        <section class="profiles" aria-label="四叶草小队成员">
          ${friends.map((friend, index) => profile(friend, index)).join('')}
        </section>

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在慢慢学着当大人</h2>
            <p>大人不是答案机器。爸爸会写错程序，妈妈会忘带伞，老师也会认真听一个六岁小孩的答案。</p>
          </div>
          <div class="grownups-grid">
            ${grownups
              .map(
                (grownup) => `
              <article class="grownup-card" style="--grownup-color:${grownup.color};--grownup-soft:${grownup.soft}">
                <span class="grownup-card__avatar">${grownup.initial}</span>
                <div>
                  <span class="grownup-card__role">${grownup.role}</span>
                  <h3>${grownup.name}</h3>
                  <p>${escapeHTML(grownup.description)}</p>
                  <div class="grownup-card__likes">${grownup.likes.map((like) => `<span>${like}</span>`).join('')}</div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="clover-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/scenes/camphor-tree.webp')}" alt="操场边的大樟树，树下落着几片叶子和一只书包" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 秘密约定</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>大樟树下</p>
            <h2 id="clover-rules-title">四叶草小队公约</h2>
            <p class="clover-rules__note">这是四个人一起定下的四条约定。字是陈老师帮忙写在纸上的，手指印是四个人自己按的。</p>
            <ol class="rules-list">
              ${cloverRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/16">读《谁是队长》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="leaf-map-section" aria-labelledby="leaf-map-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>四片叶子</p>
            <h2 id="leaf-map-title">每片叶子，都有自己的形状</h2>
          </div>
          <div class="leaf-map">
            ${leafMap
              .map(
                (leaf) => `<div class="leaf-map__item" style="--leaf-color:${leaf.color};--leaf-soft:${leaf.soft}">
                  ${icon('leaf')}
                  <strong>${leaf.name}</strong>
                  <span>${leaf.owner}</span>
                </div>`
              )
              .join('')}
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>故事还在继续</h2>
            <p>一年级下学期，四叶草小队会升上二年级，会遇到新的同桌、新的比赛，还有一颗还没有发芽的小种子。目前先把这 35 篇读完吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事书架</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
