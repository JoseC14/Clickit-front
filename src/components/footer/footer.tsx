import LinkFooter from "./linkFooter"

export default function Footer() {
	return (
		<footer className="w-full p-2 bg-blue-400 text-center text-white fixed bottom-0">
			<p>José Carlos Pereira Vieira</p>
			<div className="flex flex-row justify-center gap-5">
				<ul className=" flex  flex-col items-start ">
					<li className="flex flex-row justify-center gap-3">
						<LinkFooter name="Github" to="https://github.com/JoseC14" />
					</li>
					<li className="flex flex-row justify-center gap-3">
						<LinkFooter
							name="Linkedin"
							to="https://www.linkedin.com/in/jose-carlos-pereira-vieira-b4271b299"
						/>
					</li>
				</ul>
				<ul className=" flex  flex-col items-start ">
					<li className="flex flex-row justify-center gap-3">
						<LinkFooter name="Email" to="mailto:josezetav8474@gmail.com" />
					</li>
					<li className="flex flex-row justify-center gap-3">
						<LinkFooter
							name="Instagram"
							to="https://instagram.com/ze_carlos404"
						/>
					</li>
				</ul>
			</div>
		</footer>
	)
}
