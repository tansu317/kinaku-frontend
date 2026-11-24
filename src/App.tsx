import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { BrandLoading } from './components/brand/BrandLoading.tsx'
import { RouteLoading } from './components/brand/RouteLoading.tsx'
import { IntroSplash } from './components/intro/IntroSplash.tsx'
import { AppRouter } from './routes/AppRouter.tsx'
import { fetchMe } from './services/authService.ts'
import { useAuthStore } from './stores/authStore.ts'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
})

function AuthBootstrap() {
  const setUser = useAuthStore((state) => state.setUser)
  const setReady = useAuthStore((state) => state.setReady)

  useEffect(() => {
    fetchMe()
      .then((user) => setUser(user))
      .catch(() => setUser(null))
      .finally(() => setReady(true))
  }, [setReady, setUser])

  return <AppRouter />
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <IntroSplash />
        <RouteLoading />
        <BrandLoading />
        <AuthBootstrap />
      </BrowserRouter>
    </QueryClientProvider>
  )
}
