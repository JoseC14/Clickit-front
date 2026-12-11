import { Outlet } from "react-router-dom"
import NavBar from "../components/navbar/navbar"
import Footer from "../components/footer/footer"

export default function MainLayout() {
	return (
		<div>
			<NavBar />
			<main>
				<Outlet />
			</main>
			<Footer />
		</div>
	)
}
