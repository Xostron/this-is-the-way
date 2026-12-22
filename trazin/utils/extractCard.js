const fnConfig = require('../scrapper/config')
const { fnUrlCards } = require('../scrapper')

// Ссылка на каталог
const data = [
'https://market.yandex.ru/search?vertical=all&verticalIds=marketAi%2Call%2Cbrands%2Cmerchants%2Cweekly%2Cselect&text=%D0%B3%D0%B8%D0%B3%D0%B8%D0%B5%D0%BD%D0%B0&hid=91172&hid=14456486&hid=989024&hid=14995020&hid=14989652&hid=12718223&hid=90518&hid=13041507&hid=90525&rs=eJwzyipgqGLlaJ81mf0TYzAHg8DCQ6wSDApLTrAqLFv7iU3hwTobhTNzJrMrXPk0iV2hf2EHm8K0w6wKj__NZlOYe5hVA6hQY_VRVo2pQHrvEVYNkAoNoAqNOUD8bM0nthVMQCV7me7KCdkBALDmKnQ%2C&rt=9',
]

main()

async function main() {
	const arr = fnConfig(data, null, true)
	for (const el of arr) {
		await fnUrlCards(el, 4)
	}
}
