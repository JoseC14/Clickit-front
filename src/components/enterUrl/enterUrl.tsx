export default function EnterUrl() {
	return (
		<div className=" mt-10 flex  flex-col items-center justify-center">
			<h3>Digite a url para encurtar</h3>
			<div className="flex flex-row">
				<input className="w-60 border border-solid border-black p-3 w-md"></input>
				<button className="text-center bg-[#333332] hover:text-gray-400 hover:bg-[#111111] transition text-white p-3 cursor-pointer">
					Encurtar
				</button>
			</div>
		</div>
	)
}
