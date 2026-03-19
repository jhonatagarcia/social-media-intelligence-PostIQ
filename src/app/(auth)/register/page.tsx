import { AuthCard } from "@/components/auth/auth-card";
import { AuthForm } from "@/components/forms/auth-form";

export default function RegisterPage() {
  return (
    <AuthCard
      title="Crie sua operação inteligente de conteúdo."
      description="Configure sua conta, conecte redes sociais e comece a receber recomendações preditivas."
      footerHref="/login"
      footerLabel="Já possui conta?"
      footerLinkText="Fazer login"
    >
      <AuthForm type="register" />
    </AuthCard>
  );
}
