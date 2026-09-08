import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Submit Your Film | Intercultural Media Festival 2028",
  description:
    "Submit your film, series, creator media, immersive experience, or emerging-media project to the 2028 Intercultural Media Festival in Charlotte, North Carolina.",
};

const FILMFREEWAY_URL =
  process.env.NEXT_PUBLIC_FILMFREEWAY_URL || "https://filmfreeway.com/";

const GUIDELINES_URL =
  "/downloads/Intercultural_Media_Festival_2028_Submission_Guidelines.docx";

const deadlines = [
  {
    label: "Submissions Open",
    date: "October 19, 2026",
    tone: "open",
  },
  {
    label: "Opening Deadline",
    date: "November 30, 2026",
  },
  {
    label: "Early Bird",
    date: "January 31, 2027",
  },
  {
    label: "Regular I",
    date: "March 31, 2027",
  },
  {
    label: "Regular II",
    date: "May 31, 2027",
  },
  {
    label: "Late Deadline",
    date: "June 30, 2027",
  },
  {
    label: "Final Deadline",
    date: "July 31, 2027",
  },
  {
    label: "Extended Deadline",
    date: "August 31, 2027",
    tone: "final",
  },
  {
    label: "Notification Date",
    date: "December 1, 2027",
  },
  {
    label: "Festival",
    date: "April 19–23, 2028",
    tone: "festival",
  },
];

const categoryGroups = [
  {
    number: "01",
    title: "Feature Films",
    description:
      "Feature-length storytelling across narrative, documentary, international, and emerging filmmaker perspectives.",
    categories: [
      {
        name: "Narrative Feature",
        runtime: "40–180 min",
        description:
          "Feature-length fiction demonstrating compelling storytelling, distinctive direction, strong performances, and creative vision.",
      },
      {
        name: "Documentary Feature",
        runtime: "40–180 min",
        description:
          "Nonfiction films exploring people, communities, histories, cultures, social issues, and contemporary life.",
      },
      {
        name: "Global Perspectives Feature",
        runtime: "40–180 min",
        description:
          "Narrative, documentary, or hybrid features expanding audiences’ understanding of cultures and communities across borders.",
      },
      {
        name: "First Feature",
        runtime: "40–180 min",
        description:
          "The first completed feature-length directing credit from an emerging filmmaker.",
      },
    ],
  },
  {
    number: "02",
    title: "Short Films",
    description:
      "Concise storytelling across fiction, nonfiction, animation, experimentation, and student filmmaking.",
    categories: [
      {
        name: "Narrative Short",
        runtime: "1–39 min",
        description:
          "Fictional short films demonstrating memorable storytelling, direction, performances, and execution.",
      },
      {
        name: "Documentary Short",
        runtime: "1–39 min",
        description:
          "Nonfiction shorts exploring real people, communities, cultures, histories, events, and ideas.",
      },
      {
        name: "Animated Short",
        runtime: "1–39 min",
        description:
          "2D, 3D, stop-motion, motion-design, mixed-media, and experimental animation.",
      },
      {
        name: "Visionary / Hybrid Media Short",
        runtime: "1–39 min",
        description:
          "Experimental work combining narrative, documentary, performance, music, visual art, archival material, or emerging forms.",
      },
      {
        name: "Student Short",
        runtime: "1–39 min",
        description:
          "Short-form work completed while the filmmaker was enrolled in an eligible educational program.",
      },
    ],
  },
  {
    number: "03",
    title: "Regional + Episodic",
    description:
      "A home for North Carolina voices, independent television, digital series, and creator-led storytelling.",
    categories: [
      {
        name: "North Carolina Homegrown",
        runtime: "1–180 min",
        description:
          "Projects created in, by, about, or meaningfully connected to North Carolina.",
      },
      {
        name: "Independent Pilot & Series",
        runtime: "3–60 min",
        description:
          "Completed scripted or unscripted episodic programming developed for television, streaming, or digital distribution.",
      },
      {
        name: "Digital Series & Creator Media",
        runtime: "1–45 min",
        description:
          "Original digital-first programming including web series, YouTube storytelling, video essays, and creator-led media.",
      },
    ],
  },
  {
    number: "04",
    title: "Music + Emerging Media",
    description:
      "Where audiovisual performance, immersive experiences, interactive design, and new storytelling technologies meet.",
    categories: [
      {
        name: "Music & Performance Film",
        runtime: "1–120 min",
        description:
          "Music videos, concert films, dance films, visual albums, performance films, and music-centered cinema.",
      },
      {
        name: "Immersive Media (VR / AR)",
        runtime: "Flexible",
        description:
          "VR, AR, mixed reality, 360° storytelling, spatial media, and location-based immersive experiences.",
      },
      {
        name: "Interactive Storytelling",
        runtime: "Flexible",
        description:
          "Projects where audience participation, navigation, choices, or interaction meaningfully shape the experience.",
      },
      {
        name: "AI-Enhanced Storytelling",
        runtime: "Flexible",
        description:
          "Original storytelling thoughtfully incorporating artificial intelligence as a material part of the creative process.",
      },
    ],
  },
];

const signatureAwards = [
  {
    name: "Intercultural Storytelling Award",
    prize: "$2,000",
    description:
      "The festival’s highest honor, recognizing exceptional storytelling that connects cultures, communities, and lived experiences.",
  },
  {
    name: "Cultural Impact Award",
    prize: "$1,500",
    description:
      "Recognizing work with exceptional potential to preserve cultural memory, inspire conversation, or create meaningful impact.",
  },
  {
    name: "Audience Choice Award",
    prize: "$500",
    description:
      "Selected by eligible festival audiences from Official Selection screenings and presentations.",
  },
  {
    name: "Sustainable Cinema / Green Award",
    prize: "Honor",
    description:
      "Recognizing meaningful environmental responsibility in production practice, advocacy, subject matter, or creative approach.",
  },
];

const cashAwards = [
  ["Intercultural Storytelling Award", "$2,000"],
  ["Cultural Impact Award", "$1,500"],
  ["Best Narrative Feature", "$1,000"],
  ["Best Documentary Feature", "$1,000"],
  ["Best Global Perspectives Feature", "$750"],
  ["Best First Feature", "$750"],
  ["North Carolina Homegrown Award", "$500"],
  ["Audience Choice Award", "$500"],
];

const feeDeadlines = [
  "Opening",
  "Early",
  "Reg. I",
  "Reg. II",
  "Late",
  "Final",
  "Extended",
];

const feeGroups = [
  {
    category: "Feature Films",
    standard: ["$30", "$35", "$40", "$45", "$50", "$55", "$65"],
    student: ["$20", "$25", "$30", "$35", "$40", "$45", "$50"],
    gold: ["$24", "$28", "$32", "$36", "$40", "$44", "$52"],
  },
  {
    category: "Shorts / Music / Emerging Media",
    standard: ["$15", "$20", "$25", "$30", "$35", "$40", "$45"],
    student: ["$10", "$12", "$15", "$18", "$20", "$25", "$30"],
    gold: ["$12", "$16", "$20", "$24", "$28", "$32", "$36"],
  },
  {
    category: "Student Short",
    standard: ["$8", "$10", "$12", "$15", "$18", "$20", "$25"],
    student: ["$8", "$10", "$12", "$15", "$18", "$20", "$25"],
    gold: ["$6", "$8", "$10", "$12", "$14", "$16", "$20"],
  },
  {
    category: "North Carolina Homegrown",
    standard: ["$10", "$12", "$15", "$18", "$20", "$25", "$30"],
    student: ["$5", "$8", "$10", "$12", "$15", "$18", "$20"],
    gold: ["$8", "$10", "$12", "$14", "$16", "$20", "$24"],
  },
  {
    category: "Independent Pilot & Series",
    standard: ["$20", "$25", "$30", "$35", "$40", "$45", "$50"],
    student: ["$15", "$18", "$20", "$25", "$30", "$35", "$40"],
    gold: ["$16", "$20", "$24", "$28", "$32", "$36", "$40"],
  },
  {
    category: "Digital Series & Creator Media",
    standard: ["$15", "$18", "$20", "$25", "$30", "$35", "$40"],
    student: ["$10", "$12", "$15", "$18", "$20", "$25", "$30"],
    gold: ["$12", "$14", "$16", "$20", "$24", "$28", "$32"],
  },
];

const eligibilityItems = [
  {
    number: "01",
    title: "Completion Date",
    text: "Projects must have been completed on or after January 1, 2026.",
  },
  {
    number: "02",
    title: "Worldwide Eligibility",
    text: "Submissions are accepted from filmmakers and creators worldwide unless a category states otherwise.",
  },
  {
    number: "03",
    title: "Premiere Status",
    text: "World, U.S., North American, and North Carolina premieres are not required for general submission.",
  },
  {
    number: "04",
    title: "Language",
    text: "Projects may be submitted in any language. Non-English dialogue must include accurate English subtitles.",
  },
  {
    number: "05",
    title: "Rights",
    text: "Entrants must control or possess all necessary rights, licenses, permissions, music clearances, and exhibition authority.",
  },
  {
    number: "06",
    title: "AI Disclosure",
    text: "Material uses of generative artificial intelligence must be disclosed when required by the category or festival.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Choose your category",
    text: "Review the 16 competitive categories and select the category that most accurately represents your project.",
  },
  {
    number: "02",
    title: "Review eligibility",
    text: "Confirm runtime, completion date, student status, regional qualifications, subtitles, and other category requirements.",
  },
  {
    number: "03",
    title: "Submit on FilmFreeway",
    text: "Create or update your FilmFreeway project profile, upload your screener, and complete the required submission questions.",
  },
  {
    number: "04",
    title: "Programming review",
    text: "Eligible projects are evaluated through the festival’s screening, programming, and jury process.",
  },
  {
    number: "05",
    title: "Notification",
    text: "Final submission decisions will be communicated no later than December 1, 2027.",
  },
  {
    number: "06",
    title: "Come to Charlotte",
    text: "Selected filmmakers join us April 19–23, 2028 for screenings, conversations, industry programming, and celebration.",
  },
];

export default function SubmitYourFilmPage() {
  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroGridLines} />

        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/festival">Festival</Link>
            <span>/</span>
            <Link href="/festival/film">Film</Link>
            <span>/</span>
            <span>Submit Your Film</span>
          </nav>

          <div className={styles.heroLayout}>
            <div className={styles.heroCopy}>
              <span className={styles.pageKicker}>2028 Call for Entries</span>

              <h1 className={styles.heroTitle}>
                Your story
                <span> belongs here.</span>
              </h1>

              <p className={styles.heroLead}>
                The Intercultural Media Festival is seeking filmmakers,
                creators, innovators, and storytellers shaping what media
                becomes next.
              </p>

              <p className={styles.heroBody}>
                Submit narrative and documentary films, shorts, episodic work,
                creator media, music and performance films, immersive
                experiences, interactive storytelling, and AI-enhanced media
                for the 2028 festival in Charlotte, North Carolina.
              </p>

              <div className={styles.heroActions}>
                <a
                  href={FILMFREEWAY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.primaryButton}
                >
                  Submit on FilmFreeway
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  href={GUIDELINES_URL}
                  className={styles.secondaryButton}
                  download
                >
                  Download Guidelines
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <aside className={styles.heroPanel}>
              <div className={styles.heroPanelTop}>
                <span>2028 Festival</span>
                <span>Charlotte, NC</span>
              </div>

              <div className={styles.heroPanelDate}>
                <strong>APR</strong>
                <span>19 — 23</span>
                <small>2028</small>
              </div>

              <div className={styles.heroPanelFooter}>
                <div>
                  <span>Theme</span>
                  <strong>The Future Is Us.</strong>
                </div>

                <div>
                  <span>Submissions</span>
                  <strong>16 Categories</strong>
                </div>
              </div>
            </aside>
          </div>

          <div className={styles.heroStats}>
            <div>
              <strong>16</strong>
              <span>Competitive Categories</span>
            </div>

            <div>
              <strong>50</strong>
              <span>Target Official Selections</span>
            </div>

            <div>
              <strong>20</strong>
              <span>Awards Presented</span>
            </div>

            <div>
              <strong>$8K</strong>
              <span>Guaranteed Cash Prizes</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className={styles.introSection}>
        <div className={styles.sectionInner}>
          <div className={styles.introGrid}>
            <div>
              <span className={styles.sectionTag}>The Call</span>
              <h2 className={styles.sectionTitle}>
                Stories across cultures.
                <br />
                Media without borders.
              </h2>
            </div>

            <div className={styles.introCopy}>
              <p>
                The Intercultural Media Festival is building a program that
                reflects the breadth of contemporary storytelling—from
                independent cinema and documentary work to creator-led digital
                media and the next generation of immersive experiences.
              </p>

              <p>
                We are especially interested in projects that introduce
                audiences to new perspectives, preserve cultural memory,
                challenge assumptions, experiment with form, or demonstrate
                the power of media to connect people across differences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DEADLINES */}
      <section className={styles.deadlinesSection}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionIntro}>
            <span className={styles.sectionTag}>Important Dates</span>
            <h2 className={styles.sectionTitle}>
              Submit early.
              <br />
              Plan ahead.
            </h2>
            <p className={styles.sectionLead}>
              Submission fees increase as the season progresses. The final
              extended deadline is August 31, 2027.
            </p>
          </div>

          <div className={styles.deadlineGrid}>
            {deadlines.map((deadline, index) => (
              <article
                className={`${styles.deadlineCard} ${
                  deadline.tone === "open" ? styles.deadlineOpen : ""
                } ${
                  deadline.tone === "final" ? styles.deadlineFinal : ""
                } ${
                  deadline.tone === "festival" ? styles.deadlineFestival : ""
                }`}
                key={deadline.label}
              >
                <span className={styles.deadlineNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <span className={styles.deadlineLabel}>{deadline.label}</span>
                  <strong>{deadline.date}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className={styles.categoriesSection}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionIntro}>
            <span className={styles.sectionTag}>Submission Categories</span>
            <h2 className={styles.sectionTitle}>
              Sixteen ways
              <br />
              into the festival.
            </h2>
            <p className={styles.sectionLead}>
              Choose the category that best represents your project. Eligible
              Official Selections may also be considered for Signature Awards.
            </p>
          </div>

          <div className={styles.categoryGroups}>
            {categoryGroups.map((group) => (
              <section className={styles.categoryGroup} key={group.title}>
                <div className={styles.categoryGroupHeader}>
                  <span>{group.number}</span>

                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </div>

                <div className={styles.categoryGrid}>
                  {group.categories.map((category) => (
                    <article className={styles.categoryCard} key={category.name}>
                      <div className={styles.categoryCardTop}>
                        <span className={styles.runtime}>{category.runtime}</span>
                        <span className={styles.categoryArrow}>↗</span>
                      </div>

                      <h4>{category.name}</h4>
                      <p>{category.description}</p>

                      <div className={styles.categoryMeta}>
                        <span>Film / Video</span>
                        <span>Worldwide*</span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <p className={styles.categoryFootnote}>
            *North Carolina Homegrown requires a meaningful connection to North
            Carolina. Student Short requires qualifying student status.
          </p>
        </div>
      </section>

      {/* AWARDS */}
      <section className={styles.awardsSection}>
        <div className={styles.sectionInner}>
          <div className={styles.awardsHeader}>
            <div>
              <span className={styles.sectionTag}>Awards + Prizes</span>
              <h2 className={styles.sectionTitle}>
                $8,000 in guaranteed
                <br />
                cash prizes.
              </h2>
            </div>

            <div className={styles.prizeTotal}>
              <span>2028 Prize Pool</span>
              <strong>$8,000</strong>
              <small>Guaranteed</small>
            </div>
          </div>

          <div className={styles.cashAwardList}>
            {cashAwards.map(([award, prize], index) => (
              <div className={styles.cashAwardRow} key={award}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{award}</strong>
                <b>{prize}</b>
              </div>
            ))}
          </div>

          <div className={styles.signatureHeader}>
            <span className={styles.sectionTag}>Signature Honors</span>
            <h3>Not separate submission categories.</h3>
            <p>
              Eligible Official Selections are considered automatically where
              appropriate. No additional submission fee is required.
            </p>
          </div>

          <div className={styles.signatureGrid}>
            {signatureAwards.map((award) => (
              <article className={styles.signatureCard} key={award.name}>
                <span>{award.prize}</span>
                <h4>{award.name}</h4>
                <p>{award.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEES */}
      <section className={styles.feesSection}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionIntro}>
            <span className={styles.sectionTag}>Submission Fees</span>
            <h2 className={styles.sectionTitle}>
              Earlier is
              <br />
              better.
            </h2>
            <p className={styles.sectionLead}>
              Standard, Student, and FilmFreeway Gold pricing is available
              across the submission season.
            </p>
          </div>

          <div className={styles.feeLegend}>
            <span>
              <i className={styles.standardDot} />
              Standard
            </span>
            <span>
              <i className={styles.studentDot} />
              Student
            </span>
            <span>
              <i className={styles.goldDot} />
              Gold
            </span>
          </div>

          <div className={styles.feeTableWrap}>
            <table className={styles.feeTable}>
              <thead>
                <tr>
                  <th>Category Group</th>
                  <th>Fee</th>
                  {feeDeadlines.map((deadline) => (
                    <th key={deadline}>{deadline}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {feeGroups.map((group) => (
                  <>
                    <tr key={`${group.category}-standard`}>
                      <td rowSpan={3} className={styles.feeCategory}>
                        {group.category}
                      </td>
                      <td className={styles.feeType}>Standard</td>
                      {group.standard.map((fee, index) => (
                        <td key={`${group.category}-s-${index}`}>{fee}</td>
                      ))}
                    </tr>

                    <tr key={`${group.category}-student`}>
                      <td className={styles.feeType}>Student</td>
                      {group.student.map((fee, index) => (
                        <td key={`${group.category}-st-${index}`}>{fee}</td>
                      ))}
                    </tr>

                    <tr key={`${group.category}-gold`}>
                      <td className={styles.feeType}>Gold</td>
                      {group.gold.map((fee, index) => (
                        <td key={`${group.category}-g-${index}`}>{fee}</td>
                      ))}
                    </tr>
                  </>
                ))}
              </tbody>
            </table>
          </div>

          <p className={styles.tableNote}>
            All prices are listed in U.S. dollars. Submission fees are generally
            non-refundable. Full category-specific pricing and terms are
            available in the Official Submission Guidelines.
          </p>
        </div>
      </section>

      {/* ELIGIBILITY */}
      <section className={styles.eligibilitySection}>
        <div className={styles.sectionInner}>
          <div className={styles.eligibilityLayout}>
            <div className={styles.eligibilityHeading}>
              <span className={styles.sectionTag}>Before You Submit</span>
              <h2 className={styles.sectionTitle}>
                Know the
                <br />
                essentials.
              </h2>

              <p>
                These are the universal requirements. Individual categories may
                include additional qualifiers.
              </p>
            </div>

            <div className={styles.eligibilityList}>
              {eligibilityItems.map((item) => (
                <article className={styles.eligibilityItem} key={item.number}>
                  <span>{item.number}</span>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className={styles.processSection}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionIntro}>
            <span className={styles.sectionTag}>How It Works</span>
            <h2 className={styles.sectionTitle}>
              From submission
              <br />
              to Charlotte.
            </h2>
          </div>

          <div className={styles.processGrid}>
            {processSteps.map((step) => (
              <article className={styles.processCard} key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GUIDELINES */}
      <section className={styles.guidelinesSection}>
        <div className={styles.sectionInner}>
          <div className={styles.guidelinesBox}>
            <div className={styles.guidelinesContent}>
              <span className={styles.sectionTag}>Official Regulations</span>

              <h2>
                Read the complete
                <br />
                Submission Guidelines.
              </h2>

              <p>
                The Official Submission Guidelines, Eligibility Rules & Fee
                Schedule governs all 2028 Intercultural Media Festival
                submissions.
              </p>

              <div className={styles.guidelineMeta}>
                <span>
                  <strong>Document</strong>
                  IMF-SUB-001
                </span>

                <span>
                  <strong>Version</strong>
                  1.0
                </span>

                <span>
                  <strong>Festival</strong>
                  2028
                </span>
              </div>
            </div>

            <a
              href={GUIDELINES_URL}
              className={styles.downloadButton}
              download
            >
              <span>Download</span>
              <strong>Official Guidelines</strong>
              <b aria-hidden="true">↓</b>
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.cta}>
        <div className={styles.sectionInner}>
          <div className={styles.ctaBox}>
            <div>
              <span className={styles.sectionTag}>The Future Is Us.</span>

              <h2>Ready to put your story on the screen?</h2>

              <p>
                Submit your project through FilmFreeway for consideration for
                the 2028 Intercultural Media Festival.
              </p>
            </div>

            <div className={styles.ctaActions}>
              <a
                href={FILMFREEWAY_URL}
                target="_blank"
                rel="noreferrer"
                className={styles.ctaButton}
              >
                Submit on FilmFreeway
                <span aria-hidden="true">↗</span>
              </a>

              <span className={styles.ctaDeadline}>
                Extended deadline
                <strong>August 31, 2027</strong>
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}