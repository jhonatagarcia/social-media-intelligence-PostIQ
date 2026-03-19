import { AuthCard } from "@/components/auth/auth-card";
import { AuthForm } from "@/components/forms/auth-form";

export default function LoginPage() {
  return (
    <AuthCard
      title="Entre para acompanhar o que realmente move sua audiência."
      description="Acesse seus painéis, simulações e recomendações consolidadas em um só lugar."
      footerHref="/register"
      footerLabel="Ainda não tem conta?"
      footerLinkText="Criar acesso"
    >
      <AuthForm type="login" />
    </AuthCard>
  );
}
