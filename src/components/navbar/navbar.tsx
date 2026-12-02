const links = [
	{ name: "Clickit", href: "home" },
	{ name: "Encurtar URL", href: "shortUrl" },
	{ name: "Sobre", href: "about" },
]

export default function NavBar() {
	return (
		<nav className="sticky top-0 w-screen bg-blue-400 p-5">
			<div>
				<ul className="flex flex-row gap-20">
					{links.map((link) => (
						<li key={link.name}>
							<span className="text-white cursor-pointer hover:text-gray">
								{link.name}
							</span>
						</li>
					))}
				</ul>
			</div>
		</nav>
	)
}
