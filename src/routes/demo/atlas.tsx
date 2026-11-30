import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { whatsappUrl } from "@/lib/whatsapp";
export const Route = createFileRoute("/demo/atlas")({component: Demo});
const items = ["Apartament","Casă","Penthouse"];
function Demo(){
const [selected,setSelected]=useState(items[0]);
return <div style={{background:"#f4f6f8",color:"#142b43",fontFamily:"Verdana"}} className="min-h-screen pb-24">
<header className="flex flex-wrap items-center justify-between gap-4 px-6 py-6 border-b"><a href="#top" className="text-xl font-bold">ATLAS ESTATE</a><nav className="flex gap-5 text-sm"><a href="#catalog">Explorează</a><a href="#contact">Contact</a></nav></header>
<main id="top">
<section className="flex flex-col-reverse">
<img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80" alt="ATLAS ESTATE – imagine ilustrativă" className="w-full max-h-[55vh] object-cover"/>
<div className="relative p-8 md:p-16"><p className="text-xs uppercase tracking-widest">Concept demonstrativ</p><h1 className="my-6 text-5xl md:text-7xl font-bold">Spații pentru următorul capitol</h1><a href="#catalog" style={{background:"#244e75",color:"white"}} className="inline-block px-6 py-4">Descoperă oferta</a></div></section>
<section id="catalog" className="mx-auto max-w-6xl px-6 py-16"><h2 className="text-3xl mb-8">Tipuri de proprietăți</h2><div className="grid gap-4 md:grid-cols-3">{items.map((item,i)=><button key={item} onClick={()=>setSelected(item)} aria-pressed={selected===item} style={{border:"1px solid "+ "#244e75",background:selected===item?"#244e75":"transparent",color:selected===item?"white":"inherit"}} className="p-6 text-left"><span className="block text-xs">0{i+1}</span><strong className="text-xl">{item}</strong></button>)}</div><p className="mt-6">Selecție: {selected}</p><a href="#contact" className="underline">Continuă cu această selecție</a></section>
<section id="contact" className="mx-auto max-w-3xl px-6 py-16"><h2 className="text-4xl mb-6">Solicită o vizionare</h2><form className="grid gap-4" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);window.location.assign(whatsappUrl("Demo ATLAS ESTATE: "+selected+" / "+f.get("name")+" / "+f.get("phone")+" / "+f.get("detail")));}}><label>Nume<input required name="name" className="block w-full border p-3 bg-transparent"/></label><label>Telefon<input required type="tel" name="phone" className="block w-full border p-3 bg-transparent"/></label><label>Buget orientativ<input name="detail" className="block w-full border p-3 bg-transparent"/></label><button style={{background:"#244e75",color:"white"}} className="p-4" type="submit">Trimite cererea demonstrativă</button><small>Mesajul se deschide în WhatsApp către DIGITAL FLOW. Nu este o rezervare reală.</small></form></section></main><footer className="border-t p-8">ATLAS ESTATE · Concept DIGITAL FLOW</footer></div>}
