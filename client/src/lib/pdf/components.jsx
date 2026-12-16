import { Text, View } from '@react-pdf/renderer'
import { alpha, styles } from './theme'
import { GENERATOR_LABELS } from '@/constants'
import { periodOf } from '@/lib/cv'

const BULLET = /^\s*[-–•*]\s+/

export const Section = ({ title, color, children }) => (
	<View style={styles.section}>
		<View style={styles.titleRow} wrap={false} minPresenceAhead={50}>
			<View style={[styles.marker, { backgroundColor: color }]} />
			<Text style={[styles.title, { color }]}>{title}</Text>
		</View>
		{children}
	</View>
)

export const Chips = ({ items, color, compact = false, opacity = 0.08 }) => (
	<View style={compact ? [styles.chips, styles.compactChips] : styles.chips}>
		{items.map((item) => (
			<Text
				key={item}
				style={[
					styles.chip,
					compact ? styles.compactChip : {},
					{ color, backgroundColor: alpha(color, opacity) }
				]}
			>
				{item}
			</Text>
		))}
	</View>
)

export const Languages = ({ items, levelColor }) => (
	<View style={styles.languages}>
		{items.map((language) => (
			<View key={language.id} style={styles.language}>
				<Text style={{ flex: 1 }}>{language.name}</Text>
				<Text style={{ color: levelColor, fontWeight: 700 }}>{language.level}</Text>
			</View>
		))}
	</View>
)

export const Contacts = ({ items, color }) =>
	items.length > 0 && (
		<View style={styles.contacts}>
			{items.map((contact) => (
				<Text key={contact} style={{ color }}>
					{contact}
				</Text>
			))}
		</View>
	)

const Description = ({ text, color }) => (
	<View style={styles.description}>
		{text
			.split('\n')
			.filter((line) => line.trim())
			.map((line, index) =>
				BULLET.test(line) ? (
					<View key={index} style={styles.bullet}>
						<View style={[styles.bulletDot, { backgroundColor: color }]} />
						<Text style={[styles.text, styles.bulletText]}>{line.replace(BULLET, '')}</Text>
					</View>
				) : (
					<Text key={index} style={styles.text}>
						{line}
					</Text>
				)
			)}
	</View>
)

const Entries = ({ items, title, subtitle, color, gap }) =>
	items.map((entry, index) => {
		const period = periodOf(entry, GENERATOR_LABELS.present)

		return (
			<View key={entry.id} style={{ marginTop: index ? gap : 0 }}>
				<View wrap={false} minPresenceAhead={30}>
					<View style={styles.entryHead}>
						<Text style={styles.entryTitle}>{entry[title]}</Text>
						{period ? <Text style={styles.period}>{period}</Text> : null}
					</View>
					{entry[subtitle] ? (
						<Text style={[styles.subtitle, { color }]}>{entry[subtitle]}</Text>
					) : null}
				</View>
				{entry.description ? <Description text={entry.description} color={color} /> : null}
			</View>
		)
	})

export const MainSections = ({ data, color }) => (
	<>
		{data.summary ? (
			<Section title={GENERATOR_LABELS.summary} color={color}>
				<Text style={styles.text}>{data.summary}</Text>
			</Section>
		) : null}
		{data.experience.length > 0 && (
			<Section title={GENERATOR_LABELS.experience} color={color}>
				<Entries items={data.experience} title='position' subtitle='company' color={color} gap={14} />
			</Section>
		)}
		{data.education.length > 0 && (
			<Section title={GENERATOR_LABELS.education} color={color}>
				<Entries items={data.education} title='school' subtitle='degree' color={color} gap={10} />
			</Section>
		)}
	</>
)
