import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { HTTP_STATUS, REQUEST_STATUS } from '@/constants'
import { logoutRequest, sessionRequest } from '@/services/api/auth'

export const fetchSession = createAsyncThunk(
	'auth/fetchSession',
	async (_, { rejectWithValue }) => {
		try {
			return await sessionRequest()
		} catch (error) {
			if (error.status === HTTP_STATUS.unauthorized) return null
			return rejectWithValue(error.message)
		}
	},
	{
		condition: (options, { getState }) =>
			options?.force || getState().auth.status !== REQUEST_STATUS.loading
	}
)

const isCurrentRequest = (state, { meta }) => state.requestId === meta.requestId

export const logout = createAsyncThunk('auth/logout', async (_, { rejectWithValue }) => {
	try {
		await logoutRequest()
	} catch (error) {
		return rejectWithValue(error.message)
	}
})

const authSlice = createSlice({
	name: 'auth',
	initialState: { user: null, status: REQUEST_STATUS.idle, requestId: null },
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchSession.pending, (state, { meta }) => {
				state.status = REQUEST_STATUS.loading
				state.requestId = meta.requestId
			})
			.addCase(fetchSession.fulfilled, (state, action) => {
				if (!isCurrentRequest(state, action)) return
				state.status = REQUEST_STATUS.succeeded
				state.user = action.payload
				state.requestId = null
			})
			.addCase(fetchSession.rejected, (state, action) => {
				if (!isCurrentRequest(state, action)) return
				state.status = REQUEST_STATUS.failed
				state.user = null
				state.requestId = null
			})
			.addCase(logout.fulfilled, (state) => {
				state.status = REQUEST_STATUS.succeeded
				state.user = null
				state.requestId = null
			})
	}
})

export const selectUser = (state) => state.auth.user
export const selectAuthReady = (state) =>
	state.auth.status === REQUEST_STATUS.succeeded || state.auth.status === REQUEST_STATUS.failed

export default authSlice.reducer
