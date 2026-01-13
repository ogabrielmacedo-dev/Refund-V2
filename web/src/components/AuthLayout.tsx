import { Outlet } from "react-router";

import logoSvg from "../assets/logo.svg";

export function AuthLayout() {
	return (
		<div className="w-screen h-screen bg-gray-400 flex flex-col justify-center items-center">
			<main className="bg-gray-500 p-8 rounded-md flex items-center flex-col md:min-w-115.5 ">
				<img className="my-8" src={logoSvg} alt="Logo" />

				<Outlet />
			</main>
		</div>
	);
}
