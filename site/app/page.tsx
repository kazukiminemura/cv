import { ArrowUpRight, ArrowDown, Download } from 'lucide-react';
import { experience, projects, skillGroups } from './cv-data';

export const dynamic = 'force-static';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        本文へ移動
      </a>
      <header className="site-header">
        <a className="wordmark" href="#">
          KM<span> / </span>Kazuki Minemura
        </a>
        <nav aria-label="メインナビゲーション">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#research">Research</a>
          <a
            href="https://github.com/kazukiminemura"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-main">
            <p className="eyebrow">
              <span className="status-dot" /> AI ENGINEERING · PERFORMANCE ·
              COMPUTER VISION
            </p>
            <h1 id="hero-title">
              Kazuki
              <br />
              Minemura<span className="name-dot">.</span>
            </h1>
            <p className="hero-role">AI Architect &amp; Performance Engineer</p>
            <p className="hero-description">
              AIの研究を、使える技術へ。
              <br />
              推論の最適化から、現場で動くアプリケーションまで。
            </p>
            <div className="hero-actions">
              <a className="primary-link" href="#profile">
                プロフィールを見る <ArrowDown size={17} />
              </a>
              <a
                className="text-link"
                href="https://github.com/kazukiminemura"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <aside className="hero-aside" aria-label="プロフィール概要">
            <p className="eyebrow">AT A GLANCE</p>
            <dl>
              <div>
                <dt>BASED IN</dt>
                <dd>Tokyo, Japan</dd>
              </div>
              <div>
                <dt>CURRENT ROLE · CV記載</dt>
                <dd>
                  Application &amp;
                  <br />
                  AI Engineer<span>Intel Kabushiki Kaisha</span>
                </dd>
              </div>
              <div>
                <dt>EDUCATION</dt>
                <dd>
                  Ph.D.
                  <span>
                    Computer Science
                    <br />
                    University of Malaya
                  </span>
                </dd>
              </div>
              <div>
                <dt>FOCUS</dt>
                <dd className="focus-list">
                  AI Inference / GPU &amp; XPU
                  <br />
                  AI PC / Computer Vision
                </dd>
              </div>
            </dl>
            <div className="aside-foot">RESEARCH ↗ IMPLEMENTATION</div>
          </aside>
        </section>
        <section className="content-section" id="profile">
          <div className="section-label">
            <span>01 / PROFILE</span>
            <h2>研究と実装をつなぐ。</h2>
          </div>
          <div className="section-body">
            <p className="lead">
              モデルを動かすだけでなく、
              <br className="desktop-break" />
              性能・信頼性・使いやすさまで設計する。
            </p>
            <p>
              Intelでのソフトウェア検証、Computer
              Vision、技術コンサルティング、AIアプリケーション開発を経験。CPU・GPU・XPUを横断する推論最適化、コンパイラやプロファイラを用いた性能解析、企業向けの技術支援に取り組んできました。
            </p>
            <p>
              近年はAI
              PC上のアプリケーションや、AIエージェントと協働する開発にも注力。要件の整理から実装、検証、利用者の操作までを一続きの課題として捉えています。
            </p>
            <div className="expertise-strip">
              <span>AI inference</span>
              <span>Heterogeneous computing</span>
              <span>Applied computer vision</span>
            </div>
          </div>
        </section>
        <div className="impact-band" aria-label="既存CVに記載された実績">
          <div className="impact-heading">
            SELECTED IMPACT<span>本人作成CVより</span>
          </div>
          <div>
            <strong>
              6,000<span>+</span>
            </strong>
            <p>自動検証のテストケース</p>
          </div>
          <div>
            <strong>
              80<span>%</span>
            </strong>
            <p>手作業のテスト工数を削減</p>
          </div>
          <div>
            <strong>16</strong>
            <p>OEM顧客でのデザインウィン</p>
          </div>
        </div>
        <section className="content-section" id="experience">
          <div className="section-label">
            <span>02 / EXPERIENCE</span>
            <h2>職務経歴</h2>
            <p className="section-caption">
              日本とマレーシアで培った、
              <br />
              研究・開発・顧客支援の経験。
            </p>
            <a className="document-link" href="./KazukiMinemura_CV.pdf" download>
              <Download size={16} /> 英文CVをダウンロード
              <span>PDF · 既存文書</span>
            </a>
          </div>
          <div className="section-body timeline">
            {experience.map((job) => (
              <article className="job" key={job.period}>
                <div className="job-period">
                  {job.current && (
                    <span className="current-label">CURRENT</span>
                  )}
                  {job.period}
                </div>
                <h3>{job.role}</h3>
                <p className="job-company">
                  {job.company}
                  <span>{job.location}</span>
                </p>
                <p>{job.description}</p>
                <ul>
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
            <p className="source-note">
              所属・在籍期間・定量実績は本人作成の既存CVに基づきます。「現在」は同CVの記載を引き継いでいます。
            </p>
          </div>
        </section>
        <section className="projects-section" id="projects">
          <div className="section-heading">
            <div className="section-label">
              <span>03 / SELECTED PROJECTS</span>
              <h2>技術を、実装で示す。</h2>
            </div>
            <p>公開リソースと、最近の開発活動から。</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.category}</span>
                  <span>{project.number}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-bottom">
                  <span className="project-note">{project.note}</span>
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a
                        href={link.href}
                        key={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label} <ArrowUpRight size={15} />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
            <aside className="approach-card">
              <p className="eyebrow">HOW I BUILD</p>
              <h3>
                仮説を立て、
                <br />
                動かし、確かめる。
              </h3>
              <p>
                AIエージェントとの協働でも、要件の意図と検証基準を明確に。実際の操作、再現性、推定の限界まで確認しながら改善を重ねます。
              </p>
              <span>これまでのAIとの開発記録をもとに整理</span>
            </aside>
          </div>
        </section>
        <section className="content-section" id="expertise">
          <div className="section-label">
            <span>04 / EXPERTISE</span>
            <h2>主な技術領域</h2>
          </div>
          <div className="section-body skills">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="content-section" id="research">
          <div className="section-label">
            <span>05 / EDUCATION & RESEARCH</span>
            <h2>研究を、原点に。</h2>
            <p className="section-caption">
              画像圧縮・暗号化の研究から、
              <br />
              実環境での物体認識へ。
            </p>
          </div>
          <div className="section-body">
            <div className="education">
              <article>
                <span>2013.02 — 2017.01</span>
                <h3>Ph.D. in Computer Science</h3>
                <p>University of Malaya · Kuala Lumpur, Malaysia</p>
                <p className="thesis">
                  研究テーマ：圧縮領域における特徴抽出とスケッチ攻撃
                </p>
              </article>
              <article>
                <span>2010.04 — 2012.03</span>
                <h3>M.S. in Electrical and Electronics Engineering</h3>
                <p>Shinshu University · Nagano, Japan</p>
              </article>
              <article>
                <span>2006.04 — 2010.03</span>
                <h3>B.S. in Electrical and Electronics Engineering</h3>
                <p>Shinshu University · Nagano, Japan</p>
              </article>
            </div>
            <h3 className="subheading">SELECTED PUBLICATIONS</h3>
            <a
              className="publication"
              href="https://arxiv.org/abs/1805.04902"
              target="_blank"
              rel="noreferrer"
            >
              <span>2018 · 3D OBJECT DETECTION</span>
              <h4>
                LMNet: Real-time Multiclass Object Detection on CPU using 3D
                LiDAR <ArrowUpRight size={17} />
              </h4>
              <p>
                Kazuki Minemura, Hengfui Liau, Abraham Monrroy, Shinpei Kato
              </p>
              <p>LiDAR点群を用いた、CPU上でのリアルタイム物体検出。</p>
            </a>
            <a
              className="publication"
              href="https://doi.org/10.1109/TCSVT.2016.2589742"
              target="_blank"
              rel="noreferrer"
            >
              <span>2017 · VIDEO SECURITY</span>
              <h4>
                A Novel Sketch Attack for H.264/AVC Format-Compliant Encrypted
                Video <ArrowUpRight size={17} />
              </h4>
              <p>
                Kazuki Minemura, KokSheik Wong, Raphael C. W. Phan, Kiyoshi
                Tanaka
              </p>
              <p>
                IEEE Transactions on Circuits and Systems for Video Technology,
                27(11), 2309–2321.
              </p>
            </a>
          </div>
        </section>
        <section className="sources-section" id="sources">
          <p className="eyebrow">SOURCES & EDITORIAL NOTE</p>
          <p>
            職歴・学歴は本人作成CV、公開プロジェクトはGitHubのREADME、最近の開発活動は会話記録とローカル実装を参照。非公開プロジェクトは概要のみ掲載しています。研究論文の書誌情報は公開情報と照合しました。
          </p>
          <div className="sources-links">
            <a href="./KazukiMinemura_CV.pdf" target="_blank" rel="noreferrer">
              既存CV（PDF） <ArrowUpRight size={14} />
            </a>
            <a
              href="https://github.com/kazukiminemura"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={14} />
            </a>
            <a
              href="https://research.monash.edu/en/publications/a-novel-sketch-attack-for-h264avc-format-compliant-encrypted-vide"
              target="_blank"
              rel="noreferrer"
            >
              論文書誌情報 <ArrowUpRight size={14} />
            </a>
          </div>
          <p className="source-note">
            ページ作成・リソース確認：2026年9月6日。技術名は経験領域を示し、熟練度や認定資格を表すものではありません。
          </p>
        </section>
      </main>
      <footer>
        <span>Kazuki Minemura</span>
        <span>CURRICULUM VITAE · 2026</span>
      </footer>
    </>
  );
}
