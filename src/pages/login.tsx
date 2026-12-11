import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../AuthContext"

export default function Login() {
	const { login } = useAuth()
	const navigate = useNavigate()
	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")
	const [error, setError] = useState("")

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault()
		const success = await login(email, password)
		if (success) {
			navigate("/dashboard")
		} else {
			setError("Email ou senha inválidos!")
		}
	}

	return (
		<form
			onSubmit={handleSubmit}
			className="flex flex-col gap-5 items-center mt-20">
			<input
				required
				type="email"
				value={email}
				onChange={(e) => setEmail(e.target.value)}
				placeholder="E-mail"
				className="w-60 border border-solid border-black p-3 w-md"
			/>
			<input
				type="password"
				value={password}
				onChange={(e) => setPassword(e.target.value)}
				placeholder="Senha"
				className="w-60 border border-solid border-black p-3 w-md"
			/>
			<button
				type="submit"
				className="w-60 border-2 border-solid border-black p-3 w-md cursor-pointer hover:border-0 hover:bg-[#333332] hover:text-white transition">
				Entrar
			</button>
			{error && <p className="text-black">{error}</p>}
		</form>
	)
}
