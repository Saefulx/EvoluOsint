"use client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Mention } from "@/lib/data";

const sentimentColor = (s: string) => s==="Positive"?"text-emerald-600": s==="Negative"?"text-rose-600":"text-slate-600";

export default function PeopleTable({ mentions, onRowClick }: { mentions: Mention[]; onRowClick: (personId:number)=>void }){
  const formatDate = (d: Date) => new Date(d).toLocaleString();
  return (
    <div className="border-none shadow-sm rounded-2xl bg-white">
      <div className="px-4 pt-4 pb-0"><h3 className="font-semibold text-base">Records ({mentions.length})</h3></div>
      <div className="px-4 pb-4 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Platform</TableHead>
              <TableHead>Sentiment</TableHead>
              <TableHead>Engagement</TableHead>
              <TableHead>Virality</TableHead>
              <TableHead>Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mentions.map(r=> (
              <TableRow key={r.id} className="cursor-pointer hover:bg-slate-50" onClick={()=> onRowClick(r.personId)}>
                <TableCell>{r.id}</TableCell>
                <TableCell>
                  <div className="font-medium">{r.name}</div>
                  <div className="text-xs text-slate-500 line-clamp-1">{r.text}</div>
                </TableCell>
                <TableCell>{r.platform}</TableCell>
                <TableCell><Badge className={`${sentimentColor(r.sentiment)} bg-transparent border`} variant="outline">{r.sentiment}</Badge></TableCell>
                <TableCell>{r.engagement}</TableCell>
                <TableCell><span className={`${r.virality>70?"text-amber-600": r.virality>40?"text-orange-500":"text-slate-700"} font-medium`}>{r.virality}</span></TableCell>
                <TableCell className="whitespace-nowrap">{formatDate(r.ts)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
