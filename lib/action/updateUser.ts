export const updateUser = async ({ data }: { data: { phone: string; username: string } }) => {
  const response = await fetch('/api/update-user', {
    method: 'PATCH',
    body: JSON.stringify(data),
    headers: {
      'Content-Type': 'application/json',
    },
  })

  const result = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(result?.message || 'Could not save your changes. Try again.')
  }

  return result
}
