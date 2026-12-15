import OfferOption from './OfferOption'
import SelectField from './SelectField'

export default function OfferNav({ labels, offers, total, offer, onOffer, filtersActive, onClear }) {
	return (
		<nav aria-label={labels.offer} className='min-w-0 lg:sticky lg:top-24'>
			<SelectField label={labels.offer} value={offer} onChange={onOffer} className='lg:hidden'>
				<option value=''>
					{labels.allOffers} ({total})
				</option>
				{offers.map((item) => (
					<option key={item.key} value={item.key}>
						{item.title} ({item.count})
					</option>
				))}
			</SelectField>

			<div className='hidden rounded-3xl bg-white p-3 shadow-[0_8px_30px_rgba(14,15,26,0.05)] ring-1 ring-ink/5 lg:flex lg:flex-col lg:gap-2'>
				<div className='flex items-center justify-between gap-3 px-3 pt-2'>
					<h3 className='text-xs font-bold tracking-wide text-muted uppercase'>{labels.offer}</h3>
					{filtersActive && (
						<button
							type='button'
							onClick={onClear}
							className='cursor-pointer text-xs font-bold text-primary underline-offset-4 hover:underline'
						>
							{labels.clear}
						</button>
					)}
				</div>
				<ul className='flex max-h-[60vh] flex-col gap-0.5 overflow-y-auto'>
					<OfferOption label={labels.allOffers} count={total} active={offer === ''} onClick={() => onOffer('')} />
					{offers.map((item) => (
						<OfferOption
							key={item.key}
							label={item.title}
							count={item.count}
							active={offer === item.key}
							onClick={() => onOffer(item.key)}
						/>
					))}
				</ul>
			</div>
		</nav>
	)
}
