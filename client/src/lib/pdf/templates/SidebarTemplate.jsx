import { Page, Text, View } from '@react-pdf/renderer'
import { Languages, MainSections } from '../components'
import { colors, pt, styles } from '../theme'
import { GENERATOR_LABELS } from '@/constants'

const WIDTH = pt(240)

const SideTitle = ({ children }) => (
	<Text
		style={[
			styles.title,
			{
				color: 'rgba(255, 255, 255, 0.65)',
				paddingBottom: 5,
				marginBottom: 3,
				borderBottomWidth: 0.75,
				borderBottomColor: 'rgba(255, 255, 255, 0.2)'
			}
		]}
	>
		{children}
	</Text>
)

const Initials = ({ value }) => (
	<View
		style={{
			width: pt(80),
			height: pt(80),
			borderRadius: pt(40),
			backgroundColor: 'rgba(255, 255, 255, 0.2)',
			alignItems: 'center',
			justifyContent: 'center'
		}}
	>
		<Text style={{ fontSize: pt(30), fontWeight: 800 }}>{value}</Text>
	</View>
)

export default function SidebarTemplate({ data, color }) {
	const groups = [
		{ title: GENERATOR_LABELS.contact, lines: data.contacts },
		{ title: GENERATOR_LABELS.skills, lines: data.skills }
	].filter((group) => group.lines.length > 0)

	return (
		<Page
			size='A4'
			style={[styles.page, { paddingLeft: WIDTH + 28, paddingRight: 30, paddingVertical: 36 }]}
		>
			<View
				fixed
				style={{
					position: 'absolute',
					top: 0,
					bottom: 0,
					left: 0,
					width: WIDTH,
					backgroundColor: color
				}}
			/>
			<View
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					width: WIDTH,
					paddingHorizontal: 20,
					paddingVertical: 36,
					gap: 22,
					fontSize: 9,
					color: colors.white
				}}
			>
				{data.initials ? <Initials value={data.initials} /> : null}
				{groups.map((group) => (
					<View key={group.title} style={{ gap: 5 }}>
						<SideTitle>{group.title}</SideTitle>
						{group.lines.map((line) => (
							<Text key={line} style={{ lineHeight: 1.35 }}>
								{line}
							</Text>
						))}
					</View>
				))}
				{data.languages.length > 0 && (
					<View style={{ gap: 5 }}>
						<SideTitle>{GENERATOR_LABELS.languages}</SideTitle>
						<Languages items={data.languages} levelColor='rgba(255, 255, 255, 0.7)' />
					</View>
				)}
			</View>
			<Text style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.15 }}>{data.fullName}</Text>
			{data.jobTitle ? (
				<Text style={{ fontSize: 11.5, fontWeight: 700, color, marginTop: 6 }}>
					{data.jobTitle}
				</Text>
			) : null}
			<MainSections data={data} color={color} />
		</Page>
	)
}
