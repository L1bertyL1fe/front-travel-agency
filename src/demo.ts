const packages = [
  {
    hotel: "Maison Lumière",
    stars: 3,
    nights: 2,
    meal: "breakfast",
    flight: false,
    adults: 2,
  },
  {
    hotel: "Casa del Porto",
    stars: 3,
    nights: 4,
    meal: "none",
    flight: true,
    adults: 2,
  },
  {
    hotel: "Coral Lagoon Resort",
    stars: 5,
    nights: 7,
    meal: "all",
    flight: true,
    adults: 2,
  },
  {
    hotel: "Palazzo Laguna",
    stars: 4,
    nights: 3,
    meal: "breakfast",
    flight: true,
    adults: 1,
  },
  {
    hotel: "Shibuya City View",
    stars: 4,
    nights: 5,
    meal: "full",
    flight: false,
    adults: 2,
  },
  {
    hotel: "Aegean Blue Suites",
    stars: 5,
    nights: 4,
    meal: "half",
    flight: true,
    adults: 2,
  },
];
export const demo = [
  {
    title: "Париж за выходные",
    country: "Франция",
    price: 74900,
    description:
      "Три дня в Париже. Прогуляемся по Монмартру, заглянем в Лувр и встретим закат на набережной Сены.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1000&q=80",
  },
  {
    title: "По тропам Чинкве-Терре",
    country: "Италия",
    price: 89500,
    description:
      "Пять дней на побережье Лигурии. Пройдём по тропам между рыбацкими деревнями и попробуем местное песто в Манароле.",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1000&q=80",
  },
  {
    title: "Неделя на Мальдивах",
    country: "Мальдивы",
    price: 159000,
    description:
      "Семь ночей на острове в Индийском океане. В программу входят трансфер на катере и снорклинг у рифа с инструктором.",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1000&q=80",
  },
  {
    title: "Каналы Венеции",
    country: "Италия",
    price: 68900,
    description:
      "Четыре дня среди каналов и мостов. Посетим площадь Сан-Марко, прокатимся на вапоретто и съездим на остров Бурано.",
    image:
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=1000&q=80",
  },
  {
    title: "Огни Токио",
    country: "Япония",
    price: 135000,
    description:
      "Шесть дней в Токио. Утром посетим храм Сэнсо-дзи, а вечером поднимемся на смотровую площадку в Сибуе.",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1000&q=80",
  },
  {
    title: "Закаты Санторини",
    country: "Греция",
    price: 82400,
    description:
      "Пять дней на острове. Пройдём пешком от Фиры до Ии вдоль кальдеры и отправимся на морскую прогулку к вулкану.",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1000&q=80",
  },
].map((tour, i) => ({ ...tour, ...packages[i] }));
