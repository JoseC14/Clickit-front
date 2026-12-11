import { Link } from "react-router-dom"
import LinkFooter from "./linkFooter"

export default function Footer() {
	return (
		<footer className=" p-10 w-full bg-[#333332] p-0 text-center text-white fixed bottom-0 flex flex-row justify-around">
			<div className="flex flex-col ">
				<h3>Contato</h3>
				<div className="flex flex-row  justify-center gap-5">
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
			</div>
			<div className="flex flex-col">
				<p className=" p-5">José Carlos Pereira Vieira</p>

				<Link to={"/login"}>Painel do Administrador</Link>
			</div>
		</footer>
	)
}
