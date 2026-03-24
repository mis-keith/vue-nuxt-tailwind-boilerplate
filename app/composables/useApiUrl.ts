export default function useApiUrl() {
  const config = useRuntimeConfig()
  return config.public.apiBase  // points to http://localhost:6001/api
}