import { Page, Text, View } from '@react-pdf/renderer'
import { Chips, Contacts, Languages, MainSections, Section } from '../components'
import { colors, pt, styles } from '../theme'
import { GENERATOR_LABELS } from '@/constants'

export default function BannerTemplate({ data, color }) {
	const hasAside = data.skills.length > 0 || data.languages.length > 0

	return (
		<Page size='A4' style={[styles.page, { paddingVertical: pt(40) }]}>
			<View
				style={{
					marginTop: -pt(40),
					backgroundColor: color,
					paddingHorizontal: pt(40),
					paddingVertical: pt(36),
					color: colors.white
				}}
			>
				<Text style={{ fontSize: pt(36), fontWeight: 800, lineHeight: 1.1 }}>{data.fullName}</Text>
				{data.jobTitle ? (
					<Text style={{ fontSize: pt(14), fontWeight: 700, marginTop: pt(8) }}>
						{data.jobTitle}
					</Text>
				) : null}
				<Contacts items={data.contacts} color='rgba(255, 255, 255, 0.85)' />
			</View>
			<View
				style={{
					position: 'relative',
					paddingTop: pt(20),
					paddingLeft: pt(40),
					paddingRight: hasAside ? pt(264) : pt(40)
				}}
			>
				<MainSections data={data} color={color} />
				{hasAside && (
					<View style={{ position: 'absolute', top: pt(20), right: pt(40), width: pt(192) }}>
						{data.skills.length > 0 && (
							<Section title={GENERATOR_LABELS.skills} color={color}>
								<Chips items={data.skills} color={color} opacity={0.1} compact />
							</Section>
						)}
						{data.languages.length > 0 && (
							<Section title={GENERATOR_LABELS.languages} color={color}>
								<Languages items={data.languages} levelColor={color} />
							</Section>
						)}
					</View>
				)}
			</View>
		</Page>
	)
}
