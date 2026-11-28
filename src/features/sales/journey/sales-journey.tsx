"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  ArrowRight, ClipboardCheck, FileText, Info, ListChecks, MessageCircleHeart,
  Network, RefreshCw, Settings, Signpost, UserRoundCheck, UsersRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { groomingStandards, journeyStages } from "./content";

const stageIcons = [UserRoundCheck, ClipboardCheck, UsersRound, MessageCircleHeart, FileText, Settings, RefreshCw];

function JourneySteps({ steps }: { steps: readonly string[] }) {
  return (
    <ol role="list" className="space-y-2.5">
      {steps.map((step, index) => (
        <li key={step} className="flex items-start gap-[11px] text-xs leading-[1.65]">
          <span aria-hidden="true" className="grid size-[22px] shrink-0 place-items-center rounded-full bg-primary text-[11px] font-bold text-white">{index + 1}</span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}

export function SalesJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const triggers = useRef<Array<HTMLButtonElement | null>>([]);

  function nextStage() {
    const next = (activeIndex + 1) % journeyStages.length;
    setActiveIndex(next);
    triggers.current[next]?.focus();
  }

  return (
    <>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:gap-5">
        <div>
          <p className="mb-2 flex items-center gap-1 text-[11px] font-extrabold tracking-[.09em] text-primary"><Signpost className="size-3" aria-hidden="true" /> SALES ENABLEMENT</p>
          <h1 className="mb-1.5 text-2xl font-extrabold tracking-tight sm:text-[28px]">Sales Journey</h1>
          <p className="text-[13px] leading-relaxed text-muted-foreground">Panduan aktivitas penjualan Honda untuk memberikan pelayanan terbaik kepada setiap konsumen.</p>
        </div>
        <p className="flex shrink-0 items-center gap-1.5 rounded-[10px] bg-red-50 px-4 py-3 text-xs font-bold text-primary">
          <Network className="size-3.5" aria-hidden="true" /> {journeyStages.length} Tahapan
        </p>
      </header>

      <Tabs value={activeIndex} onValueChange={(value) => setActiveIndex(Number(value))} className="gap-0">
        <TabsList aria-label="Tahapan Sales Journey" className="mb-4 grid w-full grid-flow-col auto-cols-[145px] snap-x snap-proximity items-stretch justify-start gap-2.5 overflow-x-auto overscroll-x-contain rounded-none bg-transparent p-0 pb-2.5 group-data-horizontal/tabs:h-auto min-[1280px]:grid-flow-row min-[1280px]:grid-cols-7 min-[1280px]:overflow-visible">
          {journeyStages.map((stage, index) => {
            const Icon = stageIcons[index];
            return (
              <TabsTrigger
                key={stage.id}
                ref={(element) => { triggers.current[index] = element; }}
                value={index}
                className="group/stage h-auto min-h-[106px] min-w-0 snap-start flex-col gap-2 rounded-xl border border-border bg-card px-1.5 py-3 text-center text-xs leading-tight font-bold whitespace-normal text-foreground hover:border-primary focus-visible:-outline-offset-2 data-active:border-primary data-active:bg-linear-to-br data-active:from-primary data-active:to-[#c90012] data-active:text-white data-active:hover:text-white group-data-[variant=default]/tabs-list:data-active:shadow-[0_5px_14px_rgba(230,0,18,.18)] after:hidden"
              >
                <Icon className="size-[22px] group-data-active/stage:text-white" aria-hidden="true" />
                <span className="flex items-center justify-center gap-1.5">
                  <span className="grid size-[19px] shrink-0 place-items-center rounded-full bg-primary text-[10px] text-white group-data-active/stage:bg-white group-data-active/stage:text-primary">{index + 1}</span>
                  <span className="group-data-active/stage:text-white">{stage.title}</span>
                </span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {journeyStages.map((stage, index) => {
          const isGrooming = stage.id === "grooming";
          return (
            <TabsContent key={stage.id} value={index} className="rounded-[15px] border bg-card p-3 shadow-[0_3px_12px_rgba(0,0,0,.03)] focus-visible:outline-2 focus-visible:outline-primary md:p-[17px]">
              <div className={isGrooming ? "" : "grid items-center gap-5 md:grid-cols-[38%_minmax(0,1fr)] xl:gap-[25px]"}>
                {!isGrooming && <Image src={stage.image} alt={`Ilustrasi tahap ${stage.title}`} width={1672} height={941} unoptimized className="h-auto w-full" />}
                <div className="min-w-0 py-2">
                  <span className="mb-2.5 inline-flex rounded-full bg-red-50 px-2.5 py-1.5 text-[10px] font-extrabold text-primary">TAHAP {String(index + 1).padStart(2, "0")}</span>
                  <h2 className="mb-2 text-xl font-extrabold tracking-tight md:text-2xl">{stage.title}</h2>
                  <p className="text-[13px] leading-[1.7] text-slate-600">{stage.description}</p>
                  {!isGrooming && (
                    <>
                      <h3 className="mt-5 mb-3 flex items-center gap-2.5 text-sm font-extrabold"><ListChecks className="size-3.5 text-primary" aria-hidden="true" /> SOP / Langkah Kerja</h3>
                      <JourneySteps steps={stage.tasks} />
                    </>
                  )}
                </div>
              </div>
              {isGrooming && (
                <div className="mt-6">
                  <Image src={stage.image} alt="Panduan Seragam Harian Sales People dari Senin hingga Minggu dan saat event" width={2170} height={725} loading={activeIndex === 0 ? "eager" : "lazy"} unoptimized className="mb-6 h-auto w-full rounded-[16px]" />
                  <div className="space-y-4">
                    {groomingStandards.map(({ title, description, steps }, standardIndex) => (
                      <section key={title} className="rounded-2xl border p-4 md:p-5">
                        <h3 className="mb-2 text-lg font-bold">{standardIndex + 1}. {title}</h3>
                        <p className="mb-4 text-[13px] leading-relaxed text-muted-foreground">{description}</p>
                        <JourneySteps steps={steps} />
                      </section>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-6 flex justify-end pb-2 md:px-5 md:pb-[22px]">
                <Button type="button" variant="outline" onClick={nextStage} className="min-h-11 gap-2 rounded-lg px-4 text-xs font-bold">
                  Tahap Berikutnya <ArrowRight className="size-3.5" aria-hidden="true" />
                </Button>
              </div>
            </TabsContent>
          );
        })}
      </Tabs>

      <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-muted-foreground">
        <Info className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
        Pilih tahapan untuk melihat panduan aktivitas dan standar penampilan kerja.
      </p>
    </>
  );
}
