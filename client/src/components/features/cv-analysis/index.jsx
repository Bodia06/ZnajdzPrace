'use client'

import CvAnalysisPending from './CvAnalysisPending'
import CvAnalysisResult from './CvAnalysisResult'
import CvAnalysisUpload from './CvAnalysisUpload'
import { CV_ANALYSIS_DATA, CV_MATCH_DATA } from '@/constants/analysis/content'
import useCvAnalysis from '@/hooks/analysis/useCvAnalysis'

export default function CvAnalysis({ offer, offerMissing }) {
	const { file, error, result, pending, select, submit, reset } = useCvAnalysis(offer?.id)
	const data = offer ? CV_MATCH_DATA : CV_ANALYSIS_DATA

	return (
		<div className='pb-14 font-(family-name:--font-jakarta) sm:pb-20'>
			{pending ? (
				<CvAnalysisPending texts={data.pending} />
			) : result ? (
				<CvAnalysisResult
					data={data}
					offer={offer}
					result={result}
					fileName={file?.name}
					onReset={reset}
				/>
			) : (
				<CvAnalysisUpload
					data={data}
					offer={offer}
					offerMissing={offerMissing}
					file={file}
					error={error}
					onSelect={select}
					onSubmit={submit}
				/>
			)}
		</div>
	)
}
