const products = [
    // БАННЕРЫ
    { id: 1, title: "Баннер-500 литой", category: "banner", price: 500, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_1_bg.jpg", desc: "Литой баннер плотностью 520 г/м². УФ-печать 720 dpi. Срок службы до 5 лет." },
    { id: 2, title: "Баннер-400 ламинат", category: "banner", price: 400, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_2_bg.jpg", desc: "Ламинированный баннер 440 г/м². Оптимальное соотношение цены и качества." },
    { id: 3, title: "Баннер-300 ламинат", category: "banner", price: 380, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_4_bg.jpg", desc: "Экономичный ламинированный баннер 340 г/м² для краткосрочной рекламы." },
    { id: 4, title: "Баннер Blackout", category: "banner", price: 1000, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_6_bg.jpg", desc: "Светонепроницаемый баннер. Двусторонняя печать 4+0. Не просвечивает." },
    { id: 5, title: "Баннер транслюцентный", category: "banner", price: 600, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_14_bg.jpg", desc: "Светопропускающий баннер для лайтбоксов и световых коробов." },
    { id: 6, title: "Баннерная сетка", category: "banner", price: 480, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_8_bg.jpg", desc: "Сетка для фасадов. Пропускает воздух, идеальна для больших площадей." },
    { id: 7, title: "Тент автомобильный", category: "banner", price: 900, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2021/05/graftent__-1024x768.jpg", desc: "Плотный тент 630 г/м² для грузовиков. УФ-печать 720 dpi." },

    // ПЛЁНКИ
    { id: 8, title: "Самоклеящаяся плёнка (Германия)", category: "film", price: 650, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/imgbg1.jpg", desc: "Премиум плёнка: глянцевая, матовая, прозрачная. Для витрин и авто." },
    { id: 9, title: "Самоклеящаяся плёнка (Корея)", category: "film", price: 450, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/imgbg2.jpg", desc: "Качественная плёнка по доступной цене. Глянец и мат." },
    { id: 10, title: "Плёнка перфорированная", category: "film", price: 800, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/imgbg3.jpg", desc: "Перфорированная плёнка для оклейки витрин с видимостью изнутри." },
    { id: 11, title: "Плёнка для лайт-боксов", category: "film", price: 700, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_14_bg.jpg", desc: "Специальная плёнка для световых коробов с задней засветкой." },

    // БУМАГА
    { id: 12, title: "Бумага CityLight (Ситилайт)", category: "paper", price: 600, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/09/1-iyulya-472x1024.jpg", desc: "Постерная бумага 150 г/м² для ситилайтов и остановок." },
    { id: 13, title: "Бумага BlueBack", category: "paper", price: 500, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/poligra.jpg", desc: "Бумага 120 г/м² с синей обратной стороной. Для плакатов и афиш." },
    { id: 14, title: "Бумага скроллерная", category: "paper", price: 735, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_7_bg.jpg", desc: "Рулонная бумага для скроллеров и ротаторов." },

    // ТКАНИ
    { id: 15, title: "Флаговая сетка / Полиэстер", category: "fabric", price: 900, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_9_bg.jpg", desc: "Ткань для флагов, перетяжек, оформления мероприятий." },

    // ИНТЕРЬЕРНАЯ ПЕЧАТЬ
    { id: 16, title: "Печать на холсте", category: "interior", price: 1800, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_17_bg.jpg", desc: "Интерьерная УФ-печать 1440 dpi. Картины и репродукции." },
    { id: 17, title: "Фотообои на материале заказчика", category: "interior", price: 700, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_11_bg.jpg", desc: "Печать на ваших обоях по макету. УФ-печать 720 dpi." },
    { id: 18, title: "Печать на натяжных потолках", category: "interior", price: 1100, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_5_bg.jpg", desc: "УФ-печать на потолке. Звёздное небо, облака, любые изображения." },

    // МОБИЛЬНЫЕ СТЕНДЫ
    { id: 19, title: "Roll-up стенд 200×85 см", category: "stands", price: 3500, unit: "шт", image: "https://sprint33.com/wp-content/uploads/2020/09/stojka-1024x1024.jpg", desc: "Мобильный выставочный стенд. В комплекте сумка." },
    { id: 20, title: "Х-баннер («паук») 180×60", category: "stands", price: 1800, unit: "шт", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_18_bg.jpg", desc: "Лёгкий мобильный стенд с Х-образной стойкой." },
    { id: 21, title: "L-баннер 200×80", category: "stands", price: 2400, unit: "шт", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_19_bg.jpg", desc: "Простой и надёжный мобильный стенд." },
    { id: 22, title: "Пресс-волл стенд", category: "stands", price: 8500, unit: "шт", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_20_bg.jpg", desc: "Фон для пресс-конференций и фотозон. Модульная конструкция." },
    { id: 23, title: "Штендер двусторонний", category: "stands", price: 2800, unit: "шт", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_22_bg.jpg", desc: "Напольный штендер для кафе и магазинов." },
    { id: 24, title: "Тантамареска", category: "stands", price: 4500, unit: "шт", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_24_bg.jpg", desc: "Ростовая фигура с вырезом под лицо для фотозон." },

    // НАРУЖНАЯ РЕКЛАМА
    { id: 25, title: "Вывеска на композите", category: "outdoor", price: 3500, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2021/10/sanino_ikona-i-tablichka-na-kompozite-1024x682.jpg", desc: "Вывеска из алюминиевого композита с УФ-печатью." },
    { id: 26, title: "Табличка ПВХ 3мм", category: "outdoor", price: 1500, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_25_bg.jpg", desc: "Информационные таблички на пластиковой основе." },
    { id: 27, title: "Брандмауэр (реклама на стене)", category: "outdoor", price: 550, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/10/zolotye-vorota-polumarafon_6h3-1024x964.jpg", desc: "Крупноформатная реклама на глухих стенах зданий." },
    { id: 28, title: "Брендирование авто (легковое)", category: "outdoor", price: 15000, unit: "шт", image: "https://sprint33.com/wp-content/uploads/2021/05/largus_-576x1024.jpg", desc: "Полная или частичная оклейка автомобиля плёнкой." },
    { id: 29, title: "Оформление витрин", category: "outdoor", price: 1200, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/imgbg2.jpg", desc: "Оклейка витрин рекламными плёнками." },

    // ПРОЧЕЕ
    { id: 30, title: "Ростовая фигура", category: "other", price: 5500, unit: "шт", image: "https://sprint33.com/wp-content/uploads/2021/05/dobryj-doktor-rostovaya-figura-576x1024.jpg", desc: "Фигура из баннера или ПВХ для промо-акций." },
    { id: 31, title: "Фотозона под заказ", category: "other", price: 9000, unit: "шт", image: "https://sprint33.com/wp-content/uploads/2020/12/odki-fotozona_-1-1024x768.jpg", desc: "Оформление фотозон для мероприятий и праздников." },
    { id: 32, title: "Подарочный сертификат (ПВХ)", category: "other", price: 350, unit: "шт", image: "https://sprint33.com/wp-content/uploads/2021/10/podarochnyj-sertifikat-1-1024x1024.jpg", desc: "Печать сертификатов на пластиковой основе." },
    { id: 33, title: "Промостойка", category: "other", price: 6500, unit: "шт", image: "https://sprint33.com/wp-content/uploads/2021/06/promostojka_vladstandart_-768x1024.jpg", desc: "Брендированная промо-стойка для презентаций." },
    { id: 34, title: "Визитки 4+0 (от 1000 шт.)", category: "polygraphy", price: 3400, unit: "тир.", image: "https://sprint33.com/wp-content/uploads/2020/02/poligra.jpg", desc: "Односторонняя полноцветная печать визиток." },
    { id: 35, title: "Визитки 4+4 (от 1000 шт.)", category: "polygraphy", price: 3600, unit: "тир.", image: "https://sprint33.com/wp-content/uploads/2020/02/poligra.jpg", desc: "Двусторонняя полноцветная печать визиток." },
    { id: 36, title: "Ламинация холодная", category: "service", price: 800, unit: "м²", image: "https://sprint33.com/wp-content/uploads/2020/02/banner_1_bg.jpg", desc: "Ламинация шириной до 1,6 м. Защита от выгорания." },
    { id: 37, title: "Дизайн-услуги", category: "service", price: 1000, unit: "от", image: "https://sprint33.com/wp-content/uploads/2020/02/poligra.jpg", desc: "Разработка макетов любой сложности. От 1000 руб." }
];

const categories = {
    all: "Все товары",
    banner: "Баннеры",
    film: "Плёнки",
    paper: "Бумага",
    fabric: "Ткани",
    interior: "Интерьерная печать",
    stands: "Мобильные стенды",
    outdoor: "Наружная реклама",
    polygraphy: "Полиграфия",
    service: "Услуги",
    other: "Прочее"
};