type LinkFooterProps = {
	name: string
	to: string
}
export default function LinkFooter({ name, to }: LinkFooterProps) {
	return (
		<p className="text-sm hover:text-gray-300 transition">
			<a target="_blank" href={to}>
				{name}
			</a>
		</p>
	)
}
