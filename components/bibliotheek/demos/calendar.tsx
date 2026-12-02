"use client";

import * as React from "react";

import { Calendar } from "@/components/bibliotheek/calendar";

export default function CalendarDemo() {
  const [vandaag] = React.useState(() => new Date());
  return (
    <div className="flex size-full items-center justify-center p-8">
      <Calendar minDate={vandaag} />
    </div>
  );
}
