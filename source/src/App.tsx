import React from 'react';

const path: [string, string][] = [
  ['دكتوراه جراحة الأورام', 'جامعة القاهرة'],
  ['مدرس الجراحة', 'المعهد القومي للأورام، جامعة القاهرة'],
  ['زميل معهد ماري كوري للأورام', 'وارسو، بولندا'],
  ['استشاري جراحة أورام الرأس والرقبة', 'مستشفى شفا الأورمان، الأقصر'],
  ['استشاري جراحة الأورام', 'مستشفى كليوباترا النيل بدراوي'],
];

const services = [
  'أورام الرأس والرقبة',
  'سرطان البنكرياس',
  'سرطان المريء',
  'أورام الغدة النكافية',
  'أورام الغدة الدرقية',
  'سرطان القولون',
  'أورام الثدي',
  'سرطان الفم واللسان',
];

const articles = [
  'عدم عودة السرطان',
  'كيف تستعد لجراحة أورام الرأس والرقبة؟',
  'أورام الغدة النكافية',
];

export function App() {
  return (
    <div className="page">
      <header className="top">
        <div className="inner">
          <div className="kicker">جراحة الأورام والمناظير</div>
          <h1>د. عاصم البراشي</h1>
          <p className="lede">
            استشاري ومدرس جراحة الأورام والمناظير بالمعهد القومي للأورام، دكتوراه جراحة الأورام
            (جامعة القاهرة).
          </p>
          <p className="membership">
            عضو الجمعية المصرية لجراحة الأورام، وعضو الجمعية الأوروبية لجراحات الأورام.
          </p>
        </div>
      </header>

      <section className="band">
        <div className="inner">
          <h2>المسار</h2>
          <ol className="path">
            {path.map(([what, where]) => (
              <li key={what}>
                <span className="what">{what}</span>
                <span className="where">{where}</span>
              </li>
            ))}
          </ol>
          <p className="hosp">
            جراحة الأورام والجراحة العامة أيضًا في: مستشفى شفا التجمع، مستشفى الثريا الدقي، مستشفى
            رويال المعادي.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="inner">
          <h2>الخدمات</h2>
          <ul className="svc">
            {services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="inner">
          <h2>العيادتان</h2>
          <div className="clinics">
            <div className="clinic">
              <h3>المهندسين</h3>
              <p className="addr">
                <span className="lat nowrap">19</span> ميدان سفينكس، برج سفينكس، تقاطع جامعة الدول
                مع أحمد عرابي.
              </p>
              <dl>
                <div><dt>السبت</dt><dd><span className="lat">6:00 – 8:00</span> مساءً</dd></div>
                <div><dt>الثلاثاء</dt><dd><span className="lat">2:00 – 4:00</span> عصرًا</dd></div>
                <div><dt>الخميس</dt><dd><span className="lat">2:00 – 4:00</span> عصرًا</dd></div>
              </dl>
            </div>
            <div className="clinic">
              <h3>الرحاب</h3>
              <p className="addr">كورنر مول، أمام بوابة <span className="lat nowrap">6</span>.</p>
              <dl>
                <div><dt>الاثنين</dt><dd><span className="lat">9:00</span> مساءً</dd></div>
                <div><dt>الأربعاء</dt><dd><span className="lat">9:00</span> مساءً</dd></div>
              </dl>
            </div>
          </div>
          <p className="contact">
            <a className="lat" href="tel:+201032751816">0103 275 1816</a>
            <span className="dot">·</span>
            <a className="lat" href="mailto:info@drassemelbrashy.com">info@drassemelbrashy.com</a>
          </p>
        </div>
      </section>

      <section className="band last">
        <div className="inner">
          <h2>المقالات</h2>
          <ul className="arts">
            {articles.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="ft">
        <div className="inner">
          <p>
            صفحة عرض غير رسمية لتصميم مقترح، وليست الموقع الرسمي. البيانات من موقع العيادة{' '}
            <span className="lat nowrap">drassemelbrashy.com</span>.
          </p>
          <p className="cr">demo build 27</p>
        </div>
      </footer>
    </div>
  );
}
