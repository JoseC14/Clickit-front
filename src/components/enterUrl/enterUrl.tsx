import { useState } from "react"
import { usePost } from "../../hooks/usePost"
import copy from "../../assets/copy.svg"
import check from "../../assets/check.svg"

interface UrlBody {
	originalUrl: string
}

interface UrlResponse {
	shortCode: string
}
export default function EnterUrl() {
	const [originalUrl, setOriginalUrl] = useState("")
	const [shortUrl, setShortUrl] = useState("")
	const [isCopied, setIsCopied] = useState(false)
	const { post, loading, error } = usePost<UrlResponse, UrlBody>(
		"http://localhost:3000/url",
	)

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		const result = await post({ originalUrl })

		if (result) {
			setShortUrl(`http://localhost:3000/url/${result}`)
		}
	}
	return (
		<div className=" mt-10 flex  flex-col items-center justify-center">
			<h3>Digite a url para encurtar</h3>
			<div>
				<div className="flex flex-row">
					<form onSubmit={handleSubmit}>
						<input
							value={originalUrl}
							onChange={(e) => setOriginalUrl(e.target.value)}
							className="w-60 border border-solid border-black p-3 w-md"></input>
						<button
							type="submit"
							className="text-center bg-[#333332] hover:text-gray-400 hover:bg-[#111111] transition text-white p-3 cursor-pointer">
							{loading ? "Carregando" : "Encurtar"}
						</button>
					</form>
				</div>

				{shortUrl ? (
					<div className="mt-5 flex">
						<p>{error ? `Erro: ${error}` : ""}</p>
						<input
							disabled
							className="border border-solid border-black w-sm h-8"
							value={shortUrl}
						/>

						<button
							title="Copiar"
							onClick={() => {
								navigator.clipboard.writeText(shortUrl)
								setIsCopied(true)
							}}
							type="submit"
							className="text-center bg-[#333332] hover:text-gray-400 hover:bg-[#111111] transition text-white p-1 cursor-pointer">
							<img
								className="float-right self-center"
								src={isCopied ? check : copy}
								width={20}
								height={20}></img>
						</button>
					</div>
				) : (
					<></>
				)}
			</div>
		</div>
	)
}
