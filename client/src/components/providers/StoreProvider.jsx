'use client'

import { useEffect, useState } from 'react'
import { Provider } from 'react-redux'
import ConversationsProvider from './ConversationsProvider'
import FavoritesSync from './FavoritesSync'
import { makeStore } from '@/store'
import { fetchSession } from '@/store/slices/authSlice'

export default function StoreProvider({ children }) {
	const [store] = useState(makeStore)

	useEffect(() => {
		store.dispatch(fetchSession())
	}, [store])

	return (
		<Provider store={store}>
			<FavoritesSync />
			<ConversationsProvider>{children}</ConversationsProvider>
		</Provider>
	)
}
