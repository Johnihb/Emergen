'use client'

import useLeafletStore from '@/store/leafletStore'
import { Loader2 } from 'lucide-react'

export default function LoadMoreButton() {
  const loadMoreService = useLeafletStore((state) => state.updateServicesDetails)
  const selectedService = useLeafletStore((state) => state.selectedService)
  const canLoadMore = useLeafletStore((state) => state.canLoadMore)
  const isLoading = useLeafletStore((state) => state.isLoading)

  async function handleClick() {
    try {
      await loadMoreService(true)
    } catch (error) {
      console.warn('Unable to load more services. Please try again later.', error)
    }
  }

  return (
    <button
      className="app-button app-button--quiet map-load"
      type="button"
      onClick={handleClick}
      disabled={!selectedService || !canLoadMore || isLoading}
    >
      {isLoading ? (
        <>
          <Loader2 className="spin" size={15} aria-hidden="true" />
          Searching…
        </>
      ) : (
        'Load more'
      )}
    </button>
  )
}
