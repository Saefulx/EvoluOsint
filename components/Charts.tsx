"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend, BarChart, Bar } from "recharts";
import type { Mention } from "@/lib/data";

export default function Charts({ mentions }: { mentions: Mention[] }){
  const timeline = (() => {
    const map = new Map<string, number>();
    mentions.forEach(m => { const k = new Date(m.ts).toISOString().slice(0,10); map.set(k, (map.get(k)||0)+1); });
    return Array.from(map.entries()).sort(([a],[b])=> a<b?-1:1).map(([day,count])=>({day,count}));
  })();

  const sentimentCounts = mentions.reduce((acc, m) => { acc[m.sentiment] = (acc[m.sentiment]||0)+1; return acc; }, {} as Record<string, number>);
  const sentimentData = [
    { name: "Positive", value: sentimentCounts["Positive"]||0 },
    { name: "Negative", value: sentimentCounts["Negative"]||0 },
    { name: "Neutral", value: sentimentCounts["Neutral"]||0 },
  ];

  const hourly = (() => {
    const buckets = Array.from({length:24},(_,h)=>({hour:`${h}:00`,count:0}));
    mentions.forEach(m=> { buckets[new Date(m.ts).getHours()].count += 1; });
    return buckets;
  })();

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2 border-none shadow-sm">
        <CardHeader className="pb-0"><CardTitle className="text-base">Sentiment Timeline</CardTitle></CardHeader>
        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={timeline} margin={{ top:10, right:10, left:0, bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#06b6d4" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-0"><CardTitle className="text-base">Sentiment Breakdown</CardTitle></CardHeader>
        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={sentimentData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {["#10b981", "#f43f5e", "#64748b"].map((c,i)=> <Cell key={i} fill={c}/>) }
              </Pie>
              <Legend /><Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="lg:col-span-1 border-none shadow-sm">
        <CardHeader className="pb-0"><CardTitle className="text-base">Hourly Activity</CardTitle></CardHeader>
        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hourly}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" interval={2} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#60a5fa" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
