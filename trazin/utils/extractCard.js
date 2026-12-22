const fnConfig = require('../scrapper/config')
const { fnUrlCards } = require('../scrapper')

// Ссылка на каталог
const data = [
'https://market.yandex.ru/search?vertical=all&verticalIds=marketAi%2Call%2Cmerchants%2Cweekly%2Cselect&text=%D1%80%D0%B0%D0%B4%D0%B8%D0%BE%D1%82%D0%BE%D0%B2%D0%B0%D1%80%D1%8B&rs=eJwzsvrEaMjBKLDwEKsEg8bzbh6NnqOsGgdWtrJofD7DqtF4nFXjLFDg7GlWjftHWDV-nGLVWHWEdS_TUfmvdgCLUxd9',
]

main()

async function main() {
	const arr = fnConfig(data, null, true)
	for (const el of arr) {
		await fnUrlCards(el, 4)
	}
}
