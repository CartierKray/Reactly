/**
 * lib/account/cache.ts  (alleen server)
 *
 * Eén keer per verzoek: de layout en de pagina van /account vragen allebei
 * naar de sessie en het lid; React's cache voorkomt dubbele Stripe-calls.
 */

import { cache } from "react";

import { lidGegevens } from "./gegevens";
import { accountSessie } from "./sessie";

export const huidigeSessie = cache(accountSessie);
export const gegevensVan = cache((klant: string) => lidGegevens(klant).catch(() => null));
