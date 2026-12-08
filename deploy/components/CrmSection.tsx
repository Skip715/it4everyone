import Btn from './site/Btn'
import { LogoMark } from './Logo'

const features = [
  { t: 'Sales', d: 'Track leads, quotes and deals through one clear pipeline.' },
  { t: 'Marketing', d: 'Plan campaigns and keep every customer touchpoint in one place.' },
  { t: 'Project management', d: 'Tasks, deadlines and progress shared across your team.' },
  { t: 'Customer support', d: 'Log, assign and resolve requests without anything slipping.' },
]
const platforms = ['iPhone', 'Android', 'Windows']

/** IT4Everyone's CRM software service (homepage #software). */
export default function CrmSection() {
  return (
    <section className="band crm" id="software" data-hd="light">
      <div className="wrap">
        <div className="crm-txt">
          <p className="eb">Software · CRM</p>
          <h2 className="rv"><span className="ln"><span>Your whole business.</span></span><span className="ln"><span style={{ color: 'var(--blue)' }}>One CRM.</span></span></h2>
          <p className="lead up">Alongside the hardware, IT4Everyone supplies and sets up a complete business CRM — keeping every department under control from a single tool. Manage customers, staff and agents, and share work tools with your team and collaborators.</p>
          <div className="feat up">
            {features.map(f => <div key={f.t}><h3>{f.t}</h3><p>{f.d}</p></div>)}
          </div>
          <div className="plat up"><small>Works on</small>{platforms.map(p => <span key={p}>{p}</span>)}<small className="any">For every business, from small teams to large organisations.</small></div>
          <div className="cta up">
            <Btn href="/contact" variant="bl">Request a demo</Btn>
            <Btn href="/contact" variant="on">Talk to us about CRM</Btn>
          </div>
        </div>

        {/* Drawn dashboard — layered panels in IT4Everyone colours */}
        <div className="crm-vis" id="crmVis" aria-hidden="true">
          <div className="bgt" />
          <div className="dash">
            <div className="bar"><i /><i /><i /><span>Customer overview</span></div>
            <div className="kpis">
              <div><small>New leads</small><b>128</b><em>+12%</em></div>
              <div><small>Open deals</small><b>46</b><em>+5%</em></div>
              <div><small>Tickets solved</small><b>93%</b><em>+3%</em></div>
            </div>
            <div className="chart">
              {[38, 52, 44, 66, 58, 74, 70, 88, 80, 94].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
            </div>
            <div className="rows">
              {[['Northfield Ltd', 'Proposal', 'b'], ['Kestrel Logistics', 'Won', 'g'], ['Harbour Clinics', 'Follow-up', 'o']].map(([n, s, c]) => (
                <div key={n}><i /><span>{n}</span><em className={c}>{s}</em></div>
              ))}
            </div>
          </div>
          <div className="phone">
            <div className="notch" />
            <small>Today</small>
            <div className="task done"><i />Call back Kestrel</div>
            <div className="task"><i />Send quote — 40 laptops</div>
            <div className="task"><i />Team stand-up 2pm</div>
            <div className="pring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" /><circle cx="18" cy="18" r="15" className="p" /></svg><b>72%</b></div>
          </div>
          <div className="mark-card"><LogoMark size={64} /></div>
          <div className="chip-card"><i />Synced across devices</div>
        </div>
      </div>
    </section>
  )
}
