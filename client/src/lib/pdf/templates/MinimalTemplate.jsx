import { Page, Text, View } from '@react-pdf/renderer'
import { Chips, Contacts, MainSections, Section } from '../components'
import { alpha, colors, styles } from '../theme'
import { GENERATOR_LABELS } from '@/constants'

const languageText = (language) => `${language.name} – ${language.level}`

export default function MinimalTemplate({ data, color }) {
	return (
		<Page size='A4' style={[styles.page, { paddingHorizontal: 48, paddingVertical: 46 }]}>
			<View
				style={{
					borderBottomWidth: 0.75,
					borderBottomColor: alpha(color, 0.15),
					paddingBottom: 22
				}}
			>
				<Text style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.1 }}>{data.fullName}</Text>
				{data.jobTitle ? (
					<Text style={{ fontSize: 14, color: colors.body, marginTop: 8 }}>{data.jobTitle}</Text>
				) : null}
				<Contacts items={data.contacts} color={colors.contact} />
			</View>
			<MainSections data={data} color={color} />
			{data.skills.length > 0 && (
				<Section title={GENERATOR_LABELS.skills} color={color}>
					<Chips items={data.skills} color={color} />
				</Section>
			)}
			{data.languages.length > 0 && (
				<Section title={GENERATOR_LABELS.languages} color={color}>
					<Text style={styles.text}>{data.languages.map(languageText).join('  ·  ')}</Text>
				</Section>
			)}
		</Page>
	)
}
