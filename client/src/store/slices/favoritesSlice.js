import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { HTTP_STATUS } from '@/constants'
import { addFavorite, getFavoriteIds, removeFavorite } from '@/services/api/favorites'

export const fetchFavorites = createAsyncThunk(
	'favorites/fetch',
	async (userId, { getState, rejectWithValue }) => {
		const isCurrent = () => getState().auth.user?.id === userId
		try {
			const ids = await getFavoriteIds()
			return isCurrent() ? { ownerId: userId, ids } : null
		} catch (error) {
			if (!isCurrent()) return null
			if (error.status === HTTP_STATUS.unauthorized) return { ownerId: userId, ids: [] }
			return rejectWithValue({ ownerId: userId, message: error.message })
		}
	}
)

export const toggleFavorite = createAsyncThunk(
	'favorites/toggle',
	async (offerId, { getState, dispatch, rejectWithValue }) => {
		const wasActive = getState().favorites.ids.includes(offerId)
		dispatch(favoriteSet({ id: offerId, active: !wasActive }))

		try {
			await (wasActive ? removeFavorite(offerId) : addFavorite(offerId))
		} catch (error) {
			dispatch(favoriteSet({ id: offerId, active: wasActive }))
			return rejectWithValue(error.message)
		}
	}
)

const favoritesSlice = createSlice({
	name: 'favorites',
	initialState: { ownerId: null, ids: [], error: null, pending: 0 },
	reducers: {
		favoritesLoaded(state, { payload }) {
			state.ownerId = payload.ownerId
			state.ids = payload.ids
			state.error = null
		},
		favoriteSet(state, { payload: { id, active } }) {
			const present = state.ids.includes(id)
			if (active && !present) state.ids.unshift(id)
			if (!active && present) state.ids = state.ids.filter((item) => item !== id)
		}
	},
	extraReducers: (builder) => {
		builder
			.addCase(toggleFavorite.pending, (state) => {
				state.pending += 1
			})
			.addCase(toggleFavorite.fulfilled, (state) => {
				state.pending = Math.max(0, state.pending - 1)
			})
			.addCase(toggleFavorite.rejected, (state) => {
				state.pending = Math.max(0, state.pending - 1)
			})
			.addCase(fetchFavorites.fulfilled, (state, { payload }) => {
				if (!payload) return
				if (state.pending > 0 && state.ownerId === payload.ownerId) return
				state.ownerId = payload.ownerId
				state.ids = payload.ids
				state.error = null
			})
			.addCase(fetchFavorites.rejected, (state, { payload }) => {
				if (!payload) return
				state.ownerId = payload.ownerId
				state.ids = []
				state.error = payload.message
			})
	}
})

export const { favoritesLoaded, favoriteSet } = favoritesSlice.actions

export const selectFavoriteIds = (state) => state.favorites.ids
export const selectFavoritesOwner = (state) => state.favorites.ownerId
export const selectFavoritesError = (state) => state.favorites.error

export default favoritesSlice.reducer
