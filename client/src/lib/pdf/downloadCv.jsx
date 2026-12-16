import { pdf } from '@react-pdf/renderer'
import CvDocument from './CvDocument'
import { buildPreview, colorValue } from '@/lib/cv'

const fileNameOf = (fullName) => {
	const name = fullName
		.replace(/[^\p{L}\p{N}]+/gu, '_')
		.replace(/^_+|_+$/g, '')
	return name ? `CV_${name}.pdf` : 'CV.pdf'
}

export async function downloadCv(cv) {
	const data = buildPreview(cv)
	const blob = await pdf(
		<CvDocument template={cv.template} data={data} color={colorValue(cv.color)} />
	).toBlob()

	const url = URL.createObjectURL(blob)
	const link = document.createElement('a')
	link.href = url
	link.download = fileNameOf(data.fullName)
	document.body.append(link)
	link.click()
	link.remove()
	setTimeout(() => URL.revokeObjectURL(url), 1000)
}
