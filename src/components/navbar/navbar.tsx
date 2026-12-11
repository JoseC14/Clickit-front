import { useState } from "react"
import { Link } from "react-router-dom"
const links = [
	{ name: "Clickit", href: "#" },
	{ name: "Encurtar URL", href: "/" },
	{ name: "Sobre", href: "/about" },
]

export default function NavBar() {
	const [toggle, setToggle] = useState(false)
	return (
		<nav className="sticky top-0 w-screen bg-[#333332] p-5">
			<ul className="hidden md:flex flex-start flex-row items-center gap-20 ">
				{links.map((link) => (
					<li key={link.name}>
						<span
							className={`${link.name === "Clickit" ? "p-5 text-2xl hover:text-gray-300 text-white" : "text-white hover:text-gray-300"}  cursor-pointer`}>
							<Link to={link.href}>{link.name}</Link>
						</span>
					</li>
				))}
			</ul>

			<div className=" flex flex-col  gap-10 md:hidden left-0 w-full m-5 ">
				<div className="flex flex-row justify-between">
					<button
						type="button"
						onClick={() => setToggle(!toggle)}
						className=" active:scale-90 transition">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="30"
							height="30"
							viewBox="0 0 30 30">
							<path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z" />
						</svg>
					</button>

					<p className="text-xl p-2">Clickit</p>
				</div>
				{toggle ? (
					<>
						<ul className="flex flex-col gap-5 space-y-4 text-lg ">
							{links.map((link) =>
								link.name === "Clickit" ? (
									<></>
								) : (
									<li key={link.name}>
										<span className="text-white hover:text-gray-300">
											{link.name}
										</span>
									</li>
								),
							)}
						</ul>
					</>
				) : (
					<></>
				)}
			</div>
		</nav>
	)
}
