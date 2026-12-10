import { lazy, Suspense } from 'react'
import { Route, Routes, useParams } from 'react-router-dom'
import { SuspenseLoading } from '../components/brand/SuspenseLoading.tsx'
import { AdminLayout } from '../layouts/AdminLayout.tsx'
import { AuthLayout } from '../layouts/AuthLayout.tsx'
import { PublicLayout } from '../layouts/PublicLayout.tsx'
import { AboutPage } from '../pages/AboutPage.tsx'
import { ArticleListPage, ArticlePage } from '../pages/ArticlePages.tsx'
import { ContactPage } from '../pages/ContactPage.tsx'
import { EducationPage } from '../pages/EducationPage.tsx'
import { HomePage } from '../pages/HomePage.tsx'
import { LatihanKakiPage } from '../pages/LatihanKakiPage.tsx'
import { LoginPage } from '../pages/LoginPage.tsx'
import { MonitoringPage } from '../pages/MonitoringPage.tsx'
import { PuskesmasDetailPage } from '../pages/PuskesmasDetailPage.tsx'
import { PuskesmasListPage } from '../pages/PuskesmasListPage.tsx'
import { RecommendationGuidePage } from '../pages/RecommendationGuidePage.tsx'
import { RegisterPage } from '../pages/RegisterPage.tsx'
import { NotFoundPage } from '../pages/NotFoundPage.tsx'
import { TestimonialsPage } from '../pages/TestimonialsPage.tsx'
import { ProtectedRoute } from './ProtectedRoute.tsx'

const AssessmentPage = lazy(() => import('../pages/AssessmentPage.tsx').then((module) => ({ default: module.AssessmentPage })))
const CirculationCheckPage = lazy(() => import('../pages/CirculationCheckPage.tsx').then((module) => ({ default: module.CirculationCheckPage })))

function MonitoringToolPage() {
  const { slug } = useParams()
  if (slug === 'sirkulasi') return <CirculationCheckPage />
  return <AssessmentPage />
}
const DashboardPage = lazy(() => import('../pages/admin/AdminPages.tsx').then((module) => ({ default: module.DashboardPage })))
const ScreeningPage = lazy(() => import('../pages/admin/AdminPages.tsx').then((module) => ({ default: module.ScreeningPage })))
const RecommendationsPage = lazy(() => import('../pages/admin/AdminPages.tsx').then((module) => ({ default: module.RecommendationsPage })))
const PuskesmasPage = lazy(() => import('../pages/admin/AdminPages.tsx').then((module) => ({ default: module.PuskesmasPage })))

export function AppRouter() {
  return (
    <Suspense fallback={<SuspenseLoading />}>
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="tentang-program" element={<AboutPage />} />
        <Route path="latihan-kaki" element={<LatihanKakiPage />} />
        <Route path="edukasi/:slug" element={<EducationPage />} />
        <Route path="artikel" element={<ArticleListPage />} />
        <Route path="artikel/:slug" element={<ArticlePage />} />
        <Route path="monitoring" element={<MonitoringPage />} />
        <Route path="monitoring/:slug" element={<MonitoringToolPage />} />
        <Route path="puskesmas" element={<PuskesmasListPage />} />
        <Route path="puskesmas/:slug" element={<PuskesmasDetailPage />} />
        <Route path="rekomendasi" element={<RecommendationGuidePage />} />
        <Route path="testimoni" element={<TestimonialsPage />} />
        <Route path="kontak" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route element={<AuthLayout />}>
        <Route path="masuk" element={<LoginPage />} />
        <Route path="daftar" element={<RegisterPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="admin" element={<DashboardPage />} />
          <Route path="admin/skrining" element={<ScreeningPage />} />
          <Route path="admin/rekomendasi" element={<RecommendationsPage />} />
          <Route path="admin/puskesmas" element={<PuskesmasPage />} />
        </Route>
      </Route>
    </Routes>
    </Suspense>
  )
}
