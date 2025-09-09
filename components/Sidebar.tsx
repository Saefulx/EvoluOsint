"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Sidebar(){
  return (
    <Card className="border-none shadow-sm">
      <CardHeader><CardTitle className="text-base">Modules</CardTitle></CardHeader>
      <CardContent className="space-y-2">
        <Button className="w-full justify-start" variant="secondary">Situational</Button>
        <Button className="w-full justify-start" variant="ghost">Subject Intelligence</Button>
        <Button className="w-full justify-start" variant="ghost">Risk Watch</Button>
        <Button className="w-full justify-start" variant="ghost">Media Toolkit</Button>
        <Button className="w-full justify-start" variant="ghost">Operational</Button>
      </CardContent>
    </Card>
  );
}
