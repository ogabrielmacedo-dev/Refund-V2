import { Request, Response } from "express";
import { UserRole } from "@prisma/client";
import { prisma } from "@/database/prisma";
import { AppError } from "@/utils/AppError";
import { hash } from "bcrypt";
import { z } from "zod";

class UsersController {
	async create(request: Request, response: Response) {
		const bodySchema = z.object({
			name: z.string().trim().min(3, { message: "Nome é obrigatório" }),
			email: z
				.string()
				.trim()
				.email({ message: "E-mail inválido" })
				.toLowerCase(),
			password: z
				.string()
				.min(6, { message: "A senha deve ter pelo menos 6 caracteres" }),
			role: z
				.enum([UserRole.employee, UserRole.manager])
				.default(UserRole.employee),
		});

		const { name, email, password, role } = bodySchema.parse(request.body);

		const userWithSameEmail = await prisma.user.findFirst({ where: { email } });

		if (userWithSameEmail) {
			throw new AppError("Já existe um usuário cadastrado com este e-mail.");
		}

		// Hash the password before storing it
		const hashedPassword = await hash(password, 10);

		await prisma.user.create({
			data: {
				name,
				email,
				password: hashedPassword,
				role,
			},
		});

		response.status(201).json();
	}
}

export { UsersController };
