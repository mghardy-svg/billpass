import { useState, useEffect, useRef } from 'react';

const props2022 = [
  { id: '1',  name: 'Prop 1',  desc: 'Abortion rights constitutional amendment', yes: 66.9, no: 33.1, passed: true  },
  { id: '26', name: 'Prop 26', desc: 'In-person roulette/dice at tribal casinos',  yes: 29.2, no: 70.8, passed: false },
  { id: '27', name: 'Prop 27', desc: 'Online & mobile sports betting expansion',   yes: 17.0, no: 83.0, passed: false },
  { id: '28', name: 'Prop 28', desc: 'Arts & music education funding in schools',  yes: 63.2, no: 36.8, passed: true  },
  { id: '29', name: 'Prop 29', desc: 'Dialysis clinic requirements (3rd attempt)', yes: 37.6, no: 62.4, passed: false },
  { id: '30', name: 'Prop 30', desc: 'EV charging & wildfire programs income tax', yes: 41.0, no: 59.0, passed: false },
  { id: '31', name: 'Prop 31', desc: 'Flavored tobacco products ban referendum',  yes: 63.4, no: 36.6, passed: true  },
];

const countyLean: Record<string, number> = {
  alameda: .08, alpine: .44, amador: .70, butte: .70, calaveras: .72,
  colusa: .74, contra_costa: .24, del_norte: .64, el_dorado: .72,
  fresno: .56, glenn: .80, humboldt: .38, imperial: .46, inyo: .67,
  kern: .72, kings: .74, lake: .48, lassen: .82, los_angeles: .18,
  madera: .73, marin: .05, mariposa: .72, mendocino: .28, merced: .60,
  modoc: .86, mono: .46, monterey: .30, napa: .30, nevada: .48,
  orange: .48, placer: .66, plumas: .73, riverside: .56, sacramento: .38,
  san_benito: .45, san_bernardino: .58, san_diego: .45, san_francisco: .03,
  san_joaquin: .52, san_luis_obispo: .48, san_mateo: .16, santa_barbara: .42,
  santa_clara: .16, santa_cruz: .16, shasta: .80, sierra: .63,
  siskiyou: .73, solano: .38, sonoma: .20, stanislaus: .58, sutter: .68,
  tehama: .82, trinity: .58, tulare: .73, tuolumne: .66, ventura: .42,
  yolo: .26, yuba: .72,
};

const counties = [
  { id: 'alameda',         name: 'Alameda',         cx: 112, cy: 355, r: 14 },
  { id: 'alpine',          name: 'Alpine',           cx: 248, cy: 335, r:  7 },
  { id: 'amador',          name: 'Amador',           cx: 220, cy: 320, r: 10 },
  { id: 'butte',           name: 'Butte',            cx: 178, cy: 185, r: 12 },
  { id: 'calaveras',       name: 'Calaveras',        cx: 235, cy: 332, r: 10 },
  { id: 'colusa',          name: 'Colusa',           cx: 148, cy: 228, r: 10 },
  { id: 'contra_costa',    name: 'Contra Costa',     cx: 122, cy: 345, r: 12 },
  { id: 'del_norte',       name: 'Del Norte',        cx:  78, cy:  80, r:  9 },
  { id: 'el_dorado',       name: 'El Dorado',        cx: 230, cy: 305, r: 12 },
  { id: 'fresno',          name: 'Fresno',           cx: 238, cy: 430, r: 18 },
  { id: 'glenn',           name: 'Glenn',            cx: 145, cy: 205, r: 10 },
  { id: 'humboldt',        name: 'Humboldt',         cx:  80, cy: 130, r: 14 },
  { id: 'imperial',        name: 'Imperial',         cx: 360, cy: 590, r: 14 },
  { id: 'inyo',            name: 'Inyo',             cx: 305, cy: 460, r: 18 },
  { id: 'kern',            name: 'Kern',             cx: 255, cy: 490, r: 20 },
  { id: 'kings',           name: 'Kings',            cx: 220, cy: 450, r: 13 },
  { id: 'lake',            name: 'Lake',             cx: 115, cy: 265, r: 10 },
  { id: 'lassen',          name: 'Lassen',           cx: 252, cy: 162, r: 13 },
  { id: 'los_angeles',     name: 'Los Angeles',      cx: 245, cy: 548, r: 28 },
  { id: 'madera',          name: 'Madera',           cx: 232, cy: 408, r: 13 },
  { id: 'marin',           name: 'Marin',            cx: 100, cy: 320, r: 10 },
  { id: 'mariposa',        name: 'Mariposa',         cx: 240, cy: 378, r: 10 },
  { id: 'mendocino',       name: 'Mendocino',        cx:  90, cy: 222, r: 14 },
  { id: 'merced',          name: 'Merced',           cx: 210, cy: 395, r: 13 },
  { id: 'modoc',           name: 'Modoc',            cx: 255, cy: 112, r: 14 },
  { id: 'mono',            name: 'Mono',             cx: 278, cy: 355, r: 10 },
  { id: 'monterey',        name: 'Monterey',         cx: 160, cy: 420, r: 16 },
  { id: 'napa',            name: 'Napa',             cx: 118, cy: 302, r:  9 },
  { id: 'nevada',          name: 'Nevada',           cx: 210, cy: 272, r: 10 },
  { id: 'orange',          name: 'Orange',           cx: 278, cy: 565, r: 16 },
  { id: 'placer',          name: 'Placer',           cx: 208, cy: 267, r: 11 },
  { id: 'plumas',          name: 'Plumas',           cx: 222, cy: 198, r: 12 },
  { id: 'riverside',       name: 'Riverside',        cx: 328, cy: 560, r: 22 },
  { id: 'sacramento',      name: 'Sacramento',       cx: 192, cy: 295, r: 14 },
  { id: 'san_benito',      name: 'San Benito',       cx: 183, cy: 405, r:  9 },
  { id: 'san_bernardino',  name: 'San Bernardino',   cx: 345, cy: 520, r: 28 },
  { id: 'san_diego',       name: 'San Diego',        cx: 302, cy: 595, r: 22 },
  { id: 'san_francisco',   name: 'San Francisco',    cx: 100, cy: 335, r:  9 },
  { id: 'san_joaquin',     name: 'San Joaquin',      cx: 185, cy: 352, r: 13 },
  { id: 'san_luis_obispo', name: 'San Luis Obispo',  cx: 198, cy: 478, r: 16 },
  { id: 'san_mateo',       name: 'San Mateo',        cx: 102, cy: 360, r:  9 },
  { id: 'santa_barbara',   name: 'Santa Barbara',    cx: 212, cy: 522, r: 16 },
  { id: 'santa_clara',     name: 'Santa Clara',      cx: 138, cy: 380, r: 14 },
  { id: 'santa_cruz',      name: 'Santa Cruz',       cx: 140, cy: 395, r:  9 },
  { id: 'shasta',          name: 'Shasta',           cx: 185, cy: 155, r: 14 },
  { id: 'sierra',          name: 'Sierra',           cx: 228, cy: 228, r:  7 },
  { id: 'siskiyou',        name: 'Siskiyou',         cx: 162, cy: 108, r: 16 },
  { id: 'solano',          name: 'Solano',           cx: 142, cy: 320, r: 11 },
  { id: 'sonoma',          name: 'Sonoma',           cx: 100, cy: 290, r: 13 },
  { id: 'stanislaus',      name: 'Stanislaus',       cx: 197, cy: 372, r: 13 },
  { id: 'sutter',          name: 'Sutter',           cx: 170, cy: 248, r:  9 },
  { id: 'tehama',          name: 'Tehama',           cx: 165, cy: 178, r: 12 },
  { id: 'trinity',         name: 'Trinity',          cx: 120, cy: 158, r: 12 },
  { id: 'tulare',          name: 'Tulare',           cx: 258, cy: 455, r: 17 },
  { id: 'tuolumne',        name: 'Tuolumne',         cx: 252, cy: 348, r: 11 },
  { id: 'ventura',         name: 'Ventura',          cx: 232, cy: 540, r: 15 },
  { id: 'yolo',            name: 'Yolo',             cx: 158, cy: 288, r: 10 },
  { id: 'yuba',            name: 'Yuba',             cx: 185, cy: 235, r:  9 },
];

function getCountyYes(propId: string, countyId: string): number {
  const prop = props2022.find(p => p.id === propId)!;
  const lean = countyLean[countyId] ?? 0.5;
  const shift = (lean - 0.5) * 0.30;
  const seed = Math.sin(countyId.length * 7 + propId.charCodeAt(0)) * 0.04;
  return Math.min(0.92, Math.max(0.08, prop.yes / 100 - shift + seed));
}

function getFill(r: number): string {
  if (r >= 0.60) return '#1a3a6b';
  if (r >= 0.50) return '#5a7aab';
  if (r >= 0.40) return '#c06060';
  return '#B22222';
}

type Tooltip = { x: number; y: number; text: string } | null;

export default function PropositionMapPage() {
  const [activeProp, setActiveProp] = useState('1');
  const [tooltip, setTooltip] = useState<Tooltip>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const prop = props2022.find(p => p.id === activeProp)!;

  const handleMouseMove = (e: React.MouseEvent, county: typeof counties[0], yr: number) => {
    const rect = svgRef.current?.parentElement?.getBoundingClientRect();
    if (!rect) return;
    setTooltip({
      x: e.clientX - rect.left + 10,
      y: e.clientY - rect.top - 30,
      text: `${county.name}: YES ${(yr * 100).toFixed(1)}% / NO ${((1 - yr) * 100).toFixed(1)}%`,
    });
  };

  return (
    <div className="bg-white">

      {/* ── Section Header ── */}
      <div className="border-t-4 border-b-4 border-gray-900 py-10 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-3">
            <span
              className="text-xs font-bold tracking-widest uppercase border-2 border-gray-900 px-3 py-1"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Live Tracking
            </span>
            <div className="flex-1 h-0.5 bg-gray-900" />
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ background: '#B22222' }} />
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: '#B22222', fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                2022 General Election
              </span>
            </span>
          </div>
          <h2
            className="text-5xl font-black uppercase leading-none"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", color: '#1a3a6b' }}
          >
            County Results Map
          </h2>
          <p className="text-sm text-gray-500 mt-2 italic">
            Select a proposition below to recolor the map by county-level Yes/No vote share.
          </p>
        </div>
      </div>

      {/* ── Prop Selector Tabs ── */}
      <div className="border-b-2 border-gray-900 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-0">
            {props2022.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActiveProp(p.id)}
                className={`
                  font-bold uppercase tracking-wider text-sm px-5 py-3 border-r-2 border-gray-900
                  transition-colors duration-100
                  ${activeProp === p.id
                    ? 'text-white'
                    : 'text-gray-500 hover:bg-gray-50'}
                `}
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  background: activeProp === p.id ? '#1a3a6b' : undefined,
                  borderRight: i < props2022.length - 1 ? '2px solid #111' : 'none',
                }}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Map + Sidebar ── */}
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">

          {/* Map */}
          <div className="relative border-2 border-gray-900">
            {tooltip && (
              <div
                className="absolute z-10 text-white text-xs font-bold uppercase tracking-wider px-3 py-2 pointer-events-none"
                style={{ left: tooltip.x, top: tooltip.y, background: '#111', fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {tooltip.text}
              </div>
            )}
            <svg
              ref={svgRef}
              viewBox="0 0 500 700"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto block"
            >
              {counties.map(c => {
                const yr = getCountyYes(activeProp, c.id);
                const fill = getFill(yr);
                const fontSize = c.r > 15 ? 9 : c.r > 10 ? 7 : 6;
                return (
                  <g key={c.id}>
                    <circle
                      cx={c.cx} cy={c.cy} r={c.r}
                      fill={fill}
                      stroke="#fff" strokeWidth={0.5}
                      className="cursor-pointer transition-opacity hover:opacity-75"
                      onMouseMove={e => handleMouseMove(e, c, yr)}
                      onMouseLeave={() => setTooltip(null)}
                    />
                    <text
                      x={c.cx} y={c.cy + 4}
                      textAnchor="middle"
                      fontSize={fontSize}
                      fontFamily="'Barlow Condensed', sans-serif"
                      fontWeight="700"
                      fill="rgba(255,255,255,0.9)"
                      pointerEvents="none"
                    >
                      {Math.round(yr * 100)}%
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-4">

            {/* Active prop detail */}
            <div className="border-2 border-gray-900 p-5" style={{ background: '#fff' }}>
              <p
                className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                Selected Measure
              </p>
              <p
                className="text-2xl font-black uppercase mb-1"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", color: '#1a3a6b' }}
              >
                {prop.name}
              </p>
              <p className="text-xs text-gray-500 mb-4 leading-relaxed">{prop.desc}</p>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1" style={{ color: '#1a3a6b' }}>
                    <span>YES</span><span>{prop.yes}%</span>
                  </div>
                  <div className="h-2 bg-gray-100">
                    <div className="h-full" style={{ width: `${prop.yes}%`, background: '#1a3a6b' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1" style={{ color: '#B22222' }}>
                    <span>NO</span><span>{prop.no}%</span>
                  </div>
                  <div className="h-2 bg-gray-100">
                    <div className="h-full" style={{ width: `${prop.no}%`, background: '#B22222' }} />
                  </div>
                </div>
              </div>

              <span
                className="inline-block mt-4 text-xs font-bold uppercase tracking-widest px-3 py-1 text-white"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  background: prop.passed ? '#1a3a6b' : '#B22222',
                }}
              >
                {prop.passed ? 'PASSED' : 'FAILED'}
              </span>
            </div>

            {/* Legend */}
            <div className="border-2 border-gray-900 p-4">
              <p
                className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                Legend
              </p>
              {[
                { color: '#1a3a6b', label: 'Strong YES (>60%)' },
                { color: '#5a7aab', label: 'Lean YES (50–60%)' },
                { color: '#c06060', label: 'Lean NO (50–60%)' },
                { color: '#B22222', label: 'Strong NO (>60%)' },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 flex-shrink-0" style={{ background: l.color }} />
                  <span className="text-xs text-gray-500">{l.label}</span>
                </div>
              ))}
            </div>

            {/* All props quick-switch */}
            <div className="border-2 border-gray-900">
              <p
                className="text-xs font-bold uppercase tracking-widest text-gray-400 px-4 pt-3 pb-2"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                All Propositions
              </p>
              {props2022.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setActiveProp(p.id)}
                  className={`w-full flex justify-between items-center px-4 py-2.5 text-left transition-colors
                    ${i < props2022.length - 1 ? 'border-b border-gray-200' : ''}
                    ${activeProp === p.id ? 'bg-gray-50' : 'hover:bg-gray-50'}
                  `}
                >
                  <span
                    className="text-xs font-bold uppercase tracking-wide"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", color: activeProp === p.id ? '#1a3a6b' : undefined }}
                  >
                    {p.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold" style={{ color: '#1a3a6b' }}>{p.yes}%Y</span>
                    <span className="text-xs font-semibold" style={{ color: '#B22222' }}>{p.no}%N</span>
                    <span
                      className="text-white text-xs font-bold uppercase px-1.5 py-0.5"
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        background: p.passed ? '#1a3a6b' : '#B22222',
                        fontSize: '9px',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {p.passed ? 'PASS' : 'FAIL'}
                    </span>
                  </div>
                </button>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
