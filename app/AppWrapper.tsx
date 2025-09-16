import { Header } from '@/components/Header'
import { ReactNode } from 'react'
import type { NavSection } from '@/types'

interface AppWrapperProps {
  children: ReactNode
  activeSection?: NavSection
}

export function AppWrapper({ children, activeSection = "home" }: AppWrapperProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors">
      <Header activeSection={activeSection} />
      <main className="pt-16 sm:pt-18 lg:pt-20">
        {children}
      </main>
    </div>
  )
}
