import { useState } from "react";

const FACEBOOK = "https://www.facebook.com/share/1Awp3JfLzD/";

const NAV = [
  { id: "topics", label: "المحاور" },
  { id: "vision", label: "رؤيتنا" },
  { id: "follow", label: "تابعنا" },
];

const TOPICS = [
  { icon: "◐", name: "الفلسفة", text: "أسئلة عن المعنى والوعي والحرية، نطرحها بهدوء ومن غير أحكام جاهزة.", ask: "هل نختار أفكارنا، أم تختارنا؟" },
  { icon: "✧", name: "العلوم", text: "من الذرة إلى المجرة: ما الذي نعرفه، وكيف عرفناه، وأين تقف حدود المعرفة.", ask: "لماذا يوجد شيء بدلًا من لا شيء؟" },
  { icon: "◌", name: "التأمل", text: "مساحة للتوقف وسط الزحام، وملاحظة ما يدور في الداخل.", ask: "متى آخر مرة جلست فيها مع نفسك بلا شاشة؟" },
  { icon: "❧", name: "الأدب", text: "نصوص وحكايات تقول ما تعجز عنه المعادلات.", ask: "أي كتاب غيّر طريقة نظرتك للعالم؟" },
];

const button = "rounded-full px-7 py-3 font-bold transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300";
const primary = `${button} bg-gradient-to-l from-sky-400 to-emerald-300 text-black`;
const ghost = `${button} border border-white/20 text-white hover:border-emerald-300/70`;

export default function Home() {
  const [active, setActive] = useState(0);
  const topic = TOPICS[active];

  return (
    <div dir="rtl" className="min-h-screen bg-[#05070a] text-slate-300">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#05070a]/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <a href="#top" className="text-lg font-extrabold text-white">✦ الإبحار في الفراغ</a>
          <ul className="flex gap-6 text-sm">
            {NAV.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} className="hover:text-emerald-300">{n.label}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className="relative overflow-hidden px-5 py-24 text-center md:py-36">
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-sky-500/20 blur-[120px]" />
          <div className="relative mx-auto max-w-3xl">
            <p className="mb-4 text-sm font-semibold text-emerald-300">فلسفة · علوم · تأمل · أدب</p>
            <h1 className="mb-6 text-5xl font-extrabold leading-tight text-white md:text-7xl">الإبحار في الفراغ</h1>
            <p className="mx-auto mb-10 max-w-xl text-lg leading-loose">
              الفراغ ليس عدمًا، بل المساحة التي تولد فيها الأفكار. محتوى للشباب الفضولي الذي يحب أن يسأل قبل أن يجيب.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#topics" className={primary}>ابدأ الرحلة</a>
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" className={ghost}>تابعنا على فيسبوك</a>
            </div>
          </div>
        </section>

        <section id="topics" className="scroll-mt-24 border-t border-white/10 px-5 py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-10 text-center text-3xl font-extrabold text-white">محاور الرحلة</h2>
            <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {TOPICS.map((t, i) => (
                <button key={t.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}
                  className={`rounded-2xl border p-5 transition ${i === active ? "border-emerald-300 bg-emerald-300/10 text-white" : "border-white/10 bg-white/[0.03] hover:border-sky-400/60"}`}>
                  <span aria-hidden className="mb-2 block text-3xl text-sky-300">{t.icon}</span>
                  <span className="font-bold">{t.name}</span>
                </button>
              ))}
            </div>
            <div aria-live="polite" className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
              <p className="mb-6 text-lg leading-loose">{topic.text}</p>
              <p className="text-sm text-emerald-300">سؤال للتفكير</p>
              <p className="mt-2 text-2xl font-bold text-white">{topic.ask}</p>
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" className={`${ghost} mt-8 inline-block`}>شاركنا رأيك</a>
            </div>
          </div>
        </section>

        <section id="vision" className="scroll-mt-24 border-t border-white/10 px-5 py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-3xl font-extrabold text-white">رؤيتنا</h2>
            <p className="mb-5 text-lg leading-loose">
              في عالم يتسارع نحو التخصص الضيق، نؤمن بالفهم الذي يجمع الفلسفة والعلوم والأدب. المعرفة تنمو عند التقاطعات، وفي الحوار بين التخصصات.
            </p>
            <blockquote className="border-r-4 border-emerald-300 pr-5 text-xl font-semibold leading-loose text-white">
              كل نجم وُلد من سحابة غبار، وكل نص خالد بدأ من صفحة بيضاء.
            </blockquote>
          </div>
        </section>

        <section id="follow" className="scroll-mt-24 border-t border-white/10 px-5 py-20 text-center">
          <h2 className="mb-4 text-3xl font-extrabold text-white">أكمل الإبحار معنا</h2>
          <p className="mb-8 text-lg">المنشورات والنقاشات على صفحتنا في فيسبوك.</p>
          <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" className={`${primary} inline-block`}>زيارة الصفحة</a>
        </section>
      </main>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500">
        الإبحار في الفراغ © 2026
      </footer>
    </div>
  );
}
