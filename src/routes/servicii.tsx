import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Monitor, Tablet, Smartphone } from "lucide-react";
import { Container, Eyebrow, PageIntro, btnPrimary, btnSecondary } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/servicii")({
  head: () => pageHead("Servicii | DIGITAL FLOW", "Web design, promovare digitală, vizibilitate locală și mentenanță. Descoperă soluțiile potrivite afacerii tale."),
  component: ServicesPage,
});

const solutions = [
  { title:"Web Design & Development", description:"Construim interfețe adaptate identității afacerii tale, cu trasee clare către contact și ofertare.", features:["Website-uri de prezentare și landing pages","Redesign și navigare intuitivă","Design responsive și formulare personalizate","SEO tehnic de bază"], benefit:"O prezentare coerentă, accesibilă de pe orice dispozitiv." },
  { title:"Digital Marketing", description:"Planificăm campanii în funcție de public, obiective și buget.", features:["Meta Ads: Facebook și Instagram","TikTok Ads și Google Ads","Configurare și administrare campanii","Monitorizare și optimizare"], benefit:"O promovare orientată către obiective măsurabile, fără promisiuni de rezultate garantate." },
  { title:"Google & Local Visibility", description:"Organizăm prezența afacerii în căutările locale și facilităm accesul la informațiile esențiale.", features:["Google Business Profile","Informații, categorii și program","Integrare hartă și contact","Recomandări pentru vizibilitate locală"], benefit:"Clienții pot găsi mai ușor locația, programul și serviciile tale." },
  { title:"Website Care & Support", description:"Menținem website-ul actualizat și adaptat schimbărilor din afacerea ta.", features:["Actualizări de conținut","Modificări de pagini și elemente","Verificări de funcționare","Suport tehnic și îmbunătățiri"], benefit:"Un website care evoluează odată cu afacerea." },
];
const needs = [
  { label:"Nu am un website", index:0, recommendation:"Un website de prezentare construit de la zero." },
  { label:"Website-ul meu arată învechit", index:0, recommendation:"Un redesign cu navigare mai clară și adaptare mobilă." },
  { label:"Vreau să atrag mai mulți clienți", index:1, recommendation:"Campanii publicitare adaptate publicului și obiectivelor." },
  { label:"Vreau să fiu mai vizibil pe Google", index:2, recommendation:"Optimizarea profilului Google Business și a informațiilor locale." },
  { label:"Am nevoie de suport tehnic", index:3, recommendation:"Mentenanță și actualizări adaptate website-ului existent." },
];
const features = ["Programări și rezervări","Cataloage și meniuri digitale","Formulare personalizate","WhatsApp și Google Maps","SEO de bază","Integrare social media","Animații și interacțiuni","Mentenanță și optimizare"];
const faqs = [
  ["Cât durează realizarea unui website?","Termenul depinde de complexitate, conținut și numărul de pagini. Îl stabilim înainte de începerea proiectului."],
  ["Am nevoie de domeniu și găzduire?","Da, un website public are nevoie de o adresă și de găzduire. Discutăm opțiunile și costurile înainte de lansare."],
  ["Pot modifica website-ul după lansare?","Da. Stabilim ce modificări poți face singur și ce suport tehnic este necesar."],
  ["Bugetul reclamelor este inclus?","Nu. Bugetul publicitar se achită separat către platformele respective."],
  ["Puteți moderniza un website existent?","Da, după evaluarea platformei, structurii și accesului tehnic."],
  ["Oferiți mentenanță?","Da. Putem stabili un plan de actualizări și suport în funcție de nevoile proiectului."],
];

function ExampleSite({ modern, compact = false }: { modern: boolean; compact?: boolean }) {
  return modern ? (
    <div className="flex h-full flex-col overflow-hidden bg-[#f2f4f8] text-[#182337]">
      <div className="flex items-center justify-between border-b border-[#d8dfe8] px-4 py-3 text-xs"><strong>FORMA.</strong><span>{compact ? "☰" : "Servicii · Contact"}</span></div>
      <div className={"grid flex-1 items-center gap-3 p-4 "+(compact?"grid-cols-1":"grid-cols-2")}>
        <div><p className="text-[9px] uppercase tracking-widest text-[#415c99]">Studio de design</p><p className="mt-2 text-xl font-semibold leading-tight sm:text-2xl">Spații pentru viața de zi cu zi.</p><p className="mt-2 text-xs text-[#526078]">Design funcțional. Detalii atent alese.</p><span className="mt-3 inline-block bg-[#234bb9] px-3 py-2 text-[10px] text-white">Descoperă serviciile</span></div>
        <div className="relative min-h-20 overflow-hidden bg-[#c4cbd7]" aria-hidden="true"><div className="absolute inset-y-0 left-1/4 w-1/2 -skew-x-12 bg-[#8e9bb0]"/><div className="absolute bottom-0 right-0 h-1/2 w-2/3 bg-[#e1e6ed]"/></div>
      </div>
      <div className="border-t border-[#d8dfe8] px-4 py-2 text-[10px]">01 / Concept &nbsp; 02 / Design &nbsp; 03 / Contact</div>
    </div>
  ) : (
    <div className="h-full overflow-hidden bg-[#fff9da] p-3 font-serif text-[#171717]">
      <div className="bg-[#263a85] p-2 text-center text-lg font-bold text-white">BINE AȚI VENIT LA FORMA!</div>
      <div className="mt-2 border border-[#777] bg-[#dedede] p-2 text-center text-[10px] underline">Acasă | Despre | Servicii | Contact</div>
      <p className="mt-3 text-center text-base font-bold text-[#8c2222]">SERVICII DE DESIGN</p>
      <div className="mt-2 grid grid-cols-2 gap-2"><div className="h-16 border-4 border-[#aaa] bg-[#b8b8b8]"/><p className="text-[10px]">Oferim servicii de design. Contactați-ne pentru mai multe informații despre serviciile disponibile.</p></div>
      <div className="mt-3 border border-[#888] bg-[#ddd] p-2 text-center text-xs">CONTACTAȚI-NE</div>
    </div>
  );
}

function ServicesPage() {
  const [selected,setSelected] = useState(0);
  const [split,setSplit] = useState(50);
  const [device,setDevice] = useState<"desktop"|"tablet"|"mobile">("desktop");
  const need=needs[selected] ?? needs[0];
  const recommendation=solutions[need.index] ?? solutions[0];
  return <>
    <PageIntro eyebrow="Expertiză digitală / 01–04" title="Soluții construite în jurul afacerii tale.">Explorează ce putem implementa concret, alege obiectivul tău și descoperă cum poate arăta o experiență digitală mai bună.</PageIntro>
    <section className="py-16 sm:py-24"><Container>
      <Eyebrow>Servicii în detaliu</Eyebrow>
      <div className="mt-8">{solutions.map((s,i)=><article key={s.title} className="grid gap-6 border-t border-border py-9 md:grid-cols-[.8fr_1.2fr] md:gap-12">
        <div><span className="text-sm text-primary">0{i+1}</span><h2 className="mt-3 text-3xl">{s.title}</h2><p className="mt-4 leading-relaxed text-muted-foreground">{s.description}</p></div>
        <div><ul className="grid gap-3">{s.features.map(f=><li key={f} className="flex items-start gap-3 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden/>{f}</li>)}</ul><p className="mt-5 text-sm leading-relaxed text-muted-foreground">{s.benefit}</p><Link to="/contact" search={{pachet:s.title}} className={btnSecondary+" mt-6"}>Discută despre acest serviciu <ArrowUpRight className="size-4" aria-hidden/></Link></div>
      </article>)}</div>
    </Container></section>
    <section className="border-y border-border bg-surface py-16 sm:py-24"><Container className="grid gap-10 lg:grid-cols-2">
      <div><Eyebrow>Selector de soluții</Eyebrow><h2 className="mt-4 text-3xl sm:text-4xl">De ce are nevoie afacerea ta?</h2><fieldset className="mt-8 grid gap-2"><legend className="sr-only">Alege obiectivul</legend>{needs.map((n,i)=><label key={n.label} className={"flex min-h-12 cursor-pointer items-center gap-3 border px-4 py-3 text-sm "+(selected===i?"border-primary bg-accent":"border-border")}><input type="radio" name="objective" checked={selected===i} onChange={()=>setSelected(i)} className="accent-[#4169FF]"/>{n.label}</label>)}</fieldset></div>
      <div className="self-center border-l-2 border-primary pl-6 sm:pl-10" aria-live="polite"><Eyebrow>Recomandarea noastră</Eyebrow><h3 className="mt-4 text-3xl">{recommendation.title}</h3><p className="mt-4 text-muted-foreground">{need.recommendation}</p><Link to="/contact" search={{pachet:recommendation.title}} className={btnPrimary+" mt-7"}>Discută un proiect <ArrowUpRight className="size-4" aria-hidden/></Link></div>
    </Container></section>
    <section className="py-16 sm:py-24"><Container>
      <Eyebrow>Design / Before & After</Eyebrow><h2 className="mt-4 text-3xl sm:text-4xl">Diferența se vede.</h2><p className="mt-4 max-w-2xl text-muted-foreground">Deplasează cursorul pentru a compara două interfețe ilustrative ale aceleiași afaceri fictive.</p>
      <div className="relative mx-auto mt-8 h-[290px] max-w-3xl overflow-hidden border border-border sm:h-[340px]"><ExampleSite modern={false}/><div className="absolute inset-0" style={{clipPath:"inset(0 0 0 "+split+"%)"}}><ExampleSite modern/></div><div className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#4169FF]" style={{left:split+"%"}}/><span className="absolute bottom-2 left-2 bg-black/80 px-2 py-1 text-xs text-white">Înainte</span><span className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 text-xs text-white">După</span></div>
      <label className="mx-auto mt-5 block max-w-3xl text-sm text-muted-foreground">Poziția comparatorului: {split}%<input aria-label="Poziția comparatorului înainte și după" type="range" min="0" max="100" value={split} onChange={e=>setSplit(Number(e.target.value))} className="mt-3 w-full accent-[#4169FF]"/></label><p className="mt-3 text-center text-xs text-muted-foreground">Exemplu conceptual, nu rezultat al unui proiect real.</p>
    </Container></section>
    <section className="border-y border-border bg-surface py-16 sm:py-24"><Container>
      <Eyebrow>Responsive design</Eyebrow><h2 className="mt-4 text-3xl sm:text-4xl">Aceeași experiență. Orice ecran.</h2><p className="mt-4 text-muted-foreground">Selectează un dispozitiv pentru a observa adaptarea structurii.</p>
      <div className="mt-6 flex flex-wrap gap-2">{([{id:"desktop",label:"Desktop",Icon:Monitor},{id:"tablet",label:"Tabletă",Icon:Tablet},{id:"mobile",label:"Mobil",Icon:Smartphone}] as const).map(({id,label,Icon})=><button key={id} type="button" aria-pressed={device===id} onClick={()=>setDevice(id)} className={"flex min-h-11 items-center gap-2 border px-4 text-sm "+(device===id?"border-primary bg-accent":"border-border")}><Icon className="size-4" aria-hidden/>{label}</button>)}</div>
      <div className="mt-8 flex min-h-[360px] items-center justify-center bg-background p-3 sm:p-6"><div className="w-full overflow-hidden rounded-lg border-4 border-[#555e70] transition-[max-width] duration-300" style={{maxWidth:device==="desktop"?760:device==="tablet"?480:280}}><div className="h-[320px]"><ExampleSite modern compact={device!=="desktop"}/></div></div></div><p className="mt-3 text-xs text-muted-foreground">Simulare ilustrativă a adaptării interfeței, nu un website din portofoliu.</p>
    </Container></section>
    <section className="py-16 sm:py-24"><Container><Eyebrow>Capabilități tehnice</Eyebrow><h2 className="mt-4 text-3xl sm:text-4xl">Ce putem implementa.</h2><ul className="mt-8 grid gap-x-10 sm:grid-cols-2">{features.map((f,i)=><li key={f} className="flex items-center gap-4 border-t border-border py-5"><span className="text-xs text-primary">0{i+1}</span>{f}</li>)}</ul><p className="mt-4 text-sm text-muted-foreground">Funcționalitățile și eventualele integrări externe se stabilesc în funcție de proiect.</p></Container></section>
    <section className="border-y border-border bg-surface py-16 sm:py-24"><Container className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]"><div><Eyebrow>FAQ</Eyebrow><h2 className="mt-4 text-3xl">Întrebări frecvente.</h2></div><div>{faqs.map(([q,a])=><details key={q} className="group border-t border-border py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">{q}<ChevronDown className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden/></summary><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{a}</p></details>)}</div></Container></section>
    <section className="py-16 sm:py-24"><Container><Eyebrow>Următorul pas</Eyebrow><h2 className="mt-4 text-3xl sm:text-5xl">Să discutăm despre afacerea ta.</h2><p className="mt-4 max-w-xl text-muted-foreground">Spune-ne ce vrei să construiești sau să îmbunătățești și stabilim împreună direcția.</p><Link to="/contact" className={btnPrimary+" mt-8"}>Începe un proiect <ArrowUpRight className="size-4" aria-hidden/></Link></Container></section>
  </>;
}
