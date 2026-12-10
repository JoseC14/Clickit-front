import "./App.css"
import NavBar from "./components/navbar/navbar"
import Footer from "./components/footer/footer"
import EnterUrl from "./components/enterUrl/enterUrl"
function App() {
	return (
		<div className="font-[roboto]">
			<NavBar />
			<EnterUrl />
			<Footer />
		</div>
	)
}

export default App
