import "./styles/main.css";
import {
  boardMessages,
  coreSystems,
  creatorValue,
  flowSteps,
  leadEntry,
  navigation,
  painPoints,
  publisherValue,
  solutions
} from "./data/site.js";
import { setupSiteInteractions } from "./scripts/site.js";

const app = document.querySelector("#app");

const navItems = navigation
  .map(
    (item) => `
      <a class="site-nav__link" href="${item.href}">${item.label}</a>
    `
  )
  .join("");

const problemCards = painPoints
  .map(
    (item) => `
      <article class="feature-card reveal">
        <p class="eyebrow">核心问题</p>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
      </article>
    `
  )
  .join("");

const solutionCards = solutions
  .map(
    (item) => `
      <article class="feature-card feature-card--accent reveal">
        <p class="eyebrow">核心能力</p>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
      </article>
    `
  )
  .join("");

const creatorItems = creatorValue.map((item) => `<li>${item}</li>`).join("");
const publisherItems = publisherValue.map((item) => `<li>${item}</li>`).join("");

const flowItems = flowSteps
  .map(
    (item, index) => `
      <li class="timeline__item reveal">
        <span class="timeline__index">0${index + 1}</span>
        <span class="timeline__label">${item}</span>
      </li>
    `
  )
  .join("");

const systemItems = coreSystems
  .map(
    (item) => `
      <article class="system-card reveal">
        <span class="system-card__index">${item.index}</span>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
      </article>
    `
  )
  .join("");

app.innerHTML = `
  <div class="page-shell">
    <div class="page-glow page-glow--left"></div>
    <div class="page-glow page-glow--right"></div>

    <header class="site-header">
      <div class="container site-header__inner">
        <a class="brand" href="#hero" aria-label="Script 首页">
          <span class="brand__mark">
            <img
              class="brand__logo"
              src="/icons/owllogo.svg"
              alt="Script 品牌 logo"
            />
          </span>
          <span class="brand__text">Script</span>
        </a>

        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
          <span></span>
          <span></span>
        </button>

        <nav class="site-nav" id="site-nav">
          ${navItems}
          <a class="button button--small" href="#cta">申请内测</a>
        </nav>
      </div>
    </header>

    <main>
      <section class="hero section section--hero" id="hero">
        <div class="container hero__grid">
          <div class="hero__content reveal">
            <span class="pill">内测招募中</span>
            <h1>让剧本杀创作，从低成功率变为可控过程</h1>
            <p class="hero__lead">
              Script 通过结构约束、逻辑审查与测本评估能力，帮助创作者更顺利地完成作品，也帮助发行方更早判断一部作品是否值得推进。
            </p>

            <div class="hero__actions">
              <a class="button" href="#cta">申请内测</a>
              <a class="button button--ghost" href="#showcase">了解测本服务</a>
            </div>

            <div class="hero__meta">
              <div class="metric-card">
                <span class="metric-card__label">核心关键词</span>
                <strong>成功率 / 结构 / 风险控制</strong>
              </div>
              <div class="metric-card">
                <span class="metric-card__label">当前阶段</span>
                <strong>招募首批创作者与发行合作方</strong>
              </div>
            </div>
          </div>

          <div class="hero-panel reveal">
            <div class="blackboard">
              <span class="blackboard__frame blackboard__frame--top"></span>
              <span class="blackboard__frame blackboard__frame--bottom"></span>
              <span class="blackboard__frame blackboard__frame--left"></span>
              <span class="blackboard__frame blackboard__frame--right"></span>

              <div class="blackboard__surface">
                <div class="blackboard__header">
                  <div>
                    <p class="eyebrow">案情留言区</p>
                    <h3>吐槽一下，帮我们完成进化</h3>
                  </div>
                </div>

                <div class="blackboard__stage">
                  <div
                    class="danmaku-wall"
                    data-danmaku-wall
                    data-messages='${JSON.stringify(boardMessages)}'
                  ></div>
                </div>

                <form class="blackboard-form" data-blackboard-form>
                  <input
                    name="message"
                    type="text"
                    maxlength="26"
                    placeholder="写一句你想留在黑板上的反馈"
                    aria-label="反馈内容"
                  />
                  <button class="button button--small" type="submit">我要吐槽</button>
                  <button class="button button--ghost button--small" type="button" data-blackboard-revoke>
                    撤回上一条
                  </button>
                </form>
                <p class="blackboard-feedback" aria-live="polite">
                  演示版本：留言会在当前页面以横向弹幕方式展示。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="problem">
        <div class="container">
          <div class="section-heading reveal">
            <span class="pill">你可能正在遇到的问题</span>
            <h2>创意之外，真正决定作品成立的是结构</h2>
            <p>
              很多剧本杀作品有创意，但在创作推进过程中缺少一套能持续维持成立性的机制。
            </p>
          </div>
          <div class="feature-grid">
            ${problemCards}
          </div>
        </div>
      </section>

      <section class="section" id="solution">
        <div class="container">
          <div class="section-heading reveal">
            <span class="pill">我们的解决思路</span>
            <h2>我们在解决的是创作成功率</h2>
            <p>
              相比在作品写完后再返工，Script 更关注在创作过程中尽早发现偏移，让问题停在可修正的阶段。
            </p>
          </div>
          <div class="feature-grid feature-grid--solution">
            ${solutionCards}
          </div>
        </div>
      </section>

      <section class="section" id="showcase">
        <div class="container systems">
          <div class="systems__intro reveal">
            <span class="systems__eyebrow">CORE SYSTEMS</span>
            <h2>五大核心系统，构成创作全链路闭环</h2>
            <p>
              官网第一版聚焦把能力讲透，避免堆砌功能点。每个系统都围绕“提高成功率”这一条主线展开。
            </p>
          </div>
          <div class="systems-grid">
            ${systemItems}
          </div>
        </div>
      </section>

      <section class="section" id="value">
        <div class="container">
          <div class="section-heading reveal">
            <span class="pill">双边价值</span>
            <h2>同时服务创作者与发行方</h2>
            <p>
              我们同时覆盖创作辅助与后置测评，并把创作与筛选放进同一套更可控的机制里。
            </p>
          </div>
          <div class="audience-grid">
            <article class="audience-card reveal">
              <p class="eyebrow">面向创作者</p>
              <h3>让创作推进更稳定</h3>
              <ul class="bullet-list">
                ${creatorItems}
              </ul>
            </article>
            <article class="audience-card reveal">
              <p class="eyebrow">面向发行方</p>
              <h3>让筛选判断更有依据</h3>
              <ul class="bullet-list">
                ${publisherItems}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section class="section" id="workflow">
        <div class="container">
          <div class="section-heading reveal">
            <span class="pill">流程说明</span>
            <h2>一个更可控的创作与筛选流程</h2>
          </div>
          <ol class="timeline">
            ${flowItems}
          </ol>
        </div>
      </section>

      <section class="section section--compact" id="status">
        <div class="container">
          <div class="status-card reveal">
            <div>
              <span class="pill">当前阶段</span>
              <h2>当前处于内测阶段</h2>
              <p>正在招募首批种子创作者与发行合作方，用真实反馈打磨产品与服务闭环。</p>
            </div>
            <a class="button" href="#cta">参与内测</a>
          </div>
        </div>
      </section>

      <section class="section section--cta" id="cta">
        <div class="container cta-grid">
          <div class="cta-copy reveal">
            <span class="pill">合作入口</span>
            <h2>参与内测，或开始合作</h2>
            <p>
              你可以以创作者身份申请内测，也可以以发行方身份咨询测本与结构评估服务。
            </p>
          </div>

          <div
            class="lead-entry reveal"
            data-lead-entry
            data-form-url="${leadEntry.formUrl}"
            data-success-key="${leadEntry.successQueryKey}"
            data-success-value="${leadEntry.successQueryValue}"
          >
            <div class="lead-entry__body">
              <span class="lead-entry__eyebrow">${leadEntry.eyebrow}</span>
              <h3>${leadEntry.headline}</h3>
              <p>${leadEntry.helperText}</p>
            </div>
            <div class="lead-entry__actions">
              <button class="button lead-entry__button" type="button" data-lead-trigger>
                ${leadEntry.buttonLabel}
              </button>
              <p class="lead-entry__status" data-lead-status aria-live="polite">
                ${leadEntry.statusText}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container site-footer__inner">
        <div>
          <strong>深圳市棉舟里科技有限公司</strong>
        </div>
        <div class="site-footer__meta">
          <span>联系信息后续补充</span>
          <span>ICP 备案后续补充</span>
        </div>
      </div>
    </footer>

    <div class="contact-modal" data-contact-modal hidden>
      <div class="contact-modal__backdrop" data-contact-close></div>
      <div class="contact-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
        <button class="contact-modal__close" type="button" aria-label="关闭二维码弹窗" data-contact-close>
          ×
        </button>
        <p class="contact-modal__eyebrow">联系二维码</p>
        <h3 id="contact-modal-title">${leadEntry.qrTitle}</h3>
        <p class="contact-modal__description">${leadEntry.qrDescription}</p>
        <div class="contact-modal__qr">
          <img src="${leadEntry.qrImage}" alt="${leadEntry.qrAlt}" />
        </div>
      </div>
    </div>
  </div>
`;

setupSiteInteractions();
