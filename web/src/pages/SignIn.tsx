import { useActionState } from "react";
import { z, ZodError } from "zod";
import { AxiosError } from "axios";

import { api } from "../services/api";
import { useAuth } from "../hooks/useAuth";

import { Input } from "../components/Input";
import { Button } from "../components/Button";

const signInSchema = z.object({
	email: z.string().email({ message: "E-mail inválido" }),
	password: z
		.string()
		.trim()
		.min(6, { message: "A senha deve conter no mínimo 6 caracteres" }),
});

export function SignIn() {
	const [state, formAction, isLoading] = useActionState(signIn, null); // onde está null aceita objetos. Isso substitui useState, e o state é o que a função signIn retorna. O formAction é a função que deve ser passada para o form, e o isLoading é um booleano que indica se a ação está em andamento.

	const auth = useAuth();

	async function signIn(prevState: any, formData: FormData) {
		try {
			const data = signInSchema.parse({
				email: formData.get("email"),
				password: formData.get("password"),
			});

			const response = await api.post("/sessions", data);

			auth.save(response.data);
		} catch (error) {
			console.log(error);

			if (error instanceof ZodError) {
				return { message: error.issues[0].message };
			}

			if (error instanceof AxiosError) {
				return { message: error.response?.data.message };
			}

			return { message: "Não foi possível entrar" };
		}

		// é o que fica salvo no state, e pode ser usado para mostrar mensagens de erro ou algo do tipo
	}
	return (
		<form action={formAction} className="w-full flex flex-col gap-4">
			<Input
				name="email"
				required
				legend="E-mail"
				type="email"
				placeholder="seu@email.com"
			/>

			<Input
				name="password"
				required
				legend="Senha"
				type="password"
				placeholder="123456"
			/>

			<p className="text-sm text-red-600 text-center my-4 font-medium">
				{state?.message}
			</p>

			<Button type="submit" isLoading={isLoading}>
				Entrar
			</Button>

			<a
				href="/signup"
				className="text-sm font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear"
			>
				Criar conta
			</a>
		</form>
	);
}
