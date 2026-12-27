import { createContext, type ReactNode, useContext, useMemo } from 'react'
import type { Container } from '@/shared/di/Container'
import { buildContainer } from '@/shared/di/wiring'

const Ctx = createContext<Container | null>(null)

export function ContainerProvider({
  children,
  container,
}: {
  children: ReactNode
  container?: Container
}) {
  const value = useMemo(() => container ?? buildContainer(), [container])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// biome-ignore lint/style/useComponentExportOnlyModules: kept next to its provider
export function useContainer(): Container {
  const c = useContext(Ctx)
  if (!c) throw new Error('useContainer must be used within ContainerProvider')
  return c
}
