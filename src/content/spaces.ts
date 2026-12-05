import type {Localized} from './cafe';
import type {MediaAsset} from './menu';

export interface CafeSpace {
	id: string;
	title: Localized;
	description: Localized;
	detail: Localized;
	image: MediaAsset;
}

export const cafeSpaces: readonly CafeSpace[] = [
	{
		id: 'dining-room',
		title: {
			ru: 'Тёплый зал',
			be: 'Цёплая зала',
			en: 'Indoor Dining Room',
		},
		description: {
			ru: 'Уютные столики, мягкие кресла цвета мха и светлый интерьер в самом центре Волковыска — комфортно всей семьёй и большой компанией.',
			be: 'Утульныя столікі, мяккія крэслы колеру імху і светлы інтэр’ер у самым цэнтры Ваўкавыска — камфортна ўсёй сям’ёй і вялікай кампаніяй.',
			en: 'Warm wood tables, emerald velvet seating and sunlit windows right on Lenin Square — welcoming for families and friends.',
		},
		detail: {
			ru: 'Ежедневно 10:00–22:00',
			be: 'Штодзень 10:00–22:00',
			en: 'Daily 10:00–22:00',
		},
		image: {
			src: '/images/cream-soup.jpg',
			width: 1200,
			height: 1597,
			alt: {
				ru: 'Уютный уголок зала с изумрудным диваном, подушкой и тарелкой крем-супа',
				be: 'Утульны куток залы з ізумрудным дыванам, падушкай і талеркай крэм-супа',
				en: 'Dining room table beside the dark emerald velvet banquette',
			},
		},
	},
	{
		id: 'veranda-terrace',
		title: {
			ru: 'Веранда и терраса на крыше',
			be: 'Веранда і тэраса на даху',
			en: 'Veranda & Rooftop Terrace',
		},
		description: {
			ru: 'В тёплую погоду открыта веранда и терраса наверху — с прохладным лимонадом, апельсиновым бамблом или осенним глинтвейном.',
			be: 'У цёплае надвор’е адчынена веранда і тэраса наверсе — з прахалодным ліманадам, апельсінавым бамблам або восеньскім глінтвейнам.',
			en: 'Outdoor veranda and rooftop seating for sunny coffee mornings, chilled lemonades and spiced mulled wine.',
		},
		detail: {
			ru: 'Площадь Ленина',
			be: 'Плошча Леніна',
			en: 'Lenin Square',
		},
		image: {
			src: '/images/cafe-team-exterior.jpg',
			width: 1600,
			height: 899,
			alt: {
				ru: 'Деревянный фасад кафе «Счастливые люди» и лестница на террасу на крыше',
				be: 'Драўляны фасад кафэ «Шчаслівыя людзі» і лесвіца на тэрасу на даху',
				en: 'Timber facade of Happy People Café with stairs leading to the rooftop terrace',
			},
		},
	},
	{
		id: 'takeaway-merch',
		title: {
			ru: 'Навынос и фирменный мерч',
			be: 'З сабой і фірмовы мерч',
			en: 'Takeaway & Café Merch',
		},
		description: {
			ru: 'Любое блюдо, ланч-комбо или кофе можно забрать с собой. На витрине у официантов — фирменные кружки и шопперы «Счастливые люди».',
			be: 'Любую страву, ланч-комба або каву можна ўзяць з сабой. На вітрыне ў афіцыянтаў — фірмовыя кубкі і шоперы «Шчаслівыя людзі».',
			en: 'Every dish, lunch combo and coffee is available to go, alongside our branded ceramic mugs and cotton totes.',
		},
		detail: {
			ru: 'Наличие уточняйте у официантов',
			be: 'Наяўнасць удакладняйце ў афіцыянтаў',
			en: 'Ask servers for availability',
		},
		image: {
			src: '/images/merch-mugs-totes.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Фирменные кружки и чёрные шопперы с эмблемой «Счастливые люди»',
				be: 'Фірмовыя кубкі і чорныя шоперы з эмблемай «Шчаслівыя людзі»',
				en: 'Happy People branded mugs with green interiors and black tote bags',
			},
		},
	},
];
