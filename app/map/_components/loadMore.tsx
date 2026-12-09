'use client'

import useLeafletStore from '@/store/leafletStore'

export default function LoadMoreButton() {
  const loadMoreService = useLeafletStore((state) => state.updateServicesDetails)
  const selectedService = useLeafletStore((state) => state.selectedService)
  const canLoadMore = useLeafletStore((state) => state.canLoadMore)

  async function handleClick() {
    try {
      await loadMoreService()
    } catch (error) {
      console.warn('Unable to load more services. Please try again later.', error)
    }
  }

  return (
    <button
      className="app-button app-button--quiet map-load"
      type="button"
      onClick={handleClick}
      disabled={!selectedService || !canLoadMore}
    >
      Load more
    </button>
  )
}
