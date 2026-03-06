import { Request, Response } from "express";
import { AppError } from "@/utils/AppError";
import { authConfig } from "@/configs/auth";
import { prisma } from "@/database/prisma";
import { sign } from "jsonwebtoken";
import { compare } from "bcrypt";
import { z } from "zod";

class SessionsController {
	async create(request: Request, response: Response) {
		const bodySchema = z.object({
			email: z.string().email({ message: "E-mail inválido" }),
			password: z.string(), //Não é necessário validar com o zod pois a validação é feita no banco de dados,
		});

		const { email, password } = bodySchema.parse(request.body);

		const user = await prisma.user.findFirst({ where: { email } });

		if (!user) {
			throw new AppError("E-mail ou senha inválido", 401);
		}

		const passwordMatch = await compare(password, user.password);

		if (!passwordMatch) {
			throw new AppError("E-mail ou senha inválido", 401);
		}

		const { secret, expiresIn } = authConfig.jwt;

		const token = sign({ role: user.role }, secret, {
			subject: user.id,
			expiresIn,
		});

		//Retira o password do response
		const { password: _, ...userWithoutPassword } = user;

		response.json({ token, user: userWithoutPassword });
	}
}

export { SessionsController };
