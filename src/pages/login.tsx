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
		try {
			await login(email, password)
			navigate("/dashboard")
		} catch {
			setError("E-mail ou senha inválidos")
		}
	}

	return (
		<form onSubmit={handleSubmit}>
			<input
				value={email}
				onChange={(e) => setEmail(e.target.value)}
				placeholder="E-mail"
			/>
			<input
				type="password"
				value={password}
				onChange={(e) => setPassword(e.target.value)}
				placeholder="Senha"
			/>
			<button type="submit">Entrar</button>
			{error && <p>{error}</p>}
		</form>
	)
}
