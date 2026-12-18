import TimeBadge from '../common/TimeBadge.jsx';
import PixelVinit from '../common/PixelVinit.jsx';
import CutoutLine from '../common/CutoutLine.jsx';
import cutoutData from '../common/cutoutData.json';
import './WorkSection.css';

const BRANDS = [
  { name: 'BRAND ONE', rotate: '-2deg' },
  { name: 'BRAND TWO', rotate: '1.5deg' },
  { name: 'BRAND THREE', rotate: '-1deg' },
  { name: 'BRAND FOUR', rotate: '2deg' },
];

const PROJECTS = [
  { num: '01', frame: 'FRAME 01', code: '1A', title: '[PROJECT TITLE]', category: '[CATEGORY]' },
  { num: '02', frame: 'FRAME 02', code: '2A', title: '[PROJECT TITLE]', category: '[CATEGORY]' },
  { num: '03', frame: 'FRAME 03', code: '3A', title: '[PROJECT TITLE]', category: '[CATEGORY]' },
];

export default function WorkSection() {
  return (
    <section id="work" className="work-section">
      <svg
        viewBox="0 0 1440 960"
        preserveAspectRatio="xMidYMin slice"
        className="work-stars"
        aria-hidden="true"
      >
        <circle cx="587" cy="204" r="1.7" fill="#F9F5E8" />
        <circle cx="1079" cy="249" r="2.2" fill="#F9F5E8" />
        <circle cx="773" cy="846" r="1.9" fill="#F9F5E8" />
        <path transform="translate(876 219)" d="M0,-10.365818049020534 Q0,0 10.365818049020534,0 Q0,0 0,10.365818049020534 Q0,0 -10.365818049020534,0 Q0,0 0,-10.365818049020534 Z" fill="#FFD23F" />
        <path transform="translate(972 162)" d="M0,-14.649704740213119 Q0,0 14.649704740213119,0 Q0,0 0,14.649704740213119 Q0,0 -14.649704740213119,0 Q0,0 0,-14.649704740213119 Z" fill="#FFD23F" />
        <path transform="translate(1337 490)" d="M0,-11.221351428683167 Q0,0 11.221351428683167,0 Q0,0 0,11.221351428683167 Q0,0 -11.221351428683167,0 Q0,0 0,-11.221351428683167 Z" fill="#F9F5E8" />
        <circle cx="402" cy="37" r="2.6" fill="#F9F5E8" />
        <path transform="translate(767 432)" d="M0,-12.449582153292775 Q0,0 12.449582153292775,0 Q0,0 0,12.449582153292775 Q0,0 -12.449582153292775,0 Q0,0 0,-12.449582153292775 Z" fill="#F9F5E8" />
        <path transform="translate(523 218)" d="M0,-8.44730762934368 Q0,0 8.44730762934368,0 Q0,0 0,8.44730762934368 Q0,0 -8.44730762934368,0 Q0,0 0,-8.44730762934368 Z" fill="#F9F5E8" />
        <path transform="translate(852 885)" d="M0,-12.942696873725998 Q0,0 12.942696873725998,0 Q0,0 0,12.942696873725998 Q0,0 -12.942696873725998,0 Q0,0 0,-12.942696873725998 Z" fill="#FFD23F" />
        <path transform="translate(62 442)" d="M0,-7.730441349969373 Q0,0 7.730441349969373,0 Q0,0 0,7.730441349969373 Q0,0 -7.730441349969373,0 Q0,0 0,-7.730441349969373 Z" fill="#F9F5E8" />
        <path transform="translate(752 205)" d="M0,-7.498599162428849 Q0,0 7.498599162428849,0 Q0,0 0,7.498599162428849 Q0,0 -7.498599162428849,0 Q0,0 0,-7.498599162428849 Z" fill="#FFD23F" />
        <path transform="translate(385 382)" d="M0,-10.184276696087212 Q0,0 10.184276696087212,0 Q0,0 0,10.184276696087212 Q0,0 -10.184276696087212,0 Q0,0 0,-10.184276696087212 Z" fill="#F9F5E8" />
        <path transform="translate(1222 552)" d="M0,-12.47231109046199 Q0,0 12.47231109046199,0 Q0,0 0,12.47231109046199 Q0,0 -12.47231109046199,0 Q0,0 0,-12.47231109046199 Z" fill="#F9F5E8" />
        <path transform="translate(804 700)" d="M0,-14.615128765392212 Q0,0 14.615128765392212,0 Q0,0 0,14.615128765392212 Q0,0 -14.615128765392212,0 Q0,0 0,-14.615128765392212 Z" fill="#FFD23F" />
        <circle cx="838" cy="71" r="1.9" fill="#F9F5E8" />
        <circle cx="1165" cy="377" r="1.8" fill="#F9F5E8" />
        <path transform="translate(158 795)" d="M0,-13.494940152125604 Q0,0 13.494940152125604,0 Q0,0 0,13.494940152125604 Q0,0 -13.494940152125604,0 Q0,0 0,-13.494940152125604 Z" fill="#FFD23F" />
        <path transform="translate(643 301)" d="M0,-12.880272853968298 Q0,0 12.880272853968298,0 Q0,0 0,12.880272853968298 Q0,0 -12.880272853968298,0 Q0,0 0,-12.880272853968298 Z" fill="#FFD23F" />
        <circle cx="1236" cy="657" r="2.4" fill="#F9F5E8" />
        <circle cx="961" cy="247" r="2.3" fill="#F9F5E8" />
        <path transform="translate(141 411)" d="M0,-9.305912864410056 Q0,0 9.305912864410056,0 Q0,0 0,9.305912864410056 Q0,0 -9.305912864410056,0 Q0,0 0,-9.305912864410056 Z" fill="#F9F5E8" />
        <path transform="translate(1282 791)" d="M0,-11.799197138440041 Q0,0 11.799197138440041,0 Q0,0 0,11.799197138440041 Q0,0 -11.799197138440041,0 Q0,0 0,-11.799197138440041 Z" fill="#F9F5E8" />
        <circle cx="384" cy="797" r="2.2" fill="#F9F5E8" />
        <path transform="translate(873 276)" d="M0,-12.438488161298341 Q0,0 12.438488161298341,0 Q0,0 0,12.438488161298341 Q0,0 -12.438488161298341,0 Q0,0 0,-12.438488161298341 Z" fill="#F9F5E8" />
        <circle cx="950" cy="413" r="2.5" fill="#F9F5E8" />
      </svg>

      <svg
        viewBox="0 0 340 340"
        className="work-web"
        fill="none"
        stroke="#8F95D6"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <line x1="0" y1="0" x2="340" y2="0" />
        <line x1="0" y1="0" x2="328" y2="88" />
        <line x1="0" y1="0" x2="294" y2="170" />
        <line x1="0" y1="0" x2="240" y2="240" />
        <line x1="0" y1="0" x2="170" y2="294" />
        <line x1="0" y1="0" x2="88" y2="328" />
        <line x1="0" y1="0" x2="0" y2="340" />
        <path d="M70,0 L61,16 L61,35 L45,45 L35,61 L16,61 L0,70" />
        <path d="M120,0 L104,28 L104,60 L76,76 L60,104 L28,104 L0,120" />
        <path d="M175,0 L152,41 L152,87 L111,111 L88,152 L41,152 L0,175" />
        <path d="M235,0 L204,55 L204,117 L150,150 L118,204 L55,204 L0,235" />
        <path d="M300,0 L261,70 L260,150 L191,191 L150,260 L70,261 L0,300" />
      </svg>

      <div aria-hidden="true" className="work-spider-thread" />
      <div aria-hidden="true" className="work-spider">
        <svg viewBox="0 0 9 7" shapeRendering="crispEdges" className="work-spider-svg" aria-hidden="true">
          <path
            d="M2 0h1v1h-1zM6 0h1v1h-1zM1 1h1v1h-1zM3 1h3v1h-3zM7 1h1v1h-1zM0 2h1v1h-1zM2 2h5v1h-5zM8 2h1v1h-1zM1 3h2v1h-2zM4 3h1v1h-1zM6 3h2v1h-2zM0 4h1v1h-1zM2 4h5v1h-5zM8 4h1v1h-1zM1 5h1v1h-1zM3 5h3v1h-3zM7 5h1v1h-1zM2 6h1v1h-1zM6 6h1v1h-1z"
            fill="#0A0A14"
          />
          <path d="M3 3h1v1h-1zM5 3h1v1h-1z" fill="#FF5A3C" />
        </svg>
      </div>

      <svg viewBox="0 0 140 140" className="work-moon" aria-hidden="true">
        <circle cx="70" cy="70" r="60" fill="#FFF1B8" stroke="#17150F" strokeWidth="3.4" />
        <circle cx="50" cy="52" r="11" fill="#F1DC8A" stroke="#17150F" strokeWidth="2" />
        <circle cx="88" cy="86" r="15" fill="#F1DC8A" stroke="#17150F" strokeWidth="2" />
        <circle cx="92" cy="40" r="7" fill="#F1DC8A" stroke="#17150F" strokeWidth="2" />
        <circle cx="46" cy="96" r="6" fill="#F1DC8A" stroke="#17150F" strokeWidth="2" />
      </svg>

      <div className="work-container">
        <div className="work-badge-row">
          <TimeBadge time="12:00 AM" label="MIDNIGHT" icon="moon" rotate="1.5deg" />
        </div>

        <div className="work-trusted-title">trusted by</div>

        <div className="work-brands">
          {BRANDS.map((brand) => (
            <div
              key={brand.name}
              className="work-brand-item"
              style={{ transform: `rotate(${brand.rotate})` }}
            >
              <div className="work-brand-box">[ LOGO ]</div>
              <div className="work-brand-label">{brand.name}</div>
            </div>
          ))}
        </div>

        <div className="work-header-row">
          <h2 className="work-heading" aria-label="Selected projects">
            <CutoutLine
              words={cutoutData[5]}
              fontSize="clamp(34px, 4vw, 58px)"
              shadowColor="#2B3DB0"
            />
          </h2>
          <div className="work-controls">
            <span className="work-counter">01 / 06</span>
            <button
              type="button"
              aria-label="Previous project"
              className="work-nav-btn work-nav-btn--prev"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 5 L8 12 L15 19" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next project"
              className="work-nav-btn work-nav-btn--next"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 5 L16 12 L9 19" />
              </svg>
            </button>
          </div>
        </div>

        <div className="work-filmstrip-wrap">
          <svg
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            className="work-red-string"
            fill="none"
            stroke="#E0452F"
            strokeWidth="3"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M-10,34 Q200,70 400,40 T820,44 T1250,36 T1460,46" />
          </svg>

          <div className="work-cards">
            {PROJECTS.map((project) => (
              <div key={project.num} className="work-card">
                <div className="work-pin" />
                <div className="work-film-frame">
                  <div className="work-film-perfs" />
                  <div className="work-thumb-wrap">
                    <div data-picture-slot="" className="work-thumb-slot">
                      DROP THUMBNAIL
                    </div>
                  </div>
                  <div className="work-film-meta">
                    <span>{project.frame}</span>
                    <span>{project.code}</span>
                  </div>
                  <div className="work-film-perfs" />
                </div>
                <div className="work-project-title">{project.title}</div>
                <div className="work-project-category">
                  {project.num} — {project.category}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="work-ruler">
          <div aria-hidden="true" className="work-ruler-ticks" />
          <div aria-hidden="true" className="work-ruler-needle" />
          <div className="work-ruler-pixel">
            <PixelVinit width={42} height={66} />
          </div>
          <div className="work-ruler-here">you are here</div>
        </div>
      </div>

      <svg
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className="work-torn-edge"
        aria-hidden="true"
      >
        <path
          d="M0,40 L0,20.9 L20,17.9 L51,20.5 L80,20.2 L103,21.1 L132,11.4 L160,16.8 L179,13.8 L197,10.0 L220,12.0 L246,18.5 L276,19.5 L319,19.9 L363,16.1 L400,19.8 L433,10.9 L466,15.6 L489,10.3 L512,17.6 L553,17.1 L583,9.5 L601,17.1 L634,14.7 L656,10.7 L680,10.7 L714,12.9 L748,14.4 L781,18.1 L821,11.0 L866,19.4 L907,14.6 L952,18.9 L976,17.4 L1018,18.2 L1061,15.5 L1098,10.1 L1135,11.0 L1173,20.0 L1201,10.0 L1220,15.4 L1243,18.1 L1278,15.2 L1315,11.0 L1346,9.8 L1379,18.7 L1401,17.5 L1447,13.1 L1471,12.2 L1480,40 Z"
          fill="#5C65C4"
        />
        <path
          d="M0,40 L0,19.2 L44,26.5 L63,25.5 L101,23.8 L119,25.3 L148,25.1 L181,24.6 L219,20.4 L256,26.7 L299,26.1 L320,23.4 L361,20.1 L381,24.5 L414,26.7 L439,17.9 L474,25.4 L510,18.1 L537,18.3 L567,24.8 L597,22.4 L622,22.2 L667,21.0 L694,23.9 L737,17.6 L773,23.0 L808,22.1 L845,25.5 L870,18.5 L892,22.5 L917,21.7 L949,21.4 L985,22.3 L1018,24.8 L1046,17.3 L1090,20.6 L1119,18.2 L1153,25.1 L1173,22.6 L1192,21.2 L1214,24.3 L1258,22.3 L1287,24.4 L1327,17.7 L1359,24.3 L1402,18.6 L1445,19.3 L1480,40 Z"
          fill="#2A2A7A"
        />
      </svg>
    </section>
  );
}
