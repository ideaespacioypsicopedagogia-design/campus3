import { useState, useEffect, useRef } from 'react'

/* ═══════════════════════════════════════════════════════════
   ESTILOS GLOBALES — inyectados en <head> una sola vez
═══════════════════════════════════════════════════════════ */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;900&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{font-size:16px;scroll-behavior:smooth}
body{font-family:'Poppins',sans-serif;background:#F4F5F7;color:#1A1A2E;
     line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{text-decoration:none;color:inherit}
button{font-family:'Poppins',sans-serif;cursor:pointer}
ul,ol{list-style:none}
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-thumb{background:#d0d0d0;border-radius:99px}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes spin{to{transform:rotate(360deg)}}
.fu{animation:fadeUp .4s ease forwards}
.fi{animation:fadeIn .3s ease forwards}

/* LAYOUT */
.shell{display:flex;min-height:100vh}
.sidebar{width:240px;flex-shrink:0;position:sticky;top:0;height:100vh;
          overflow-y:auto;background:#1A2455}
.main{flex:1;display:flex;flex-direction:column;min-width:0}
.page{flex:1;padding:26px;background:#F4F5F7;overflow-y:auto}

/* TOPBAR */
.topbar{height:62px;background:#fff;border-bottom:1px solid #E8E9EC;
        display:flex;align-items:center;padding:0 22px;gap:12px;flex-shrink:0;
        position:sticky;top:0;z-index:50;box-shadow:0 1px 8px rgba(0,0,0,.05)}
.tb-ham{display:none;flex-direction:column;gap:5px;background:transparent;
        border:1.5px solid #E8E9EC;border-radius:8px;width:38px;height:38px;padding:8px}
.tb-ham span{display:block;width:100%;height:2px;background:#1A1A2E;border-radius:99px}
.tb-space{flex:1}
.tb-user{display:flex;align-items:center;gap:8px;background:#F4F5F7;border-radius:99px;
         padding:4px 13px 4px 4px;border:1px solid #E8E9EC}
.tb-av{width:30px;height:30px;border-radius:50%;color:#fff;flex-shrink:0;
       display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.85rem}
.tb-name{font-size:.72rem;font-weight:700;line-height:1.2;color:#1A1A2E}
.tb-role{font-size:.62rem;color:#6B7280}

/* SIDEBAR */
.sb-hd{padding:16px;border-bottom:1px solid rgba(255,255,255,.08);
       display:flex;align-items:center;justify-content:space-between}
.sb-logo{display:flex;align-items:center;gap:9px}
.sb-li{width:30px;height:30px;border-radius:9px;flex-shrink:0;
       background:linear-gradient(135deg,#EBBA65,#DF6927);
       display:flex;align-items:center;justify-content:center;font-size:.9rem}
.sb-ln{color:#fff;font-weight:900;font-size:1rem;letter-spacing:-.4px;line-height:1}
.sb-lt{color:#EBBA65;font-size:.55rem;font-weight:600;letter-spacing:.3px;margin-top:1px}
.sb-prof{margin:8px;background:rgba(255,255,255,.07);border-radius:11px;
         padding:9px 11px;display:flex;align-items:center;gap:9px}
.sb-av{width:28px;height:28px;border-radius:50%;flex-shrink:0;
       display:flex;align-items:center;justify-content:center;color:#fff;
       font-weight:700;font-size:.82rem}
.sb-pn{color:#fff;font-weight:700;font-size:.78rem;line-height:1.2;
       white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sb-sec{padding:10px 16px 3px;font-size:.58rem;color:rgba(255,255,255,.28);
        font-weight:700;letter-spacing:1px;text-transform:uppercase}
.sb-nav{padding:0 7px;display:flex;flex-direction:column;gap:2px;flex:1}
.sb-btn{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:10px;
        color:rgba(255,255,255,.52);font-weight:500;font-size:.83rem;border:none;
        background:transparent;border-left:3px solid transparent;
        transition:all .18s;width:100%;text-align:left}
.sb-btn:hover{background:rgba(255,255,255,.08);color:#fff}
.sb-btn.on{background:rgba(255,255,255,.13);color:#fff;font-weight:700;border-left-color:#EBBA65}
.sb-icon{font-size:.88rem;width:17px;text-align:center;flex-shrink:0}
.sb-ft{padding:7px;border-top:1px solid rgba(255,255,255,.06)}
.sb-out{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:10px;
        border:none;background:transparent;color:rgba(255,255,255,.35);
        font-size:.83rem;font-family:'Poppins',sans-serif;width:100%;transition:all .18s}
.sb-out:hover{color:rgba(255,255,255,.7);background:rgba(255,255,255,.06)}
.sb-cls{background:rgba(255,255,255,.1);border:none;color:#fff;width:30px;height:30px;
        border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.9rem}

/* OVERLAY + DRAWER */
.ov{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:88;animation:fadeIn .2s ease}
.dw{position:fixed;top:0;left:0;bottom:0;width:260px;z-index:89;background:#1A2455;
    box-shadow:4px 0 24px rgba(0,0,0,.25);display:flex;flex-direction:column;
    transform:translateX(-100%);transition:transform .28s cubic-bezier(.4,0,.2,1)}
.dw.open{transform:translateX(0)}

/* CARD */
.card{background:#fff;border-radius:14px;border:1px solid #E8E9EC;
      box-shadow:0 2px 12px rgba(0,0,0,.07)}
.cp{padding:20px}
.ch{transition:transform .2s,box-shadow .2s;cursor:pointer}
.ch:hover{transform:translateY(-3px);box-shadow:0 8px 24px rgba(0,0,0,.1)}

/* STATS GRID */
.sg{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:22px}
.sc{background:#fff;border-radius:14px;padding:17px 19px;border:1px solid #E8E9EC;
    display:flex;align-items:center;gap:13px;transition:transform .2s}
.sc:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(0,0,0,.09)}
.si{width:44px;height:44px;border-radius:12px;flex-shrink:0;
    display:flex;align-items:center;justify-content:center;font-size:1.3rem}
.sv{font-weight:900;font-size:1.7rem;line-height:1}
.sl{font-size:.74rem;color:#6B7280;margin-top:2px}

/* PAGE HEADER */
.ph{margin-bottom:20px}
.pt{font-weight:900;font-size:1.4rem;color:#1A1A2E}
.ps{font-size:.86rem;color:#6B7280;margin-top:3px}

/* GRIDS */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}

/* PROGRESS BAR */
.pb{background:#E8E9EC;border-radius:99px;overflow:hidden}
.pf{border-radius:99px;transition:width .6s ease}

/* TABLE */
.tw{overflow-x:auto}
table{width:100%;border-collapse:collapse}
th{padding:11px 16px;text-align:left;font-size:.74rem;font-weight:700;
   color:#6B7280;text-transform:uppercase;letter-spacing:.5px;
   background:#F4F5F7;border-bottom:1px solid #E8E9EC}
td{padding:11px 16px;font-size:.86rem;border-bottom:1px solid #E8E9EC}
tr:hover td{background:#F4F5F7}
tr:last-child td{border-bottom:none}

/* BADGE */
.badge{display:inline-flex;align-items:center;font-weight:700;font-size:.68rem;
       padding:3px 10px;border-radius:99px}

/* BUTTONS */
.btn{display:inline-flex;align-items:center;gap:7px;font-family:'Poppins',sans-serif;
     font-weight:700;border:none;border-radius:99px;cursor:pointer;transition:all .18s}
.btn:hover{filter:brightness(1.07);transform:translateY(-1px)}
.btn-p{background:#BF1002;color:#fff;padding:10px 22px;font-size:.88rem;
       box-shadow:0 4px 16px rgba(191,16,2,.28)}
.btn-g{background:transparent;color:#6B7280;border:1.5px solid #E8E9EC;padding:9px 18px;font-size:.84rem}
.btn-g:hover{border-color:#5290DF;color:#5290DF;background:#EBF2FC}

/* WELCOME BANNER */
.wb{border-radius:18px;padding:22px 26px;margin-bottom:20px;position:relative;overflow:hidden}
.wb-blob{position:absolute;right:16px;top:50%;transform:translateY(-50%);
         font-size:4.5rem;opacity:.12;pointer-events:none}

/* CALENDAR */
.cal-g{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
.cal-dn{text-align:center;font-size:.7rem;font-weight:700;color:#6B7280;padding:4px 0}
.cal-d{min-height:66px;border:1px solid #E8E9EC;border-radius:10px;padding:7px;
       background:#fff;cursor:pointer;transition:all .18s}
.cal-d:hover{border-color:#5290DF;background:#EBF2FC}
.cal-d.today{border-color:#5290DF;background:#EBF2FC}
.cal-n{font-size:.78rem;font-weight:700}
.cal-ev{border-radius:4px;padding:2px 5px;font-size:.58rem;font-weight:700;
        color:#fff;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* BUBBLES */
.bme{background:linear-gradient(135deg,#5290DF,#795EFA);color:#fff;
     border-radius:16px 16px 3px 16px}
.bot{background:#F4F5F7;color:#1A1A2E;border-radius:16px 16px 16px 3px}

/* FORM */
.fl{display:block;font-weight:600;font-size:.76rem;color:#6B7280;margin-bottom:5px;
    text-transform:uppercase;letter-spacing:.4px}
.fi2{width:100%;border:1.5px solid #E8E9EC;border-radius:11px;padding:11px 14px;
     font-size:.9rem;font-family:'Poppins',sans-serif;outline:none;
     background:#fff;color:#1A1A2E;transition:border-color .18s}
.fi2:focus{border-color:#5290DF;box-shadow:0 0 0 3px #EBF2FC}

/* MOBILE BOTTOM NAV */
.mbn{display:none;position:fixed;bottom:0;left:0;right:0;z-index:60;
     background:#fff;border-top:1px solid #E8E9EC;box-shadow:0 -4px 16px rgba(0,0,0,.07)}
.mbn-in{display:flex;height:56px}
.mbn-b{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;
       gap:3px;border:none;background:transparent;color:#6B7280;
       font-family:'Poppins',sans-serif;border-top:2px solid transparent;transition:all .18s}
.mbn-b.on{color:#5290DF;border-top-color:#5290DF}
.mbn-ic{font-size:1.05rem}
.mbn-lb{font-size:.56rem;font-weight:600}

/* RESPONSIVE */
@media(max-width:1024px){.sg{grid-template-columns:1fr 1fr}.g3{grid-template-columns:1fr 1fr}}
@media(max-width:768px){
  .sidebar{display:none}.page{padding:14px 14px 70px}
  .tb-ham{display:flex}.sg{grid-template-columns:1fr 1fr;gap:10px}
  .g2,.g3{grid-template-columns:1fr}.mbn{display:block}
  .tb-uinfo{display:none}
}
@media(max-width:480px){.sg{grid-template-columns:1fr}}
`

/* ═══════════════════════════════════════════════════════════
   DATOS MOCK
═══════════════════════════════════════════════════════════ */
const C = {
  red:'#BF1002', blue:'#5290DF', green:'#63AE4D', orange:'#DF6927',
  purple:'#795EFA', yellow:'#EBBA65', navy:'#1A2455', dark:'#1A1A2E',
  muted:'#6B7280', border:'#E8E9EC', bg:'#F4F5F7',
}

const MOCK_USERS = {
  admin:   { role:'admin',   name:'Rocío Martínez',      initials:'RM', email:'admin@ideaeduca.com',    avatar:'👩‍💼', sub:'Administración general' },
  teacher: { role:'teacher', name:'Prof. Carlos Méndez', initials:'CM', email:'carlos@ideaeduca.com',   avatar:'👨‍🏫', sub:'Matemáticas' },
  student: { role:'student', name:'Sebastián López',     initials:'SL', email:'sebastian@ideaeduca.com',avatar:'🧒',  sub:'5to Primaria · Microschool' },
  parent:  { role:'parent',  name:'Carlos López',        initials:'CL', email:'papa@ideaeduca.com',     avatar:'👨',  sub:'Padre de Sebastián' },
}

const ROLE_COLOR = { admin:C.red, teacher:C.blue, student:C.green, parent:C.purple }
const ROLE_LABEL = { admin:'Admin', teacher:'Maestro', student:'Alumno', parent:'Familia' }

const COURSES = [
  { id:'c1', title:'Matemáticas Avanzadas', icon:'🔢', color:C.blue,   teacher:'Prof. Carlos', students:8,  lessons:12, done:8  },
  { id:'c2', title:'Ciencias y Tecnología', icon:'🔬', color:C.green,  teacher:'Ms. Laura',   students:6,  lessons:10, done:10 },
  { id:'c3', title:'Rise & Lead',           icon:'🚀', color:C.navy,   teacher:'Prof. Carlos', students:12, lessons:8,  done:5  },
  { id:'c4', title:'Música y Arte',         icon:'🎨', color:C.orange, teacher:'Ms. Laura',   students:9,  lessons:9,  done:6  },
]

const TASKS = [
  { id:'t1', title:'Fracciones — ejercicios 1–20', course:'Matemáticas', due:'2026-05-28', status:'pending',   score:null },
  { id:'t2', title:'Volcán químico — reporte',     course:'Ciencias',    due:'2026-05-30', status:'submitted', score:95   },
  { id:'t3', title:'Presentación de liderazgo',    course:'Rise & Lead', due:'2026-06-10', status:'graded',    score:88   },
  { id:'t4', title:'Dibujo libre — tema natura',   course:'Arte',        due:'2026-06-05', status:'pending',   score:null },
]

const MESSAGES_INIT = [
  { id:'m1', from:'Prof. Carlos', mine:false, text:'¡Hola Sebastián! Recuerda completar álgebra esta semana 📚', time:'10:30' },
  { id:'m2', from:'Yo',           mine:true,  text:'Hola Prof., tengo dudas sobre fracciones.',                 time:'11:15' },
  { id:'m3', from:'Prof. Carlos', mine:false, text:'¡Claro! Te agendo sesión el jueves a las 3pm 📅',           time:'11:22' },
]

const EVENTS = [
  { id:'e1', title:'Entrega: Fracciones',  date:'2026-05-28', color:C.orange, type:'deadline'  },
  { id:'e2', title:'Reunión de padres',    date:'2026-05-30', color:C.purple, type:'meeting'   },
  { id:'e3', title:'Evaluación final',     date:'2026-06-20', color:C.red,    type:'exam'      },
  { id:'e4', title:'Taller liderazgo',     date:'2026-06-05', color:C.green,  type:'activity'  },
  { id:'e5', title:'Entrega: Volcán',      date:'2026-05-30', color:C.orange, type:'deadline'  },
]

const DOCUMENTS = [
  { id:'d1', title:'Contrato de matrícula',          type:'PDF',  size:'1.2 MB', date:'2026-05-01' },
  { id:'d2', title:'Reglamento estudiantil',         type:'PDF',  size:'856 KB', date:'2026-05-01' },
  { id:'d3', title:'Calendario académico 2026-2027', type:'XLSX', size:'320 KB', date:'2026-05-02' },
  { id:'d4', title:'Guía para familias',             type:'PDF',  size:'2.1 MB', date:'2026-05-05' },
]

const STUDENTS = [
  { id:'s1', name:'Sebastián López', grade:'5to Primaria', mod:'Microschool',   prog:72, avg:91 },
  { id:'s2', name:'Valentina Cruz',  grade:'Secundaria',   mod:'Rise & Lead',   prog:88, avg:95 },
  { id:'s3', name:'Mateo Rodríguez', grade:'3ro Primaria', mod:'Homeschooling', prog:60, avg:83 },
  { id:'s4', name:'Luciana Pérez',   grade:'6to Primaria', mod:'Microschool',   prog:95, avg:98 },
  { id:'s5', name:'Rafael Sánchez',  grade:'Secundaria',   mod:'Rise & Lead',   prog:45, avg:77 },
]

const pct = (d, t) => t ? Math.round(d / t * 100) : 0

/* ═══════════════════════════════════════════════════════════
   NAVEGACIÓN POR ROL
═══════════════════════════════════════════════════════════ */
const NAV = {
  admin:   [['dashboard','⊞','Dashboard'],['users','👥','Usuarios'],['courses','📚','Cursos'],
            ['tasks','✅','Tareas'],['messages','✉️','Mensajes'],['calendar','📅','Calendario'],
            ['documents','📁','Documentos'],['reports','📊','Reportes']],
  teacher: [['dashboard','⊞','Inicio'],['courses','📚','Mis Clases'],['tasks','✅','Tareas'],
            ['messages','✉️','Mensajes'],['calendar','📅','Calendario'],['documents','📁','Documentos']],
  student: [['dashboard','⊞','Inicio'],['courses','📚','Mis Clases'],['tasks','✅','Tareas'],
            ['messages','✉️','Mensajes'],['calendar','📅','Calendario'],['documents','📁','Documentos']],
  parent:  [['dashboard','⊞','Inicio'],['progress','📊','Progreso'],['grades','🏆','Calificaciones'],
            ['messages','✉️','Mensajes'],['calendar','📅','Calendario'],['documents','📁','Documentos']],
}
const MOB_NAV = {
  admin:   [['dashboard','⊞','Inicio'],['users','👥','Usuarios'],['courses','📚','Cursos'],['messages','✉️','Mensajes'],['calendar','📅','Agenda']],
  teacher: [['dashboard','⊞','Inicio'],['courses','📚','Clases'],['tasks','✅','Tareas'],['messages','✉️','Mensajes'],['calendar','📅','Agenda']],
  student: [['dashboard','⊞','Inicio'],['courses','📚','Clases'],['tasks','✅','Tareas'],['messages','✉️','Mensajes'],['calendar','📅','Agenda']],
  parent:  [['dashboard','⊞','Inicio'],['progress','📊','Progreso'],['grades','🏆','Notas'],['messages','✉️','Mensajes'],['calendar','📅','Agenda']],
}
const PAGE_TITLE = {
  dashboard:'Inicio', users:'Usuarios', courses:'Cursos', tasks:'Tareas',
  messages:'Mensajes', calendar:'Calendario', documents:'Documentos',
  reports:'Reportes', progress:'Progreso', grades:'Calificaciones',
}

/* ═══════════════════════════════════════════════════════════
   COMPONENTES PEQUEÑOS
═══════════════════════════════════════════════════════════ */
function Av({ name, role, size = 30 }) {
  return (
    <div style={{ width:size, height:size, borderRadius:'50%', flexShrink:0,
      background:`linear-gradient(135deg,${ROLE_COLOR[role]},${C.navy})`,
      display:'flex', alignItems:'center', justifyContent:'center',
      color:'#fff', fontWeight:700, fontSize:size * .38 }}>
      {name?.[0]?.toUpperCase() ?? '?'}
    </div>
  )
}

function PBar({ val, color, h = 6 }) {
  return (
    <div className="pb" style={{ height:h }}>
      <div className="pf" style={{ width:`${Math.min(val,100)}%`, background:color, height:h }} />
    </div>
  )
}

function StatCard({ icon, val, label, color, bg, onClick }) {
  return (
    <div className="sc" style={{ borderTop:`3px solid ${color}`, cursor:onClick?'pointer':'default' }}
      onClick={onClick}>
      <div className="si" style={{ background:bg }}>{icon}</div>
      <div>
        <div className="sv">{val}</div>
        <div className="sl">{label}</div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   SIDEBAR COMPARTIDO
═══════════════════════════════════════════════════════════ */
function SidebarContent({ user, page, go, onLogout, onClose }) {
  const nav = NAV[user.role] ?? []
  return (
    <div style={{ background:C.navy, display:'flex', flexDirection:'column', height:'100%' }}>
      <div className="sb-hd">
        <div className="sb-logo">
          <div className="sb-li">💡</div>
          <div>
            <div className="sb-ln">IDEA</div>
            <div className="sb-lt">Campus Virtual</div>
          </div>
        </div>
        {onClose && <button className="sb-cls" onClick={onClose}>✕</button>}
      </div>
      <div className="sb-prof">
        <Av name={user.name} role={user.role} size={28} />
        <div style={{ overflow:'hidden' }}>
          <div className="sb-pn">{user.name.split(' ')[0]}</div>
          <span className="badge" style={{ background:ROLE_COLOR[user.role]+'25',
            color:ROLE_COLOR[user.role], fontSize:'.6rem', padding:'2px 7px', marginTop:2, display:'inline-block' }}>
            {ROLE_LABEL[user.role]}
          </span>
        </div>
      </div>
      <div className="sb-sec">Menú</div>
      <nav className="sb-nav">
        {nav.map(([id, icon, label]) => (
          <button key={id} className={`sb-btn${page===id?' on':''}`}
            onClick={() => { go(id); onClose?.() }}>
            <span className="sb-icon">{icon}</span>
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="sb-ft">
        <button className="sb-out" onClick={onLogout}>
          <span>🚪</span><span>Cerrar sesión</span>
        </button>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   APP SHELL
═══════════════════════════════════════════════════════════ */
function AppShell({ user, page, go, onLogout, children }) {
  const [drawer, setDrawer] = useState(false)
  const mob = MOB_NAV[user.role] ?? MOB_NAV.student

  return (
    <div className="shell">
      {/* Desktop sidebar */}
      <aside className="sidebar">
        <SidebarContent user={user} page={page} go={go} onLogout={onLogout} />
      </aside>

      {/* Mobile drawer */}
      {drawer && <div className="ov" onClick={() => setDrawer(false)} />}
      <div className={`dw${drawer?' open':''}`}>
        <SidebarContent user={user} page={page} go={go} onLogout={onLogout} onClose={() => setDrawer(false)} />
      </div>

      <div className="main">
        {/* Topbar */}
        <header className="topbar">
          <button className="tb-ham" onClick={() => setDrawer(true)} aria-label="Menú">
            <span /><span /><span />
          </button>
          <div>
            <div style={{ fontWeight:700, fontSize:'1rem', color:C.dark }}>{PAGE_TITLE[page] ?? 'Campus'}</div>
            <div style={{ fontSize:'.65rem', color:C.muted }}>IDEA Campus · 2026–2027</div>
          </div>
          <div className="tb-space" />
          <div className="tb-user">
            <div className="tb-av" style={{ background:ROLE_COLOR[user.role] }}>
              {user.initials}
            </div>
            <div className="tb-uinfo">
              <div className="tb-name">{user.name.split(' ')[0]}</div>
              <div className="tb-role">{ROLE_LABEL[user.role]}</div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="page" id="main-content">
          {children}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="mbn">
        <div className="mbn-in">
          {mob.map(([id, icon, label]) => (
            <button key={id} className={`mbn-b${page===id?' on':''}`} onClick={() => go(id)}>
              <span className="mbn-ic">{icon}</span>
              <span className="mbn-lb">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   LOGIN
═══════════════════════════════════════════════════════════ */
function Login({ onLogin }) {
  const roles = [
    { key:'admin',   icon:'👩‍💼', label:'Admin',   desc:'Gestión total de la plataforma', color:C.red    },
    { key:'teacher', icon:'👨‍🏫', label:'Maestro', desc:'Cursos, lecciones y proyectos',  color:C.blue   },
    { key:'student', icon:'🧒',  label:'Alumno',  desc:'Clases, tareas y progreso',      color:C.green  },
    { key:'parent',  icon:'👨',  label:'Familia', desc:'Seguimiento de tu hijo/a',       color:C.purple },
  ]
  const [hov, setHov] = useState(null)

  return (
    <div style={{ minHeight:'100vh', display:'flex', fontFamily:"'Poppins',sans-serif" }}>
      {/* Aside */}
      <aside style={{ flex:'0 0 420px', background:`linear-gradient(160deg,${C.navy},#0d1635)`,
        display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center',
        padding:48, position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', width:280, height:280, borderRadius:'50%',
          background:'radial-gradient(circle,rgba(235,186,101,.22) 0%,transparent 70%)',
          top:-70, right:-70, pointerEvents:'none' }} />
        <div style={{ position:'absolute', width:220, height:220, borderRadius:'50%',
          background:'radial-gradient(circle,rgba(82,144,223,.18) 0%,transparent 70%)',
          bottom:-50, left:-50, pointerEvents:'none' }} />
        <div style={{ position:'relative', zIndex:1, textAlign:'center', width:'100%' }}>
          <div style={{ fontSize:52, marginBottom:10 }}>💡</div>
          <div style={{ fontWeight:900, fontSize:'2.8rem', color:'#fff', letterSpacing:-1.5, lineHeight:1 }}>IDEA</div>
          <div style={{ fontSize:'.82rem', color:C.yellow, fontWeight:600, marginTop:6, marginBottom:34 }}>
            Campus Virtual · Espacio y Psicopedagogía
          </div>
          {roles.map(r => (
            <div key={r.key} style={{ display:'flex', alignItems:'center', gap:12,
              background:'rgba(255,255,255,.07)', border:'1px solid rgba(255,255,255,.06)',
              borderRadius:12, padding:'11px 14px', marginBottom:9, textAlign:'left' }}>
              <span style={{ fontSize:'1.1rem' }}>{r.icon}</span>
              <div>
                <div style={{ fontWeight:700, fontSize:'.82rem', color:r.color }}>{r.label}</div>
                <div style={{ fontSize:'.72rem', color:'rgba(255,255,255,.5)', marginTop:1 }}>{r.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Form */}
      <main style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center',
        background:C.bg, padding:'40px 24px' }}>
        <div style={{ width:'100%', maxWidth:400 }} className="fu">
          <h1 style={{ fontWeight:900, fontSize:'1.9rem', color:C.dark, marginBottom:4 }}>Bienvenido</h1>
          <p style={{ fontSize:'.86rem', color:C.muted, marginBottom:30 }}>
            Selecciona tu perfil para acceder al campus demo
          </p>

          {/* Role buttons */}
          <div style={{ display:'flex', flexDirection:'column', gap:11, marginBottom:28 }}>
            {roles.map(r => (
              <button key={r.key}
                onClick={() => onLogin(MOCK_USERS[r.key])}
                onMouseEnter={() => setHov(r.key)}
                onMouseLeave={() => setHov(null)}
                style={{ display:'flex', alignItems:'center', gap:14,
                  background:'#fff', borderRadius:14,
                  border:`2px solid ${hov===r.key ? r.color : r.color+'22'}`,
                  padding:'13px 17px', cursor:'pointer', textAlign:'left',
                  transform:hov===r.key?'translateY(-2px)':'none',
                  boxShadow:hov===r.key?`0 8px 24px ${r.color}28`:'0 2px 10px rgba(0,0,0,.06)',
                  transition:'all .18s' }}>
                <div style={{ width:44, height:44, borderRadius:12, flexShrink:0,
                  background:r.color+'16', display:'flex', alignItems:'center',
                  justifyContent:'center', fontSize:'1.3rem' }}>{r.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:'.95rem', color:C.dark }}>Entrar como {r.label}</div>
                  <div style={{ fontSize:'.76rem', color:C.muted, marginTop:1 }}>{MOCK_USERS[r.key].email}</div>
                </div>
                <span style={{ color:r.color, fontSize:'1.1rem' }}>→</span>
              </button>
            ))}
          </div>

          {/* Divider */}
          <div style={{ display:'flex', alignItems:'center', gap:10,
            fontSize:'.72rem', color:'#bbb', fontWeight:600, marginBottom:22 }}>
            <div style={{ flex:1, height:1, background:C.border }} />o accede con credenciales
            <div style={{ flex:1, height:1, background:C.border }} />
          </div>

          {/* Manual form (decorativo en modo demo) */}
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            <div>
              <label className="fl">Correo electrónico</label>
              <input className="fi2" type="email" placeholder="usuario@ideaeduca.com" />
            </div>
            <div>
              <label className="fl">Contraseña</label>
              <input className="fi2" type="password" placeholder="••••••••" />
            </div>
            <div style={{ textAlign:'right', marginBottom:4 }}>
              <a href="#" style={{ fontSize:'.78rem', color:C.blue, fontWeight:600 }}>¿Olvidaste tu contraseña?</a>
            </div>
            <button style={{ width:'100%', background:`linear-gradient(135deg,${C.red},${C.orange})`,
              color:'#fff', border:'none', borderRadius:12, padding:13,
              fontWeight:700, fontSize:'.96rem', fontFamily:"'Poppins',sans-serif",
              boxShadow:`0 6px 22px ${C.red}30` }}>
              Iniciar sesión
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   DASHBOARDS
═══════════════════════════════════════════════════════════ */
function AdminDash({ go }) {
  return (
    <div className="fu">
      <div className="wb" style={{ background:`linear-gradient(135deg,${C.navy},#0d1635)` }}>
        <div className="wb-blob">👩‍💼</div>
        <div style={{ fontWeight:900, fontSize:'1.2rem', color:'#fff' }}>¡Bienvenida, Rocío! 👋</div>
        <div style={{ fontSize:'.86rem', color:'rgba(255,255,255,.7)', marginTop:4 }}>Panel de administración · IDEA Campus 2026–2027</div>
      </div>
      <div className="sg">
        <StatCard icon="👥" val="23" label="Usuarios"   color={C.blue}   bg={C.blue+'18'}   onClick={() => go('users')} />
        <StatCard icon="📚" val="4"  label="Cursos"     color={C.green}  bg={C.green+'18'}  onClick={() => go('courses')} />
        <StatCard icon="🧒" val="12" label="Alumnos"    color={C.orange} bg={C.orange+'18'} />
        <StatCard icon="✉️" val="8"  label="Mensajes"   color={C.purple} bg={C.purple+'18'} onClick={() => go('messages')} />
      </div>
      <div className="g2">
        <div className="card cp">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
            <div style={{ fontWeight:700, fontSize:'.95rem' }}>Cursos activos</div>
            <button className="btn btn-g" style={{ fontSize:'.76rem', padding:'6px 14px' }} onClick={() => go('courses')}>Ver todos</button>
          </div>
          {COURSES.map(c => (
            <div key={c.id} style={{ display:'flex', alignItems:'center', gap:12,
              padding:'9px 11px', borderRadius:10, background:C.bg,
              border:`1px solid ${C.border}`, marginBottom:9 }}>
              <div style={{ width:36, height:36, borderRadius:10, background:c.color+'18',
                display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem', flexShrink:0 }}>{c.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:'.86rem' }}>{c.title}</div>
                <div style={{ fontSize:'.72rem', color:C.muted }}>{c.teacher} · {c.students} alumnos</div>
              </div>
              <span className="badge" style={{ background:c.color+'18', color:c.color }}>{c.students}</span>
            </div>
          ))}
        </div>
        <div className="card cp">
          <div style={{ fontWeight:700, fontSize:'.95rem', marginBottom:14 }}>Alumnos</div>
          {STUDENTS.slice(0,4).map(s => (
            <div key={s.id} style={{ display:'flex', alignItems:'center', gap:11,
              padding:'9px 0', borderBottom:`1px solid ${C.border}` }}>
              <div style={{ width:32, height:32, borderRadius:'50%', background:C.green+'22',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontWeight:700, fontSize:'.8rem', color:C.green, flexShrink:0 }}>{s.name[0]}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:'.84rem' }}>{s.name}</div>
                <div style={{ fontSize:'.72rem', color:C.muted }}>{s.grade}</div>
              </div>
              <div style={{ fontWeight:900, fontSize:'.9rem', color:s.avg>=90?C.green:s.avg>=70?C.orange:C.red }}>{s.avg}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TeacherDash({ go }) {
  const pending = TASKS.filter(t => t.status === 'submitted')
  return (
    <div className="fu">
      <div className="wb" style={{ background:`linear-gradient(135deg,${C.blue},#3a75c4)` }}>
        <div className="wb-blob">👨‍🏫</div>
        <div style={{ fontWeight:900, fontSize:'1.2rem', color:'#fff' }}>¡Hola, Carlos! 👋</div>
        <div style={{ fontSize:'.86rem', color:'rgba(255,255,255,.75)', marginTop:4 }}>Matemáticas · IDEA Campus</div>
      </div>
      <div className="sg">
        <StatCard icon="📚" val="2" label="Mis cursos"    color={C.blue}   bg={C.blue+'18'} />
        <StatCard icon="🧒" val="8" label="Mis alumnos"   color={C.green}  bg={C.green+'18'} />
        <StatCard icon="✅" val={pending.length} label="Por calificar" color={C.orange} bg={C.orange+'18'} />
        <StatCard icon="✉️" val="3" label="Mensajes"      color={C.purple} bg={C.purple+'18'} onClick={() => go('messages')} />
      </div>
      <div className="g2">
        <div className="card cp">
          <div style={{ fontWeight:700, marginBottom:14 }}>Mis Cursos</div>
          {COURSES.slice(0,2).map(c => (
            <div key={c.id} className="ch" style={{ padding:12, borderRadius:12,
              border:`1px solid ${C.border}`, background:C.bg, marginBottom:10 }}
              onClick={() => go('courses')}>
              <div style={{ display:'flex', gap:11, marginBottom:9 }}>
                <div style={{ width:38, height:38, borderRadius:10, background:c.color+'18',
                  display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem' }}>{c.icon}</div>
                <div>
                  <div style={{ fontWeight:700, fontSize:'.87rem' }}>{c.title}</div>
                  <div style={{ fontSize:'.72rem', color:C.muted }}>{c.students} alumnos · {c.lessons} lecciones</div>
                </div>
              </div>
              <PBar val={pct(c.done,c.lessons)} color={c.color} h={5} />
            </div>
          ))}
        </div>
        <div className="card cp">
          <div style={{ fontWeight:700, marginBottom:14 }}>Alumnos</div>
          {STUDENTS.map(s => (
            <div key={s.id} style={{ display:'flex', alignItems:'center', gap:11,
              padding:'8px 0', borderBottom:`1px solid ${C.border}` }}>
              <div style={{ width:28, height:28, borderRadius:'50%', background:C.blue+'22',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontWeight:700, fontSize:'.76rem', color:C.blue, flexShrink:0 }}>{s.name[0]}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:'.83rem' }}>{s.name}</div>
                <div style={{ fontSize:'.7rem', color:C.muted }}>{s.mod}</div>
              </div>
              <span className="badge" style={{ background:C.green+'18', color:C.green }}>{s.prog}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StudentDash({ go }) {
  const totalL  = COURSES.reduce((a,c)=>a+c.lessons,0)
  const doneL   = COURSES.reduce((a,c)=>a+c.done,0)
  const overall = pct(doneL,totalL)
  const pending = TASKS.filter(t => t.status==='pending')
  return (
    <div className="fu">
      <div className="wb" style={{ background:`linear-gradient(135deg,${C.yellow},${C.orange})` }}>
        <div className="wb-blob">💡</div>
        <div style={{ fontWeight:900, fontSize:'1.2rem', color:C.dark }}>¡Hola, Sebastián! 🌟</div>
        <div style={{ fontSize:'.84rem', color:'rgba(0,0,0,.55)', marginTop:4 }}>5to Primaria · Microschool</div>
        <div style={{ marginTop:12, maxWidth:300 }}>
          <PBar val={overall} color="rgba(0,0,0,.3)" h={7} />
          <div style={{ fontSize:'.72rem', color:'rgba(0,0,0,.5)', marginTop:4 }}>{overall}% progreso general · {doneL}/{totalL} lecciones</div>
        </div>
      </div>
      <div className="sg">
        <StatCard icon="📚" val={COURSES.length} label="Mis clases"  color={C.blue}   bg={C.blue+'18'}   onClick={() => go('courses')} />
        <StatCard icon="✅" val={doneL}           label="Completadas" color={C.green}  bg={C.green+'18'}  />
        <StatCard icon="📋" val={pending.length}  label="Tareas"      color={C.orange} bg={C.orange+'18'} onClick={() => go('tasks')} />
        <StatCard icon="📊" val={`${overall}%`}   label="Progreso"    color={C.purple} bg={C.purple+'18'} />
      </div>
      <div className="g2">
        <div className="card cp">
          <div style={{ fontWeight:700, marginBottom:14 }}>Mis Clases</div>
          {COURSES.map(c => (
            <div key={c.id} className="ch" style={{ padding:12, borderRadius:12,
              border:`1px solid ${C.border}`, background:C.bg, marginBottom:10 }}
              onClick={() => go('courses')}>
              <div style={{ display:'flex', gap:11, marginBottom:9 }}>
                <div style={{ width:36, height:36, borderRadius:10, background:c.color+'18',
                  display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem', flexShrink:0 }}>{c.icon}</div>
                <div>
                  <div style={{ fontWeight:700, fontSize:'.86rem' }}>{c.title}</div>
                  <div style={{ fontSize:'.72rem', color:C.muted }}>{c.lessons} lecciones</div>
                </div>
              </div>
              <PBar val={pct(c.done,c.lessons)} color={c.color} h={5} />
              <div style={{ display:'flex', justifyContent:'space-between', marginTop:4 }}>
                <span style={{ fontSize:'.7rem', color:C.muted }}>{c.done}/{c.lessons}</span>
                <span style={{ fontSize:'.7rem', fontWeight:700, color:c.color }}>{pct(c.done,c.lessons)}%</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div className="card cp">
            <div style={{ fontWeight:700, marginBottom:14 }}>Tareas pendientes</div>
            {pending.map(t => (
              <div key={t.id} style={{ display:'flex', alignItems:'center', gap:11,
                padding:'9px 0', borderBottom:`1px solid ${C.border}` }}>
                <span style={{ fontSize:'1.1rem' }}>📋</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:600, fontSize:'.84rem' }}>{t.title}</div>
                  <div style={{ fontSize:'.72rem', color:C.muted }}>{t.course} · {t.due}</div>
                </div>
                <span className="badge" style={{ background:C.orange+'18', color:C.orange }}>Pendiente</span>
              </div>
            ))}
          </div>
          <div className="card cp">
            <div style={{ fontWeight:700, marginBottom:14 }}>Próximos eventos</div>
            {EVENTS.slice(0,3).map(e => (
              <div key={e.id} style={{ display:'flex', alignItems:'center', gap:11,
                padding:'8px 0', borderBottom:`1px solid ${C.border}` }}>
                <div style={{ width:9, height:9, borderRadius:'50%', background:e.color, flexShrink:0 }} />
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:600, fontSize:'.83rem' }}>{e.title}</div>
                  <div style={{ fontSize:'.72rem', color:C.muted }}>{e.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ParentDash({ go }) {
  const totalL  = COURSES.reduce((a,c)=>a+c.lessons,0)
  const doneL   = COURSES.reduce((a,c)=>a+c.done,0)
  const overall = pct(doneL,totalL)
  return (
    <div className="fu">
      <div className="wb" style={{ background:`linear-gradient(135deg,${C.purple},${C.navy})` }}>
        <div className="wb-blob">👨‍👩‍👦</div>
        <div style={{ fontWeight:900, fontSize:'1.2rem', color:'#fff' }}>¡Hola, Carlos! 👋</div>
        <div style={{ fontSize:'.86rem', color:'rgba(255,255,255,.72)', marginTop:4 }}>Siguiendo el progreso de Sebastián</div>
      </div>
      <div className="sg">
        <StatCard icon="📚" val={COURSES.length} label="Cursos activos" color={C.blue}   bg={C.blue+'18'} />
        <StatCard icon="✅" val={doneL}           label="Lecciones"      color={C.green}  bg={C.green+'18'} />
        <StatCard icon="🏆" val="91"              label="Promedio"        color={C.yellow} bg={C.yellow+'18'} />
        <StatCard icon="📅" val="2"               label="Entregas"        color={C.orange} bg={C.orange+'18'} />
      </div>
      <div className="g2">
        <div className="card cp">
          <div style={{ fontWeight:700, marginBottom:14 }}>Progreso por curso</div>
          {COURSES.map(c => {
            const p = pct(c.done,c.lessons)
            return (
              <div key={c.id} style={{ marginBottom:14 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:6 }}>
                  <div style={{ width:32, height:32, borderRadius:9, background:c.color+'18',
                    display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', flexShrink:0 }}>{c.icon}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700, fontSize:'.85rem' }}>{c.title}</div>
                    <div style={{ fontSize:'.7rem', color:C.muted }}>{c.done}/{c.lessons} lecciones</div>
                  </div>
                  <span style={{ fontWeight:900, fontSize:'.95rem', color:c.color }}>{p}%</span>
                </div>
                <PBar val={p} color={c.color} h={6} />
              </div>
            )
          })}
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div className="card cp">
            <div style={{ fontWeight:700, marginBottom:14 }}>Calificaciones</div>
            {COURSES.map((c,i) => {
              const grades = [91,97,85,88]
              const g = grades[i]
              return (
                <div key={c.id} style={{ display:'flex', alignItems:'center', gap:12,
                  padding:'9px 0', borderBottom:`1px solid ${C.border}` }}>
                  <span style={{ fontSize:'.95rem' }}>{c.icon}</span>
                  <div style={{ flex:1, fontSize:'.84rem', fontWeight:600 }}>{c.title}</div>
                  <span style={{ fontWeight:900, color:g>=90?C.green:g>=70?C.orange:C.red }}>{g}</span>
                </div>
              )
            })}
          </div>
          <div className="card cp">
            <div style={{ fontWeight:700, marginBottom:14 }}>Próximos eventos</div>
            {EVENTS.slice(0,3).map(e => (
              <div key={e.id} style={{ display:'flex', gap:11, padding:'8px 0',
                borderBottom:`1px solid ${C.border}`, alignItems:'center' }}>
                <div style={{ width:9, height:9, borderRadius:'50%', background:e.color, flexShrink:0 }} />
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:600, fontSize:'.83rem' }}>{e.title}</div>
                  <div style={{ fontSize:'.72rem', color:C.muted }}>{e.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   PÁGINAS INTERNAS
═══════════════════════════════════════════════════════════ */
function PageCourses() {
  const [sel, setSel] = useState(null)
  const c = sel ? COURSES.find(x => x.id === sel) : null

  if (c) return (
    <div className="fu">
      <button onClick={() => setSel(null)}
        style={{ background:'transparent', border:'none', color:C.muted, fontSize:'.82rem',
          fontWeight:600, display:'flex', alignItems:'center', gap:5, marginBottom:18, cursor:'pointer' }}>
        ← Volver a cursos
      </button>
      <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:22 }}>
        <div style={{ width:52, height:52, borderRadius:14, background:c.color+'18',
          display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.6rem', flexShrink:0 }}>{c.icon}</div>
        <div>
          <h2 style={{ fontWeight:900, fontSize:'1.25rem' }}>{c.title}</h2>
          <div style={{ fontSize:'.82rem', color:C.muted, marginTop:2 }}>{c.teacher} · {c.students} alumnos</div>
        </div>
      </div>
      <div className="g2">
        <div className="card cp">
          <div style={{ fontWeight:700, marginBottom:14 }}>Lecciones ({c.lessons})</div>
          {Array.from({ length:c.lessons }, (_,i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:10,
              padding:'9px 10px', borderRadius:10, marginBottom:6, border:`1px solid ${C.border}`,
              background:i<c.done?c.color+'08':C.bg, borderLeft:`3px solid ${i<c.done?c.color:'transparent'}` }}>
              <div style={{ width:22, height:22, borderRadius:'50%', flexShrink:0,
                background:i<c.done?'#D1FAE5':C.border,
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'.6rem', fontWeight:900, color:i<c.done?C.green:C.muted }}>
                {i<c.done?'✓':i+1}
              </div>
              <span style={{ fontSize:'.83rem' }}>Lección {i+1} — {['Introducción','Conceptos','Práctica','Ejercicios','Evaluación'][i%5]}</span>
            </div>
          ))}
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div className="card cp">
            <div style={{ fontWeight:700, marginBottom:12 }}>Progreso</div>
            <div style={{ fontSize:'3rem', fontWeight:900, color:c.color, lineHeight:1, marginBottom:8 }}>
              {pct(c.done,c.lessons)}%
            </div>
            <PBar val={pct(c.done,c.lessons)} color={c.color} h={8} />
            <div style={{ fontSize:'.78rem', color:C.muted, marginTop:6 }}>{c.done}/{c.lessons} lecciones completadas</div>
          </div>
          <div className="card cp">
            <div style={{ fontWeight:700, marginBottom:12 }}>Detalles</div>
            {[['👨‍🏫','Maestro',c.teacher],['👥','Alumnos',`${c.students} inscritos`],['📚','Total',`${c.lessons} lecciones`]].map(([ic,k,v]) => (
              <div key={k} style={{ display:'flex', gap:10, padding:'8px 0',
                borderBottom:`1px solid ${C.border}`, fontSize:'.86rem' }}>
                <span>{ic}</span>
                <span style={{ color:C.muted, flex:1 }}>{k}</span>
                <span style={{ fontWeight:600 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="fu">
      <div className="ph"><div className="pt">Cursos</div><div className="ps">Accede a tus materias y lecciones</div></div>
      <div className="g2">
        {COURSES.map(c => (
          <div key={c.id} className="ch card" onClick={() => setSel(c.id)} style={{ overflow:'hidden' }}>
            <div style={{ height:5, background:c.color }} />
            <div style={{ padding:18 }}>
              <div style={{ display:'flex', gap:12, marginBottom:12 }}>
                <div style={{ width:44, height:44, borderRadius:12, background:c.color+'18',
                  display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.3rem', flexShrink:0 }}>{c.icon}</div>
                <div>
                  <div style={{ fontWeight:700, fontSize:'.92rem' }}>{c.title}</div>
                  <div style={{ fontSize:'.74rem', color:C.muted, marginTop:2 }}>{c.teacher}</div>
                </div>
              </div>
              <PBar val={pct(c.done,c.lessons)} color={c.color} h={5} />
              <div style={{ display:'flex', justifyContent:'space-between', marginTop:5 }}>
                <span style={{ fontSize:'.72rem', color:C.muted }}>{c.done}/{c.lessons}</span>
                <span style={{ fontSize:'.72rem', fontWeight:700, color:c.color }}>{pct(c.done,c.lessons)}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PageTasks() {
  const [filter, setFilter] = useState('all')
  const filtered = filter==='all' ? TASKS : TASKS.filter(t=>t.status===filter)
  const ST = { pending:{l:'Pendiente',bg:C.orange+'18',c:C.orange}, submitted:{l:'Entregada',bg:C.blue+'18',c:C.blue}, graded:{l:'Calificada',bg:C.green+'18',c:C.green} }
  return (
    <div className="fu">
      <div className="ph"><div className="pt">Tareas</div><div className="ps">Gestiona y entrega tus tareas</div></div>
      <div style={{ display:'flex', gap:8, marginBottom:18, flexWrap:'wrap' }}>
        {[['all','Todas'],['pending','Pendientes'],['submitted','Entregadas'],['graded','Calificadas']].map(([v,l]) => (
          <button key={v} onClick={() => setFilter(v)}
            style={{ padding:'7px 16px', borderRadius:99, fontFamily:"'Poppins',sans-serif",
              border:`1.5px solid ${filter===v?C.blue:C.border}`, fontWeight:600, fontSize:'.82rem',
              background:filter===v?C.blue+'18':'#fff', color:filter===v?C.blue:C.muted, cursor:'pointer' }}>
            {l}
          </button>
        ))}
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:11 }}>
        {filtered.map(t => {
          const st = ST[t.status]
          return (
            <div key={t.id} className="card" style={{ padding:'15px 19px', display:'flex',
              alignItems:'center', gap:15, flexWrap:'wrap' }}>
              <div style={{ width:40, height:40, borderRadius:11, background:C.bg,
                display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem', flexShrink:0 }}>📋</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:'.9rem' }}>{t.title}</div>
                <div style={{ fontSize:'.74rem', color:C.muted, marginTop:3 }}>{t.course} · Entrega: {t.due}</div>
              </div>
              {t.score!=null && (
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontWeight:900, fontSize:'1.3rem',
                    color:t.score>=90?C.green:t.score>=70?C.orange:C.red }}>{t.score}</div>
                  <div style={{ fontSize:'.66rem', color:C.muted }}>pts</div>
                </div>
              )}
              <span className="badge" style={{ background:st.bg, color:st.c }}>{st.l}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function PageMessages() {
  const [msgs, setMsgs] = useState(MESSAGES_INIT)
  const [inp, setInp]   = useState('')
  const endRef = useRef()
  useEffect(() => { endRef.current?.scrollIntoView({ behavior:'smooth' }) }, [msgs])

  function send() {
    if (!inp.trim()) return
    setMsgs(m => [...m, { id:'n'+Date.now(), from:'Yo', mine:true, text:inp, time:'ahora' }])
    setInp('')
  }

  return (
    <div className="fu">
      <div className="ph"><div className="pt">Mensajes</div><div className="ps">Comunicación directa con tu comunidad educativa</div></div>
      <div className="card" style={{ overflow:'hidden', maxWidth:680 }}>
        <div style={{ padding:'11px 16px', borderBottom:`1px solid ${C.border}`,
          display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:'50%', background:C.blue,
            display:'flex', alignItems:'center', justifyContent:'center',
            color:'#fff', fontWeight:700, fontSize:'.86rem', flexShrink:0 }}>C</div>
          <div>
            <div style={{ fontWeight:700, fontSize:'.9rem' }}>Prof. Carlos Méndez</div>
            <div style={{ fontSize:'.72rem', color:C.muted }}>Maestro</div>
          </div>
        </div>
        <div style={{ height:340, overflowY:'auto', padding:14,
          display:'flex', flexDirection:'column', gap:9 }}>
          {msgs.map(m => (
            <div key={m.id} style={{ display:'flex', justifyContent:m.mine?'flex-end':'flex-start', gap:8 }}>
              {!m.mine && (
                <div style={{ width:26, height:26, borderRadius:'50%', background:C.blue,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  color:'#fff', fontSize:'.7rem', fontWeight:700, flexShrink:0 }}>C</div>
              )}
              <div className={m.mine?'bme':'bot'}
                style={{ maxWidth:'72%', padding:'9px 13px', fontSize:'.84rem', lineHeight:1.55 }}>
                {m.text}
                <div style={{ fontSize:'.62rem', opacity:.55, marginTop:3, textAlign:m.mine?'right':'left' }}>{m.time}</div>
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <div style={{ padding:'9px 12px', borderTop:`1px solid ${C.border}`, display:'flex', gap:8 }}>
          <input value={inp} onChange={e=>setInp(e.target.value)}
            onKeyDown={e=>e.key==='Enter'&&send()}
            placeholder="Escribe un mensaje…" className="fi2"
            style={{ borderRadius:99, padding:'9px 14px', fontSize:'.84rem' }} />
          <button onClick={send} style={{ background:C.blue, color:'#fff', border:'none',
            borderRadius:99, padding:'9px 18px', fontWeight:700, fontSize:'.84rem' }}>↑</button>
        </div>
      </div>
    </div>
  )
}

function PageCalendar() {
  const DAYS = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb']
  const year=2026, month=4, todayN=23
  const first = new Date(year,month,1).getDay()
  const total = new Date(year,month+1,0).getDate()
  const evDay = d => {
    const ds = `2026-05-${String(d).padStart(2,'0')}`
    return EVENTS.filter(e=>e.date===ds)
  }
  const typeIcon = { deadline:'📋', meeting:'👥', exam:'📝', activity:'🎯' }
  const typeName = { deadline:'Entrega', meeting:'Reunión', exam:'Evaluación', activity:'Actividad' }

  return (
    <div className="fu">
      <div className="ph"><div className="pt">Calendario</div><div className="ps">Mayo 2026 · Eventos y entregas</div></div>
      <div className="card" style={{ padding:'18px 18px 14px', marginBottom:18 }}>
        <div className="cal-g" style={{ marginBottom:6 }}>
          {DAYS.map(d=><div key={d} className="cal-dn">{d}</div>)}
        </div>
        <div className="cal-g">
          {Array.from({length:first},(_,i)=><div key={'e'+i}/>)}
          {Array.from({length:total},(_,i)=>{
            const d=i+1, evs=evDay(d)
            return (
              <div key={d} className={`cal-d${d===todayN?' today':''}`}>
                <div className="cal-n" style={{ color:d===todayN?C.blue:C.dark }}>{d}</div>
                {evs.map(e=><div key={e.id} className="cal-ev" style={{ background:e.color }}>{e.title}</div>)}
              </div>
            )
          })}
        </div>
      </div>
      <div style={{ fontWeight:700, fontSize:'.88rem', marginBottom:12, color:C.muted,
        textTransform:'uppercase', letterSpacing:.5 }}>Próximos eventos</div>
      {EVENTS.sort((a,b)=>a.date.localeCompare(b.date)).map(e=>(
        <div key={e.id} className="card" style={{ padding:'12px 16px', display:'flex',
          alignItems:'center', gap:12, marginBottom:9 }}>
          <div style={{ width:36, height:36, borderRadius:10, background:e.color+'18',
            display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', flexShrink:0 }}>
            {typeIcon[e.type]||'📅'}
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:700, fontSize:'.86rem' }}>{e.title}</div>
            <div style={{ fontSize:'.72rem', color:C.muted, marginTop:2 }}>{e.date}</div>
          </div>
          <span className="badge" style={{ background:e.color+'18', color:e.color }}>{typeName[e.type]}</span>
        </div>
      ))}
    </div>
  )
}

function PageDocuments() {
  const tc = { PDF:C.red, XLSX:C.green, DOCX:C.blue }
  return (
    <div className="fu">
      <div className="ph"><div className="pt">Documentos</div><div className="ps">Archivos y recursos del campus</div></div>
      <div className="card" style={{ overflow:'hidden' }}>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Documento</th><th>Tipo</th><th>Tamaño</th><th>Fecha</th><th>Acción</th></tr>
            </thead>
            <tbody>
              {DOCUMENTS.map(d=>(
                <tr key={d.id}>
                  <td><div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <span style={{ fontSize:'1.1rem' }}>📄</span>
                    <span style={{ fontWeight:600, fontSize:'.88rem' }}>{d.title}</span>
                  </div></td>
                  <td><span className="badge" style={{ background:(tc[d.type]||C.muted)+'18', color:tc[d.type]||C.muted }}>{d.type}</span></td>
                  <td style={{ color:C.muted, fontSize:'.84rem' }}>{d.size}</td>
                  <td style={{ color:C.muted, fontSize:'.84rem' }}>{d.date}</td>
                  <td><button className="btn btn-g" style={{ fontSize:'.76rem', padding:'6px 14px' }}>↓ Descargar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function PageUsers() {
  const [filter, setFilter] = useState('all')
  const all = [
    { id:'a1', name:'Rocío Martínez',      role:'admin',   email:'admin@ideaeduca.com'    },
    { id:'t1', name:'Prof. Carlos Méndez', role:'teacher', email:'carlos@ideaeduca.com'   },
    { id:'t2', name:'Ms. Laura Reyes',     role:'teacher', email:'laura@ideaeduca.com'    },
    ...STUDENTS.map(s=>({id:s.id,name:s.name,role:'student',email:s.name.toLowerCase().replaceAll(' ','.')+'@ideaeduca.com'})),
    { id:'p1', name:'Carlos López',        role:'parent',  email:'papa@ideaeduca.com'     },
  ]
  const filtered = filter==='all' ? all : all.filter(u=>u.role===filter)
  return (
    <div className="fu">
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20, flexWrap:'wrap', gap:12 }}>
        <div><div className="pt">Usuarios</div><div className="ps">{all.length} usuarios registrados</div></div>
        <button className="btn btn-p">＋ Nuevo usuario</button>
      </div>
      <div style={{ display:'flex', gap:8, marginBottom:18, flexWrap:'wrap' }}>
        {[['all','Todos'],['admin','Admin'],['teacher','Maestros'],['student','Alumnos'],['parent','Padres']].map(([v,l])=>(
          <button key={v} onClick={()=>setFilter(v)}
            style={{ padding:'7px 16px', borderRadius:99, fontFamily:"'Poppins',sans-serif",
              border:`1.5px solid ${filter===v?C.navy:C.border}`, fontWeight:600, fontSize:'.82rem',
              background:filter===v?C.navy:'#fff', color:filter===v?'#fff':C.muted, cursor:'pointer' }}>
            {l}
          </button>
        ))}
      </div>
      <div className="card" style={{ overflow:'hidden' }}>
        <div className="tw">
          <table>
            <thead><tr><th>Usuario</th><th>Rol</th><th>Email</th><th>Estado</th><th>Acciones</th></tr></thead>
            <tbody>
              {filtered.map(u=>(
                <tr key={u.id}>
                  <td><div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <div style={{ width:32, height:32, borderRadius:'50%',
                      background:`linear-gradient(135deg,${ROLE_COLOR[u.role]},${C.navy})`,
                      display:'flex', alignItems:'center', justifyContent:'center',
                      color:'#fff', fontWeight:700, fontSize:'.78rem', flexShrink:0 }}>{u.name[0]}</div>
                    <span style={{ fontWeight:600, fontSize:'.88rem' }}>{u.name}</span>
                  </div></td>
                  <td><span className="badge" style={{ background:ROLE_COLOR[u.role]+'18', color:ROLE_COLOR[u.role] }}>{ROLE_LABEL[u.role]}</span></td>
                  <td style={{ color:C.muted, fontSize:'.84rem' }}>{u.email}</td>
                  <td><span className="badge" style={{ background:C.green+'18', color:C.green }}>Activo</span></td>
                  <td><button className="btn btn-g" style={{ fontSize:'.74rem', padding:'5px 12px' }}>Editar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function PageReports() {
  return (
    <div className="fu">
      <div className="ph"><div className="pt">Reportes</div><div className="ps">Estadísticas generales del campus</div></div>
      <div className="g2">
        <div className="card cp">
          <div style={{ fontWeight:700, marginBottom:14 }}>Progreso por curso</div>
          {COURSES.map(c=>(
            <div key={c.id} style={{ marginBottom:14 }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                <span style={{ fontSize:'.86rem', fontWeight:600 }}>{c.icon} {c.title}</span>
                <span style={{ fontWeight:700, color:c.color }}>{pct(c.done,c.lessons)}%</span>
              </div>
              <PBar val={pct(c.done,c.lessons)} color={c.color} h={7} />
            </div>
          ))}
        </div>
        <div className="card cp">
          <div style={{ fontWeight:700, marginBottom:14 }}>Rendimiento por alumno</div>
          {STUDENTS.map(s=>(
            <div key={s.id} style={{ display:'flex', alignItems:'center', gap:11,
              padding:'9px 0', borderBottom:`1px solid ${C.border}` }}>
              <div style={{ width:28, height:28, borderRadius:'50%', background:C.green+'22',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontWeight:700, fontSize:'.76rem', color:C.green, flexShrink:0 }}>{s.name[0]}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:'.84rem' }}>{s.name}</div>
                <div style={{ fontSize:'.7rem', color:C.muted }}>{s.mod}</div>
              </div>
              <span style={{ fontWeight:900, color:s.avg>=90?C.green:s.avg>=70?C.orange:C.red }}>{s.avg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function PageProgress() {
  const totalL=COURSES.reduce((a,c)=>a+c.lessons,0), doneL=COURSES.reduce((a,c)=>a+c.done,0)
  return (
    <div className="fu">
      <div className="ph"><div className="pt">Progreso de Sebastián</div><div className="ps">Seguimiento académico detallado</div></div>
      <div className="card cp" style={{ marginBottom:18, background:`linear-gradient(135deg,${C.purple},${C.navy})`, border:'none' }}>
        <div style={{ display:'flex', alignItems:'center', gap:20, flexWrap:'wrap' }}>
          <div>
            <div style={{ fontSize:'3rem', fontWeight:900, color:'#fff', lineHeight:1 }}>{pct(doneL,totalL)}%</div>
            <div style={{ fontSize:'.9rem', color:'rgba(255,255,255,.7)', marginTop:4 }}>Progreso general</div>
          </div>
          <div style={{ flex:1, minWidth:150 }}>
            <PBar val={pct(doneL,totalL)} color="rgba(255,255,255,.8)" h={9} />
            <div style={{ fontSize:'.76rem', color:'rgba(255,255,255,.6)', marginTop:6 }}>{doneL}/{totalL} lecciones</div>
          </div>
        </div>
      </div>
      <div className="g2">
        {COURSES.map(c=>{
          const p=pct(c.done,c.lessons)
          return (
            <div key={c.id} className="card cp">
              <div style={{ display:'flex', alignItems:'center', gap:11, marginBottom:12 }}>
                <div style={{ width:40, height:40, borderRadius:11, background:c.color+'18',
                  display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.2rem', flexShrink:0 }}>{c.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:'.9rem' }}>{c.title}</div>
                  <div style={{ fontSize:'.72rem', color:C.muted }}>{c.lessons} lecciones</div>
                </div>
                <span style={{ fontWeight:900, fontSize:'1.15rem', color:c.color }}>{p}%</span>
              </div>
              <PBar val={p} color={c.color} h={7} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

function PageGrades() {
  const GD = { c1:{p1:92,p2:88,final:95,avg:91}, c2:{p1:100,p2:95,final:97,avg:97}, c3:{p1:82,p2:88,final:85,avg:85}, c4:{p1:86,p2:90,final:89,avg:88} }
  return (
    <div className="fu">
      <div className="ph"><div className="pt">Calificaciones</div><div className="ps">Notas de Sebastián · Año 2026–2027</div></div>
      {COURSES.map(c=>{
        const g=GD[c.id]
        return (
          <div key={c.id} className="card" style={{ marginBottom:14, overflow:'hidden' }}>
            <div style={{ height:4, background:c.color }} />
            <div style={{ padding:'14px 18px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:14 }}>
                <div style={{ width:38, height:38, borderRadius:11, background:c.color+'18',
                  display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem' }}>{c.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:'.9rem' }}>{c.title}</div>
                  <div style={{ fontSize:'.74rem', color:C.muted }}>{c.teacher}</div>
                </div>
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontWeight:900, fontSize:'1.5rem', lineHeight:1,
                    color:g.avg>=90?C.green:g.avg>=70?C.orange:C.red }}>{g.avg}</div>
                  <div style={{ fontSize:'.68rem', color:C.muted }}>promedio</div>
                </div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 }}>
                {[['Parcial 1',g.p1],['Parcial 2',g.p2],['Final',g.final]].map(([label,val])=>(
                  <div key={label} style={{ background:C.bg, borderRadius:10, padding:'10px 12px', textAlign:'center' }}>
                    <div style={{ fontWeight:900, fontSize:'1.05rem',
                      color:val>=90?C.green:val>=70?C.orange:C.red }}>{val}</div>
                    <div style={{ fontSize:'.7rem', color:C.muted, marginTop:2 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function ComingSoon({ title }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center',
      justifyContent:'center', minHeight:'60vh', gap:16, color:C.muted, textAlign:'center', padding:24 }}>
      <div style={{ fontSize:'3rem' }}>🚧</div>
      <h2 style={{ fontWeight:900, fontSize:'1.3rem', color:C.dark }}>{title}</h2>
      <p style={{ fontSize:'.9rem', maxWidth:300 }}>Módulo en construcción. Próximamente disponible.</p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   ROUTER INTERNO
═══════════════════════════════════════════════════════════ */
function PageContent({ user, page, go }) {
  if (page === 'dashboard') {
    if (user.role==='admin')   return <AdminDash   go={go} />
    if (user.role==='teacher') return <TeacherDash go={go} />
    if (user.role==='student') return <StudentDash go={go} />
    if (user.role==='parent')  return <ParentDash  go={go} />
  }
  if (page==='courses')   return <PageCourses />
  if (page==='tasks')     return <PageTasks />
  if (page==='messages')  return <PageMessages />
  if (page==='calendar')  return <PageCalendar />
  if (page==='documents') return <PageDocuments />
  if (page==='users')     return <PageUsers />
  if (page==='reports')   return <PageReports />
  if (page==='progress')  return <PageProgress />
  if (page==='grades')    return <PageGrades />
  return <ComingSoon title={PAGE_TITLE[page] ?? page} />
}

/* ═══════════════════════════════════════════════════════════
   ROOT
═══════════════════════════════════════════════════════════ */
export default function App() {
  const [user, setUser] = useState(null)
  const [page, setPage] = useState('dashboard')

  // Inyectar CSS global una sola vez
  useEffect(() => {
    const id = 'idea-campus-styles'
    if (!document.getElementById(id)) {
      const style = document.createElement('style')
      style.id = id
      style.textContent = GLOBAL_CSS
      document.head.appendChild(style)
    }
  }, [])

  function go(p) {
    setPage(p)
    const el = document.getElementById('main-content')
    if (el) el.scrollTop = 0
  }

  if (!user) return <Login onLogin={u => { setUser(u); setPage('dashboard') }} />

  return (
    <AppShell user={user} page={page} go={go} onLogout={() => { setUser(null); setPage('dashboard') }}>
      <PageContent user={user} page={page} go={go} />
    </AppShell>
  )
}
