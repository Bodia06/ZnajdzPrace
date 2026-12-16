import { Font } from '@react-pdf/renderer'

export const FONT_FAMILY = 'Plus Jakarta Sans'

const MAX_WORD_LENGTH = 40
const WORD_CHUNKS = new RegExp(`.{1,${MAX_WORD_LENGTH}}`, 'gu')

const FONT_FILES = [
	{ file: '400Regular', fontWeight: 400 },
	{ file: '700Bold', fontWeight: 700 },
	{ file: '800ExtraBold', fontWeight: 800 }
]

let registered = false

export function registerFonts() {
	if (registered) return

	Font.register({
		family: FONT_FAMILY,
		fonts: FONT_FILES.map(({ file, fontWeight }) => ({
			src: `${window.location.origin}/fonts/cv/PlusJakartaSans_${file}.ttf`,
			fontWeight
		}))
	})
	Font.registerHyphenationCallback((word) =>
		word.length > MAX_WORD_LENGTH ? word.match(WORD_CHUNKS) : [word]
	)
	registered = true
}
