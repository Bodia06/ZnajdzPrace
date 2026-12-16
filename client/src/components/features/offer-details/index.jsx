import OfferDetailsAiMatch from './OfferDetailsAiMatch'
import OfferDetailsApply from './OfferDetailsApply'
import OfferDetailsContent from './OfferDetailsContent'
import CompanyProfile from './OfferDetailsContent/CompanyProfile'
import OfferDetailsFacts from './OfferDetailsFacts'
import OfferDetailsRecruitment from './OfferDetailsRecruitment'
import OfferDetailsSimilar from './OfferDetailsSimilar'
import OfferDetailsTitle from './OfferDetailsTitle'
import OfferLiveRefresh from './OfferLiveRefresh'

export default function OfferDetails({ offer, similar, content }) {
	return (
		<div className='mx-auto flex max-w-360 flex-col gap-4 px-2 pt-2 pb-14 sm:gap-6 sm:px-6 sm:pt-4 sm:pb-20 xl:px-20'>
			<OfferLiveRefresh />
			<OfferDetailsTitle offer={offer} labels={content.title} />
			<OfferDetailsFacts offer={offer} labels={content.facts} />
			<div
				id='apply'
				className='grid scroll-mt-24 items-start gap-4 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_340px]'
			>
				<OfferDetailsContent offer={offer} labels={content.content} />
				<aside className='grid min-w-0 items-stretch gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-1 lg:items-start'>
					{offer.ownerId && (
						<CompanyProfile
							wide={offer.recruitment.length === 0}
							name={offer.company}
							tone={offer.tone}
							profile={offer.companyProfile}
							ownerId={offer.ownerId}
							labels={{ ...content.content, viewCompany: content.title.viewCompany }}
						/>
					)}
					<OfferDetailsApply offerId={offer.id} labels={content.apply} />
						<OfferDetailsRecruitment steps={offer.recruitment} labels={content.recruitment} />
					<OfferDetailsAiMatch offerId={offer.id} labels={content.aiMatch} />
					<OfferDetailsSimilar offers={similar} labels={content.similar} />
				</aside>
			</div>
		</div>
	)
}
