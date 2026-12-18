import TimeBadge from '../common/TimeBadge.jsx';
import PixelVinit from '../common/PixelVinit.jsx';
import Sunflower from '../common/Sunflower.jsx';
import CutoutLine from '../common/CutoutLine.jsx';
import cutoutData from '../common/cutoutData.json';
import './ServicesSection.css';

const SERVICES = [
  {
    title: ['WEB', 'DEVELOPMENT'],
    rotate: '-0.8deg',
    desc: 'Full-stack development, creative frontend, and responsive portfolio websites built with modern code.',
    tags: ['REACT', 'NEXT.JS', 'CREATIVE CODING'],
    icon: (
      <svg viewBox="0 0 40 40" style={{ width: '44px', height: '44px' }} aria-hidden="true">
        <rect x="3" y="6" width="34" height="28" rx="4" fill="#FFB300" stroke="#17150F" strokeWidth="2.6" />
        <g fill="none" stroke="#17150F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 15 L9 20 L15 25 M25 15 L31 20 L25 25 M22 13 L18 27" />
        </g>
      </svg>
    ),
  },
  {
    title: ['UI/UX &', 'WEB DESIGN'],
    rotate: '0.7deg',
    desc: 'Intuitive user interfaces, wireframes, and distinctive visual hierarchies that convert.',
    tags: ['FIGMA', 'WIREFRAMING', 'PROTOTYPING'],
    icon: (
      <svg viewBox="0 0 40 40" style={{ width: '44px', height: '44px' }} aria-hidden="true">
        <rect x="3" y="6" width="34" height="28" rx="4" fill="#CFD6FF" stroke="#17150F" strokeWidth="2.6" />
        <path d="M3 14 H37" fill="none" stroke="#17150F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="8" cy="10" r="1.4" fill="#17150F" />
        <circle cx="13" cy="10" r="1.4" fill="#17150F" />
        <path d="M18 20 L18 31 L21 28 L24 33 L26 32 L23 27 L27 27 Z" fill="#2B3DB0" stroke="#17150F" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: ['PIXEL ART &', 'ILLUSTRATION'],
    rotate: '0.6deg',
    desc: 'Custom pixel art graphics, stylized visual assets, character design, and illustration.',
    tags: ['PIXEL ART', 'ASSETS', 'CHARACTER DESIGN'],
    icon: (
      <svg viewBox="0 0 9 8" shapeRendering="crispEdges" style={{ width: '45px', height: '40px' }} aria-hidden="true">
        <path d="M2 0h2v1h-2zM5 0h2v1h-2zM1 1h7v1h-7zM0 2h9v1h-9zM0 3h9v1h-9zM1 4h7v1h-7zM2 5h5v1h-5zM3 6h3v1h-3zM4 7h1v1h-1z" fill="#E0452F" />
      </svg>
    ),
  },
  {
    title: ['CREATIVE', 'BRANDING'],
    rotate: '-0.6deg',
    desc: 'Unique visual identity, custom typography, logo design, and cohesive brand styling.',
    tags: ['LOGO DESIGN', 'BRAND STYLE', 'GRAPHICS'],
    icon: (
      <svg viewBox="0 0 40 40" style={{ width: '44px', height: '44px' }} aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill="#CFD6FF" stroke="#17150F" strokeWidth="2.6" />
        <path d="M20 9 Q20 20 31 20 Q20 20 20 31 Q20 20 9 20 Q20 20 20 9 Z" fill="#FFB300" stroke="#17150F" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const REVIEWS = [
  {
    quote:
      '“Working together was an absolute game-changer! The attention to visual detail, custom pixel touches, and smooth communication made my portfolio stand out completely.”',
    author: 'Alex Rivera · Founder, PixelCraft Studio',
    tag: '01 / BRAND FILM',
    rotate: '-1.2deg',
    tapeRotate: '-3deg',
  },
  {
    quote:
      '“Super creative, responsive, and easy to work with. Captured my personality perfectly in the designs and delivered ahead of schedule. Highly recommended!”',
    author: 'Elena Rostova · Creative Director',
    tag: '02 / COMMERCIAL',
    rotate: '0.9deg',
    tapeRotate: '2deg',
  },
  {
    quote:
      '“Incredible attention to detail from pre-production to the final cut. The visual assets and rhythmic pacing elevated the entire piece.”',
    author: 'Marcus Chen · Producer, Vibe Media',
    tag: '03 / MUSIC VIDEO',
    rotate: '-0.7deg',
    tapeRotate: '-2deg',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="services-section">
      <svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="xMidYMin slice"
        className="services-dawn-sky"
        aria-hidden="true"
      >
        <rect width="1440" height="360" fill="#2A2A7A" />
        <path
          d="M0,360 L0,65.9 L44,69.1 L80,64.2 L129,65.9 L165,65.1 L201,62.7 L248,69.9 L297,67.3 L333,65.3 L362,68.3 L397,63.9 L456,64.4 L515,67.2 L567,67.3 L597,68.1 L631,65.1 L659,61.6 L697,61.1 L734,69.5 L794,65.2 L822,64.5 L849,63.2 L895,67.2 L920,65.9 L959,65.0 L988,64.9 L1016,67.9 L1063,67.3 L1102,70.6 L1139,63.0 L1177,70.1 L1206,68.6 L1264,69.5 L1305,65.5 L1360,68.1 L1413,62.8 L1459,68.4 L1480,360 Z"
          fill="#5B3C8E"
        />
        <path
          d="M0,360 L0,136.3 L30,136.7 L63,131.6 L119,130.6 L161,128.6 L220,136.9 L250,128.2 L291,132.2 L343,130.4 L388,128.6 L420,127.8 L464,132.6 L510,136.4 L545,130.4 L586,136.5 L621,129.9 L660,133.9 L694,128.7 L744,132.8 L789,127.1 L822,128.0 L859,136.1 L919,135.5 L956,132.7 L1013,130.4 L1051,134.1 L1087,131.7 L1124,135.2 L1167,128.0 L1192,133.4 L1220,133.7 L1252,132.3 L1288,133.5 L1317,131.1 L1365,129.6 L1424,136.9 L1480,360 Z"
          fill="#A9507E"
        />
        <path
          d="M0,360 L0,195.5 L35,200.1 L76,191.9 L127,191.8 L158,191.7 L205,199.4 L251,193.2 L305,199.7 L341,193.7 L389,200.7 L446,199.8 L496,193.3 L542,195.3 L589,195.9 L621,200.0 L646,194.4 L682,200.7 L710,196.8 L768,197.1 L825,194.9 L865,194.7 L902,194.5 L929,200.9 L979,197.8 L1023,193.0 L1055,200.7 L1108,195.6 L1159,200.6 L1185,194.7 L1223,194.4 L1267,193.9 L1295,199.7 L1334,199.0 L1363,194.1 L1405,191.4 L1444,192.8 L1480,360 Z"
          fill="#E2735C"
        />
        <path
          d="M0,360 L0,249.8 L47,249.0 L104,245.2 L163,252.0 L216,253.0 L248,253.2 L295,246.5 L350,249.4 L400,245.8 L448,245.1 L475,246.1 L500,250.9 L532,247.0 L586,252.7 L624,247.1 L675,250.5 L712,248.1 L749,249.9 L779,245.0 L820,247.1 L846,247.8 L894,253.3 L919,253.1 L954,253.6 L1010,248.0 L1057,250.7 L1090,254.6 L1137,254.5 L1167,247.6 L1224,248.0 L1261,247.7 L1315,248.0 L1344,246.1 L1401,245.6 L1431,248.3 L1475,253.3 L1480,360 Z"
          fill="#F5A34C"
        />
        <path transform="translate(180 28)" d="M0,-9 Q0,0 9,0 Q0,0 0,9 Q0,0 -9,0 Q0,0 0,-9 Z" fill="#F9F5E8" />
        <path transform="translate(420 50)" d="M0,-12 Q0,0 12,0 Q0,0 0,12 Q0,0 -12,0 Q0,0 0,-12 Z" fill="#F9F5E8" />
        <path transform="translate(1010 26)" d="M0,-10 Q0,0 10,0 Q0,0 0,10 Q0,0 -10,0 Q0,0 0,-10 Z" fill="#F9F5E8" />
        <path transform="translate(1290 54)" d="M0,-8 Q0,0 8,0 Q0,0 0,8 Q0,0 -8,0 Q0,0 0,-8 Z" fill="#F9F5E8" />
        <path transform="translate(700 22)" d="M0,-7 Q0,0 7,0 Q0,0 0,7 Q0,0 -7,0 Q0,0 0,-7 Z" fill="#F9F5E8" />
        <g>
          <line x1="602" y1="309" x2="557" y2="310" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="603" y1="290" x2="566" y2="285" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="607" y1="271" x2="585" y2="265" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="619" y1="246" x2="599" y2="234" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="628" y1="232" x2="604" y2="214" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="640" y1="219" x2="619" y2="197" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="653" y1="209" x2="630" y2="175" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="669" y1="200" x2="659" y2="179" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="687" y1="193" x2="680" y2="170" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="709" y1="188" x2="706" y2="146" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="729" y1="188" x2="730" y2="169" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="747" y1="191" x2="757" y2="147" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="764" y1="196" x2="776" y2="164" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="784" y1="207" x2="803" y2="176" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="799" y1="218" x2="823" y2="191" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="813" y1="234" x2="841" y2="212" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="826" y1="253" x2="855" y2="238" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="830" y1="265" x2="847" y2="258" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="837" y1="291" x2="867" y2="287" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="838" y1="303" x2="882" y2="302" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <circle cx="720" cy="306" r="104" fill="#FFD23F" stroke="#17150F" strokeWidth="3.4" />
        </g>
        <path d="M0,306 C200,262 420,270 600,306 S960,306 1200,272 S1380,266 1440,280 V360 H0Z" fill="#5B3A84" />
        <path d="M0,332 C260,312 520,326 760,330 S1180,310 1440,326 V360 H0Z" fill="#FBE7A8" />
      </svg>

      <div className="services-badge-wrap">
        <TimeBadge time="05:00 AM" label="DAWN" icon="sun" rotate="-2deg" />
      </div>

      <div className="services-pixel-wrap">
        <PixelVinit width={70} height={110} />
      </div>

      <div className="services-sunflower-left">
        <Sunflower variant={2} size={150} />
      </div>

      <div className="services-sunflower-right">
        <Sunflower variant={3} size={130} />
      </div>

      <div className="services-container">
        <div className="services-header">
          <h2 className="services-heading" aria-label="Services and what they say">
            <CutoutLine words={cutoutData[6]} fontSize="clamp(44px, 6vw, 84px)" />
            <br />
            <CutoutLine words={cutoutData[7]} fontSize="clamp(44px, 6vw, 84px)" />
          </h2>
          <div className="services-subtitle">
            CREATIVE SERVICES · WHAT CLIENTS SAY ABOUT THE WORK
          </div>
        </div>

        <div className="services-grid">
          <div>
            <div className="services-col-label">
              01 / SERVICES <span className="services-plus">✚</span>
            </div>
            <div className="services-cards-grid">
              {SERVICES.map((service) => (
                <div
                  key={service.title.join(' ')}
                  className="service-card"
                  style={{ transform: `rotate(${service.rotate})` }}
                >
                  <div className="service-card-head">
                    <div className="service-card-icon">{service.icon}</div>
                    <div className="service-card-title">
                      {service.title[0]}
                      <br />
                      {service.title[1]}
                    </div>
                  </div>
                  <p className="service-card-desc">{service.desc}</p>
                  <div className="service-card-tags">
                    {service.tags.map((tag) => (
                      <span key={tag} className="service-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="services-col-label">
              02 / CLIENT REVIEWS <span className="services-plus">✚</span>
            </div>
            <div className="reviews-list">
              {REVIEWS.map((review) => (
                <figure
                  key={review.tag}
                  className="review-card"
                  style={{ transform: `rotate(${review.rotate})` }}
                >
                  <div
                    aria-hidden="true"
                    className="review-tape"
                    style={{ transform: `rotate(${review.tapeRotate})` }}
                  />
                  <blockquote className="review-quote">{review.quote}</blockquote>
                  <figcaption className="review-caption">
                    <span>{review.author}</span>
                    <span>{review.tag}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>

      <svg
        viewBox="0 0 1440 46"
        preserveAspectRatio="none"
        className="services-torn-edge"
        aria-hidden="true"
      >
        <path
          d="M0,46 L0,14.8 L32,18.2 L63,18.5 L95,17.7 L118,12.8 L143,20.8 L162,15.7 L192,18.1 L222,21.7 L266,18.3 L290,22.0 L332,17.1 L372,22.1 L417,14.2 L441,21.1 L467,14.8 L486,20.6 L511,13.5 L546,12.5 L586,12.5 L631,13.1 L653,17.0 L692,17.3 L730,14.4 L772,13.9 L802,21.1 L831,12.2 L869,12.6 L898,15.6 L930,13.1 L974,21.2 L1007,15.1 L1036,14.6 L1066,17.3 L1104,12.6 L1149,22.2 L1182,18.1 L1202,14.1 L1221,12.8 L1260,13.9 L1297,20.8 L1327,19.6 L1361,18.9 L1396,19.2 L1418,23.4 L1442,13.1 L1467,21.3 L1480,46 Z"
          fill="#FFFDF4"
        />
        <path
          d="M0,46 L0,23.0 L33,27.4 L78,24.0 L111,24.0 L144,28.7 L190,29.6 L234,20.8 L259,29.8 L293,21.7 L328,29.7 L353,23.8 L376,30.1 L399,22.9 L420,21.3 L438,20.3 L471,23.3 L499,26.1 L526,27.7 L551,25.3 L579,27.7 L610,23.1 L654,28.1 L681,27.0 L714,20.7 L737,26.9 L756,20.7 L781,25.1 L799,30.1 L845,28.1 L887,29.4 L929,24.5 L951,24.7 L987,28.7 L1026,21.0 L1049,24.3 L1074,23.7 L1114,25.6 L1150,30.3 L1181,26.1 L1227,26.0 L1267,28.0 L1297,23.1 L1331,23.2 L1360,20.4 L1405,29.8 L1425,22.4 L1451,23.5 L1477,23.8 L1480,46 Z"
          fill="#F9F5E8"
        />
      </svg>
    </section>
  );
}
