import { useState, useCallback } from "react"
import axios, { AxiosError, type AxiosRequestConfig } from "axios"

interface UsePostResult<TData, TBody> {
	data: TData | null
	loading: boolean
	error: string | null
	post: (body: TBody, config?: AxiosRequestConfig) => Promise<TData | null>
	reset: () => void
}

export function usePost<TData = unknown, TBody = unknown>(
	url: string,
): UsePostResult<TData, TBody> {
	const [data, setData] = useState<TData | null>(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const post = useCallback(
		async (body: TBody, config?: AxiosRequestConfig) => {
			setLoading(true)
			setError(null)

			try {
				const response = await axios.post<TData>(url, body, config)
				setData(response.data)
				return response.data
			} catch (err) {
				const axiosError = err as AxiosError<{ message?: string }>
				setError(
					axiosError.response?.data?.message ??
						axiosError.message ??
						"Erro inesperado",
				)
				return null
			} finally {
				setLoading(false)
			}
		},
		[url],
	)

	const reset = useCallback(() => {
		setData(null)
		setError(null)
		setLoading(false)
	}, [])

	return { data, loading, error, post, reset }
}
