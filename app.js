{
// ---------- Text in Spanish. English lives in index.html. ----------
const es = {
  skip:"Ir a los proyectos", navWork:"Proyectos", navExp:"Experiencia", navMe:"Sobre mí", mT1:"Cuatro registros de Marcelo. ¿Es la misma persona?", mP1:"Después de unificar a miles de clientes, me tocaba a mí.", navContact:"Contacto",
  h1:"Primero lo pruebo. Después te lo explico en simple.",
  lead:"Aprendo haciendo, y lo que más disfruto es que otra persona también lo entienda. Así he trabajado con Salesforce en empresas de energía, minería y banca en Chile. Pruébalo tú: cuatro de mis proyectos, convertidos en juegos.",
  cta:"Ver mi CV (PDF)", cvL:"CV (PDF)",
  t1:"¿Quién es quién?", t2:"¿Hablas chileno?", t3:"¿Construir o comprar?", t4:"¿A quién llamo?",
  qzT:"Escribe un cliente chileno. ¿Qué dijo?", qzP:"Les di estas frases a modelos de IA. Veamos si te va mejor.",
  byT:"Una distribuidora quiere una tienda online. ¿La construyes?", byP:"En cada pedido, decide: usar lo que Salesforce ya trae o escribir código.",
  clT:"Un cliente deja de moverse. ¿Cuándo lo llamas?", clP:"Mueve la regla y mira quién entra a la lista.", clB:"Saldo desde", clD:"Días sin movimiento",
  ce1:"AI Associate (2024, ya retirada por Salesforce)", ce2:"Inglés intermedio, Voxy (2026)",
  e2f:"Clientes de energía y minería. Entré por Marketing Cloud y crecí a Sales y Service Cloud.",
  e2d:"Participé en la salida a producción de una migración de Marketing Cloud: automatizaciones, journeys y monitoreo.",
  e2e:"Trabajé en cotización (CPQ) y flujos de aprobación, y estandaricé nombres de contratos en cuatro países.",
  demoT:"Cuatro registros de un banco. ¿Cuántos clientes son?",
  demoP:"Elige la regla que decide qué registros son la misma persona.",
  rNone:"Sin regla", rEmail:"Mismo email", rRut:"Mismo RUT",
  c1T:"Cliente 360 para un banco, con un agente que dice a quién llamar",
  c1P:"Los clientes de un banco están repartidos entre el CRM y el core bancario, con el RUT escrito de formas distintas. Los unifiqué en Data 360, calculé saldo e inactividad, y armé un agente de Agentforce que le entrega al ejecutivo una lista de llamadas y un guion.",
  c1V:"Demo de 65 segundos, sin sonido. El agente responde en español, con subtítulos en inglés.",
  f1:"registros de origen que resultaron ser 6.358 clientes",
  f2:"cuentas sumadas, con resultado idéntico al peso contra un cálculo aparte en Python",
  f3:"decisiones de diseño documentadas, con lo que descarté",
  dT:"Decisiones que le dieron forma", dA:"Qué elegí", dB:"Qué descarté", dC:"Por qué",
  d1a:"Unificar clientes solo por RUT", d1b:"Unificar por email", d1c:"En banca, unir a dos personas distintas es peor que dejar a una duplicada.",
  d2a:"Seguridad en la capa de datos", d2b:"Seguridad en el prompt del agente", d2c:"Las acciones del agente filtran por el usuario que pregunta. Lo probé intentando saltármelo como un ejecutivo real, sin permisos de administrador.",
  d3a:"Archivo diario con Full Refresh", d3b:"Upsert", d3c:"Con Upsert, un cliente que se va del banco seguiría en los datos para siempre.",
  d4a:"Una alerta que puede fallar", d4b:"Flow sin fault path", d4c:"Con volumen, una alerta fallida revirtió el saldo de 43 clientes. Ahora el saldo se guarda igual.",
  archC:"Arquitectura de la solución. Selecciónala para verla en tamaño completo.",
  c1L:"Abrir el repositorio", c1N:"Proyecto personal con datos ficticios, construido y probado en una org Developer Edition.",
  c2T:"DistribuYa: construí el portal y después recomendé no usarlo", c2L:"Abrir el repositorio",
  c2A:"DistribuYa es una distribuidora mayorista ficticia que uso para practicar arquitectura. Construí su portal de pedidos con LWC y Apex, y funcionaba.",
  c2B:"Después lo comparé con B2B Commerce, requisito por requisito. El producto estándar cubría todo menos la aprobación de crédito por tramos, y reutilizaba mis productos, lista de precios y cuentas sin rehacer nada.",
  c2C:"La decisión fue adoptar la tienda estándar y dejar a medida solo la aprobación de crédito, que tiene 22 pruebas Apex detrás.",
  c2D:"También probé tres integraciones con el ERP sin código a medida: salida de pedidos aprobados, entrada de stock por REST y carga masiva de stock. El razonamiento está en 10 registros de decisiones de arquitectura.",
  aT:"Proyectos de IA con datos chilenos",
  aP:"Los hice dirigiendo a Claude Code. Yo definí la pregunta, los datos y los límites, y revisé los resultados. El código lo escribió el modelo.",
  a1t:"¿Qué compra el Estado de Chile en IA?", a1:"Busqué por nombre en 1.763.558 órdenes de compra de 2026 y confirmé 1.019 sobre CRM, chatbots e IA. Las de IA pasaron de 138 en el primer semestre a 446 en el segundo.",
  a2t:"¿Entiende la IA a un chileno por WhatsApp?", a2:"219 mensajes de prueba con modismos, fechas y plata. En un conjunto chico que respondí antes de la prueba, tres modelos de Claude acertaron 10, 12 y 14 de 18.",
  a3t:"¿Qué pide de verdad una licitación?", a3:"5 licitaciones resumidas en simple, con una cita detrás de cada dato. Un programa comprobó las 565 citas contra el texto original.",
  nT:"Qué cambiaría en producción",
  n1:"Validar el dígito verificador del RUT. Hoy solo se revisa el largo.",
  n2:"Guardar la configuración como metadata y desplegarla con un pipeline.",
  n3:"Reemplazar el archivo simulado por la integración real con el core.",
  n4:"Revisar con el equipo de seguridad el permiso amplio sobre Contact que exige Copy Field.",
  wT:"Cómo pienso, por escrito",
  w1t:"39 decisiones detrás del Cliente 360", w1:"Cada una con las opciones que descarté y lo que probé.",
  w2t:"Construir o comprar: el portal B2B", w2:"B2B Commerce contra LWC a medida, requisito por requisito. En inglés.",
  w3t:"Registros de decisiones de arquitectura", w3:"Precios, aprobación de crédito, stock, seguridad y eventos de integración. En inglés.",
  w4t:"Lecciones aprendidas", w4:"Lo que salió mal al construir DistribuYa y lo que saqué de ahí. En inglés.",
  mT:"Proyectos más chicos",
  eT:"Experiencia", e1w:"Octubre 2025 a hoy", 
  e1a:"Lideré a 3 desarrolladores para llevar a Salesforce los procesos de tesorería de un importante banco chileno, del diseño al MVP.",
  e1b:"Lideré la etapa final y la salida a producción de un portal en Experience Cloud donde las empresas de transporte de valores cargan y cuadran sus movimientos con el banco por API.",
  e1d:"Trabajo en dos proyectos hipotecarios, renegociación y simulación de crédito, que incluyen una prueba de concepto de verificación y consentimiento de clientes.",
  e1e:"Estoy a cargo del lado Salesforce de una herramienta que automatiza las pruebas de QA con IA.",
  e1c:"Hice un diagnóstico de la org Salesforce de un cliente y presenté 6 pruebas de concepto de mejora.",
  e2w:"Marzo 2023 a septiembre 2025", 
  e2a:"Reemplacé Process Builders heredados por más de 15 Flows, con cerca de 25% menos esfuerzo de mantenimiento.",
  e2b:"Desarrollé un LWC para que usuarios de comunidad carguen, versionen y eliminen archivos de casos.",
  e2c:"Segmenté a más de 50.000 suscriptores con SQL y optimicé más de 100 reportes y 20 dashboards.",
  e3t:"Desarrollador web, freelance y Samsung", e3w:"2019 a 2023", e3:"Más de 40 proyectos web y de marketing digital para pymes, con WordPress, Shopify y las pasarelas de pago Webpay y Flow.",
  qT:"Certificaciones", qL:"Revísalas en mi perfil de Trailblazer", qN:"Ahora preparo AIforce Foundations, camino a Application Architect.",
  kT:"¿Tienes un proyecto o un cargo Salesforce en mente? Escríbeme.", kN:"Marcelo Gaete, Chile."
};
const en = {};
const nodes = [...document.querySelectorAll('[data-t]')];
for (const n of nodes) en[n.dataset.t] = n.textContent;

// ---------- Smaller projects: add or remove rows here. ----------
const GH = 'https://github.com/Marcelo-Gaetem-1/';
const projects = [
  ['Case Health Card', 'Case-Health-Card-Risk-Insights-for-Salesforce-Cases-LWC-Apex-', 'LWC that scores the risk of a Case from its age, priority and owner changes, and saves it on the record.', 'LWC que calcula el riesgo de un Case según antigüedad, prioridad y cambios de dueño, y lo guarda en el registro.'],
  ['AI Case Summarizer', 'salesforce-ai-case-summarizer', 'Flow, Apex and LWC that show a summary, the tone and a next step on a Case. Runs on mock answers and is ready to connect to a model.', 'Flow, Apex y LWC que muestran resumen, tono y siguiente paso en un Case. Funciona con respuestas simuladas y queda listo para conectar un modelo.'],
  ['Cert Tracker', 'sf-cert-journey-app', 'App built while studying for Platform App Builder, one exam domain per feature.', 'App construida mientras estudio Platform App Builder, con una función por dominio del examen.'],
  ['Case escalation', 'case-escalation-flow', 'Flow and Apex that escalate a Case, notify the team and create the follow-up task.', 'Flow y Apex que escalan un Case, avisan al equipo y crean la tarea de seguimiento.'],
  ['72-hour case follow-up', 'sf-auto-case-followup-flow', 'Flow design that emails the customer when a Case has been open for 72 hours and keeps a log of each follow-up.', 'Diseño de Flow que escribe al cliente cuando un Case lleva 72 horas abierto y deja registro de cada seguimiento.'],
  ['Duplicate contract checker', 'duplicate-contract-checker-flow', 'Screen Flow and invocable Apex that find contracts repeated for the same account and type.', 'Screen Flow y Apex invocable que encuentran contratos repetidos para la misma cuenta y tipo.'],
  ['Email table for Cases', 'email-datatable-component', 'LWC to read the emails sent from a Case, with a limited view for external users.', 'LWC para leer los correos enviados desde un Case, con vista limitada para usuarios externos.']
];

// ---------- Matching demo. Fictitious records. ----------
const recs = [
  {id:1, src:'CRM',  name:'Ana Rojas',    rut:'12.345.678-5', email:'ana.rojas@example.com'},
  {id:2, src:'Core', name:'Ana Rojas M.', rut:'12345678-5',   email:'arojas@example.com'},
  {id:3, src:'CRM',  name:'Anita Rojas',  rut:'123456785',    email:'anita.r@example.com'},
  {id:4, src:'Core', name:'Luis Rojas',   rut:'9.876.543-3',  email:'ana.rojas@example.com'}
];
const cleanRut = r => r.replace(/[^0-9kK]/g, '').toUpperCase();
const keyOf = {none:r => r.id, email:r => r.email, rut:r => cleanRut(r.rut)};
const say = {
  en:{
    none:'Four records, so the bank sees four customers. Ana appears three times.',
    email:'Ana and Luis share a family email, so they became one customer. Now he could see her balance, and Ana is still duplicated.',
    rut:'Two customers, which is correct. Removing dots and dashes was enough to match Ana, and Luis stays separate. This is the rule I used.',
    ok:'One customer: Ana Rojas', bad:'Two people merged by mistake'
  },
  es:{
    none:'Cuatro registros, así que el banco ve cuatro clientes. Ana aparece tres veces.',
    email:'Ana y Luis comparten un email familiar y quedaron como un solo cliente. Ahora él podría ver el saldo de ella, y Ana sigue duplicada.',
    rut:'Dos clientes, que es lo correcto. Bastó con quitar puntos y guion para unir a Ana, y Luis queda aparte. Esta es la regla que usé.',
    ok:'Un cliente: Ana Rojas', bad:'Dos personas unidas por error'
  }
};
let lang = 'en', rule = 'none';
const box = document.getElementById('records');
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

function drawRecords() {
  const before = {};
  box.querySelectorAll('.rec').forEach(e => before[e.dataset.id] = e.getBoundingClientRect().top);
  const groups = new Map();
  for (const r of recs) { const k = keyOf[rule](r); groups.set(k, [...(groups.get(k) || []), r]); }
  box.replaceChildren();
  for (const g of groups.values()) {
    const merged = g.length > 1, ok = new Set(g.map(r => cleanRut(r.rut))).size === 1;
    const wrap = el('div', 'group' + (merged ? (ok ? ' ok' : ' bad') : ''));
    if (merged) wrap.append(el('strong', '', ok ? say[lang].ok : say[lang].bad));
    for (const r of g) {
      const row = el('div', 'rec' + (r.src === 'Core' ? ' core' : ''));
      row.dataset.id = r.id;
      const who = el('span', '', r.name);
      who.append(el('small', merged && rule === 'email' ? 'hit' : '', r.email));
      row.append(el('i', '', r.src), who, el('b', merged && rule === 'rut' ? 'hit' : '', rule === 'rut' ? cleanRut(r.rut) : r.rut));
      wrap.append(row);
    }
    box.append(wrap);
  }
  document.getElementById('verdict').textContent = say[lang][rule];
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  box.querySelectorAll('.rec').forEach(e => {
    const d = before[e.dataset.id] - e.getBoundingClientRect().top;
    if (d) e.animate([{transform:`translateY(${d}px)`}, {transform:'none'}], {duration:380, easing:'cubic-bezier(.2,.8,.2,1)'});
  });
}
document.querySelectorAll('[data-rule]').forEach(b => b.addEventListener('click', () => {
  rule = b.dataset.rule;
  document.querySelectorAll('[data-rule]').forEach(x => x.setAttribute('aria-pressed', x === b));
  drawRecords();
}));

// ---------- Tabs. Each game has the colour of its project. ----------
const from = {
  bank:{l:'#work', en:['From my project','Customer 360 for a bank'], es:['Es de mi proyecto','Cliente 360 para un banco']},
  chile:{l:'#ai', en:['From my','AI projects with Chilean data'], es:['Es de mis','proyectos de IA con datos chilenos']},
  buy:{l:'#distribuya', en:['From my project','DistribuYa'], es:['Es de mi proyecto','DistribuYa']},
  call:{l:'#work', en:['From my project','Customer 360 for a bank'], es:['Es de mi proyecto','Cliente 360 para un banco']}
};
let game = 'bank';
function setGame(g) {
  game = g;
  document.body.dataset.game = g;
  document.querySelectorAll('[data-game]').forEach(b => { if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', b.dataset.game === g); });
  document.querySelectorAll('.game').forEach(d => d.hidden = d.id !== 'g-' + g);
  const [a, b] = from[g][lang];
  document.getElementById('fromT').textContent = a;
  const link = document.getElementById('fromL');
  link.textContent = b; link.href = from[g].l;
}
document.querySelectorAll('button[data-game]').forEach(b => b.addEventListener('click', () => setGame(b.dataset.game)));

// ---------- Two quizzes. ok = index of the right option. ----------
const quizzes = {
  chile:[
    {q:'«filo, déjalo así nomás»', ok:1,
     es:{o:['Sí, dale','No, olvídalo'], w:'Es un no. Uno de los modelos lo leyó como un sí.'},
     en:{o:['Yes, go ahead','No, forget it'], w:'It is a no. One of the models read it as a yes.'}},
    {q:'«no si voy»', ok:0,
     es:{o:['Sí va','No va','No sabe si va'], w:'Sí va. Dos de los tres modelos no lo tomaron como confirmación.'},
     en:{o:['Coming','Not coming','Not sure yet'], w:'They are coming. Two of the three models missed the confirmation.'}},
    {q:'«una gamba»', ok:2, ctx:{es:'Vendiendo un auto', en:'While selling a car'},
     es:{o:['$100','$1.000','$100.000'], w:'En un auto son $100.000. Solo uno de los tres modelos anotó el monto.'},
     en:{o:['100 pesos','1,000 pesos','100,000 pesos'], w:'For a car, it is 100,000 pesos. Only one of the three models wrote the amount down.'}},
    {q:'«después de once»', ok:1, ctx:{es:'Pidiendo hora en la barbería', en:'Booking a haircut'},
     es:{o:['Después de las 11:00','Después de tomar once'], w:'Sin «las», lo más probable es después de tomar once. Dos modelos anotaron las 11:00 sin preguntar.'},
     en:{o:['After 11:00','After afternoon tea'], w:'“Once” is also the Chilean afternoon tea. Two models booked 11:00 without asking.'}}
  ],
  buy:[
    {q:{es:'Cada cliente ve su propio precio', en:'Each customer sees their own price'}, ok:0,
     es:{w:'Ya viene en B2B Commerce. Yo lo había programado en Apex y sobraba.'}, en:{w:'B2B Commerce already does it. I had written it in Apex, and it was not needed.'}},
    {q:{es:'Repetir el pedido de la semana pasada', en:'Repeat last week\'s order'}, ok:0,
     es:{w:'Ya viene listo, junto con el historial de pedidos.'}, en:{w:'It comes ready, along with the order history.'}},
    {q:{es:'Si el pedido supera el crédito, decide quién aprueba según cuánto se pasa', en:'If an order exceeds the credit limit, choose the approver by how far over it is'}, ok:1,
     es:{w:'Esto sí es propio del negocio. Fue lo único que dejé a medida.'}, en:{w:'This one is specific to the business. It is the only part I kept custom.'}},
    {q:{es:'Un cliente con varias sucursales', en:'One customer with several branches'}, ok:0,
     es:{w:'Ya viene. Menos código que mantener.'}, en:{w:'Already there. Less code to maintain.'}}
  ]
};
const ui = {
  es:{next:'Siguiente', end:'Ver resultado', again:'Jugar de nuevo', yes:'¡Bien!', no:'No era esa.', buy:['Usar lo estándar','Escribir código'], of:'de',
    chile:['Tranquilo, a la IA también le costó.','Nada mal. Ya puedes pedir hora en la barbería.','Hablas chileno.'],
    buy3:['Cuidado, vas a mantener mucho código.','Buen criterio, con una que se escapó.','Piensas como arquitecto.']},
  en:{next:'Next', end:'See my score', again:'Play again', yes:'Right!', no:'Not that one.', buy:['Use the standard','Write code'], of:'of',
    chile:['Don\'t worry, AI struggled too.','Not bad. You can book a haircut in Chile.','You speak Chilean.'],
    buy3:['Careful, that is a lot of code to maintain.','Good judgment, one slipped by.','You think like an architect.']}
};
const state = {chile:{i:0, s:0, pick:null}, buy:{i:0, s:0, pick:null}};
function drawQuiz(id, focus) {
  const host = document.querySelector(`[data-quiz=${id}]`), st = state[id], list = quizzes[id], t = ui[lang];
  host.replaceChildren();
  if (st.i >= list.length) {
    host.append(el('p', 'score', `${st.s} ${t.of} ${list.length}`), el('p', 'why', (id === 'chile' ? t.chile : t.buy3)[st.s === list.length ? 2 : st.s >= list.length - 1 ? 1 : 0]));
    const b = el('button', 'go', t.again); b.type = 'button';
    b.onclick = () => { state[id] = {i:0, s:0, pick:null}; drawQuiz(id, true); };
    host.append(b); if (focus) b.focus();
    return;
  }
  const c = list[st.i], l = c[lang];
  if (c.ctx) host.append(el('p', 'ctx', c.ctx[lang]));
  host.append(el('p', id === 'chile' ? 'bubble' : 'ask', typeof c.q === 'string' ? c.q : c.q[lang]));
  const opts = el('div', 'opts');
  (l.o || t.buy).forEach((o, k) => {
    const b = el('button', '', o); b.type = 'button';
    if (st.pick !== null) { b.disabled = true; if (k === c.ok) b.className = 'right'; else if (k === st.pick) b.className = 'wrong'; }
    b.onclick = () => { st.pick = k; if (k === c.ok) st.s++; drawQuiz(id, true); };
    opts.append(b);
  });
  host.append(opts);
  const why = el('p', 'why'); why.setAttribute('aria-live', 'polite');
  if (st.pick !== null) why.textContent = (st.pick === c.ok ? t.yes : t.no) + ' ' + l.w;
  host.append(why);
  if (st.pick !== null) {
    const b = el('button', 'go', st.i === list.length - 1 ? t.end : t.next); b.type = 'button';
    b.onclick = () => { st.i++; st.pick = null; drawQuiz(id, true); };
    host.append(b); if (focus) b.focus({preventScroll:true});
  } else if (focus) opts.firstChild.focus({preventScroll:true});
}

// ---------- Call list. Fictitious customers from the project. ----------
const people = [['Javiera Muñoz',60020000,79],['Ana Rojas',45015000,105],['Valentina Reyes',27009000,6],['Fernanda Olivares',22007300,88]];
const sBal = document.getElementById('sBal'), sDay = document.getElementById('sDay');
function drawCalls() {
  const es = lang === 'es', b = +sBal.value, d = +sDay.value;
  document.getElementById('oBal').textContent = es ? `$${b} millones` : `${b} million pesos`;
  document.getElementById('oDay').textContent = d;
  let n = 0;
  document.getElementById('calls').replaceChildren(...people.map(([name, bal, days]) => {
    const on = bal >= b * 1e6 && days >= d; n += on;
    const li = el('li', on ? 'on' : '', name);
    li.append(el('small', '', es ? `$${(bal / 1e6).toFixed(0)} millones, ${days} días` : `${(bal / 1e6).toFixed(0)} million, ${days} days`), el('b', '', on ? (es ? 'Llamar' : 'Call') : (es ? 'Esperar' : 'Wait')));
    return li;
  }));
  document.getElementById('callSay').textContent = b === 20 && d === 60
    ? (es ? 'Esta es la regla que usé: $20 millones y 60 días. Valentina queda fuera porque movió su cuenta hace 6 días.' : 'This is the rule I used: 20 million and 60 days. Valentina stays out because she used her account 6 days ago.')
    : n === 4 ? (es ? 'Llamas a todos. Eso ya no es una lista, es spam.' : 'You call everyone. That is not a list, it is spam.')
    : n === 0 ? (es ? 'No llamas a nadie, y alguien se está yendo del banco.' : 'You call no one, and someone is leaving the bank.')
    : (es ? `Hoy llamas a ${n}. El banco puede cambiar la regla sin recalcular los datos.` : `You call ${n} today. The bank can change the rule without recalculating the data.`);
}
sBal.addEventListener('input', drawCalls); sDay.addEventListener('input', drawCalls);

// ---------- About me, told as records to unify. ----------
const me = {
  es:{go:'Unificar', back:'Separar', say:'Sí. Un solo Marcelo, sin duplicados.', head:'Un perfil: Marcelo Gaete', r:[
    ['Trabajo','El que pone a prueba','Prueba las cosas antes de prometerlas, con pocos datos y con miles. Si algo tiene un límite, prefiere encontrarlo él y no el cliente.'],
    ['Equipo','El que explica','Le armó a su equipo un ciclo de sesiones cortas sobre IA, Flows y buen código. Prefiere que cada uno crezca a que dependan de él.'],
    ['Estudio','El que practica primero','Arma algo, ve cómo se comporta y después lee la teoría. Así nació casi todo lo que hay en esta página.'],
    ['Después de la pega','El de las zapatillas','Zapatillas, perfumes y Maná. En 2026 viajó solo fuera de Chile por primera vez, a Florianópolis, y volvió decidido a aprender portugués.']]},
  en:{go:'Unify', back:'Split', say:'Yes. One Marcelo, no duplicates.', head:'One profile: Marcelo Gaete', r:[
    ['Work','The one who tests','He tries things before promising them, with a few records and with thousands. If something has a limit, he would rather find it before the client does.'],
    ['Team','The one who explains','He put together a cycle of short sessions for his team on AI, Flows and good code. He prefers people who grow over people who depend on him.'],
    ['Study','The one who practices first','He builds something, sees how it behaves and reads the theory afterwards. Almost everything on this page started that way.'],
    ['After work','The one with the sneakers','Sneakers, perfumes and Maná. In 2026 he took his first solo trip abroad, to Florianópolis, and came back determined to learn Portuguese.']]}
};
let whole = false;
const unifyBtn = document.getElementById('unify'), mine = document.getElementById('mine');
function drawMe() {
  const m = me[lang], tops = [...mine.querySelectorAll('.bit')].map(e => e.getBoundingClientRect().top);
  mine.className = whole ? 'one' : '';
  mine.replaceChildren(...(whole ? [el('strong', '', m.head)] : []), ...m.r.map(([src, t, p]) => {
    const d = el('div', 'bit'), b = el('div');
    b.append(el('h3', '', t), el('p', '', p));
    d.append(el('i', '', src), b);
    return d;
  }));
  unifyBtn.textContent = whole ? m.back : m.go;
  document.getElementById('unified').textContent = whole ? m.say : '';
  if (!tops.length || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  mine.querySelectorAll('.bit').forEach((e, i) => { const d = tops[i] - e.getBoundingClientRect().top; if (d) e.animate([{transform:`translateY(${d}px)`}, {transform:'none'}], {duration:420, easing:'cubic-bezier(.2,.8,.2,1)'}); });
}
unifyBtn.addEventListener('click', () => { whole = !whole; drawMe(); });

// ---------- Language ----------
const btn = document.getElementById('lang');
function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  for (const n of nodes) n.textContent = (l === 'es' ? es : en)[n.dataset.t];
  document.querySelectorAll('[data-n]').forEach(n => n.textContent = l === 'es' ? n.dataset.n.replace(/(\d)(\d{3})$/, '$1.$2') : n.dataset.n.replace(/(\d)(\d{3})$/, '$1,$2'));
  document.querySelectorAll('[data-cv]').forEach(a => a.href = `assets/CV-Marcelo-Gaete-${l.toUpperCase()}.pdf`);
  btn.textContent = l === 'es' ? 'English' : 'Español';
  btn.lang = l === 'es' ? 'en' : 'es';
  document.getElementById('more').replaceChildren(...projects.map(([name, repo, a, b]) => {
    const li = el('li'), link = el('a', '', name);
    link.href = GH + repo;
    li.append(link, el('p', '', l === 'es' ? b : a));
    return li;
  }));
  drawRecords(); setGame(game); drawQuiz('chile'); drawQuiz('buy'); drawCalls(); drawMe();
}
btn.addEventListener('click', () => {
  setLang(lang === 'es' ? 'en' : 'es');
  try { localStorage.setItem('lang', lang); } catch {}
});
let saved = null;
try { saved = localStorage.getItem('lang'); } catch {}
setLang(saved || (navigator.language.startsWith('es') ? 'es' : 'en'));
}
