import { useState } from "react"
import { usePost } from "../../hooks/usePost"

interface UrlBody {
	originalUrl: string
}

interface UrlResponse {
	shortCode: string
}
export default function EnterUrl() {
	const [originalUrl, setOriginalUrl] = useState("")
	const [shortUrl, setShortUrl] = useState("")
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
					<p>{shortUrl ? shortUrl : ""}</p>
					<p>{error ? `Erro: ${error}` : ""}</p>
				</form>
			</div>
		</div>
	)
}
