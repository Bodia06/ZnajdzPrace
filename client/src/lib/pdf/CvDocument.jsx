import { Document } from '@react-pdf/renderer'
import { registerFonts } from './fonts'
import BannerTemplate from './templates/BannerTemplate'
import MinimalTemplate from './templates/MinimalTemplate'
import SidebarTemplate from './templates/SidebarTemplate'
import { GENERATOR_TEMPLATE_IDS } from '@/constants'

const TEMPLATES = {
	[GENERATOR_TEMPLATE_IDS.sidebar]: SidebarTemplate,
	[GENERATOR_TEMPLATE_IDS.banner]: BannerTemplate,
	[GENERATOR_TEMPLATE_IDS.minimal]: MinimalTemplate
}

export default function CvDocument({ template, data, color }) {
	registerFonts()
	const Template = TEMPLATES[template] ?? SidebarTemplate

	return (
		<Document title={`CV ${data.fullName}`} author={data.fullName} language='pl'>
			<Template data={data} color={color} />
		</Document>
	)
}
