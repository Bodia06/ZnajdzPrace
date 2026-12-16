import { StyleSheet } from '@react-pdf/renderer'
import { FONT_FAMILY } from './fonts'

const PREVIEW_PX_TO_PDF_PT = 0.75

export const pt = (px) => px * PREVIEW_PX_TO_PDF_PT

export const alpha = (hex, opacity) => {
	const value = parseInt(hex.slice(1), 16)
	return `rgba(${value >> 16}, ${(value >> 8) & 255}, ${value & 255}, ${opacity})`
}

export const colors = {
	ink: '#0e0f1a',
	body: 'rgba(14, 15, 26, 0.8)',
	contact: 'rgba(14, 15, 26, 0.7)',
	faded: 'rgba(14, 15, 26, 0.55)',
	white: '#ffffff'
}

export const styles = StyleSheet.create({
	page: { fontFamily: FONT_FAMILY, fontSize: 10.5, color: colors.ink, backgroundColor: colors.white },
	section: { marginTop: 28 },
	titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
	title: {
		fontSize: 9.5,
		fontWeight: 800,
		letterSpacing: 1.1,
		textTransform: 'uppercase'
	},
	marker: { width: 3, height: 12, borderRadius: 1.5 },
	text: { fontSize: 10.5, lineHeight: 1.6, color: colors.body },
	chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
	chip: {
		fontSize: 9.5,
		fontWeight: 700,
		borderRadius: 10,
		paddingHorizontal: 10,
		paddingVertical: 4.5
	},
	compactChips: { gap: pt(6) },
	compactChip: {
		fontSize: pt(10.5),
		borderRadius: pt(10),
		paddingHorizontal: pt(10),
		paddingVertical: pt(4)
	},
	entryHead: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'flex-start',
		gap: 12
	},
	entryTitle: { flex: 1, fontSize: 12.5, fontWeight: 800, lineHeight: 1.35 },
	period: { fontSize: 9.5, color: colors.faded, lineHeight: 1.8 },
	subtitle: { fontSize: 10.5, fontWeight: 400, lineHeight: 1.4, marginTop: 2.5 },
	description: { marginTop: 7, gap: 3.5 },
	bullet: { flexDirection: 'row', gap: 6 },
	bulletDot: { width: 3, height: 3, borderRadius: 1.5, marginTop: 7, marginLeft: 2 },
	bulletText: { flex: 1 },
	languages: { gap: 5 },
	language: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
	contacts: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		columnGap: pt(20),
		rowGap: pt(4),
		marginTop: pt(14)
	}
})
