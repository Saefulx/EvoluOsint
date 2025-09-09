"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Mail, Phone, User2 } from "lucide-react";
import type { Person, Mention } from "@/lib/data";

const sentimentColor = (s: string) => s==="Positive"?"text-emerald-600": s==="Negative"?"text-rose-600":"text-slate-600";

export default function PersonDetail({ person, onBack, mentions }: { person: Person; onBack: ()=>void; mentions: Mention[] }){
  const related = mentions.filter(m=> m.personId===person.id).slice(0,8);
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}><ArrowLeft className="mr-2 h-4 w-4"/>Kembali</Button>
        <div className="flex items-center gap-2">
          <Badge variant="outline">Match {person.matchConfidence}%</Badge>
          <Badge className={`${person.riskScore>70?"bg-amber-100 text-amber-700":"bg-emerald-100 text-emerald-700"}`}>Risk {person.riskScore}</Badge>
        </div>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-cyan-600/10 p-3"><User2 className="h-6 w-6 text-cyan-700"/></div>
            <div>
              <CardTitle className="text-xl">{person.fullName}</CardTitle>
              <p className="text-slate-600">{person.location.city}, {person.location.province} • {person.location.country}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border p-4">
            <p className="text-xs uppercase text-slate-500">Identity</p>
            <ul className="mt-2 text-sm leading-7">
              <li><span className="text-slate-500">Full Name:</span> {person.fullName}</li>
              <li><span className="text-slate-500">Gender:</span> {person.gender}</li>
              <li><span className="text-slate-500">Age:</span> {person.age}</li>
              <li><span className="text-slate-500">Date of Birth:</span> {new Date(person.dob).toLocaleDateString()}</li>
              <li><span className="text-slate-500">NIK (dummy):</span> {person.nik}</li>
              <li><span className="text-slate-500">Address:</span> {person.address}</li>
            </ul>
          </div>
          <div className="rounded-xl border p-4">
            <p className="text-xs uppercase text-slate-500">Contacts</p>
            <ul className="mt-2 text-sm leading-7">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-slate-400"/>{person.phones[0]} | {person.phones[1]}</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-slate-400"/>{person.emails.join(", ")}</li>
              <li><span className="text-slate-500">Usernames:</span> {person.usernames.twitter}, {person.usernames.instagram}, {person.usernames.tiktok}</li>
              <li><span className="text-slate-500">Socials:</span> {person.socials.join(", ")}</li>
            </ul>
          </div>
          <div className="rounded-xl border p-4">
            <p className="text-xs uppercase text-slate-500">Career & Footprint</p>
            <ul className="mt-2 text-sm leading-7">
              <li><span className="text-slate-500">Company:</span> {person.company}</li>
              <li><span className="text-slate-500">Position:</span> {person.position}</li>
              <li><span className="text-slate-500">Education:</span> {person.education}</li>
              <li><span className="text-slate-500">Followers:</span> Tw {person.followers.twitter.toLocaleString()}, IG {person.followers.instagram.toLocaleString()}, TT {person.followers.tiktok.toLocaleString()}</li>
            </ul>
            <div className="mt-3 flex flex-wrap gap-2">
              {person.tags.map(t=> <Badge key={t} variant="outline">{t}</Badge>)}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-0"><CardTitle className="text-base">Recent Mentions</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-3 py-2">ID</th><th className="px-3 py-2">Platform</th><th className="px-3 py-2">Sentiment</th><th className="px-3 py-2">Text</th><th className="px-3 py-2">Engagement</th><th className="px-3 py-2">Virality</th><th className="px-3 py-2">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {related.map(r=> (
                  <tr key={r.id}>
                    <td className="px-3 py-2">{r.id}</td>
                    <td className="px-3 py-2">{r.platform}</td>
                    <td className="px-3 py-2"><span className={`inline-flex rounded-full border px-2 py-0.5 text-xs ${sentimentColor(r.sentiment)}`}>{r.sentiment}</span></td>
                    <td className="px-3 py-2 max-w-[420px] whitespace-normal">{r.text}</td>
                    <td className="px-3 py-2">{r.engagement}</td>
                    <td className="px-3 py-2">{r.virality}</td>
                    <td className="px-3 py-2 whitespace-nowrap">{new Date(r.ts).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
