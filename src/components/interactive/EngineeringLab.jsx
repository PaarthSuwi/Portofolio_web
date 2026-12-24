import { useMemo, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Activity, AlertTriangle, Bot, CheckCircle2, Cpu, Gauge, Search, Sparkles } from 'lucide-react';

const SCHEMATICS = {
  clean: {
    label: 'Healthy Motor Board',
    ocrTokens: ['24V Power Supply', '5V Controller Rail', 'Main Ground Bus', 'Motor Data Line', 'Position Sensor'],
    nodes: [
      'Power Supply connects cleanly to Safety Relay',
      'Controller sends speed signals to Motor Driver',
      'Motor Driver & Sensor share one common Ground',
      'Feedback loop returns safely to Controller',
    ],
    status: 'Approved',
    tone: 'ok',
    finding: 'All power, control, and safety wires form complete paths with no loose ends. Ready for shop-floor build.',
  },
  groundFault: {
    label: 'Missing Ground Link',
    ocrTokens: ['24V Power Supply', 'Analog Sensor Ground', 'Digital Board Ground', 'Signal Converter', 'Amplifier'],
    nodes: [
      'Power Supply feeds the Sensor Amplifier',
      'Sensor sends measurement to Signal Converter',
      'Sensor Ground stops early without reaching Board Ground',
      'Digital Board uses a separate ground reference',
    ],
    status: 'Warning',
    tone: 'warn',
    finding: 'Sensor ground and main board ground are not bridged together. This can cause noisy or drifting sensor readings.',
  },
  floatingPin: {
    label: 'Unwired Safety Switch',
    ocrTokens: ['Robot Safety Input', 'Emergency Stop Button', 'Safety Relay', 'Power Coil', 'Motor Enable Wire'],
    nodes: [
      'Controller output connects to Safety Relay',
      'Emergency Stop Button feeds Relay Coil',
      'Motor Enable Wire is left completely unconnected',
    ],
    status: 'Issue Caught',
    tone: 'fail',
    finding: 'Catch before manufacturing: the motor enable wire is missing a connection to the safety stop relay, so the motor might not shut off cleanly.',
  },
};

const SAMPLE_CAMPAIGNS = [
  { channel: 'Meta Ads', campaign: 'Prospecting — Serum Video V3', spend: 18500, revenue: 64750, conv: 74, ctr: 2.4, status: 'Scale Up' },
  { channel: 'Amazon Ads', campaign: 'Sponsored Brand — Core SKU', spend: 14200, revenue: 45440, conv: 58, ctr: 1.9, status: 'Healthy' },
  { channel: 'Google Search', campaign: 'High-Intent Exact Match', spend: 11000, revenue: 48400, conv: 52, ctr: 4.8, status: 'Scale Up' },
  { channel: 'Meta Ads', campaign: 'Static Carousel — Cold Broad', spend: 9600, revenue: 8640, conv: 9, ctr: 0.7, status: 'Pause & Fix' },
  { channel: 'Blinkit', campaign: 'Quick-Commerce Peak Slot', spend: 7800, revenue: 28080, conv: 44, ctr: 2.8, status: 'Healthy' },
];

const RACING_STAGES = [
  {
    id: 'baseline',
    label: '1. Starting Frame',
    massDelta: '0.00 kg',
    safetyFactor: '1.85x',
    intakeGain: 'Stock Intake',
    note: 'First full tubular steel chassis design before weight-reduction analysis.',
  },
  {
    id: 'fea',
    label: '2. Stress Simulation Pass',
    massDelta: '-1.48 kg',
    safetyFactor: '1.78x',
    intakeGain: 'Refined Bracing',
    note: 'Used ANSYS & SimScale crash/stiffness tests to remove extra steel tubes where loads were low.',
  },
  {
    id: 'final',
    label: '3. Race-Ready Spec',
    massDelta: '-2.34 kg',
    safetyFactor: '1.76x',
    intakeGain: 'Airflow-Tuned Intake',
    note: 'Saved 2.34 kg overall plus added an airflow-tuned KTM RC 390 intake — placing Top 15/75+ at SUPRA SAE and Top 10 at Formula Bharat 2025.',
  },
];

function scoreQuery(row, query) {
  const q = query.trim().toLowerCase();
  if (!q) return 1;
  const tokens = q.split(/\s+/).filter(Boolean);
  const haystack = `${row.channel} ${row.campaign} ${row.status} roas cpa ctr`.toLowerCase();
  let score = 0;
  for (const t of tokens) {
    if (haystack.includes(t)) score += 2;
    if (t === 'roas' && row.revenue / row.spend >= 3) score += 1.5;
    if ((t === 'pause' || t === 'wasting' || t === 'worst' || t === 'kill') && row.revenue / row.spend < 1.5) score += 3;
    if ((t === 'top' || t === 'best' || t === 'scale' || t === 'performers') && row.revenue / row.spend >= 3.4) score += 2.5;
  }
  return score;
}

export default function EngineeringLab() {
  const [activeTab, setActiveTab] = useState('cad');
  const [schematicKey, setSchematicKey] = useState('groundFault');
  const [scanStep, setScanStep] = useState(3);
  const [botQuery, setBotQuery] = useState('top performers');
  const [raceStageIdx, setRaceStageIdx] = useState(2);

  const schematic = SCHEMATICS[schematicKey];
  const raceStage = RACING_STAGES[raceStageIdx];

  const rankedCampaigns = useMemo(() => {
    return [...SAMPLE_CAMPAIGNS]
      .map((r) => ({ ...r, roas: +(r.revenue / r.spend).toFixed(2), cpa: Math.round(r.spend / r.conv), match: scoreQuery(r, botQuery) }))
      .sort((a, b) => b.match - a.match || b.roas - a.roas);
  }, [botQuery]);

  const runCadPipeline = (key) => {
    setSchematicKey(key);
    setScanStep(1);
    setTimeout(() => setScanStep(2), 260);
    setTimeout(() => setScanStep(3), 560);
  };

  const tabs = [
    { id: 'cad', label: 'Drawing & Wiring Checker', icon: Cpu, accent: '#4FD1FF' },
    { id: 'insight', label: 'Marketing Insight Bot', icon: Bot, accent: '#3FB950' },
    { id: 'racing', label: 'Race Car Weight & Airflow', icon: Gauge, accent: '#FF8A3D' },
  ];

  return (
    <section id="lab" style={{ background: '#090E16', borderTop: '1px solid #18212E' }}>
      <Motion.div
        className="container"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55 }}
      >
        <div className="section-label">Interactive Demos</div>
        <h2 className="section-title">Try how my systems think</h2>
        <p className="section-subtitle">
          Simplified live demos of the engineering checker built at Bajaj Auto, the marketing assistant built at Aristok, and our Formula Student race car redesign.
        </p>

        {/* Tab buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.5rem' }}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.6rem 1.05rem',
                  borderRadius: '8px',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: active ? 600 : 500,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  border: `1px solid ${active ? tab.accent : '#253041'}`,
                  background: active ? `${tab.accent}18` : '#0E141D',
                  color: active ? tab.accent : '#92A1B5',
                  transition: 'all 0.15s ease',
                }}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* LAB 1: SMART DRAWING & WIRING CHECKER */}
        {activeTab === 'cad' && (
          <div className="hud-panel" style={{ padding: '1.6rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.35rem' }}>
              <div>
                <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                  Smart Blueprint &amp; Wiring Reviewer
                </h3>
                <p style={{ fontSize: '0.85rem', color: '#92A1B5', maxWidth: '580px' }}>
                  Pick a sample machine diagram below to see how the tool reads text labels, traces how components wire together, and flags faults before anything goes into production.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {Object.entries(SCHEMATICS).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => runCadPipeline(key)}
                    style={{
                      padding: '0.45rem 0.85rem',
                      borderRadius: '7px',
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 500,
                      fontSize: '0.76rem',
                      cursor: 'pointer',
                      border: `1px solid ${schematicKey === key ? '#4FD1FF' : '#253041'}`,
                      background: schematicKey === key ? 'rgba(79,209,255,0.14)' : '#070B11',
                      color: schematicKey === key ? '#4FD1FF' : '#92A1B5',
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-3-resp" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
              <div style={{ background: '#070B11', border: '1px solid #1C2736', borderRadius: '10px', padding: '1.1rem', opacity: scanStep >= 1 ? 1 : 0.45, transition: 'opacity 0.25s ease' }}>
                <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#4FD1FF', marginBottom: '0.65rem' }}>
                  Step 1 · Reads labels on the sheet
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {schematic.ocrTokens.map((tok) => (
                    <span key={tok} className="tag" style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.72rem', color: '#EBF2FA' }}>
                      {tok}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ background: '#070B11', border: '1px solid #1C2736', borderRadius: '10px', padding: '1.1rem', opacity: scanStep >= 2 ? 1 : 0.45, transition: 'opacity 0.25s ease' }}>
                <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#FF8A3D', marginBottom: '0.65rem' }}>
                  Step 2 · Traces how parts connect
                </div>
                <div style={{ display: 'grid', gap: '0.4rem', fontSize: '0.78rem', color: '#C5D1E0' }}>
                  {schematic.nodes.map((edge) => (
                    <div key={edge} style={{ padding: '0.35rem 0.6rem', background: '#0E141D', borderRadius: '6px', border: '1px solid #1C2736', lineHeight: 1.4 }}>
                      {edge}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background: '#070B11', border: '1px solid #1C2736', borderRadius: '10px', padding: '1.1rem', opacity: scanStep >= 3 ? 1 : 0.45, transition: 'opacity 0.25s ease' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                  <span style={{ fontSize: '0.76rem', fontWeight: 600, color: '#3FB950' }}>Step 3 · Review summary</span>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      padding: '0.18rem 0.55rem',
                      borderRadius: '5px',
                      color: schematic.tone === 'ok' ? '#3FB950' : schematic.tone === 'warn' ? '#FF8A3D' : '#F87171',
                      background: schematic.tone === 'ok' ? 'rgba(63,185,80,0.12)' : schematic.tone === 'warn' ? 'rgba(255,138,61,0.12)' : 'rgba(248,113,113,0.12)',
                    }}
                  >
                    {schematic.status}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start', fontSize: '0.84rem', color: '#C5D1E0', lineHeight: 1.6 }}>
                  {schematic.tone === 'ok' ? (
                    <CheckCircle2 size={17} color="#3FB950" style={{ flexShrink: 0, marginTop: '2px' }} />
                  ) : (
                    <AlertTriangle size={17} color={schematic.tone === 'warn' ? '#FF8A3D' : '#F87171'} style={{ flexShrink: 0, marginTop: '2px' }} />
                  )}
                  <span>{schematic.finding}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LAB 2: ARISTOK INSIGHT BOT SIMULATOR */}
        {activeTab === 'insight' && (
          <div className="hud-panel" style={{ padding: '1.6rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '0.2rem' }}>Marketing &amp; Ad Performance Assistant</h3>
                <p style={{ fontSize: '0.84rem', color: '#92A1B5' }}>
                  Ask a quick question to rank sample campaigns by return on ad spend and cost per order without digging through giant spreadsheets.
                </p>
              </div>
              <span className="tag" style={{ color: '#3FB950', borderColor: 'rgba(63,185,80,0.35)', fontFamily: 'Inter, sans-serif' }}>
                <Sparkles size={11} style={{ display: 'inline', marginRight: '4px' }} />
                Sample Ledger Demo
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1rem', alignItems: 'center' }}>
              <div style={{ position: 'relative', flex: '1 1 260px' }}>
                <Search size={14} color="#58677B" style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  value={botQuery}
                  onChange={(e) => setBotQuery(e.target.value)}
                  placeholder="Try 'top performers', 'wasting budget', 'meta ads', 'blinkit'..."
                  aria-label="Query sample marketing campaigns"
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.9rem 0.55rem 2.2rem',
                    borderRadius: '8px',
                    background: '#070B11',
                    border: '1px solid #253041',
                    color: '#EBF2FA',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.82rem',
                    outline: 'none',
                  }}
                />
              </div>
              {['top performers', 'wasting budget', 'meta ads', 'blinkit'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setBotQuery(preset)}
                  className="tag"
                  style={{
                    cursor: 'pointer',
                    fontFamily: 'Inter, sans-serif',
                    color: botQuery === preset ? '#3FB950' : '#92A1B5',
                    borderColor: botQuery === preset ? '#3FB950' : '#253041',
                  }}
                >
                  {preset}
                </button>
              ))}
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #253041', color: '#58677B', textAlign: 'left' }}>
                    <th style={{ padding: '0.55rem' }}>Channel</th>
                    <th style={{ padding: '0.55rem' }}>Campaign</th>
                    <th style={{ padding: '0.55rem' }}>Ad Spend (₹)</th>
                    <th style={{ padding: '0.55rem' }}>Return (ROAS)</th>
                    <th style={{ padding: '0.55rem' }}>Cost / Order (₹)</th>
                    <th style={{ padding: '0.55rem' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {rankedCampaigns.map((row) => (
                    <tr key={row.campaign} style={{ borderBottom: '1px solid #18212E', background: row.match >= 3 ? 'rgba(63,185,80,0.06)' : 'transparent' }}>
                      <td style={{ padding: '0.6rem 0.55rem', color: '#4FD1FF', fontWeight: 500 }}>{row.channel}</td>
                      <td style={{ padding: '0.6rem 0.55rem', color: '#EBF2FA' }}>{row.campaign}</td>
                      <td style={{ padding: '0.6rem 0.55rem', color: '#92A1B5' }}>{row.spend.toLocaleString()}</td>
                      <td style={{ padding: '0.6rem 0.55rem', color: row.roas >= 3 ? '#3FB950' : row.roas < 1.5 ? '#F87171' : '#EBF2FA', fontWeight: 600 }}>
                        {row.roas}x
                      </td>
                      <td style={{ padding: '0.6rem 0.55rem', color: '#92A1B5' }}>{row.cpa}</td>
                      <td style={{ padding: '0.6rem 0.55rem' }}>
                        <span
                          className="tag"
                          style={{
                            fontFamily: 'Inter, sans-serif',
                            color: row.status === 'Scale Up' ? '#3FB950' : row.status === 'Pause & Fix' ? '#F87171' : '#4FD1FF',
                          }}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* LAB 3: FORMULA STUDENT CHASSIS & CFD */}
        {activeTab === 'racing' && (
          <div className="hud-panel" style={{ padding: '1.6rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div>
                <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '0.2rem' }}>Wrench Wielders Racing — Weight &amp; Airflow Explorer</h3>
                <p style={{ fontSize: '0.84rem', color: '#92A1B5' }}>See how each engineering pass shaved 2.34 kg off our race car chassis for national endurance competitions.</p>
              </div>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                {RACING_STAGES.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setRaceStageIdx(idx)}
                    style={{
                      padding: '0.45rem 0.85rem',
                      borderRadius: '7px',
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 500,
                      fontSize: '0.76rem',
                      cursor: 'pointer',
                      border: `1px solid ${raceStageIdx === idx ? '#FF8A3D' : '#253041'}`,
                      background: raceStageIdx === idx ? 'rgba(255,138,61,0.14)' : '#070B11',
                      color: raceStageIdx === idx ? '#FF8A3D' : '#92A1B5',
                    }}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-3-resp" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: '#070B11', border: '1px solid #1C2736', borderRadius: '8px', padding: '1rem' }}>
                <div style={{ fontSize: '0.74rem', color: '#92A1B5' }}>Total Weight Saved</div>
                <div style={{ fontSize: '1.65rem', fontWeight: 700, color: '#FF8A3D', marginTop: '0.3rem' }}>{raceStage.massDelta}</div>
              </div>
              <div style={{ background: '#070B11', border: '1px solid #1C2736', borderRadius: '8px', padding: '1rem' }}>
                <div style={{ fontSize: '0.74rem', color: '#92A1B5' }}>Safety Margin</div>
                <div style={{ fontSize: '1.65rem', fontWeight: 700, color: '#4FD1FF', marginTop: '0.3rem' }}>{raceStage.safetyFactor}</div>
              </div>
              <div style={{ background: '#070B11', border: '1px solid #1C2736', borderRadius: '8px', padding: '1rem' }}>
                <div style={{ fontSize: '0.74rem', color: '#92A1B5' }}>Engine Airflow Setup</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#3FB950', marginTop: '0.45rem' }}>{raceStage.intakeGain}</div>
              </div>
            </div>

            <div style={{ background: '#070B11', border: '1px solid #1C2736', borderRadius: '8px', padding: '0.95rem 1.05rem', display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.86rem', color: '#C5D1E0' }}>
              <Activity size={16} color="#FF8A3D" style={{ flexShrink: 0 }} />
              <span>{raceStage.note}</span>
            </div>
          </div>
        )}
      </Motion.div>
    </section>
  );
}
