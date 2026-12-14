export function listen(url, eventName, onChange) {
	const source = new EventSource(url)
	let opened = false

	source.addEventListener(eventName, onChange)
	source.addEventListener('open', () => {
		if (opened) onChange()
		opened = true
	})

	return () => source.close()
}
