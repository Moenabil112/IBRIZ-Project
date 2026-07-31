"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Lang = "en" | "ar";
type Scenario = "downside" | "reference" | "strategic";

const series = [
  { y: "2027", r: 15.9, e: -40.7, g: .2 }, { y: "2028", r: 49.2, e: -32.5, g: 3 },
  { y: "2029", r: 107.9, e: -9.3, g: 10 }, { y: "2030", r: 214.7, e: 46.1, g: 30 },
  { y: "2031", r: 431.3, e: 188.1, g: 100 },
];

const C = {
  en: {
    nav: ["Investment case", "Product", "Financial trajectory", "Bank model", "Governance"],
    kicker: "SAUDI INSTITUTIONAL GOLD INFRASTRUCTURE",
    title: "Allocated gold. Institutional control. Bank-grade digital assurance.",
    intro: "IBRIZ Financial Technology is a proposed Saudi Simplified Joint Stock Company designed to localise the infrastructure that turns allocated physical gold into verifiable, controlled and bank-integrated digital ownership records.",
    cta: "Explore the investment case", download: "Investor brief", status: "WORKING INVESTMENT CASE · 31 JULY 2026",
    thesisK: "INVESTMENT THESIS", thesisT: "Real assets at formation. Repeatable bank infrastructure at scale.",
    thesisP: "The formation combines a ring-fenced 200 kg gold contribution, project IP and qualified-investor operating capital. Expansion is designed through client-owned allocated gold, avoiding repeated consumption of the corporate reserve.",
    productK: "INSTITUTIONAL PRODUCT DEFINITION", productT: "IBRIZ Gold Unit", productLede: "From allocated physical gold to controlled institutional ownership.",
    unitName: "IBRIZ Gold Unit", unitDef: "An institutional digital ownership and control record corresponding to specifically identified, fully allocated physical gold.", unitDesigned: "Designed for", unitUses: ["Evidence management", "Ownership control", "Reserve reconciliation", "Custody verification", "Controlled institutional transfer", "Bank-embedded reporting", "Refinery-to-SKR traceability"],
    coinName: "Ibriz Coin", coinDef: "A proposed physical gold unit with the project specification.", coinSpec: [["Weight", "4.25 grams"], ["Gold", "24K"], ["Purity specification", "99.999"]], coinEvidenceLede: "Every proposed physical unit is intended to be associated with a controlled evidence record covering", coinEvidence: ["Refinery", "Assay", "Minting", "Serialisation", "Allocated reserve", "Custody evidence", "Commercial-bank SKR", "Institutional ownership registry"], coinQualifiers: "Proposed specification · intended architecture · subject to refinery assay · subject to minting controls · subject to custody confirmation · subject to definitive legal and regulatory review.",
    reserveMathK: "RESERVE AND UNIT ARITHMETIC", reserveMathT: "The 200 kg reserve is an anchor contribution, not a minted supply.", reserveMathP: "The 200 kg reserve is the ring-fenced in-kind anchor contribution. Physical minting, if approved, would be executed through controlled tranches. The number of minted units would be determined by verified fine-gold weight, production loss, assay, minting tolerances, residual metal, quality control and final custody reconciliation.", reserveMathNote: "200 kg = 200,000 grams. At 4.25 grams per proposed coin the theoretical maximum without exceeding 200 kg is 47,058 units (199,996.5 grams allocated, 3.5 grams residual). This theoretical maximum is not an approved, minted or issued quantity.",
    metrics: [["Anchor reserve", "200 kg", "24K allocated gold · Reserve Class R"], ["Formation value", "SAR 328.87m", "Negotiated pre-operating capital value"], ["Qualified investor", "55%", "SAR 180.88m committed cash"], ["Year 5 revenue", "SAR 431.3m", "Base case · 15 institutions"]],
    capitalK: "CAPITAL FORMATION", capitalT: "One Saudi vehicle. Three appraised contributions.", lock: "Five-year restriction on transfer, sale and exit",
    cap: [["ATLAS Golden Mining", "Gold in-kind contribution", "30%", "SAR 98.66m"], ["Project Developer IP-Co", "IP in-kind contribution", "15%", "SAR 49.33m"], ["Qualified Investor", "Committed operating capital", "55%", "SAR 180.88m"]],
    finK: "FINANCIAL TRAJECTORY", finT: "A bank-repeatable platform, not a retail token proposition.", revenue: "Revenue", ebitda: "EBITDA", auo: "Gold under orchestration", chartNote: "SAR million unless stated otherwise · Base case management model",
    valK: "VALUATION FRAMEWORK", valT: "A disciplined path from appraisal to strategic scale.",
    scenarios: { downside: ["Downside", "~SAR 2.0bn", "10× Year 5 EBITDA + anchor gold", "Execution protection before expansion premiums."], reference: ["Reference", "~SAR 3.5bn", "Scaled platform reference", "Recurring institutional fees and 100 tonnes under orchestration."], strategic: ["Strategic target", "SAR 4.58bn", "Five-year positioning objective", "Requires strong delivery, regulated pathways and multi-bank repeatability."] },
    disclaimer: "Strategic references only; not a fairness opinion or guarantee. Final valuation is subject to independent appraisal, due diligence and transaction documentation.",
    controlK: "CONTROL ARCHITECTURE", controlT: "A two-pool structure prevents reserve dilution.",
    reserve: ["Reserve Class R", "Corporate anchor reserve", "200 kg contributed by ATLAS, ring-fenced from sale, pledge, reuse or client settlement for five years."],
    client: ["Client Class C", "Off-balance-sheet client assets", "Future allocated gold remains client-owned and is digitally orchestrated without consuming the anchor reserve."],
    bankK: "BANK-EMBEDDED GAAS", bankT: "The bank retains authority. IBRIZ supplies the institutional operating layer.",
    bank: [["BANK AUTHORITY", "Custody · KYC/AML · Settlement · Client Ownership · Product Governance"], ["IBRIZ OPERATING LAYER", "Asset Registry · Digital Twin · APIs · Reconciliation · Evidence · Reporting"], ["INDUSTRIAL LAYER", "Assay · Refining · Minting · Serialisation · Secure Delivery Evidence"]],
    bankNote: "Banque Saudi Fransi is presented as the target host-bank pathway only. No appointment, approval or regulatory outcome is claimed.",
    usesK: "QUALIFIED INVESTOR CAPITAL", usesT: "Cash is released against evidence, not calendar dates alone.", uses: [["30%", "Engineering · Security · IP"], ["22%", "Core Team · Runway"], ["19%", "Bank · Legal · Regulatory"], ["14%", "Operations · Assurance"], ["8%", "Contingency"], ["7%", "Deployment · Integration"]], tranches: ["50% at close", "25% at bank-grade MVP evidence", "25% at launch readiness"],
    govK: "INSTITUTIONAL GOVERNANCE", govT: "Majority capital with protected strategic assets.", gov: [["Board", "5 seats · 3 Investor · 1 ATLAS · 1 IP-Co"], ["Reserved Matters", "80% threshold + protected contributor consent"], ["Asset Protection", "Independent appraisals · Ring-fenced reserve · IP schedules"], ["Assurance", "Audit trail · Reconciliation · HSM · mTLS · Role-based access"]],
    contactK: "PROJECT LEADERSHIP", contactT: "A Saudi localisation programme designed for institutional partnership.", contactP: "Confidential working material for qualified-investor and target-bank evaluation.", legal: "Proposed structure. Subject to appraisal, contracts, legal, tax, Shari’ah and regulatory review.",
  },
  ar: {
    nav: ["الفرصة الاستثمارية", "المنتج", "المسار المالي", "النموذج البنكي", "الحوكمة"],
    kicker: "بنية سعودية مؤسسية للأصول الذهبية", title: "ذهب مخصص. سيطرة مؤسسية. تحقق رقمي بمستوى بنكي.",
    intro: "IBRIZ Financial Technology شركة مساهمة مبسطة سعودية مقترحة لتوطين البنية التي تحول ملكية الذهب الفعلي المخصص إلى سجل رقمي قابل للتحقق والضبط والتكامل مع البنوك.",
    cta: "استعراض الفرصة الاستثمارية", download: "ملخص المستثمر", status: "نموذج استثماري قيد التطوير · 31 يوليو 2026",
    thesisK: "INVESTMENT THESIS", thesisT: "أصل حقيقي عند التأسيس وبنية بنكية قابلة للتكرار عند التوسع.", thesisP: "يجمع التأسيس بين مساهمة عينية من الذهب مقدارها 200 كجم، والملكية الفكرية للمشروع، ورأس المال التشغيلي من المستثمر المؤهل. ويعتمد التوسع على ذهب مخصص مملوك للعملاء دون استهلاك الخزانة المؤسسة.",
    productK: "INSTITUTIONAL PRODUCT DEFINITION", productT: "IBRIZ Gold Unit", productLede: "من الذهب الفعلي المخصص إلى سجل ملكية مؤسسي منضبط.",
    unitName: "IBRIZ Gold Unit", unitDef: "سجل ملكية وتحكم رقمي مؤسسي يقابل ذهباً فعلياً مخصصاً ومحدداً بعينه وبتخصيص كامل.", unitDesigned: "مصمم من أجل", unitUses: ["إدارة الأدلة", "ضبط الملكية", "مطابقة الاحتياطي", "التحقق من الحفظ", "التحويل المؤسسي المنضبط", "التقارير المدمجة بنكياً", "التتبع من المصفاة إلى شهادة الحفظ"],
    coinName: "Ibriz Coin", coinDef: "وحدة ذهب فعلية مقترحة بمواصفة المشروع.", coinSpec: [["الوزن", "4.25 grams"], ["الذهب", "24K"], ["مواصفة النقاء", "99.999"]], coinEvidenceLede: "يُقصد ربط كل وحدة فعلية مقترحة بسجل أدلة منضبط يغطي", coinEvidence: ["المصفاة", "الفحص والمعايرة", "السك", "الترقيم التسلسلي", "الاحتياطي المخصص", "دليل الحفظ", "شهادة حفظ من بنك تجاري (SKR)", "سجل الملكية المؤسسي"], coinQualifiers: "مواصفة مقترحة · بنية مقصودة · تخضع لفحص المصفاة · تخضع لضوابط السك · تخضع لتأكيد الحفظ · تخضع لمراجعة قانونية وتنظيمية نهائية.",
    reserveMathK: "RESERVE AND UNIT ARITHMETIC", reserveMathT: "احتياطي الـ 200 كجم مساهمة تأسيسية مسيّجة وليس كمية مسكوكة.", reserveMathP: "احتياطي الـ 200 كجم هو المساهمة العينية التأسيسية المسيّجة. وسيتم السك الفعلي، إن تمت الموافقة عليه، عبر دفعات منضبطة. ويُحدَّد عدد الوحدات المسكوكة بحسب وزن الذهب الصافي المتحقق، وفاقد الإنتاج، والفحص، وتفاوتات السك، والمعدن المتبقي، وضبط الجودة، والمطابقة النهائية للحفظ.", reserveMathNote: "200 kg = 200,000 grams. وبوزن 4.25 grams لكل عملة مقترحة يكون الحد الأقصى النظري دون تجاوز 200 كجم هو 47,058 وحدة (تخصيص 199,996.5 غرام وبقاء 3.5 غرام). هذا الحد النظري ليس كمية معتمدة أو مسكوكة أو مُصدَرة.",
    metrics: [["الخزانة المؤسسة", "200 kg", "ذهب مخصص عيار 24 · Reserve Class R"], ["قيمة التأسيس", "SAR 328.87m", "قيمة تفاوضية قبل التشغيل"], ["المستثمر المؤهل", "55%", "SAR 180.88m رأس مال ملتزم"], ["إيراد السنة الخامسة", "SAR 431.3m", "Base case · عدد 15 جهة"]],
    capitalK: "CAPITAL FORMATION", capitalT: "كيان سعودي واحد وثلاث مساهمات قابلة للتقييم المستقل.", lock: "حظر البيع أو التفويت أو التخارج لمدة خمس سنوات",
    cap: [["أطلس الذهبية للتعدين", "مساهمة عينية من الذهب", "30%", "SAR 98.66m"], ["Project Developer IP-Co", "مساهمة عينية من الملكية الفكرية", "15%", "SAR 49.33m"], ["المستثمر المؤهل", "مساهمة نقدية ملتزمة", "55%", "SAR 180.88m"]],
    finK: "FINANCIAL TRAJECTORY", finT: "منصة قابلة للتكرار البنكي وليست رمزاً موجهاً للأفراد.", revenue: "Revenue", ebitda: "EBITDA", auo: "Gold under orchestration", chartNote: "القيم بمليون ريال سعودي · Base case management model",
    valK: "VALUATION FRAMEWORK", valT: "مسار منضبط يبدأ بالتقييم وينتهي بالتوسع الاستراتيجي.",
    scenarios: { downside: ["Downside", "~SAR 2.0bn", "10× Year 5 EBITDA + anchor gold", "حماية التنفيذ قبل علاوات التوسع."], reference: ["Reference", "~SAR 3.5bn", "Scaled platform reference", "إيراد مؤسسي متكرر و100 طن تحت الإدارة التقنية."], strategic: ["Strategic target", "SAR 4.58bn", "Five-year positioning objective", "يتطلب تنفيذاً قوياً ومسارات نظامية وقابلية للتكرار مع عدة بنوك."] },
    disclaimer: "هذه مراجع استراتيجية وليست رأي عدالة مالية أو ضماناً. التقييم النهائي خاضع لتقييم مستقل وفحص نافي للجهالة ووثائق الصفقة.",
    controlK: "CONTROL ARCHITECTURE", controlT: "هيكل من فئتين يمنع استنزاف الخزانة المؤسسة.", reserve: ["Reserve Class R", "الخزانة الذهبية المؤسسة", "مساهمة مقدارها 200 كجم من أطلس، محظور بيعها أو رهنها أو إعادة استخدامها أو تسوية التزامات العملاء منها لمدة خمس سنوات."], client: ["Client Class C", "أصول العملاء خارج الميزانية", "يبقى الذهب المخصص المستقبلي مملوكاً للعملاء ويخضع للإدارة التقنية دون استهلاك الخزانة المؤسسة."],
    bankK: "BANK-EMBEDDED GAAS", bankT: "يحتفظ البنك بالصلاحيات، وتوفر إبريز طبقة التشغيل المؤسسية.", bank: [["BANK AUTHORITY", "Custody · KYC/AML · Settlement · Client Ownership · Product Governance"], ["IBRIZ OPERATING LAYER", "Asset Registry · Digital Twin · APIs · Reconciliation · Evidence · Reporting"], ["INDUSTRIAL LAYER", "Assay · Refining · Minting · Serialisation · Secure Delivery Evidence"]], bankNote: "يُعرض البنك السعودي الفرنسي بوصفه مسار البنك الحاضن المستهدف فقط، ولا يُدّعى وجود تعيين أو موافقة أو نتيجة تنظيمية.",
    usesK: "QUALIFIED INVESTOR CAPITAL", usesT: "تحرير رأس المال مقابل أدلة إنجاز وليس وفق التاريخ وحده.", uses: [["30%", "Engineering · Security · IP"], ["22%", "Core Team · Runway"], ["19%", "Bank · Legal · Regulatory"], ["14%", "Operations · Assurance"], ["8%", "Contingency"], ["7%", "Deployment · Integration"]], tranches: ["50% at close", "25% at bank-grade MVP evidence", "25% at launch readiness"],
    govK: "INSTITUTIONAL GOVERNANCE", govT: "أغلبية رأسمالية مع حماية الأصول الاستراتيجية.", gov: [["Board", "5 seats · 3 Investor · 1 ATLAS · 1 IP-Co"], ["Reserved Matters", "80% threshold + protected contributor consent"], ["Asset Protection", "Independent appraisals · Ring-fenced reserve · IP schedules"], ["Assurance", "Audit Trail · Reconciliation · HSM · mTLS · Role-based Access"]],
    contactK: "PROJECT LEADERSHIP", contactT: "برنامج توطين سعودي مصمم للشراكة مع المؤسسات.", contactP: "مادة عمل سرية لتقييم المستثمر المؤهل والبنك الحاضن المستهدف.", legal: "هيكل مقترح يخضع للتقييم والعقود والمراجعات القانونية والضريبية والشرعية والتنظيمية.",
  }
} as const;

function Logo(){return <a className="brand" href="#top"><Image src="/brand/ibriz-allocated-portal-mark-v1.svg" alt="" width={42} height={42} unoptimized/><span><b>IBRIZ</b><small>FINANCIAL TECHNOLOGY</small></span></a>}

function Chart({label,keyName}:{label:string;keyName:"r"|"e"}){
  return <div className={`chart ${keyName}`}><strong>{label}</strong><div className="bars">{series.map(d=>{const v=d[keyName];return <div className="bar" key={d.y}><em>{v}</em><i className={v<0?"neg":""} style={{height:`${Math.max(7,Math.abs(v)/4.5)}%`}}/><small>{d.y}</small></div>})}</div></div>
}

export default function Home(){
  const [lang,setLang]=useState<Lang>("en"); const [scenario,setScenario]=useState<Scenario>("reference"); const t=C[lang]; const s=t.scenarios[scenario];
  useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr"},[lang]);
  return <main id="top" className={lang}>
    <nav><Logo/><div className="navlinks">{t.nav.map((x,i)=><a key={x} href={["#case","#product","#financials","#bank","#governance"][i]}>{x}</a>)}</div><button className="lang" onClick={()=>setLang(lang==="en"?"ar":"en")}>{lang==="en"?"العربية":"ENGLISH"}</button></nav>
    <header className="hero"><Image src="/brand/ibriz-cinematic-vault-hero-v1.png" alt="Secure gold vault" fill priority sizes="100vw"/><div className="shade"/><div className="heroCopy"><p className="kicker gold">{t.kicker}</p><h1>{t.title}</h1><p>{t.intro}</p><div className="actions"><a href="#case">{t.cta}</a><a className="outline" href={lang==="ar"?"/downloads/IBRIZ-IM-001-Qualified-Investor-Memorandum-AR-v2.0.pdf":"/downloads/IBRIZ-IM-001-Qualified-Investor-Memorandum-EN-v2.0.pdf"}>{t.download}</a></div><small>{t.status}</small></div><aside><b>200 KG</b><b>24K</b><b>99.999</b></aside></header>

    <section id="case" className="section light"><div className="head"><div><p className="kicker">{t.thesisK}</p><h2>{t.thesisT}</h2></div><p>{t.thesisP}</p></div><div className="metrics">{t.metrics.map(x=><article key={x[0]}><span>{x[0]}</span><b>{x[1]}</b><small>{x[2]}</small></article>)}</div></section>

    <section id="product" className="product"><div className="prodHead"><p className="kicker gold">{t.productK}</p><h2>{t.productT}</h2><p className="prodLede">{t.productLede}</p></div>
      <div className="prodGrid">
        <article className="prodCard"><span className="prodTag">01</span><h3>{t.unitName}</h3><p>{t.unitDef}</p><small className="prodLabel">{t.unitDesigned}</small><ul className="prodList">{t.unitUses.map(x=><li key={x}>{x}</li>)}</ul></article>
        <article className="prodCard coin"><span className="prodTag">02</span><h3>{t.coinName}</h3><p>{t.coinDef}</p><div className="prodSpec">{t.coinSpec.map(x=><div key={x[0]}><small>{x[0]}</small><b>{x[1]}</b></div>)}</div><small className="prodLabel">{t.coinEvidenceLede}</small><ul className="prodList">{t.coinEvidence.map(x=><li key={x}>{x}</li>)}</ul><p className="prodFine">{t.coinQualifiers}</p></article>
      </div>
      <div className="reserveMath"><div className="rmHead"><p className="kicker gold">{t.reserveMathK}</p><h3>{t.reserveMathT}</h3></div><div className="rmBody"><p>{t.reserveMathP}</p><p className="mathNote">{t.reserveMathNote}</p></div></div>
    </section>

    <section className="section dark"><div className="head"><div><p className="kicker gold">{t.capitalK}</p><h2>{t.capitalT}</h2></div><div className="lock"><b>05</b><span>{t.lock}</span></div></div><div className="capital"><div className="donut"><span><small>SAR</small><b>328.87m</b></span></div><div className="caplist">{t.cap.map((x,i)=><article key={x[0]}><i className={`c${i}`}/><div><b>{x[0]}</b><small>{x[1]}</small></div><strong>{x[2]}</strong><em>{x[3]}</em></article>)}</div></div></section>

    <section id="financials" className="section light"><div className="head"><div><p className="kicker">{t.finK}</p><h2>{t.finT}</h2></div><p className="model">MODEL STATUS · PASS<br/>CAGR · 128%</p></div><div className="chartCard"><Chart label={t.revenue} keyName="r"/><Chart label={t.ebitda} keyName="e"/><div className="auo"><span>{t.auo}</span>{series.map(x=><b key={x.y}>{x.g}<small>t</small></b>)}</div><p className="note">{t.chartNote}</p></div></section>

    <section className="split valuation"><div className="visual"><Image src="/brand/ibriz-gold-digital-twin-v1.png" alt="Gold digital twin" fill sizes="(max-width:980px) 100vw, 50vw"/></div><div className="pad"><p className="kicker gold">{t.valK}</p><h2>{t.valT}</h2><div className="tabs">{(["downside","reference","strategic"] as Scenario[]).map(k=><button className={scenario===k?"active":""} onClick={()=>setScenario(k)} key={k}>{t.scenarios[k][0]}</button>)}</div><div className="value"><small>{s[2]}</small><b>{s[1]}</b><p>{s[3]}</p></div><p className="fine">{t.disclaimer}</p></div></section>

    <section className="section light"><div className="head single"><div><p className="kicker">{t.controlK}</p><h2>{t.controlT}</h2></div></div><div className="pools">{[t.reserve,t.client].map((x,i)=><article className={i?"client":"reserve"} key={x[0]}><span>{i?"C":"R"}</span><div><small>{x[0]}</small><h3>{x[1]}</h3><p>{x[2]}</p></div></article>)}</div></section>

    <section id="bank" className="split bank"><div className="visual"><Image src="/brand/ibriz-secure-data-centre-v1.png" alt="Secure data centre" fill sizes="(max-width:980px) 100vw, 54vw"/></div><div className="pad"><p className="kicker gold">{t.bankK}</p><h2>{t.bankT}</h2><div className="stack">{t.bank.map((x,i)=><article key={x[0]}><span>0{i+1}</span><div><b>{x[0]}</b><p>{x[1]}</p></div></article>)}</div><p className="fine">{t.bankNote}</p></div></section>

    <section className="section light"><div className="head"><div><p className="kicker">{t.usesK}</p><h2>{t.usesT}</h2></div><b className="cash">SAR 180.88m</b></div><div className="uses">{t.uses.map((x,i)=><span className={`u${i}`} style={{width:x[0]}} key={x[1]}><b>{x[0]}</b><small>{x[1]}</small></span>)}</div><div className="tranches">{t.tranches.map((x,i)=><article key={x}><span>0{i+1}</span><b>{x}</b></article>)}</div></section>

    <section id="governance" className="split governance"><div className="visual"><Image src="/brand/ibriz-saudi-institutional-portal-cover-v1.png" alt="Saudi institutional portal" fill sizes="(max-width:980px) 100vw, 58vw"/></div><div className="pad ivory"><p className="kicker">{t.govK}</p><h2>{t.govT}</h2><div className="govlist">{t.gov.map(x=><article key={x[0]}><b>{x[0]}</b><span>{x[1]}</span></article>)}</div></div></section>

    <section className="downloads"><div><p className="kicker gold">INSTITUTIONAL DATA PACK</p><h2>{lang==="ar"?"ملفات جاهزة للتقييم المؤسسي":"Decision-ready institutional files"}</h2><p>{lang==="ar"?"نسخ عربية وإنجليزية ثابتة، إلى جانب النموذج المالي القابل للفحص.":"Separate Arabic and English publications, plus the inspectable financial model."}</p></div><div className="downloadGrid">
      <a href="/downloads/IBRIZ-IM-001-Qualified-Investor-Memorandum-EN-v2.0.pdf"><b>Investor Memorandum</b><span>EN · PDF</span></a>
      <a href="/downloads/IBRIZ-IM-001-Qualified-Investor-Memorandum-AR-v2.0.pdf"><b>Investor Memorandum</b><span>AR · PDF</span></a>
      <a href="/downloads/IBRIZ-BANK-001-Target-Host-Bank-GaaS-Proposal-EN-v2.0.pdf"><b>Target Bank GaaS Proposal</b><span>EN · PDF</span></a>
      <a href="/downloads/IBRIZ-BANK-001-Target-Host-Bank-GaaS-Proposal-AR-v2.0.pdf"><b>Target Bank GaaS Proposal</b><span>AR · PDF</span></a>
      <a href="/downloads/IBRIZ-INV-001-Qualified-Investor-Deck-EN-v2.0.pdf"><b>Qualified Investor Deck</b><span>EN · PDF</span></a>
      <a href="/downloads/IBRIZ-INV-001-Qualified-Investor-Deck-AR-v2.0.pdf"><b>Qualified Investor Deck</b><span>AR · PDF</span></a>
      <a href="/downloads/IBRIZ-FM-001-Institutional-Financial-Model-v1.0.xlsx"><b>Institutional Financial Model</b><span>XLSX · FORMULA-DRIVEN</span></a>
      <a href="/downloads/IBRIZ-BRAND-001-Institutional-Brand-System-EN-v1.0.pdf"><b>Institutional Brand System</b><span>EN · PDF</span></a>
    </div></section>

    <footer><div className="footerTop"><Logo/><p>{t.legal}</p></div><div className="footerMain"><div><p className="kicker gold">{t.contactK}</p><h2>{t.contactT}</h2><p>{t.contactP}</p></div><div className="contacts"><article><b>Dr. Mohamed Nabil Abderrahim</b><span>Project Developer · Chief of Innovation · Project Architect</span><a href="tel:+212663177864">+212 663 177 864</a></article><article><b>Eng. Abubakr Alrefaie</b><span>ATLAS Golden Mining KSA</span><a href="tel:+966538566999">+966 53 856 6999</a></article><article><b>Confidential enquiries</b><a href="mailto:akanil.consulting@proton.me">akanil.consulting@proton.me</a></article></div></div><div className="foot">© 2026 IBRIZ Financial Technology · CONFIDENTIAL · QUALIFIED INVESTOR MATERIAL</div></footer>
  </main>
}
