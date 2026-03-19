"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { login, register } from "@/lib/api/modules/auth";
import { saveSession } from "@/lib/auth/session";

interface AuthFormProps {
  type: "login" | "register";
}

export function AuthForm({ type }: AuthFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [workspaceName, setWorkspaceName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const session =
        type === "login"
          ? await login({ email, password })
          : await register({ fullName, workspaceName, email, password });

      saveSession(session);
      router.push("/dashboard");
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes("401")) {
          setErrorMessage("Credenciais inválidas.");
        } else if (error.message.includes("409")) {
          setErrorMessage("Esse e-mail já está em uso.");
        } else if (error.message.includes("400")) {
          setErrorMessage("Preencha os campos corretamente.");
        } else {
          setErrorMessage("Não foi possível autenticar agora.");
        }
      } else {
        setErrorMessage("Não foi possível autenticar agora.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      {type === "register" ? (
        <Input
          placeholder="Nome completo"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          required
        />
      ) : null}
      <Input
        type="email"
        placeholder="E-mail profissional"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <Input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        minLength={6}
        required
      />
      {type === "register" ? (
        <Input
          placeholder="Nome da marca ou operação"
          value={workspaceName}
          onChange={(event) => setWorkspaceName(event.target.value)}
          required
        />
      ) : null}

      {errorMessage ? (
        <p className="text-sm font-medium text-red-700">{errorMessage}</p>
      ) : null}

      <Button className="w-full" type="submit" disabled={loading}>
        {loading
          ? "Processando..."
          : type === "login"
            ? "Entrar na plataforma"
            : "Criar conta"}
      </Button>
    </form>
  );
}
