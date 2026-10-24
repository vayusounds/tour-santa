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

export default function Page() {
  return (
    <InquireModalProvider>
      <StickyNav />

      {/* HERO */}
      <header className="hero" id="top">
        <div className="bg">
          <Image
            src={santaHoriz}
            alt="Санта Каса с поющими чашами"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="veil" />
        <ResonanceRings />
        <div className="wrap hero-inner">
          <div className="loc">Непал · 13–21 февраля 2027</div>
          <h1>Курс-ретрит и путешествие в Непал!</h1>
          <p className="sub">
            Практический 30-часовой курс по саундхилингу с поющими чашами
            (Beginner + Advanced level), под руководством всемирно известного
            непальского мастера — Санты Каса (Shanta Ratna Kasa),
            непосредственного автора чаш «Full Moon»!
          </p>
          <div className="cta">
            <OpenInquireButton className="btn btn-brass">
              Хочу в Непал
            </OpenInquireButton>
            <a href="#program" className="btn btn-ghost">
              Смотреть программу
            </a>
          </div>
        </div>
      </header>

      {/* RIBBON */}
      <div className="ribbon">
        <div className="wrap">
          <span>
            <b>5 дней / 30 часов</b> обучения чашам
          </span>
          <span>При буддийском монастыре</span>
          <span>Трипы-экскурсии по долине Катманду</span>
          <span>Бутик-отель возле ступы Боуда</span>
          {/* Closes the first row at four facts on a desktop; collapsed by CSS below 1180px. */}
          <span className="ribbon-break" aria-hidden="true" />
          <span>Подбор и закупка поющих чаш</span>
          <span>Посещение мастерской «фуллмунов»</span>
          <span>Возможно продолжение в горах</span>
        </div>
      </div>

      {/* VIDEO */}
      <section className="section">
        <div className="wrap video-wrap">
          <YouTubeEmbed
            videoId="fshzgzPL9Sc"
            title="Курс-ретрит по саундхилингу в Катманду"
            poster={santaVertical}
            playLabel="Смотреть видео о курсе"
          />
          <div className="video-txt">
            <p className="eyebrow">Приглашаем</p>
            <h2>Стать мастером звукотерапии</h2>
            <p className="cap">
              Обучение на мировом уровне от Мастера Санты. Практика и теория,
              5 дней, 30 часов — в отдельном йога-холле при буддийском
              монастыре Долмалинг. Живём там же по соседству, в монастырском
              бутик-отеле.
            </p>
            <p className="cap">
              Параллельно знакомимся друг с другом и с долиной Катманду —
              погружение в среду и непальскую жизнь обеспечивают Лана и Ник,
              экспаты с многолетним опытом, тревел-эксперт и блоггер по
              Непалу и чашам.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT COURSE */}
      <section className="section cream" id="course">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">О курсе</p>
            <h2>Пять дней глубокой практики со звуком</h2>
            <p className="lead">
              С 15 по 19 февраля 2027 — интенсив по саундхилингу с непальскими
              поющими чашами. Программа рассчитана и на новичков, и на
              практикующих: два уровня, Beginner и Advanced, идут внутри
              одного курса. Курс даёт Санта Ратна Шакья — мастер звукотерапии
              с мировым именем, автор-создатель феноменальных чаш «фул мун».
            </p>
          </div>
          <ul className="learn">
            <li>
              <span className="n">·</span>
              <span>Основы звука и вибрации, работа с обертонами чаш</span>
            </li>
            <li>
              <span className="n">·</span>
              <span>Техники игры: удар, трение, наложение звука</span>
            </li>
            <li className="hl">
              <span className="n">·</span>
              <span>
                Построение сетов. Персонализированный подбор поющих чаш и
                поддержка в выборе
              </span>
            </li>
            <li>
              <span className="n">·</span>
              <span>Ежедневные занятия в зале при монастыре</span>
            </li>
            <li>
              <span className="n">·</span>
              <span>Утренняя йога и мягкое погружение в практику</span>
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
              alt="Мастер Санта Каса"
              fill
              sizes="(max-width: 860px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="role">Мастер курса</p>
            <h2>Санта Каса</h2>
            <div className="bio">
              <p>
                Всемирно известный в кругах звукотерапии Санта (Shanta Ratna
                Kasa) — и артист, и музыкант, и художник, и успешный
                предприниматель — редкое сочетание творчества, созидания и
                роста. В начале 2010-х он создал новый тип чаш — чаши Full
                Moon — которые выковываются вручную из особого сплава
                металлов каждый месяц, только на полную луну! И пускай его
                чаши, вернее, их логотип и дизайн нещадно копируются каждой
                первой мастерской в Непале — Санта не обижается. Всё равно
                оригинальные фулмуны есть только у него, а всемирная слава и
                известность в среде звукотерапевтов позволяют ему
                путешествовать с сессиями, курсами и выступлениями по всей
                планете по много месяцев в году!
              </p>
              <p>
                В феврале 2027 он будет дома, в Непале, так что мы можем
                организовать для нас с вами местечко и тайм-слот под
                классический курс саундхилинга от Мастера Санты.
              </p>
              <p>
                Будут и основы звука, и 4 bowls Balancing Therapy, и 7 bowls
                Relaxing Therapy, и многое другое! Научимся качественно
                звучать себе, а также помогать людям. Подберём рабочие чаши
                для всех участников — и пускай все вернутся домой заряженные
                на практику и свершение! Приезжайте, будем вам рады!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAM */}
      <section className="section cream" id="program">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Программа</p>
            <h2>День за днём</h2>
            <p className="lead">
              Полная программа: с 13 февраля все в Катманду, сам курс — с 15
              по 19-е. Тех, кто прилетает раньше — встречаем, начиная с 12
              февраля.
            </p>
          </div>
          <div className="tl">
            <div className="day">
              <div className="date">12.02</div>
              <div className="body">
                <h3>Нулевой день</h3>
                <p>
                  Возможно кто-то захочет себе заложить. Встречаем тех, кто
                  прилетел заранее. И немножечко гуляем просто так!
                </p>
              </div>
            </div>
            <div className="day">
              <div className="date">13.02</div>
              <div className="body">
                <h3>Начало. Прибытие и заселение</h3>
                <p>
                  Приезд в монастырь, check-in. Знакомство со ступой Боуда.
                  Приветственный ужин (включён в программу).
                </p>
              </div>
            </div>
            <div className="day">
              <div className="date">14.02</div>
              <div className="body">
                <h3>Экскурсия в Пхарпинг</h3>
                <p>
                  Пуджа в храме Ваджрайогини, даршан пещеры Гуру Ринпоче,
                  монастырь Адзом с буддийской пуджей и обедом, величественная
                  статуя и храм Гуру Ринпоче. Возвращение на Боудху.
                </p>
              </div>
            </div>
            <div className="day">
              <div className="date">15–19.02</div>
              <div className="body">
                <h3>Собственно, курс саундхилинга</h3>
                <p>
                  Пять дней практики с Сантой Каса. Ежедневно 10:00–17:00 с
                  перерывом на обед. Это ядро программы. По вечерам будем либо
                  гулять, либо устраивать add-on программу для желающих.
                </p>
                <span className="tag">Ядро программы</span>
              </div>
            </div>
            <div className="day moon">
              <div className="date">20.02</div>
              <div className="body">
                <h3>После курса: Дарбар-сквер · Полнолуние!!</h3>
                <p>
                  Едем в центр, на Дарбар-сквер. Экскурсия по Катманду как он
                  есть, шопинг за подарками и обед в Тамеле (как и все обеды,
                  включён), свободный вечер. Ближе к ночи — трип-экскурсия на
                  производство поющих чаш Full Moon вместе с их автором,
                  Сантой Каса.
                </p>
                <span className="tag">Полнолуние</span>
              </div>
            </div>
            <div className="day">
              <div className="date">21.02</div>
              <div className="body">
                <h3>Лалитпур и Патан</h3>
                <p>
                  Экскурсия по красивым старинным площадям и улицам древнего
                  неварского города. С нами будет местный русскоговорящий
                  гид-непалец. После — трансфер в аэропорт для тех, кто
                  улетает. Конец путешествия.
                </p>
              </div>
            </div>
            <div className="day soon">
              <div className="date">22–30.02</div>
              <div className="body">
                <h3>Горная часть с Ником</h3>
                <p>
                  Следующая неделя — отдельная программа для тех, кто хочет
                  действительно побыть в Гималаях. Будет очень холодно и
                  красиво, но мы справимся и удивимся. Планируем почти
                  комфортно пожить на высоте 3600–3800 м в районе Аннапурны,
                  каждый день гуляя радиальные маршруты налегке, без тяжёлых
                  рюкзаков — что важно. Это путешествие ещё to be announced.
                </p>
              </div>
            </div>
          </div>

          <div className="excursion-strip">
            <figure>
              <Image
                src={pharpingGuruStatue}
                alt="Статуя Гуру Ринпоче"
                fill
                sizes="(max-width: 720px) 50vw, 25vw"
              />
              <figcaption>Статуя Гуру Ринпоче</figcaption>
            </figure>
            <figure>
              {/* TODO(tur): confirm photo rights */}
              <Image
                src={pharpingDeity}
                alt="Святыни Пхарпинга"
                fill
                sizes="(max-width: 720px) 50vw, 25vw"
              />
              <figcaption>Святыни Пхарпинга</figcaption>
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
            <h2>Как проходит день на курсе</h2>
          </div>
          <div className="sched">
            <div className="cell">
              <div className="t">8–9</div>
              <div className="l">Утренняя йога</div>
              <div className="s">в зале при монастыре</div>
            </div>
            <div className="cell">
              <div className="t">9–10</div>
              <div className="l">Завтрак-буфет</div>
              <div className="s">included</div>
            </div>
            <div className="cell">
              <div className="t">10–17</div>
              <div className="l">Курс саундхилинга</div>
              <div className="s">с перерывом на обед</div>
            </div>
            <div className="cell">
              <div className="t">17 →</div>
              <div className="l">Свободное время</div>
              <div className="s">
                прогулки, дополнительные ивенты (add ons), ужин (не включён)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACCOMMODATION */}
      <section className="section cream" id="stay">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Проживание</p>
            <h2>Бутик-отель при буддийском монастыре</h2>
            <p className="lead">
              Живём в бутик-отеле при монастыре Долмалинг / Топсал Гомпа.
            </p>
            <p className="lead">
              Приятные и комфортные комнаты. Двухместное размещение включено в
              стоимость тура, одноместное — доступно при доплате +$200.
            </p>
            <p className="lead">
              Йога и практики проходят в зале в самом монастыре.
            </p>
          </div>
          <div className="gal">
            <figure className="g1">
              <Image
                src={monasteryExterior}
                alt="Монастырь Долмалинг"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </figure>
            <figure className="g2">
              <Image
                src={prayerHall}
                alt="Молитвенный зал"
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
                alt="Завтрак"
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
            <h3>Что включено</h3>
            <ul>
              <li>
                <span className="mark">✦</span>
                <span>
                  Трансфер в/из аэропорта и перемещения по долине Катманду
                </span>
              </li>
              <li>
                <span className="mark">✦</span>
                <span>Двухместное проживание в бутик-отеле при монастыре</span>
              </li>
              <li>
                <span className="mark">✦</span>
                <span>Приветственный ужин, завтраки и обеды во все дни</span>
              </li>
              <li>
                <span className="mark">✦</span>
                <span>Услуги гидов и полное сопровождение организаторов</span>
              </li>
              <li>
                <span className="mark">✦</span>
                <span>Утренняя йога в зале при монастыре</span>
              </li>
              <li>
                <span className="mark">✦</span>
                <span>Курс по саундхилингу от Санты Каса</span>
              </li>
            </ul>
          </div>
          <div className="no">
            <h3>Не включено</h3>
            <ul>
              <li>
                <span className="mark">—</span>
                <span>Авиаперелёт до Непала</span>
              </li>
              <li>
                <span className="mark">—</span>
                <span>Визовый сбор</span>
              </li>
              <li>
                <span className="mark">—</span>
                <span>Ужины</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ADDONS */}
      <section className="section cream">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">По желанию</p>
            <h2>Дополнительная программа (add ons)</h2>
            <p className="lead">Добавьте к курсу то, что откликается.</p>
          </div>
          <div className="chips">
            <span className="chip">Утренние пуджи в монастырях</span>
            <span className="chip">Повесить молитвенные флаги на Боуде</span>
            <span className="chip">Зажечь масляные лампы</span>
            <span className="chip">Кофе-брейки с видом на ступу</span>
            <span className="chip">Ведический астролог</span>
            <span className="chip">Тибетский / аюрведический доктора</span>
            <span className="chip">Шаманская звуковая сессия</span>
            <span className="chip">Целительная встреча с бутанским ламой</span>
          </div>
        </div>
      </section>

      {/* ORGANIZERS */}
      <section className="section dark2">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Организаторы</p>
            <h2>Кто ведёт тур</h2>
          </div>
          <div className="org">
            <div className="card">
              <div className="avatar">
                <Image src={avatarNick} alt="Ник" width={120} height={120} />
              </div>
              <h3>Ник</h3>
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
                16 лет путешествий по Непалу и Азии. Эксперт по подбору
                поющих чаш и звуковых инструментов. Блоггер и музыкант.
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
                Гид по святым местам, опытный проводник на Кайлас и в Тибет,
                тревел-эксперт и просто неимоверный человек!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICE */}
      <section className="section cream" id="price">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Участие</p>
            <h2>Стоимость курса</h2>
          </div>
          <div className="price-card">
            <div className="left">
              <ResonanceRings />
              <div className="amount">
                <span className="cur">$</span>3900
                <sup className="fnmark">*</sup>
              </div>
              <div className="per">за участие в путешествии 13–21 февраля</div>
              <div className="terms">
                <p>
                  <b>Предоплата $1000</b> — чтобы забронировать участие.
                </p>
                <p style={{ margin: 0 }}>
                  Одноместное размещение — <b>+$200</b>. В стоимость, увы, не
                  входят авиаперелёт, виза и ужины.
                </p>
              </div>
              <p className="fineprint">
                * Цена курса указана в долларах США (USD) для удобства
                отображения и сравнения стоимости. Валюта и порядок оплаты
                определяются выбранным способом оплаты и применимыми
                правилами платёжного сервиса. Отображение цены в USD не
                означает обязательства осуществлять расчёты в долларах США.
              </p>
            </div>
            <div className="right">
              <h3>Группа небольшая — есть несколько мест</h3>
              <p>
                Напишите нам, чтобы забронировать место и уточнить детали
                оплаты.
              </p>
              <OpenInquireButton className="btn btn-dark">
                Забронировать место
              </OpenInquireButton>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <div className="wrap">
          <p className="eyebrow" style={{ textAlign: "center" }}>
            Контакты
          </p>
          <h2>Хотите с нами?</h2>
          <p className="lead">
            Отметьте ваш контакт в форме, и мы с вами свяжемся в ближайшее
            время!
          </p>

          <div className="tourform-panel">
            <TourForm formId="tourform-bottom" />
          </div>

          <div className="wrap foot">
            <span>Vayu Sounds · Саундхилинг-тур в Непал · 13–21 февраля</span>
          </div>
        </div>
      </section>

      <InquireModal />
    </InquireModalProvider>
  );
}
