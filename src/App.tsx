import {
	BrowserRouter,
	Routes,
	Route,
	Navigate,
	Outlet,
} from "react-router-dom"
import { AuthProvider, useAuth } from "./AuthContext"
import MainLayout from "./layouts/layout"
import Home from "./pages/home"
import Login from "./pages/login"
import { Dashboard } from "./pages/dashboard"

function PrivateRoute() {
	const { token } = useAuth()
	return token ? <Outlet /> : <Navigate to="/login" replace />
}

export default function App() {
	return (
		<AuthProvider>
			<BrowserRouter>
				<Routes>
					<Route element={<MainLayout />}>
						<Route path="/" element={<Home />} />

						<Route element={<PrivateRoute />}>
							<Route path="/dashboard" element={<Dashboard />} />
						</Route>

						<Route path="/login" element={<Login />} />
					</Route>

					<Route path="*" element={<Navigate to="/" />} />
				</Routes>
			</BrowserRouter>
		</AuthProvider>
	)
}
