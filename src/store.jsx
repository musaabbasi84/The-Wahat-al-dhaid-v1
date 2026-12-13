import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { brandById, brands } from './data/brands'
import { products, productById } from './data/products'
import { scrollToId } from './hooks/utils'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

export function StoreProvider({ children }) {
  const [category, setCategoryState] = useState('all')
  const [brandFilter, setBrandFilter] = useState('all')
  const [productId, setProductId] = useState('chunki-mango')

  const visible = useMemo(
    () => products.filter((p) => (category === 'all' || brandById[p.brand].category === category) && (brandFilter === 'all' || p.brand === brandFilter)),
    [category, brandFilter],
  )

  // Keep the selected product inside the visible set.
  useEffect(() => {
    if (visible.length && !visible.some((p) => p.id === productId)) setProductId(visible[0].id)
  }, [visible, productId])

  const setCategory = useCallback((c) => { setCategoryState(c); setBrandFilter('all') }, [])

  const selectProduct = useCallback((id, scrollTo) => {
    const p = productById[id]; if (!p) return
    setCategoryState('all'); setBrandFilter('all'); setProductId(id)
    if (scrollTo) setTimeout(() => scrollToId(scrollTo), 40)
  }, [])

  const selectBrand = useCallback((brandId, scrollTo = 'products') => {
    const first = products.find((p) => p.brand === brandId); if (!first) return
    setCategoryState('all'); setBrandFilter(brandId); setProductId(first.id)
    if (scrollTo) setTimeout(() => scrollToId(scrollTo), 40)
  }, [])

  const step = useCallback((dir) => {
    const i = visible.findIndex((p) => p.id === productId)
    if (i < 0 || !visible.length) return
    setProductId(visible[(i + dir + visible.length) % visible.length].id)
  }, [visible, productId])

  const value = useMemo(
    () => ({ category, setCategory, brandFilter, setBrandFilter, visible, productId, setProductId, product: productById[productId], selectProduct, selectBrand, step, brands }),
    [category, setCategory, brandFilter, visible, productId, selectProduct, selectBrand, step],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
