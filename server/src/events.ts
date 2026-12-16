import { EventEmitter } from 'node:events'

export const OFFERS_CHANGED = 'offers-changed'
export const MY_OFFERS_CHANGED = 'my-offers-changed'
export const FAVORITES_CHANGED = 'favorites-changed'
export const CONVERSATIONS_CHANGED = 'conversations-changed'

export const events = new EventEmitter()

events.setMaxListeners(0)
