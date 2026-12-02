import { PasswordInput } from "@/components/bibliotheek/password-input";

export default function PasswordInputDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <PasswordInput placeholder="Kies een sterk wachtwoord" defaultValue="Reactly-2026" />
    </div>
  );
}
