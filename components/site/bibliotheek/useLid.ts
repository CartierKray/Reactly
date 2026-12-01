"use client";

import * as React from "react";

import { LID_COOKIE } from "@/lib/all-access/aanbod";

/**
 * Heeft deze browser een All Access-pas? Leest het open hulpcookie; de echte
 * (ondertekende) pas controleert alleen de server. Na het laden pas bekend,
 * dus eerst `false`.
 */
export function useLid() {
  const [lid, setLid] = React.useState(false);
  React.useEffect(() => {
    setLid(document.cookie.split("; ").some((c) => c === `${LID_COOKIE}=1`));
  }, []);
  return lid;
}
