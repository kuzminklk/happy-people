import type {Localized} from './cafe';

export type MenuCategoryId =
	| 'lunch-combo'
	| 'crepes'
	| 'ufo-burgers'
	| 'kitchen'
	| 'drinks'
	| 'desserts';

export type MenuTag = 'signature' | 'savoury' | 'sweet' | 'seasonal' | 'takeaway';

export interface MediaAsset {
	src: string;
	width: number;
	height: number;
	alt: Localized;
}

export interface MenuItem {
	id: string;
	category: MenuCategoryId;
	name: Localized;
	description: Localized;
	tags: readonly MenuTag[];
	priceByn?: number;
	image?: MediaAsset;
}

export interface MenuCategory {
	id: MenuCategoryId;
	title: Localized;
	lead: Localized;
	note?: Localized;
	image: MediaAsset;
}

export const menuCategories: readonly MenuCategory[] = [
	{
		id: 'lunch-combo',
		title: {
			ru: 'Ланч-комбо',
			be: 'Ланч-комба',
			en: 'Lunch Combo',
		},
		lead: {
			ru: 'Каждый день с 11:00 до 16:00: домашний суп дня и блин на выбор за 13 BYN — в зале или с собой.',
			be: 'Штодзень з 11:00 да 16:00: хатні суп дня і блін на выбар за 13 BYN — у зале або з сабой.',
			en: 'Served daily 11:00–16:00: soup of the day and a crepe for 13 BYN — dine in or takeaway.',
		},
		image: {
			src: '/images/lunch-combo.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Ланч-комбо в кафе «Счастливые люди»: горячий суп и румяный блин',
				be: 'Ланч-комба ў кафэ «Шчаслівыя людзі»: гарачы суп і румяны блін',
				en: 'Daily lunch combo at Happy People Café: hot soup of the day and a golden crepe',
			},
		},
	},
	{
		id: 'crepes',
		title: {
			ru: 'Фирменные блины',
			be: 'Фірмовыя бліны',
			en: 'Signature Crepes',
		},
		lead: {
			ru: 'Тонкие блины с сытными мясными, рыбными, грибными и сладкими десертными начинками.',
			be: 'Тонкія бліны з сытнымі мяснымі, рыбнымі, грыбнымі і салодкімі дэсертнымі начынкамі.',
			en: 'Thin folded crepes with generous savoury fillings and warm dessert combinations.',
		},
		image: {
			src: '/images/crepe-salmon.jpg',
			width: 853,
			height: 1137,
			alt: {
				ru: 'Блин с лососем и крем-сыром, кунжутом и зеленью на керамической тарелке',
				be: 'Блін з ласосем і крэм-сырам, кунжутам і зелянінай на керамічнай талерцы',
				en: 'Crepe with salmon, cream cheese, sesame and fresh herbs on a stoneware plate',
			},
		},
	},
	{
		id: 'ufo-burgers',
		title: {
			ru: 'УФО-бургеры',
			be: 'УФО-бургеры',
			en: 'UFO Burgers',
		},
		lead: {
			ru: 'Закрытые булочки в форме летающей тарелки с горячей начинкой внутри — удобно есть в зале и на террасе.',
			be: 'Закрытыя булачкі ў форме лятаючай талеркі з гарачай начынкай унутры — зручна есці ў зале і на тэрасе.',
			en: 'Pressed warm sealed-bun UFO burgers packed with savoury fillings or sweet Nutella and banana.',
		},
		image: {
			src: '/images/ufo-beef.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'УФО-бифбургер в разрезе с говядиной, сыром и маринованным луком',
				be: 'УФО-біфбургер у разрэзе з ялавічынай, сырам і марынаванай цыбуляй',
				en: 'Halved UFO beef burger showing melted cheese, beef patty and pickled red onion',
			},
		},
	},
	{
		id: 'kitchen',
		title: {
			ru: 'Кухня, драники и завтраки',
			be: 'Кухня, дранікі і сняданкі',
			en: 'Kitchen, Draniki & Breakfasts',
		},
		lead: {
			ru: 'Золотистые драники со сметаной, крем-супы, утренние завтраки с лососем и свежие салаты.',
			be: 'Залацістыя дранікі са смятанай, крэм-супы, ранішнія сняданкі з ласосем і свежыя салаты.',
			en: 'Crispy Belarusian draniki with sour cream, velvety cream soups, salmon breakfasts and salads.',
		},
		image: {
			src: '/images/draniki-feast.jpg',
			width: 1200,
			height: 1597,
			alt: {
				ru: 'Золотистые драники с томлёным мясом, сметаной с клюквой и глинтвейном',
				be: 'Залацістыя дранікі з томленым мясам, смятанай з журавінамі і глінтвейнам',
				en: 'Golden draniki topped with braised meat, sour cream with cranberries and mulled wine',
			},
		},
	},
	{
		id: 'drinks',
		title: {
			ru: 'Кофе и напитки',
			be: 'Кава і напоі',
			en: 'Coffee & Drinks',
		},
		lead: {
			ru: 'Классический эспрессо-бар, апельсиновый и вишнёвый бамбл, какао с маршмеллоу, глинтвейн и лимонады.',
			be: 'Класічны эспрэса-бар, апельсінавы і вішнёвы бамбл, какава з маршмэлаў, глінтвейн і ліманады.',
			en: 'Espresso classics, orange and cherry bumble coffee, marshmallow cocoa, mulled wine and lemonades.',
		},
		image: {
			src: '/images/cafe-hero-bumble.jpg',
			width: 1400,
			height: 1867,
			alt: {
				ru: 'Апельсиновый бамбл-кофе на фоне вывески кафе «Счастливые люди»',
				be: 'Апельсінавы бамбл-кава на фоне шыльды кафэ «Шчаслівыя людзі»',
				en: 'Layered orange bumble coffee held in front of Happy People Café wooden facade',
			},
		},
	},
	{
		id: 'desserts',
		title: {
			ru: 'Десерты и мороженое',
			be: 'Дэсерты і марожанае',
			en: 'Desserts & Ice Cream',
		},
		lead: {
			ru: 'Муссовые пирожные, десертные блины и мороженое. Актуальный ассортимент десертов уточняйте у официантов.',
			be: 'Мусавыя пірожныя, дэсертныя бліны і марожанае. Актуальны асартымент дэсертаў удакладняйце ў афіцыянтаў.',
			en: 'Mousse cakes, dessert crepes and ice cream. Ask your server for today’s pastry selection.',
		},
		note: {
			ru: 'Актуальный ассортимент десертов и наличие уточняйте у официантов.',
			be: 'Актуальны асартымент дэсертаў і наяўнасць удакладняйце ў афіцыянтаў.',
			en: 'Please check today’s available desserts directly with our servers.',
		},
		image: {
			src: '/images/dessert-heart.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Ягодный муссовый десерт в форме сердца с малиной и чашка кофе',
				be: 'Ягадны мусавы дэсерт у форме сэрца з малінай і кубак кавы',
				en: 'Mirror-glaze berry heart mousse cake with fresh raspberry beside a cup of coffee',
			},
		},
	},
];

export const menuItems: readonly MenuItem[] = [
	// Lunch Combo
	{
		id: 'combo-daily',
		category: 'lunch-combo',
		name: {
			ru: 'Ланч-комбо: суп дня + блин',
			be: 'Ланч-комба: суп дня + блін',
			en: 'Daily Lunch Combo: Soup + Crepe',
		},
		description: {
			ru: 'Ежедневное обеденное предложение с 11:00 до 16:00. Подаётся в зале или аккуратно упаковывается с собой.',
			be: 'Штодзённая абедзенная прапанова з 11:00 да 16:00. Падаецца ў зале або акуратна пакуецца з сабой.',
			en: 'Served every day from 11:00 to 16:00 — hot soup of the day paired with a crepe, dine in or takeaway.',
		},
		tags: ['signature', 'takeaway'],
		priceByn: 13,
		image: {
			src: '/images/lunch-combo.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Горячий суп и блин из обеденного ланч-комбо',
				be: 'Гарачы суп і блін з абедзеннага ланч-комба',
				en: 'Hot soup and crepe from the daily lunch combo',
			},
		},
	},

	// Signature Crepes
	{
		id: 'crepe-beef',
		category: 'crepes',
		name: {
			ru: 'Блин биф',
			be: 'Блін біф',
			en: 'Beef Crepe',
		},
		description: {
			ru: 'Тонкий блин с томлёной говядиной, маринованным красным луком, пикантным соусом и микрозеленью.',
			be: 'Тонкі блін з томленай ялавічынай, марынаванай чырвонай цыбуляй, пікантным соусам і мікразелянінай.',
			en: 'Thin crepe filled with braised beef, pickled red onion, house sauce and microgreens.',
		},
		tags: ['signature', 'savoury'],
		image: {
			src: '/images/crepe-beef.jpg',
			width: 853,
			height: 1137,
			alt: {
				ru: 'Блин биф с говядиной и маринованным луком',
				be: 'Блін біф з ялавічынай і марынаванай цыбуляй',
				en: 'Beef crepe with pickled red onion and sauce',
			},
		},
	},
	{
		id: 'crepe-salmon',
		category: 'crepes',
		name: {
			ru: 'Блин с лососем и крем-сыром',
			be: 'Блін з ласосем і крэм-сырам',
			en: 'Salmon & Cream Cheese Crepe',
		},
		description: {
			ru: 'Слабосолёный лосось, нежный крем-сыр, свежий огурец, кунжут и соус терияки.',
			be: 'Слабасалёны ласось, далікатны крэм-сыр, свежы агурок, кунжут і соус тэрыякі.',
			en: 'Lightly salted salmon, cream cheese, fresh cucumber, sesame seeds and teriyaki glaze.',
		},
		tags: ['signature', 'savoury'],
		image: {
			src: '/images/crepe-salmon.jpg',
			width: 853,
			height: 1137,
			alt: {
				ru: 'Блин с лососем и крем-сыром',
				be: 'Блін з ласосем і крэм-сырам',
				en: 'Crepe with salmon and cream cheese',
			},
		},
	},
	{
		id: 'crepe-mushroom',
		category: 'crepes',
		name: {
			ru: 'Блин грибной',
			be: 'Блін грыбны',
			en: 'Mushroom Crepe',
		},
		description: {
			ru: 'Ароматные шампиньоны, тёртый сыр, хрустящий жареный лук и сливочный соус.',
			be: 'Духмяныя шампіньёны, цёрты сыр, хрусткая смажаная цыбуля і сметанковы соус.',
			en: 'Sautéed mushrooms, grated cheese, crispy fried onions and creamy sauce.',
		},
		tags: ['savoury'],
		image: {
			src: '/images/crepe-mushroom.jpg',
			width: 853,
			height: 1137,
			alt: {
				ru: 'Блин с грибами, сыром и хрустящим луком',
				be: 'Блін з грыбамі, сырам і хрусткай цыбуляй',
				en: 'Mushroom and cheese crepe topped with crispy onions',
			},
		},
	},
	{
		id: 'crepe-meat',
		category: 'crepes',
		name: {
			ru: 'Блин мясной',
			be: 'Блін мясны',
			en: 'Meat Crepe',
		},
		description: {
			ru: 'Классический сытный блин с насыщенной мясной начинкой.',
			be: 'Класічны сытны блін з насычанай мясной начынкай.',
			en: 'Hearty classic crepe packed with a savoury meat filling.',
		},
		tags: ['savoury'],
	},
	{
		id: 'crepe-chicken-mushroom',
		category: 'crepes',
		name: {
			ru: 'Блин с курицей и грибами',
			be: 'Блін з курыцай і грыбамі',
			en: 'Chicken & Mushroom Crepe',
		},
		description: {
			ru: 'Сочное филе цыплёнка и обжаренные грибы под нежным соусом.',
			be: 'Сакавітае філе кураня і абсмажаныя грыбы пад далікатным соусам.',
			en: 'Tender chicken and sautéed mushrooms in a delicate cream sauce.',
		},
		tags: ['savoury'],
	},
	{
		id: 'crepe-chicken-tomato',
		category: 'crepes',
		name: {
			ru: 'Блин с курицей и вялеными томатами',
			be: 'Блін з курыцай і вяленымі таматамі',
			en: 'Chicken & Sun-Dried Tomato Crepe',
		},
		description: {
			ru: 'Филе цыплёнка, крем-сыр со шпинатом, вяленые томаты, пармезан и базилик.',
			be: 'Філе кураня, крэм-сыр са шпінатам, вяленыя таматы, пармезан і базілік.',
			en: 'Chicken fillet, spinach cream cheese, sun-dried tomatoes, Parmesan and basil.',
		},
		tags: ['savoury', 'seasonal'],
	},
	{
		id: 'crepe-ham-mushroom',
		category: 'crepes',
		name: {
			ru: 'Блин с ветчиной и грибами',
			be: 'Блін з вяндлінай і грыбамі',
			en: 'Ham & Mushroom Crepe',
		},
		description: {
			ru: 'Ветчина, грибы и расплавленный сыр в румяном тонком блине.',
			be: 'Вяндліна, грыбы і расплаўлены сыр у румяным тонкім бліне.',
			en: 'Sliced ham, mushrooms and melted cheese folded inside a golden crepe.',
		},
		tags: ['savoury'],
	},
	{
		id: 'crepe-ham-cheese',
		category: 'crepes',
		name: {
			ru: 'Блин с ветчиной и сыром',
			be: 'Блін з вяндлінай і сырам',
			en: 'Ham & Cheese Crepe',
		},
		description: {
			ru: 'Нежная классика: ароматная ветчина и тягучий полутвёрдый сыр.',
			be: 'Далікатная класіка: духмяная вяндліна і цягучы паўцвёрды сыр.',
			en: 'Comforting classic with savoury ham and melted semi-hard cheese.',
		},
		tags: ['savoury'],
	},
	{
		id: 'crepe-caesar',
		category: 'crepes',
		name: {
			ru: 'Блин Цезарь',
			be: 'Блін Цэзар',
			en: 'Caesar Crepe',
		},
		description: {
			ru: 'Курица, свежие овощи, пармезан и фирменный соус Цезарь.',
			be: 'Курыца, свежая гародніна, пармезан і фірмовы соус Цэзар.',
			en: 'Chicken, crisp greens, Parmesan cheese and classic Caesar dressing.',
		},
		tags: ['savoury'],
	},
	{
		id: 'crepe-strudel',
		category: 'crepes',
		name: {
			ru: 'Блин-штрудель с яблоком и корицей',
			be: 'Блін-штрудзель з яблыкам і карыцай',
			en: 'Apple Strudel Crepe',
		},
		description: {
			ru: 'Тёплый блин с яблочной начинкой, корицей, карамелью, сахарной пудрой и пломбиром.',
			be: 'Цёплы блін з яблычнай начынкай, карыцай, карамеллю, цукровай пудрай і пламбірам.',
			en: 'Warm crepe with cinnamon apple filling, caramel drizzle, powdered sugar and ice cream.',
		},
		tags: ['sweet', 'seasonal'],
		image: {
			src: '/images/crepe-strudel.jpg',
			width: 1200,
			height: 1598,
			alt: {
				ru: 'Блин-штрудель с сахарной пудрой, карамелью и тремя шариками мороженого',
				be: 'Блін-штрудзель з цукровай пудрай, карамеллю і трыма шарыкамі марожанага',
				en: 'Apple strudel crepe with caramel, powdered sugar and ice cream scoops',
			},
		},
	},
	{
		id: 'crepe-nutella',
		category: 'crepes',
		name: {
			ru: 'Блин с Нутеллой',
			be: 'Блін з Нутэлай',
			en: 'Nutella Crepe',
		},
		description: {
			ru: 'Любимый десертный блин детей и взрослых с шоколадно-ореховой пастой.',
			be: 'Любімы дэсертны блін дзяцей і дарослых з шакаладна-арэхавай пастай.',
			en: 'Sweet folded crepe filled with rich chocolate-hazelnut spread.',
		},
		tags: ['sweet'],
	},

	// UFO Burgers
	{
		id: 'ufo-beef',
		category: 'ufo-burgers',
		name: {
			ru: 'УФО Бифбургер',
			be: 'УФО Біфбургер',
			en: 'UFO Beef Burger',
		},
		description: {
			ru: 'Булочка, 100% рубленная говядина, ломтевой и полутвёрдый сыр, маринованный огурец, маринованный лук и соус Бургер.',
			be: 'Булачка, 100% рублёная ялавічына, лустачкавы і паўцвёрды сыр, марынаваны агурок, марынаваная цыбуля і соус Бургер.',
			en: 'Sealed warm bun, 100% chopped beef, sliced & semi-hard cheese, pickles, pickled onion and burger sauce.',
		},
		tags: ['signature', 'savoury'],
		image: {
			src: '/images/ufo-beef.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'УФО Бифбургер с сочной говядиной, сыром и луком',
				be: 'УФО Біфбургер з сакавітай ялавічынай, сырам і цыбуляй',
				en: 'UFO Beef Burger with juicy beef, melted cheese and pickled onion',
			},
		},
	},
	{
		id: 'ufo-chicken',
		category: 'ufo-burgers',
		name: {
			ru: 'УФО Чикенбургер',
			be: 'УФО Чыкенбургер',
			en: 'UFO Chicken Burger',
		},
		description: {
			ru: 'Булочка, куриная котлета, ломтевой сыр, салат Айсберг, свежий огурец, сливочно-чесночный и горчичный соусы.',
			be: 'Булачка, курыная катлета, лустачкавы сыр, салата Айсберг, свежы агурок, сметанкова-часнычны і гарчычны соусы.',
			en: 'Sealed warm bun, chicken patty, cheese, Iceberg lettuce, fresh cucumber, garlic-cream and mustard sauces.',
		},
		tags: ['savoury'],
		image: {
			src: '/images/ufo-chicken.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'УФО Чикенбургер с куриной котлетой и хрустящим салатом',
				be: 'УФО Чыкенбургер з курынай катлетай і хрусткай салатай',
				en: 'UFO Chicken Burger with chicken patty and crisp Iceberg lettuce',
			},
		},
	},
	{
		id: 'ufo-caesar',
		category: 'ufo-burgers',
		name: {
			ru: 'УФО Цезарьбургер',
			be: 'УФО Цэзарбургер',
			en: 'UFO Caesar Burger',
		},
		description: {
			ru: 'Булочка, филе цыплёнка, томат, ломтевой сыр, сыр Пармезан, салат Айсберг и соус Цезарь.',
			be: 'Булачка, філе кураня, тамат, лустачкавы сыр, сыр Пармезан, салата Айсберг і соус Цэзар.',
			en: 'Sealed warm bun, chicken fillet, tomato, sliced cheese, Parmesan, Iceberg lettuce and Caesar sauce.',
		},
		tags: ['savoury'],
	},
	{
		id: 'ufo-mushroom',
		category: 'ufo-burgers',
		name: {
			ru: 'УФО Грибной бургер',
			be: 'УФО Грыбны бургер',
			en: 'UFO Mushroom Burger',
		},
		description: {
			ru: 'Булочка, шампиньоны, ломтевой и полутвёрдый сыр, жареный лук и грибной соус.',
			be: 'Булачка, шампіньёны, лустачкавы і паўцвёрды сыр, смажаная цыбуля і грыбны соус.',
			en: 'Sealed warm bun, sautéed mushrooms, two cheeses, fried onions and rich mushroom sauce.',
		},
		tags: ['savoury'],
		image: {
			src: '/images/ufo-mushroom.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'УФО Грибной бургер с шампиньонами и сыром',
				be: 'УФО Грыбны бургер з шампіньёнамі і сырам',
				en: 'UFO Mushroom Burger with sautéed mushrooms and cheese',
			},
		},
	},
	{
		id: 'ufo-nutella-banana',
		category: 'ufo-burgers',
		name: {
			ru: 'УФО бургер Нутелла-Банан',
			be: 'УФО бургер Нутэла-Банан',
			en: 'UFO Nutella & Banana Burger',
		},
		description: {
			ru: 'Тёплая хрустящая булочка с шоколадной пастой Нутелла и спелым бананом внутри.',
			be: 'Цёплая хрусткая булачка з шакаладнай пастай Нутэла і спелым бананам унутры.',
			en: 'Warm pressed brioche pocket filled with Nutella chocolate-hazelnut spread and ripe banana.',
		},
		tags: ['sweet'],
	},

	// Kitchen, Draniki & Breakfasts
	{
		id: 'kitchen-draniki',
		category: 'kitchen',
		name: {
			ru: 'Золотистые драники со сметаной',
			be: 'Залацістыя дранікі са смятанай',
			en: 'Golden Draniki with Sour Cream',
		},
		description: {
			ru: 'Хрустящие картофельные драники прямо со сковороды — классическая подача и сытные авторские дополнения.',
			be: 'Хрусткія бульбяныя дранікі проста з патэльні — класічная падача і сытныя дадаткі.',
			en: 'Crisp pan-fried Belarusian potato pancakes served hot with sour cream and house toppings.',
		},
		tags: ['signature', 'savoury'],
		image: {
			src: '/images/draniki-feast.jpg',
			width: 1200,
			height: 1597,
			alt: {
				ru: 'Драники с томлёным мясом и сметаной с клюквой',
				be: 'Дранікі з томленым мясам і смятанай з журавінамі',
				en: 'Golden draniki with braised meat and cranberry sour cream',
			},
		},
	},
	{
		id: 'kitchen-breakfast-salmon',
		category: 'kitchen',
		name: {
			ru: 'Завтрак со слабосолёным лососем',
			be: 'Сняданак са слабасалёным ласосем',
			en: 'Salmon & Cream Cheese Breakfast',
		},
		description: {
			ru: 'Нежная яичница, слабосолёный лосось, воздушный крем-сыр, блинчики и свежие овощи.',
			be: 'Далікатная яечня, слабасалёны ласось, паветраны крэм-сыр, блінцы і свежая гародніна.',
			en: 'Two sunny-side-up eggs, lightly salted salmon, airy cream cheese, folded crepes and fresh vegetables.',
		},
		tags: ['signature', 'savoury'],
		image: {
			src: '/images/breakfast-salmon.jpg',
			width: 853,
			height: 1137,
			alt: {
				ru: 'Тарелка завтрака: яичница, лосось, крем-сыр, блины и свежие овощи',
				be: 'Талерка сняданку: яечня, ласось, крэм-сыр, бліны і свежая гародніна',
				en: 'Breakfast plate with eggs, salmon, cream cheese, crepes and fresh greens',
			},
		},
	},
	{
		id: 'kitchen-cream-soup',
		category: 'kitchen',
		name: {
			ru: 'Бархатистые крем-супы и супы дня',
			be: 'Аксамітныя крэм-супы і супы дня',
			en: 'Velvety Cream Soups & Soup of the Day',
		},
		description: {
			ru: 'Ежедневно свежий суп дня: нежные крем-супы с гренками, домашний рассольник на курице, а летом — прохладный холодник.',
			be: 'Штодзень свежы суп дня: далікатныя крэм-супы з грэнкамі, хатні расольнік на курыцы, а летам — прахалодны халаднік.',
			en: 'Daily fresh soups: creamy soups with croutons, chicken rassolnik, and chilled beetroot kholodnik in warm weather.',
		},
		tags: ['savoury', 'seasonal'],
		image: {
			src: '/images/cream-soup.jpg',
			width: 1200,
			height: 1597,
			alt: {
				ru: 'Тёплый крем-суп с хрустящими гренками в белой пиале',
				be: 'Цёплы крэм-суп з хрусткімі грэнкамі ў белай піяле',
				en: 'Warm cream soup topped with croutons and fresh parsley',
			},
		},
	},
	{
		id: 'kitchen-salads',
		category: 'kitchen',
		name: {
			ru: 'Салатное меню',
			be: 'Салатнае меню',
			en: 'Fresh Salads',
		},
		description: {
			ru: 'Лёгкие салаты с лососем, курицей, свежими томатами, огурцом, крем-сыром и заправками.',
			be: 'Лёгкія салаты з ласосем, курыцай, свежымі таматамі, агурком, крэм-сырам і запраўкамі.',
			en: 'Light seasonal bowls with salmon or chicken, fresh tomatoes, cucumber, cream cheese and dressings.',
		},
		tags: ['savoury'],
		image: {
			src: '/images/salad-trio.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Три тарелки свежих салатов на деревянном столе кафе',
				be: 'Тры талеркі свежых салатаў на драўляным стале кафэ',
				en: 'Three fresh café salad bowls served on a wooden table',
			},
		},
	},

	// Coffee & Drinks
	{
		id: 'drink-bumble',
		category: 'drinks',
		name: {
			ru: 'Апельсиновый и вишнёвый бамбл',
			be: 'Апельсінавы і вішнёвы бамбл',
			en: 'Orange & Cherry Bumble Coffee',
		},
		description: {
			ru: 'Слоистый холодный кофейный напиток на свежем эспрессо и фруктовом соке.',
			be: 'Слаісты прахалодны кававы напой на свежым эспрэса і фруктовым соку.',
			en: 'Layered iced espresso over bright orange or cherry juice.',
		},
		tags: ['signature', 'takeaway'],
		image: {
			src: '/images/cafe-hero-bumble.jpg',
			width: 1400,
			height: 1867,
			alt: {
				ru: 'Апельсиновый бамбл-кофе в солнечный день у кафе',
				be: 'Апельсінавы бамбл-кава ў сонечны дзень каля кафэ',
				en: 'Layered orange bumble coffee outside Happy People Café',
			},
		},
	},
	{
		id: 'drink-coffee',
		category: 'drinks',
		name: {
			ru: 'Американо, капучино, латте и айс-латте',
			be: 'Амерыкана, капучына, латэ і айс-латэ',
			en: 'Americano, Cappuccino, Latte & Iced Latte',
		},
		description: {
			ru: 'Готовим на профессиональной эспрессо-машине — подаём в фарфоре в зале или в стаканчике с собой.',
			be: 'Гатуем на прафесійнай эспрэса-машыне — падаём у фарфоры ў зале або ў кубачку з сабой.',
			en: 'Pulled fresh on our espresso bar — served in porcelain at your table or to go.',
		},
		tags: ['takeaway'],
		image: {
			src: '/images/americano.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Классический чёрный кофе на деревянном столе',
				be: 'Класічная чорная кава на драўляным стале',
				en: 'Fresh black coffee served in a porcelain cup',
			},
		},
	},
	{
		id: 'drink-cocoa',
		category: 'drinks',
		name: {
			ru: 'Густое какао с маршмеллоу',
			be: 'Густое какава з маршмэлаў',
			en: 'Rich Cocoa with Marshmallows',
		},
		description: {
			ru: 'Тёплое облако в чашке — насыщенное какао, напоминающее растопленный шоколад, с нежными маршмеллоу.',
			be: 'Цёплае воблака ў кубку — насычанае какава, падобнае да растопленага шакаладу, з далікатнымі маршмэлаў.',
			en: 'Velvety rich hot cocoa topped with melting soft marshmallows.',
		},
		tags: ['sweet'],
		image: {
			src: '/images/cocoa-marshmallow.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Бокал горячего какао с маршмеллоу',
				be: 'Келіх гарачага какава з маршмэлаў',
				en: 'Glass mug of hot cocoa topped with marshmallows',
			},
		},
	},
	{
		id: 'drink-mulled-wine',
		category: 'drinks',
		name: {
			ru: 'Глинтвейн: классический и безалкогольный',
			be: 'Глінтвейн: класічны і безалкагольны',
			en: 'Mulled Wine: Classic & Zero-Proof',
		},
		description: {
			ru: 'Пряный согревающий напиток со специями, корицей и цитрусами для прохладных вечеров.',
			be: 'Духмяны сагравальны напой са спецыямі, карыцай і цытрусамі для прахалодных вечароў.',
			en: 'Spiced, warming winter blend with cinnamon and citrus — available classic or alcohol-free.',
		},
		tags: ['seasonal'],
		image: {
			src: '/images/mulled-wine.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Пряный глинтвейн с долькой лимона в вязаном шарфе',
				be: 'Духмяны глінтвейн з дзелькай лімона ў вязаным шаліку',
				en: 'Spiced mulled wine with lemon slice wrapped in a knitted scarf',
			},
		},
	},
	{
		id: 'drink-lemonade',
		category: 'drinks',
		name: {
			ru: 'Лимонады и авторские коктейли',
			be: 'Ліманады і аўтарскія кактэйлі',
			en: 'House Lemonades & Signature Cocktails',
		},
		description: {
			ru: 'Освежающие лимонады с цитрусами, огурцом и мятой, а также авторские напитки в зале и навынос.',
			be: 'Асвяжальныя ліманады з цытрусамі, агурком і мятай, а таксама аўтарскія напоі ў зале і на вынас.',
			en: 'Refreshing citrus, cucumber and mint lemonades plus house-crafted cocktails.',
		},
		tags: ['seasonal', 'takeaway'],
		image: {
			src: '/images/lemonade.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Высокий бокал лимонада с апельсином, огурцом и мятой',
				be: 'Высокі келіх ліманаду з апельсінам, агурком і мятай',
				en: 'Tall iced lemonade with orange, cucumber and mint in the dining room',
			},
		},
	},

	// Desserts & Ice Cream
	{
		id: 'dessert-mousse',
		category: 'desserts',
		name: {
			ru: 'Муссовые десерты с витрины',
			be: 'Мусавыя дэсерты з вітрыны',
			en: 'Patisserie Mousse Desserts',
		},
		description: {
			ru: 'Ягодные и шоколадные пирожные к чашке кофе. Актуальный ассортимент уточняйте у официантов.',
			be: 'Ягадныя і шакаладныя пірожныя да кубка кавы. Актуальны асартымент удакладняйце ў афіцыянтаў.',
			en: 'Berry and dark chocolate glazed mousse cakes — ask your server for today’s selection.',
		},
		tags: ['sweet'],
		image: {
			src: '/images/coffee-dessert.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Шоколадный глянцевый муссовый десерт и чашка кофе',
				be: 'Шакаладны глянцавы мусавы дэсерт і кубак кавы',
				en: 'Dark chocolate mousse dessert paired with freshly brewed coffee',
			},
		},
	},
	{
		id: 'dessert-icecream',
		category: 'desserts',
		name: {
			ru: 'Мороженое',
			be: 'Марожанае',
			en: 'Ice Cream',
		},
		description: {
			ru: 'Нежный пломбир и десертные подачи с топпингами — к тёплому блин-штруделю или отдельной порцией.',
			be: 'Далікатны пламбір і дэсертныя падачы з топінгамі — да цёплага блін-штрудзеля або асобнай порцыяй.',
			en: 'Creamy ice cream scoops served on their own or paired with warm apple strudel crepes.',
		},
		tags: ['sweet', 'seasonal'],
	},
];
