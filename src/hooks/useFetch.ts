    import { useState, useEffect, useCallback, useRef } from 'react'

    interface UseFetchOptions extends RequestInit {
    skip?: boolean
    }

    interface UseFetchReturn<T> {
    data: T | null
    loading: boolean
    error: Error | null
    refetch: () => void
    }

    function useFetch<T = unknown>(
    url: string,
    options: UseFetchOptions = {}
    ): UseFetchReturn<T> {
    const { skip = false, ...fetchOptions } = options
    
    const [data, setData] = useState<T | null>(null)
    const [loading, setLoading] = useState<boolean>(!skip)
    const [error, setError] = useState<Error | null>(null)


    const optionsRef = useRef(fetchOptions)
    optionsRef.current = fetchOptions

    const fetchData = useCallback(async () => {
        if (skip) return

        try {
        setLoading(true)
        setError(null)

        const response = await fetch(url, {
            headers: {
            'Content-Type': 'application/json',
            ...optionsRef.current.headers,
            },
            ...optionsRef.current,
        })

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`)
        }

        const result = await response.json()
        setData(result)
        } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'))
        } finally {
        setLoading(false)
        }
    }, [url, skip]) 

    useEffect(() => {
        let isMounted = true

        const execute = async () => {
        if (isMounted && !skip) {
            await fetchData()
        }
        }

        execute()

        return () => {
        isMounted = false
        }
    }, [fetchData, skip])

    return { data, loading, error, refetch: fetchData }
    }

    export default useFetch