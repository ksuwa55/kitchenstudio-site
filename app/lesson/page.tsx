"use client";

import { useEffect, useState } from "react";
import "./lesson.css";

type LessonDate = {
  fieldId: string;
  date: string;
};

type LessonItem = {
  id: string;
  title: string;
  dates: LessonDate[];
  capacity: number;
  price: string;
  image?: { url: string };
  applyUrl: string;
  order?: number;
  description?: string;
};

const INSTRUCTORS = [
  {
    name: "TーMASAMI",
    role:
      "野菜ソムリエプロ・J-Veganist・発酵料理士インストラクター・発酵ごはんとお菓子のmadoi認定講師・SBS学苑講師",
    photo: "/assets/media/instructor_pic.JPG",
    bio:
      "季節の食材と家庭の台所にフィットするレシピを提案。植物由来の出汁から発酵まで、日常に活きる技を大切にしています。",
    tags: ["旬の野菜", "発酵", "ヴィーガン料理"],
  },
];

function formatDate(iso: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const dateStr = d.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    timeZone: "Asia/Tokyo",
  });
  const jstHour = (d.getUTCHours() + 9) % 24;
  const hasTime = jstHour !== 0 || d.getUTCMinutes() !== 0;
  if (!hasTime) return dateStr;
  const timeStr = d.toLocaleTimeString("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Tokyo",
  });
  return `${dateStr} ${timeStr}`;
}

export default function LessonPage() {
  const heroImage = "/assets/media/lesson_4577.JPG";
  const [lessons, setLessons] = useState<LessonItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/lessons")
      .then((r) => r.json())
      .then((data) => { setLessons(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero heroGradient pageHero" aria-label="Hero">
        <div className="heroImageWrap" aria-hidden>
          <img src={heroImage} alt="レッスンのイメージ" />
        </div>
      </section>

      <main className="lessonPage">
        <section id="concept" className="section">
          <h1 className="pageTitle">ヴィーガンフードレッスン(毎月第２土曜日及び第３または第4土曜日か日曜日＋不定)</h1>
          <p className="lead">
            野菜ソムリエプロ、J-Veganist、発酵料理士インストラクター、発酵ごはんとお菓子のmadoi認定講師のオーナーが、
            旬の野菜をテーマに発酵調味料を活かしたお料理のレッスンをします。
          </p>
        </section>

        <section id="instructors" className="section">
          <h2 className="secTitle">講師紹介</h2>
          <div className="instructorsGrid">
            {INSTRUCTORS.map((t) => (
              <article key={t.name} className="teacherCard">
                <div className="portrait">
                  <img src={t.photo} alt={`${t.name}の写真`} />
                </div>
                <div className="teacherBody">
                  <h3 className="teacherName">{t.name}</h3>
                  <p className="teacherRole">{t.role}</p>
                  <p className="teacherBio">{t.bio}</p>
                  <ul className="teacherTags">
                    {t.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="terms" className="section">
          <h2 className="secTitle">利用規約</h2>
          <div className="agreementBlock">
            <p>
              各レッスンのご予約前に必ず
              <a href="https://drive.google.com/file/d/1DXH5Oz8pFPyYdmKa9BFklwRabt5teNnB/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
                利用規約
              </a>
              をお読みください。
            </p>
          </div>
        </section>

        <section id="schedule" className="section">
          <h2 className="secTitle">開催予定</h2>
          <div className="lessonList">
            {loading ? (
              <p>読み込み中...</p>
            ) : lessons.map((c) => (
              <article key={c.id} className="lessonCard">
                <div className="lessonThumb">
                  {c.image && <img src={c.image.url} alt={c.title} />}
                </div>
                <div className="lessonMain">
                  <h3 className="lessonTitle">{c.title}</h3>
                  <div className="lessonMeta">
                    <ul className="dateList">
                      {c.dates?.map((d, i) => (
                        <li key={i} className="metaItem">{formatDate(d.date)}</li>
                      ))}
                    </ul>
                    <span className="metaItem">定員 各 {c.capacity} 名</span>
                  </div>
                  {c.description && <p className="lessonDesc">{c.description}</p>}
                  <div className="lessonFoot">
                    <div className="lessonPrice">{c.price}</div>
                    <a className="btnPrimary" href={c.applyUrl} target="_blank" rel="noopener noreferrer">
                      詳細・申込
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="request" className="section">
          <div className="ctaCard">
            <div className="ctaText">
              <h2 className="secTitle">リクエスト（グループ向け）</h2>
              <p className="lead">
                チームビルディングや親子向け、プライベートレッスンのご相談も承ります。 日時や人数、ご希望のテーマをお知らせください。
                <br></br>また３人以上の場合、既存レッスンを別日に設定することも可能です。
              </p>
            </div>
            <div className="ctaBtns">
              <a className="btnPrimary" href="/contact" target="_blank" rel="noopener noreferrer">
                リクエストフォームを開く
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
