import { Lock, Mail, User } from "lucide-react";

import { FloatingInput } from "@/components/bibliotheek/floating-input";

export default function FloatingInputDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-sm space-y-4 rounded-3xl border border-neutral-200 bg-white p-7 dark:border-white/10 dark:bg-neutral-950">
        <p className="text-lg font-semibold text-neutral-950 dark:text-white">Maak een account</p>
        <FloatingInput label="Naam" icon={<User />} autoComplete="name" />
        <FloatingInput label="E-mailadres" type="email" icon={<Mail />} hint="We delen je adres nooit." />
        <FloatingInput label="Wachtwoord" type="password" icon={<Lock />} error="Minimaal 8 tekens." />
      </div>
    </div>
  );
}
