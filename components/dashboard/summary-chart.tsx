'use client';
import { LineChart,Line,CartesianGrid,XAxis,YAxis,Legend } from 'recharts';
import { ChartContainer,ChartTooltip,ChartTooltipContent,type ChartConfig } from '@/components/ui/chart';
import { Select,SelectContent,SelectItem,SelectTrigger,SelectValue } from '@/components/ui/select';
import { Panel,useReduced,ENTRY_MOTION } from './primitives';
import { fa,series } from '@/lib/data';
import { useState } from 'react';
const config={order:{label:'سفارش (نمونه)',color:'var(--chart-1)'},income:{label:'درآمد (نمونه)',color:'var(--chart-2)'}} satisfies ChartConfig;
export function SummaryChart({factor=1}:{factor?:number}){
  const [period,setPeriod]=useState('7');
  const reduced=useReduced();
  const rows=series.map(x=>({...x,order:Math.round(x.order*factor*(period==='30'?1.5:1)),income:Math.round(x.income*factor*(period==='30'?1.5:1))}));
  return <Panel title="خلاصه عملکرد" action={<Select dir="rtl" value={period} onValueChange={setPeriod}><SelectTrigger aria-label="مقیاس داده‌های نمونه نمودار" className="min-h-10 h-auto w-auto max-w-full rounded-full bg-white/45 text-xs"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="7">۷ نقطه نمونه</SelectItem><SelectItem value="30">مقیاس ۱٫۵ برابر</SelectItem></SelectContent></Select>}>
    <div dir="ltr" role="group" aria-label="نمودار مقایسه‌ای نمونه سفارش و درآمد"><ChartContainer config={config} className="h-[240px] sm:h-[260px] w-full aspect-auto"><LineChart accessibilityLayer data={rows} margin={{top:12,right:8,left:4,bottom:4}}>
      <CartesianGrid vertical={false} stroke="rgba(10,10,10,.08)" strokeDasharray="3 5"/>
      <XAxis reversed dataKey="day" axisLine={false} tickLine={false} tickMargin={12} fontSize={12} minTickGap={12}/>
      <YAxis orientation="right" width={48} axisLine={false} tickLine={false} fontSize={12} tickFormatter={v=>fa(v)}/>
      <ChartTooltip cursor={{stroke:'#a4aaa6',strokeDasharray:'4 4'}} content={<ChartTooltipContent/>}/>
      <Legend formatter={v=>config[v as keyof typeof config]?.label??v} iconType="circle" iconSize={8}/>
      <Line dataKey="order" type="monotone" stroke="var(--color-order)" strokeWidth={2.2} dot={false} activeDot={{r:5}} isAnimationActive={!reduced} animationBegin={Math.round(6*ENTRY_MOTION.stagger*1000)} animationDuration={1100} animationEasing="ease-out"/>
      <Line dataKey="income" type="monotone" stroke="var(--color-income)" strokeWidth={2.2} strokeDasharray="5 3" dot={false} activeDot={{r:5}} isAnimationActive={!reduced} animationBegin={Math.round(6*ENTRY_MOTION.stagger*1000)} animationDuration={1100} animationEasing="ease-out"/>
    </LineChart></ChartContainer></div><p className="text-xs text-muted-foreground mt-3">مقادیر نمایشی در مقیاس مشترک؛ گزارش واقعی سفارش یا درآمد نیست.</p><details className="neo-chart-values mt-3"><summary className="cursor-pointer min-h-11 flex items-center text-sm font-medium">مشاهده مقادیر نمودار</summary><ul className="grid gap-2 text-sm">{rows.map(r=><li key={r.day} className="flex flex-wrap gap-x-4 gap-y-1 border-b border-black/10 pb-2"><strong>{r.day}</strong><span>سفارش: {fa(r.order)}</span><span>درآمد: {fa(r.income)}</span></li>)}</ul></details>
  </Panel>;
}
