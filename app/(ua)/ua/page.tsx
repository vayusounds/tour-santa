import Image from "next/image";
import ResonanceRings from "@/components/ResonanceRings";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import StickyNav from "@/components/StickyNav";
import TourForm from "@/components/TourForm";
import InquireModal from "@/components/InquireModal";
import OpenInquireButton from "@/components/OpenInquireButton";
import { InquireModalProvider } from "@/components/InquireModalContext";

import santaHoriz from "@/public/tur/santa-horiz.jpg";
import santaVertical from "@/public/tur/santa-vertical.jpg";
import santaMasterPortrait from "@/public/tur/santa-master-portrait.jpg";
import pharpingGuruStatue from "@/public/tur/pharping-guru-statue.jpg";
import pharpingDeity from "@/public/tur/pharping-deity.jpg";
import patanArch from "@/public/tur/patan-arch.jpg";
import patanSquare from "@/public/tur/patan-square.jpg";
import monasteryExterior from "@/public/tur/monastery-exterior.jpg";
import prayerHall from "@/public/tur/prayer-hall.jpg";
import room1 from "@/public/tur/room-1.jpg";
import room2 from "@/public/tur/room-2.jpg";
import breakfast from "@/public/tur/breakfast.jpg";
import avatarNick from "@/public/tur/avatar-nick.jpg";
import avatarLana from "@/public/tur/avatar-lana.jpg";

// Ukrainian version of app/(ru)/ru/page.tsx — same structure, ids, classes,
// images and links; only the visible copy differs.
export default function Page() {
  return (
    <InquireModalProvider>
      <StickyNav locale="ua" />

      {/* HERO */}
      <header className="hero" id="top">
        <div className="bg">
          <Image
            src={santaHoriz}
            alt="Санта Каса зі співочими чашами"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="veil" />
        <ResonanceRings />
        <div className="wrap hero-inner">
          <div className="loc">Непал · 13–21 лютого 2027</div>
          <h1>Курс-ретрит і подорож у Непал!</h1>
          <p className="sub">
            Практичний 30-годинний курс із саундхілінгу зі співочими чашами
            (Beginner + Advanced level), під керівництвом всесвітньо відомого
            непальського майстра — Санти Каса (Shanta Ratna Kasa),
            безпосереднього автора чаш «Full Moon»!
          </p>
          <div className="cta">
            <OpenInquireButton className="btn btn-brass">
              Хочу в Непал
            </OpenInquireButton>
            <a href="#program" className="btn btn-ghost">
              Дивитися програму
            </a>
          </div>
        </div>
      </header>

      {/* RIBBON */}
      <div className="ribbon">
        <div className="wrap">
          <span>
            <b>5 днів / 30 годин</b> навчання чашам
          </span>
          <span>При буддійському монастирі</span>
          <span>Трипи-екскурсії долиною Катманду</span>
          <span>Бутик-готель біля ступи Боуда</span>
          {/* Closes the first row at four facts on a desktop; collapsed by CSS below 1180px. */}
          <span className="ribbon-break" aria-hidden="true" />
          <span>Підбір і закупівля співочих чаш</span>
          <span>Відвідування майстерні «фулмунів»</span>
          <span>Можливе продовження в горах</span>
        </div>
      </div>

      {/* VIDEO */}
      <section className="section">
        <div className="wrap video-wrap">
          <YouTubeEmbed
            videoId="Hlb1xYcQ2x8"
            title="Курс-ретрит із саундхілінгу в Катманду"
            poster={santaVertical}
            playLabel="Дивитися відео про курс"
          />
          <div className="video-txt">
            <p className="eyebrow">Запрошуємо</p>
            <h2>Стати майстром звукотерапії</h2>
            <p className="cap">
              Навчання на світовому рівні від Майстра Санти. Практика і теорія,
              5 днів, 30 годин — в окремому йога-холі при буддійському
              монастирі Долмалінг. Живемо там же поруч, у монастирському
              бутик-готелі.
            </p>
            <p className="cap">
              Паралельно знайомимося одне з одним і з долиною Катманду —
              занурення в середовище та непальське життя забезпечують Лана і
              Нік, експати з багаторічним досвідом, тревел-експерт і блогер по
              Непалу та чашах.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT COURSE */}
      <section className="section cream" id="course">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Про курс</p>
            <h2>П'ять днів глибокої практики зі звуком</h2>
            <p className="lead">
              З 15 по 19 лютого 2027 — інтенсив із саундхілінгу з непальськими
              співочими чашами. Програма розрахована і на новачків, і на
              практикуючих: два рівні, Beginner і Advanced, ідуть в межах
              одного курсу. Курс дає Санта Ратна Шак'я — майстер звукотерапії
              зі світовим ім'ям, автор-творець феноменальних чаш «фул мун».
            </p>
          </div>
          <ul className="learn">
            <li>
              <span className="n">·</span>
              <span>Основи звуку і вібрації, робота з обертонами чаш</span>
            </li>
            <li>
              <span className="n">·</span>
              <span>Техніки гри: удар, тертя, накладання звуку</span>
            </li>
            <li className="hl">
              <span className="n">·</span>
              <span>
                Побудова сетів. Персоналізований підбір співочих чаш і підтримка
                у виборі
              </span>
            </li>
            <li>
              <span className="n">·</span>
              <span>Щоденні заняття в залі при монастирі</span>
            </li>
            <li>
              <span className="n">·</span>
              <span>Ранкова йога і м'яке занурення в практику</span>
            </li>
          </ul>
        </div>
      </section>

      {/* MASTER */}
      <section className="section dark2" id="master">
        <div className="wrap master">
          <div className="ph">
            <Image
              src={santaMasterPortrait}
              alt="Майстер Санта Каса"
              fill
              sizes="(max-width: 860px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="role">Майстер курсу</p>
            <h2>Санта Каса</h2>
            <div className="bio">
              <p>
                Всесвітньо відомий у колах звукотерапії Санта (Shanta Ratna
                Kasa) — і артист, і музикант, і художник, і успішний
                підприємець — рідкісне поєднання творчості, творення і
                зростання. На початку 2010-х він створив новий тип чаш — чаші
                Full Moon — які виковуються вручну з особливого сплаву металів
                щомісяця, лише на повний місяць! І хай його чаші, точніше,
                їхній логотип і дизайн нещадно копіюються кожною першою
                майстернею в Непалі — Санта не ображається. Все одно
                оригінальні фулмуни є тільки в нього, а всесвітня слава і
                відомість у середовищі звукотерапевтів дозволяють йому
                подорожувати з сесіями, курсами і виступами по всій планеті по
                багато місяців на рік!
              </p>
              <p>
                У лютому 2027 він буде вдома, в Непалі, тож ми можемо
                організувати для нас із вами місце і тайм-слот під класичний
                курс саундхілінгу від Майстра Санти.
              </p>
              <p>
                Будуть і основи звуку, і 4 bowls Balancing Therapy, і 7 bowls
                Relaxing Therapy, і багато іншого! Навчимося якісно звучати
                собі, а також допомагати людям. Підберемо робочі чаші для всіх
                учасників — і хай усі повернуться додому заряджені на практику
                і звершення! Приїжджайте, будемо вам раді!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAM */}
      <section className="section cream" id="program">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Програма</p>
            <h2>День за днем</h2>
            <p className="lead">
              Повна програма: з 13 лютого всі в Катманду, сам курс — з 15 по
              19-е. Тих, хто прилітає раніше — зустрічаємо, починаючи з 12
              лютого.
            </p>
          </div>
          <div className="tl">
            <div className="day">
              <div className="date">12.02</div>
              <div className="body">
                <h3>Нульовий день</h3>
                <p>
                  Можливо, хтось захоче собі закласти. Зустрічаємо тих, хто
                  прилетів заздалегідь. І трошки гуляємо просто так!
                </p>
              </div>
            </div>
            <div className="day">
              <div className="date">13.02</div>
              <div className="body">
                <h3>Початок. Прибуття і заселення</h3>
                <p>
                  Приїзд у монастир, check-in. Знайомство зі ступою Боуда.
                  Вітальна вечеря (включена в програму).
                </p>
              </div>
            </div>
            <div className="day">
              <div className="date">14.02</div>
              <div className="body">
                <h3>Екскурсія в Пхарпінг</h3>
                <p>
                  Пуджа в храмі Ваджрайогіні, даршан печери Гуру Рінпоче,
                  монастир Адзом з буддійською пуджею й обідом, велична статуя
                  і храм Гуру Рінпоче. Повернення на Боудху.
                </p>
              </div>
            </div>
            <div className="day">
              <div className="date">15–19.02</div>
              <div className="body">
                <h3>Власне, курс саундхілінгу</h3>
                <p>
                  П'ять днів практики із Сантою Каса. Щодня 10:00–17:00 з
                  перервою на обід. Це ядро програми. Ввечері будемо або
                  гуляти, або влаштовувати add-on програму для охочих.
                </p>
                <span className="tag">Ядро програми</span>
              </div>
            </div>
            <div className="day moon">
              <div className="date">20.02</div>
              <div className="body">
                <h3>Після курсу: Дарбар-сквер · Повний місяць!!</h3>
                <p>
                  Їдемо в центр, на Дарбар-сквер. Екскурсія Катманду як він є,
                  шопінг за подарунками й обід у Тамелі (як і всі обіди,
                  включений), вільний вечір. Ближче до ночі — трип-екскурсія на
                  виробництво співочих чаш Full Moon разом з їхнім автором,
                  Сантою Каса.
                </p>
                <span className="tag">Повний місяць</span>
              </div>
            </div>
            <div className="day">
              <div className="date">21.02</div>
              <div className="body">
                <h3>Лалітпур і Патан</h3>
                <p>
                  Екскурсія красивими старовинними площами і вулицями
                  стародавнього неварського міста. З нами буде місцевий
                  російськомовний гід-непалець. Після — трансфер в аеропорт для
                  тих, хто відлітає. Кінець подорожі.
                </p>
              </div>
            </div>
            <div className="day soon">
              <div className="date">22–30.02</div>
              <div className="body">
                <h3>Гірська частина з Ніком</h3>
                <p>
                  Наступний тиждень — окрема програма для тих, хто хоче справді
                  побути в Гімалаях. Буде дуже холодно і красиво, але ми
                  впораємося і здивуємося. Плануємо майже комфортно пожити на
                  висоті 3600–3800 м у районі Аннапурни, щодня гуляючи
                  радіальні маршрути налегке, без важких рюкзаків — що важливо.
                  Ця подорож ще to be announced.
                </p>
              </div>
            </div>
          </div>

          <div className="excursion-strip">
            <figure>
              <Image
                src={pharpingGuruStatue}
                alt="Статуя Гуру Рінпоче"
                fill
                sizes="(max-width: 720px) 50vw, 25vw"
              />
              <figcaption>Статуя Гуру Рінпоче</figcaption>
            </figure>
            <figure>
              {/* TODO(tur): confirm photo rights */}
              <Image
                src={pharpingDeity}
                alt="Святині Пхарпінга"
                fill
                sizes="(max-width: 720px) 50vw, 25vw"
              />
              <figcaption>Святині Пхарпінга</figcaption>
            </figure>
            <figure>
              {/* TODO(tur): confirm photo rights */}
              <Image
                src={patanArch}
                alt="Патан"
                fill
                sizes="(max-width: 720px) 50vw, 25vw"
              />
              <figcaption>Патан</figcaption>
            </figure>
            <figure>
              {/* TODO(tur): confirm photo rights */}
              <Image
                src={patanSquare}
                alt="Durbar-Square"
                fill
                sizes="(max-width: 720px) 50vw, 25vw"
              />
              <figcaption>Durbar-Square</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* DAILY SCHEDULE */}
      <section className="section">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Ритм дня</p>
            <h2>Як минає день на курсі</h2>
          </div>
          <div className="sched">
            <div className="cell">
              <div className="t">8–9</div>
              <div className="l">Ранкова йога</div>
              <div className="s">в залі при монастирі</div>
            </div>
            <div className="cell">
              <div className="t">9–10</div>
              <div className="l">Сніданок-буфет</div>
              <div className="s">included</div>
            </div>
            <div className="cell">
              <div className="t">10–17</div>
              <div className="l">Курс саундхілінгу</div>
              <div className="s">з перервою на обід</div>
            </div>
            <div className="cell">
              <div className="t">17 →</div>
              <div className="l">Вільний час</div>
              <div className="s">
                прогулянки, додаткові івенти (add ons), вечеря (не включена)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACCOMMODATION */}
      <section className="section cream" id="stay">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Проживання</p>
            <h2>Бутик-готель при буддійському монастирі</h2>
            <p className="lead">
              Живемо в бутик-готелі при монастирі Долмалінг / Топсал Гомпа.
            </p>
            <p className="lead">
              Приємні й комфортні кімнати. Двомісне розміщення включено у
              вартість туру, одномісне — доступне за доплатою +$200.
            </p>
            <p className="lead">
              Йога і практики проходять у залі в самому монастирі.
            </p>
          </div>
          <div className="gal">
            <figure className="g1">
              <Image
                src={monasteryExterior}
                alt="Монастир Долмалінг"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </figure>
            <figure className="g2">
              <Image
                src={prayerHall}
                alt="Молитовний зал"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </figure>
            {/* TODO(tur): confirm photo rights */}
            <figure className="g3">
              <Image
                src={room1}
                alt="Номер"
                fill
                sizes="(max-width: 760px) 50vw, 33vw"
              />
            </figure>
            {/* TODO(tur): confirm photo rights */}
            <figure className="g4">
              <Image
                src={room2}
                alt="Номер"
                fill
                sizes="(max-width: 760px) 50vw, 33vw"
              />
            </figure>
            {/* TODO(tur): confirm photo rights */}
            <figure className="g5">
              <Image
                src={breakfast}
                alt="Сніданок"
                fill
                sizes="(max-width: 760px) 50vw, 33vw"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* INCLUDED */}
      <section className="section dark2">
        <div className="wrap incl">
          <div className="yes">
            <h3>Що включено</h3>
            <ul>
              <li>
                <span className="mark">✦</span>
                <span>
                  Трансфер в/з аеропорту і пересування долиною Катманду
                </span>
              </li>
              <li>
                <span className="mark">✦</span>
                <span>Двомісне проживання в бутик-готелі при монастирі</span>
              </li>
              <li>
                <span className="mark">✦</span>
                <span>Вітальна вечеря, сніданки й обіди в усі дні</span>
              </li>
              <li>
                <span className="mark">✦</span>
                <span>Послуги гідів і повний супровід організаторів</span>
              </li>
              <li>
                <span className="mark">✦</span>
                <span>Ранкова йога в залі при монастирі</span>
              </li>
              <li>
                <span className="mark">✦</span>
                <span>Курс із саундхілінгу від Санти Каса</span>
              </li>
            </ul>
          </div>
          <div className="no">
            <h3>Не включено</h3>
            <ul>
              <li>
                <span className="mark">—</span>
                <span>Авіапереліт до Непалу</span>
              </li>
              <li>
                <span className="mark">—</span>
                <span>Візовий збір</span>
              </li>
              <li>
                <span className="mark">—</span>
                <span>Вечері</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ADDONS */}
      <section className="section cream">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">За бажанням</p>
            <h2>Додаткова програма (add ons)</h2>
            <p className="lead">Додайте до курсу те, що відгукується.</p>
          </div>
          <div className="chips">
            <span className="chip">Ранкові пуджі в монастирях</span>
            <span className="chip">Повісити молитовні прапорці на Боуде</span>
            <span className="chip">Запалити олійні лампи</span>
            <span className="chip">Кава-брейки з видом на ступу</span>
            <span className="chip">Ведичний астролог</span>
            <span className="chip">Тибетський / аюрведичний лікарі</span>
            <span className="chip">Шаманська звукова сесія</span>
            <span className="chip">Цілюща зустріч із бутанським ламою</span>
          </div>
        </div>
      </section>

      {/* ORGANIZERS */}
      <section className="section dark2">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Організатори</p>
            <h2>Хто веде тур</h2>
          </div>
          <div className="org">
            <div className="card">
              <div className="avatar">
                <Image src={avatarNick} alt="Нік" width={120} height={120} />
              </div>
              <h3>Нік</h3>
              <div className="h">
                <a
                  href="https://www.instagram.com/vayu_scents_ua"
                  target="_blank"
                  rel="noopener"
                >
                  @vayu_scents_ua
                </a>
              </div>
              <p>
                16 років подорожей Непалом і Азією. Експерт із підбору співочих
                чаш і звукових інструментів. Блогер і музикант.
              </p>
            </div>
            <div className="card">
              <div className="avatar">
                <Image src={avatarLana} alt="Лана" width={120} height={120} />
              </div>
              <h3>Лана</h3>
              <div className="h">
                <a
                  href="https://www.instagram.com/havrylenko.lana"
                  target="_blank"
                  rel="noopener"
                >
                  @havrylenko.lana
                </a>
              </div>
              <p>
                Гід святими місцями, досвідчений провідник на Кайлас і в Тибет,
                тревел-експерт і просто неймовірна людина!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICE */}
      <section className="section cream" id="price">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Участь</p>
            <h2>Вартість курсу</h2>
          </div>
          <div className="price-card">
            <div className="left">
              <ResonanceRings />
              <div className="amount">
                <span className="cur">$</span>3900
                <sup className="fnmark">*</sup>
              </div>
              <div className="per">за участь у подорожі 13–21 лютого</div>
              <div className="terms">
                <p>
                  <b>Передоплата $1000</b> — щоб забронювати участь.
                </p>
                <p style={{ margin: 0 }}>
                  Одномісне розміщення — <b>+$200</b>. У вартість, на жаль, не
                  входять авіапереліт, віза і вечері.
                </p>
              </div>
              <p className="fineprint">
                * Ціна курсу вказана в доларах США (USD) для зручності
                відображення і порівняння вартості. Валюта і порядок оплати
                визначаються обраним способом оплати і застосовними правилами
                платіжного сервісу. Відображення ціни в USD не означає
                зобов'язання здійснювати розрахунки в доларах США.
              </p>
            </div>
            <div className="right">
              <h3>Група невелика — є кілька місць</h3>
              <p>
                Напишіть нам, щоб забронювати місце і уточнити деталі оплати.
              </p>
              <OpenInquireButton className="btn btn-dark">
                Забронювати місце
              </OpenInquireButton>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <div className="wrap">
          <p className="eyebrow" style={{ textAlign: "center" }}>
            Контакти
          </p>
          <h2>Хочете з нами?</h2>
          <p className="lead">
            Позначте ваш контакт у формі, і ми з вами зв'яжемося найближчим
            часом!
          </p>

          <div className="tourform-panel">
            <TourForm formId="tourform-bottom" locale="ua" />
          </div>

          <div className="wrap foot">
            <span>Vayu Sounds · Саундхілінг-тур у Непал · 13–21 лютого</span>
          </div>
        </div>
      </section>

      <InquireModal locale="ua" />
    </InquireModalProvider>
  );
}
