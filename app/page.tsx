"use client";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles } from "lucide-react";
import { genPeople, genMentions, PLATFORMS, SENTIMENTS } from "@/lib/data";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Charts from "@/components/Charts";
import PeopleTable from "@/components/PeopleTable";
import PersonDetail from "@/components/PersonDetail";

export default function Page(){
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState<string>("All");
  const [sentiment, setSentiment] = useState<string>("All");
  const [monitoring, setMonitoring] = useState(true);
  const [route, setRoute] = useState<{name:"dashboard"}|{name:"detail", id:number}>({name:"dashboard"});

  const PEOPLE = useMemo(()=> genPeople(), []);
  const MENTIONS = useMemo(()=> genMentions(PEOPLE), [PEOPLE]);

  const filtered = useMemo(()=>{
    let arr=[...MENTIONS];
    if(platform!=="All") arr=arr.filter(r=> r.platform===platform);
    if(sentiment!=="All") arr=arr.filter(r=> r.sentiment===sentiment);
    if(query.trim()){ const q=query.toLowerCase(); arr=arr.filter(r=> r.name.toLowerCase().includes(q)|| r.text.toLowerCase().includes(q)); }
    return arr.sort((a,b)=> +b.ts - +a.ts);
  },[MENTIONS, platform, sentiment, query]);

  const exportMentionsCsv = ()=>{
    const header=["id","personId","name","platform","sentiment","text","timestamp","engagement","virality"];
    const rows=filtered.map(r=> [r.id,r.personId,r.name,r.platform,r.sentiment,r.text,new Date(r.ts).toISOString(),r.engagement,r.virality]);
    const csv=[header,...rows].map(row=> row.map(c=>`"${String(c).replaceAll('"','""')}"`).join(",")).join("\n");
    const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"}); const url=URL.createObjectURL(blob); const a=document.createElement("a"); a.href=url; a.download="evolu-mentions.csv"; a.click(); URL.revokeObjectURL(url);
  };

  const exportProfilesCsv = ()=>{
    const header=["id","fullName","gender","age","dob","nik","city","province","address","email1","email2","phone1","phone2","company","position","education","twitter","instagram","tiktok"];
    const rows=PEOPLE.map(p=> [p.id,p.fullName,p.gender,p.age,new Date(p.dob).toISOString().slice(0,10),p.nik,p.location.city,p.location.province,p.address,p.emails[0],p.emails[1],p.phones[0],p.phones[1],p.company,p.position,p.education,p.usernames.twitter,p.usernames.instagram,p.usernames.tiktok]);
    const csv=[header,...rows].map(row=> row.map(c=>`"${String(c).replaceAll('"','""')}"`).join(",")).join("\n");
    const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"}); const url=URL.createObjectURL(blob); const a=document.createElement("a"); a.href=url; a.download="evolu-profiles.csv"; a.click(); URL.revokeObjectURL(url);
  };

  if(route.name==="detail"){
    const person = PEOPLE.find(p=> p.id===route.id);
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Header right={<Badge variant="outline"><Sparkles className="mr-1 h-4 w-4"/>Operational</Badge>} />
        <main className="mx-auto max-w-7xl px-4 py-6">
          {person ? (
            <PersonDetail person={person} onBack={()=> setRoute({name:"dashboard"})} mentions={MENTIONS} />
          ) : (
            <div className="rounded-xl border bg-white p-6">Data tidak ditemukan.</div>
          )}
        </main>
      </div>
    );
  }

  const avgVirality = Math.round(filtered.reduce((s,r)=> s+r.virality,0)/Math.max(1,filtered.length));
  const viralityLabel = avgVirality>70?"High Alert": avgVirality>40?"Elevated":"Normal";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header right={
        <div className="flex items-center gap-2">
          <Badge className="mr-2" variant="outline"><Sparkles className="mr-1 h-4 w-4"/>Operational</Badge>
          <Button variant="outline" onClick={exportProfilesCsv}><span className="mr-2">⬇️</span>Export Profiles</Button>
          <Button variant="outline" onClick={exportMentionsCsv}><span className="mr-2">⬇️</span>Export Mentions</Button>
        </div>
      } />

      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-4 px-4 py-6">
        <aside className="col-span-12 md:col-span-3 lg:col-span-2"><Sidebar/></aside>
        <main className="col-span-12 md:col-span-9 lg:col-span-10 space-y-4">
          <Card className="border-none shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-lg">Isu Publik: Evaluasi 100 Hari Pemerintah</CardTitle>
                  <p className="mt-1 text-sm text-slate-600">Narasi, dukungan, atau kritik terkait 100 hari pertama kabinet – dummy EvoluOsint.</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="secondary" onClick={()=> setMonitoring(v=> !v)}>{monitoring ? "⏸️ Pause" : "▶️ Resume"}</Button>
                  <Badge variant="outline">{monitoring?"Active":"Paused"}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-3 md:grid-cols-4">
              <div className="rounded-2xl border p-4"><p className="text-xs uppercase text-slate-500">Total Mentions</p><p className="mt-1 text-3xl font-semibold">{filtered.length.toLocaleString()}</p></div>
              <div className="rounded-2xl border p-4"><p className="text-xs uppercase text-slate-500">Virality Status</p><p className="mt-1 text-xl font-semibold">{viralityLabel}</p><p className="text-xs text-slate-500">Avg: {avgVirality}</p></div>
              <div className="rounded-2xl border p-4"><p className="text-xs uppercase text-slate-500">Language</p><p className="mt-1 font-medium">Indonesia</p><p className="text-xs text-slate-500">Last update: ~1h ago</p></div>
              <div className="rounded-2xl border p-4"><p className="text-xs uppercase text-slate-500">Platforms</p><div className="mt-1 flex flex-wrap gap-2 text-sm">{PLATFORMS.map(p=> <Badge key={p} variant="outline">{p}</Badge>)}</div></div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardContent className="grid grid-cols-1 gap-3 p-4 md:grid-cols-5">
              <div className="md:col-span-2"><Label className="text-xs">Search</Label><Input placeholder="Cari nama atau teks…" value={query} onChange={(e)=> setQuery(e.target.value)} /></div>
              <div><Label className="text-xs">Platform</Label>
                <Select value={platform} onValueChange={setPlatform}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="All"/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All</SelectItem>
                    {PLATFORMS.map(p=> <SelectItem key={p} value={p}>{p}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div><Label className="text-xs">Sentiment</Label>
                <Select value={sentiment} onValueChange={setSentiment}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="All"/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All</SelectItem>
                    {SENTIMENTS.map(s=> <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button className="w-full" variant="outline" onClick={()=>{ setQuery(""); setPlatform("All"); setSentiment("All"); }}>
                  <span className="mr-2">🧹</span> Reset Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          <Charts mentions={filtered} />

          <PeopleTable mentions={filtered} onRowClick={(personId)=> setRoute({name:"detail", id: personId})} />

          <div className="py-4 text-center text-xs text-slate-500">© {new Date().getFullYear()} EvoluOsint – Demo Dashboard</div>
        </main>
      </div>
    </div>
  );
}
