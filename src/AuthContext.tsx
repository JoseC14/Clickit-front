import { createContext, useContext, useState } from "react"
import { usePost } from "./hooks/usePost"
const AuthContext = createContext<any>(null)
interface LoginBody {
	email: string
	password: string
}

interface LoginResponse {
	access_token: string
}
export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [token, setToken] = useState(localStorage.getItem("token"))
	const { post, loading, error } = usePost<LoginResponse, LoginBody>(
		"http://localhost:3000/auth/login",
	)

	async function login(email: string, password: string) {
		const result = await post({
			email,
			password,
		})

		if (result) {
			localStorage.setItem("token", result.access_token)
			setToken(result.access_token)
			return true
		}
		return false
	}

	function logout() {
		localStorage.removeItem("token")
		setToken(null)
	}

	return (
		<AuthContext.Provider value={{ token, login, logout }}>
			{children}
		</AuthContext.Provider>
	)
}

export const useAuth = () => useContext(AuthContext)
