"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Task = { id: number; title: string; project: string; due: string; priority: "عالية" | "متوسطة" | "منخفضة"; done: boolean };
type Client = { id: number; name: string; company: string; value: number; status: "نشط" | "متابعة" };

const seedTasks: Task[] = [
  { id: 1, title: "مراجعة التصاميم النهائية", project: "حملة Comfort Line", due: "اليوم، 14:00", priority: "عالية", done: false },
  { id: 2, title: "إرسال عرض السعر", project: "متجر نور", due: "اليوم، 16:30", priority: "متوسطة", done: false },
  { id: 3, title: "تحديث خطة المحتوى", project: "ProDigital.DZ", due: "غدًا، 10:00", priority: "منخفضة", done: false },
  { id: 4, title: "تسليم النسخة الأولى", project: "موقع Technologia DZ", due: "28 يوليو", priority: "عالية", done: true },
];
const seedClients: Client[] = [
  { id: 1, name: "ياسين", company: "Comfort Line", value: 23120, status: "نشط" },
  { id: 2, name: "علي", company: "MCALI", value: 6000, status: "متابعة" },
  { id: 3, name: "عبد القادر", company: "مشروع مستقل", value: 14500, status: "نشط" },
];
const nav = [["⌂","نظرة عامة"],["✓","المهام"],["▦","المشاريع"],["♙","العملاء"],["▤","الفواتير"],["□","المستندات"],["◫","التقويم"],["◒","المالية"]];
const money = (n: number) => new Intl.NumberFormat("ar-DZ").format(n) + " دج";

export default function NidamDashboard() {
  const [active, setActive] = useState("نظرة عامة");
  const [tasks, setTasks] = useState<Task[]>(seedTasks);
  const [clients, setClients] = useState<Client[]>(seedClients);
  const [modal, setModal] = useState<"task" | "client" | null>(null);
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);
  const [toast, setToast] = useState("");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const t = localStorage.getItem("nidam_tasks"), c = localStorage.getItem("nidam_clients");
    if (t) setTasks(JSON.parse(t)); if (c) setClients(JSON.parse(c));
  }, []);
  useEffect(() => {
    localStorage.setItem("nidam_tasks", JSON.stringify(tasks));
    localStorage.setItem("nidam_clients", JSON.stringify(clients));
  }, [tasks, clients]);

  const filtered = useMemo(() => tasks.filter(t => `${t.title} ${t.project}`.includes(search)), [tasks, search]);
  const notify = (m: string) => { setToast(m); window.setTimeout(() => setToast(""), 2200); };
  const addTask = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const d = new FormData(e.currentTarget);
    setTasks(v => [{ id: Date.now(), title: String(d.get("title")), project: String(d.get("project")), due: String(d.get("due") || "هذا الأسبوع"), priority: String(d.get("priority")) as Task["priority"], done: false }, ...v]);
    setModal(null); notify("تمت إضافة المهمة بنجاح");
  };
  const addClient = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const d = new FormData(e.currentTarget);
    setClients(v => [{ id: Date.now(), name: String(d.get("name")), company: String(d.get("company")), value: Number(d.get("value") || 0), status: "نشط" }, ...v]);
    setModal(null); notify("تمت إضافة العميل بنجاح");
  };
  const done = tasks.filter(t => t.done).length;
  const revenue = clients.reduce((s,c) => s + c.value, 0);

  return <div className={dark ? "app dark" : "app"} dir="rtl">
    <aside className={menu ? "sidebar open" : "sidebar"}>
      <div className="brand"><span className="brand-mark">N</span><div><strong>NIDAM</strong><small>by ProDigital.DZ</small></div></div>
      <nav><p className="nav-label">مساحة العمل</p>{nav.map(([icon,label]) =>
        <button key={label} className={active === label ? "nav-item active" : "nav-item"} onClick={() => {setActive(label);setMenu(false)}}><span>{icon}</span>{label}{label==="المهام"&&<b>{tasks.length-done}</b>}</button>
      )}</nav>
      <div className="upgrade"><span>✦</span><strong>نظّم أكثر، أنجز أسرع</strong><p>كل أدوات عملك في مساحة واحدة</p><button onClick={()=>notify("جميع الخصائص التجريبية مفعلة")}>اكتشف المميزات</button></div>
      <div className="profile"><div className="avatar">ط</div><div><strong>طارق إبراهيمي</strong><small>المدير</small></div><button>•••</button></div>
    </aside>

    <main className="workspace">
      <header>
        <button className="menu-btn" onClick={()=>setMenu(!menu)}>☰</button>
        <div className="search"><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="ابحث عن مهمة أو مشروع..."/><kbd>Ctrl K</kbd></div>
        <div className="header-actions"><button onClick={()=>setDark(!dark)}>{dark?"☀":"◐"}</button><button className="notification" onClick={()=>notify("ليس لديك إشعارات جديدة")}>♢<i/></button><button className="primary" onClick={()=>setModal("task")}><span>＋</span> إضافة جديدة</button></div>
      </header>
      <div className="content">
        <section className="welcome"><div><p>السبت، 25 يوليو 2026</p><h1>مرحبًا طارق، لننظّم يومك 👋</h1><span>لديك {tasks.length-done} مهام قيد الإنجاز، ابدأ بالأهم منها</span></div><button className="ghost" onClick={()=>setModal("client")}>＋ عميل جديد</button></section>
        <section className="stats">
          <article><div className="stat-icon blue">✓</div><div><span>المهام المكتملة</span><strong>{done}</strong><small className="up">↑ أداء متقدم</small></div><div className="bars"><i/><i/><i/><i/><i/></div></article>
          <article><div className="stat-icon orange">▦</div><div><span>المشاريع النشطة</span><strong>8</strong><small>3 تقترب من التسليم</small></div><div className="donut"><b>68%</b></div></article>
          <article><div className="stat-icon green">↗</div><div><span>إيرادات هذا الشهر</span><strong>{money(revenue)}</strong><small className="up">↑ 12.4% عن الشهر الماضي</small></div><div className="spark">⌁</div></article>
          <article><div className="stat-icon purple">♙</div><div><span>العملاء</span><strong>{clients.length}</strong><small>{clients.filter(c=>c.status==="نشط").length} عملاء نشطون</small></div><div className="faces"><i>ي</i><i>ع</i><i>ن</i></div></article>
        </section>
        <section className="dashboard-grid">
          <article className="panel tasks-panel">
            <div className="panel-title"><div><h2>مهام اليوم</h2><p>رتّب أولوياتك وأكمل أعمالك</p></div><button>عرض الكل ←</button></div>
            <div className="task-list">{filtered.slice(0,5).map(task=><div className={task.done?"task done":"task"} key={task.id}>
              <button className="check" onClick={()=>setTasks(v=>v.map(t=>t.id===task.id?{...t,done:!t.done}:t))}>{task.done?"✓":""}</button>
              <div className="task-text"><strong>{task.title}</strong><span>{task.project}</span></div><span className={`priority ${task.priority}`}>{task.priority}</span><time>{task.due}</time>
              <button className="more" onClick={()=>{setTasks(v=>v.filter(t=>t.id!==task.id));notify("تم حذف المهمة")}}>×</button>
            </div>)}{!filtered.length&&<div className="empty">لا توجد نتائج مطابقة</div>}</div>
            <button className="add-row" onClick={()=>setModal("task")}>＋ إضافة مهمة جديدة</button>
          </article>
          <article className="panel activity-panel">
            <div className="panel-title"><div><h2>النشاط الأخير</h2><p>آخر التحديثات في مساحة العمل</p></div><button>•••</button></div>
            <div className="timeline"><Activity icon="✓" color="blue-dot" title="تم إكمال مهمة" text="مراجعة التصاميم الأولية" time="منذ 12 دقيقة"/><Activity icon="▤" color="orange-dot" title="فاتورة جديدة" text="#INV-2026-041 بقيمة 14,500 دج" time="منذ 45 دقيقة"/><Activity icon="♙" color="purple-dot" title="انضم عميل جديد" text="متجر نور إلى قائمة العملاء" time="منذ ساعتين"/><Activity icon="↗" color="green-dot" title="تم استلام دفعة" text="6,000 دج عبر بريدي موب" time="منذ 3 ساعات"/></div>
          </article>
          <article className="panel projects-panel">
            <div className="panel-title"><div><h2>المشاريع الجارية</h2><p>تقدّم مشاريعك في لمحة واحدة</p></div><button>عرض المشاريع ←</button></div>
            <div className="projects">{[["حملة Comfort Line","التسويق الرقمي",82,"#ff8a3d"],["موقع Technologia DZ","تطوير الويب",64,"#2f75ff"],["هوية متجر نور","تصميم الهوية",45,"#8c5ce5"]].map(([name,type,progress,color])=>
              <div className="project-card" key={String(name)}><div className="project-head"><i style={{background:String(color)}}>{String(name).charAt(0)}</i><div><strong>{name}</strong><span>{type}</span></div><button>•••</button></div><div className="progress-label"><span>التقدم</span><b>{progress}%</b></div><div className="progress"><i style={{width:`${progress}%`,background:String(color)}}/></div><footer><span>♙ 4 أعضاء</span><span>◫ 30 يوليو</span></footer></div>
            )}</div>
          </article>
        </section>
      </div>
    </main>

    {modal&&<div className="modal-backdrop" onMouseDown={()=>setModal(null)}><div className="modal" onMouseDown={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setModal(null)}>×</button>
      {modal==="task"?<form onSubmit={addTask}><span className="form-icon">✓</span><h2>إضافة مهمة جديدة</h2><p>دوّن ما تريد إنجازه وحدد أولويته</p><label>عنوان المهمة<input required name="title" placeholder="مثال: تجهيز عرض العميل"/></label><label>المشروع<input required name="project" placeholder="اسم المشروع"/></label><div className="form-row"><label>موعد التسليم<input name="due" placeholder="غدًا، 10:00"/></label><label>الأولوية<select name="priority"><option>متوسطة</option><option>عالية</option><option>منخفضة</option></select></label></div><button className="submit">إضافة المهمة</button></form>
      :<form onSubmit={addClient}><span className="form-icon orange">♙</span><h2>إضافة عميل جديد</h2><p>أضف بيانات العميل إلى مساحة عملك</p><label>اسم العميل<input required name="name" placeholder="الاسم الكامل"/></label><label>المؤسسة<input required name="company" placeholder="اسم الشركة أو المشروع"/></label><label>قيمة التعامل<input type="number" name="value" placeholder="0 دج"/></label><button className="submit orange-button">إضافة العميل</button></form>}
    </div></div>}
    {toast&&<div className="toast">✓ {toast}</div>}{menu&&<button className="mobile-overlay" onClick={()=>setMenu(false)}/>}
  </div>;
}

function Activity({icon,color,title,text,time}:{icon:string;color:string;title:string;text:string;time:string}) {
  return <div><i className={color}>{icon}</i><p><b>{title}</b><span>{text}</span><small>{time}</small></p></div>;
}
