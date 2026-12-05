import type {Localized} from './cafe';
import type {MediaAsset} from './menu';

export type GalleryCategory = 'food' | 'burgers' | 'drinks' | 'atmosphere';

export interface GalleryItem extends MediaAsset {
	id: string;
	category: GalleryCategory;
	caption: Localized;
	postUrl: string;
	date: string;
}

export const galleryItems: readonly GalleryItem[] = [
	{
		id: 'hero-bumble',
		category: 'drinks',
		src: '/images/cafe-hero-bumble.jpg',
		width: 1400,
		height: 1867,
		alt: {
			ru: 'Апельсиновый бамбл-кофе перед деревянным фасадом и вывеской кафе «Счастливые люди»',
			be: 'Апельсінавы бамбл-кава перад драўляным фасадам і шыльдай кафэ «Шчаслівыя людзі»',
			en: 'Orange bumble coffee held in front of Happy People Café wooden facade',
		},
		caption: {
			ru: 'Апельсиновый бамбл на фоне нашего фасада на улице Ленина, 9а.',
			be: 'Апельсінавы бамбл на фоне нашага фасада на вуліцы Леніна, 9а.',
			en: 'Orange bumble coffee outside our timber facade on 9a Lenina Street.',
		},
		postUrl: 'https://www.instagram.com/p/DZEefcKFy5w/',
		date: '2026-06-02',
	},
	{
		id: 'lunch-combo',
		category: 'food',
		src: '/images/lunch-combo.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Ланч-комбо: тарелка супа дня и сложенный золотистый блин',
			be: 'Ланч-комба: талерка супа дня і складзены залацісты блін',
			en: 'Daily lunch combo with soup of the day and golden crepe',
		},
		caption: {
			ru: 'Ланч-комбо: суп дня и блин за 13 BYN каждый день с 11:00 до 16:00.',
			be: 'Ланч-комба: суп дня і блін за 13 BYN штодзень з 11:00 да 16:00.',
			en: 'Daily lunch combo: soup and crepe for 13 BYN every day from 11:00 to 16:00.',
		},
		postUrl: 'https://www.instagram.com/p/DgWwSial6om/',
		date: '2026-11-30',
	},
	{
		id: 'ufo-beef',
		category: 'burgers',
		src: '/images/ufo-beef.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'УФО Бифбургер с 100% говядиной, расплавленным сыром и маринованным луком',
			be: 'УФО Біфбургер са 100% ялавічынай, расплаўленым сырам і марынаванай цыбуляй',
			en: 'UFO Beef Burger with chopped beef, melted cheese and pickled red onion',
		},
		caption: {
			ru: 'УФО Бифбургер: рубленная говядина, два вида сыра и хрустящая закрытая булочка.',
			be: 'УФО Біфбургер: рублёная ялавічына, два віды сыру і хрусткая закрытая булачка.',
			en: 'UFO Beef Burger: 100% chopped beef, double cheese and a crispy sealed bun.',
		},
		postUrl: 'https://www.instagram.com/p/DapmZxEjLmr/',
		date: '2026-07-11',
	},
	{
		id: 'draniki-feast',
		category: 'food',
		src: '/images/draniki-feast.jpg',
		width: 1200,
		height: 1597,
		alt: {
			ru: 'Золотистые драники с томлёным мясом, сметаной с клюквой и глинтвейном',
			be: 'Залацістыя дранікі з томленым мясам, смятанай з журавінамі і глінтвейнам',
			en: 'Golden draniki with braised meat, cranberry sour cream and mulled wine',
		},
		caption: {
			ru: 'Драники прямо со сковороды и согревающий напиток на деревянном столе.',
			be: 'Дранікі проста з патэльні і сагравальны напой на драўляным стале.',
			en: 'Pan-fresh Belarusian draniki and spiced warm drink on our wooden table.',
		},
		postUrl: 'https://www.instagram.com/p/DXHUPb9FwUq/',
		date: '2026-04-14',
	},
	{
		id: 'crepe-salmon',
		category: 'food',
		src: '/images/crepe-salmon.jpg',
		width: 853,
		height: 1137,
		alt: {
			ru: 'Блин с лососем, крем-сыром, свежим огурцом и кунжутом',
			be: 'Блін з ласосем, крэм-сырам, свежым агурком і кунжутам',
			en: 'Salmon and cream cheese crepe garnished with sesame and fresh herbs',
		},
		caption: {
			ru: 'Блин с лососем и крем-сыром — один из хитов нашего блинного меню.',
			be: 'Блін з ласосем і крэм-сырам — адзін з хітоў нашага бліннага меню.',
			en: 'Salmon and cream cheese crepe — one of our signature savoury crepes.',
		},
		postUrl: 'https://www.instagram.com/p/Db2jyJGF5Un/',
		date: '2026-08-10',
	},
	{
		id: 'team-exterior',
		category: 'atmosphere',
		src: '/images/cafe-team-exterior.jpg',
		width: 1600,
		height: 899,
		alt: {
			ru: 'Команда кафе «Счастливые люди» у деревянного фасада и лестницы на террасу на крыше',
			be: 'Каманда кафэ «Шчаслівыя людзі» каля драўлянага фасада і лесвіцы на тэрасу на даху',
			en: 'The Happy People Café team standing outside our timber facade beside the rooftop stairs',
		},
		caption: {
			ru: 'Наша команда у входа в кафе в первый день рождения «Счастливых людей».',
			be: 'Наша каманда каля ўваходу ў кафэ ў першы дзень нараджэння «Шчаслівых людзей».',
			en: 'Our team celebrating the café’s first anniversary on Lenin Square.',
		},
		postUrl: 'https://www.instagram.com/p/DdwbUvYDMgR/',
		date: '2026-09-26',
	},
	{
		id: 'crepe-strudel',
		category: 'food',
		src: '/images/crepe-strudel.jpg',
		width: 1200,
		height: 1598,
		alt: {
			ru: 'Блин-штрудель с карамелью, сахарной пудрой и шариками мороженого',
			be: 'Блін-штрудзель з карамеллю, цукровай пудрай і шарыкамі марожанага',
			en: 'Apple strudel crepe with caramel drizzle and scoops of ice cream',
		},
		caption: {
			ru: 'Осенний хит: блин-штрудель с яблоком, корицей и пломбиром.',
			be: 'Восеньскі хіт: блін-штрудзель з яблыкам, карыцай і пламбірам.',
			en: 'Apple strudel crepe with cinnamon, caramel and ice cream.',
		},
		postUrl: 'https://www.instagram.com/p/Dd5rHkWjPCz/',
		date: '2026-09-30',
	},
	{
		id: 'ufo-chicken',
		category: 'burgers',
		src: '/images/ufo-chicken.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'УФО Чикенбургер с куриной котлетой, сыром и свежими овощами',
			be: 'УФО Чыкенбургер з курынай катлетай, сырам і свежай гароднінай',
			en: 'Halved UFO Chicken Burger in parchment tray showing lettuce and chicken patty',
		},
		caption: {
			ru: 'УФО Чикенбургер — сочная курица, салат Айсберг и фирменные соусы.',
			be: 'УФО Чыкенбургер — сакавітая курыца, салата Айсберг і фірмовыя соусы.',
			en: 'UFO Chicken Burger with crisp Iceberg lettuce and house sauces.',
		},
		postUrl: 'https://www.instagram.com/p/DaKp5k8l0Gk/',
		date: '2026-06-29',
	},
	{
		id: 'ufo-mushroom',
		category: 'burgers',
		src: '/images/ufo-mushroom.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'УФО Грибной бургер в разрезе с шампиньонами и сыром',
			be: 'УФО Грыбны бургер у разрэзе з шампіньёнамі і сырам',
			en: 'UFO Mushroom Burger sliced in half with sautéed mushrooms and melted cheese',
		},
		caption: {
			ru: 'УФО Грибной: шампиньоны, два вида сыра и ароматный грибной соус.',
			be: 'УФО Грыбны: шампіньёны, два віды сыру і духмяны грыбны соус.',
			en: 'UFO Mushroom Burger with two melted cheeses and roasted mushrooms.',
		},
		postUrl: 'https://www.instagram.com/p/DaKp5k8l0Gk/',
		date: '2026-06-29',
	},
	{
		id: 'breakfast-salmon',
		category: 'food',
		src: '/images/breakfast-salmon.jpg',
		width: 853,
		height: 1137,
		alt: {
			ru: 'Завтрак: яичница, блинчики, слабосолёный лосось, крем-сыр и овощи',
			be: 'Сняданак: яечня, блінцы, слабасалёны ласось, крэм-сыр і гародніна',
			en: 'Breakfast plate with eggs, crepes, smoked salmon, cream cheese and salad',
		},
		caption: {
			ru: 'Утро в «Счастливых людях»: яичница, лосось, крем-сыр и блинчики.',
			be: 'Раніца ў «Шчаслівых людзях»: яечня, ласось, крэм-сыр і блінцы.',
			en: 'Happy morning plate: sunny eggs, salmon, cream cheese and crepes.',
		},
		postUrl: 'https://www.instagram.com/p/DbSLBjEFyJj/',
		date: '2026-07-27',
	},
	{
		id: 'cocoa-marshmallow',
		category: 'drinks',
		src: '/images/cocoa-marshmallow.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Бокал густого какао с тающими маршмеллоу',
			be: 'Келіх густога какава з маршмэлаў',
			en: 'Footed glass mug of rich hot cocoa with fluffy marshmallows',
		},
		caption: {
			ru: 'Тёплое облако в чашке — густое какао и воздушные маршмеллоу.',
			be: 'Цёплае воблака ў кубку — густое какава і паветраныя маршмэлаў.',
			en: 'Warm cloud in a mug — rich hot cocoa with marshmallows.',
		},
		postUrl: 'https://www.instagram.com/p/Db-ERNklwJ5/',
		date: '2026-08-13',
	},
	{
		id: 'mulled-wine',
		category: 'drinks',
		src: '/images/mulled-wine.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Горячий глинтвейн с лимоном в уютном вязаном шарфе',
			be: 'Гарачы глінтвейн з лімонам у ўтульным вязаным шаліку',
			en: 'Hot mulled wine glass wearing a cozy red-and-grey knitted scarf',
		},
		caption: {
			ru: 'Глинтвейн для уютных вечеров — в классическом и безалкогольном вариантах.',
			be: 'Глінтвейн для ўтульных вечароў — у класічным і безалкагольным варыянтах.',
			en: 'Mulled wine for cozy evenings — classic or alcohol-free.',
		},
		postUrl: 'https://www.instagram.com/p/DV-a14TF5qt/',
		date: '2026-03-17',
	},
	{
		id: 'lemonade',
		category: 'drinks',
		src: '/images/lemonade.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Цитрусово-огуречный лимонад со льдом в зале с изумрудными креслами',
			be: 'Цытрусава-агурковы ліманад з лёдам у зале з ізумруднымі крэсламі',
			en: 'Iced citrus and cucumber lemonade with emerald green café chairs behind',
		},
		caption: {
			ru: 'Освежающие лимонады с мятой и цитрусами — в зале и с собой.',
			be: 'Асвяжальныя ліманады з мятай і цытрусамі — у зале і з сабой.',
			en: 'Refreshing citrus-mint lemonades served in the dining room or to go.',
		},
		postUrl: 'https://www.instagram.com/p/DbnOp9NF4SG/',
		date: '2026-08-04',
	},
	{
		id: 'cream-soup',
		category: 'food',
		src: '/images/cream-soup.jpg',
		width: 1200,
		height: 1597,
		alt: {
			ru: 'Крем-суп с гренками рядом с изумрудным диваном в зале',
			be: 'Крэм-суп з грэнкамі побач з ізумрудным дыванам у зале',
			en: 'Cream soup with croutons beside the dark green velvet banquette',
		},
		caption: {
			ru: 'Бархатистые крем-супы и фирменный деревянный держатель салфеток.',
			be: 'Аксамітныя крэм-супы і фірмовы драўляны трымальнік сурвэтак.',
			en: 'Velvety cream soup at our emerald velvet banquette.',
		},
		postUrl: 'https://www.instagram.com/p/Ddsxn2-FxL2/',
		date: '2026-09-25',
	},
	{
		id: 'coffee-dessert',
		category: 'drinks',
		src: '/images/coffee-dessert.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Чашка кофе и шоколадный муссовый десерт на столе в зале',
			be: 'Кубак кавы і шакаладны мусавы дэсерт на стале ў зале',
			en: 'Espresso cup and dark chocolate mousse dessert in the café dining room',
		},
		caption: {
			ru: 'Кофе из кофемашины и нежные десерты к сладкому перерыву.',
			be: 'Кава з кавамашыны і далікатныя дэсерты да салодкага перапынку.',
			en: 'Freshly brewed coffee and patisserie mousse cake.',
		},
		postUrl: 'https://www.instagram.com/p/DaaGdMkl7Fp/',
		date: '2026-07-05',
	},
	{
		id: 'merch-mugs-totes',
		category: 'atmosphere',
		src: '/images/merch-mugs-totes.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Фирменные кружки с зелёным акцентом и чёрные шопперы «Счастливые люди»',
			be: 'Фірмовыя кубкі з зялёным акцэнтам і чорныя шоперы «Шчаслівыя людзі»',
			en: 'Branded Happy People ceramic mugs and black cotton tote bags',
		},
		caption: {
			ru: 'Фирменный мерч: кружки и шопперы для тех, кто любит простые радости.',
			be: 'Фірмовы мерч: кубкі і шоперы для тых, хто любіць простыя радасці.',
			en: 'Our café merch: ceramic mugs and cotton tote bags.',
		},
		postUrl: 'https://www.instagram.com/p/De_S1vBlxUm/',
		date: '2026-10-27',
	},
];
