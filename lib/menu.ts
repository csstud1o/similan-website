export type MenuItem = {
  name: string
  desc: string
  price: string
}

export type MenuCategory = {
  id: string
  label: string
  image: string
  items: MenuItem[]
}

export const MENU: MenuCategory[] = [
  {
    id: 'pizza',
    label: 'Pitsa',
    image: '/images/menu-pizza.png',
    items: [
      { name: 'Margarita', desc: 'Mozzarella, rayhon, pomidor sousi', price: '45 000' },
      { name: 'Pepperoni', desc: 'Achchiq pepperoni, ikki xil pishloq', price: '58 000' },
      { name: 'Similan Special', desc: "Go'sht, qo'ziqorin, qalampir", price: '69 000' },
      { name: "To'rt pishloq", desc: 'Mozzarella, chedder, parmezan, dor blu', price: '62 000' },
    ],
  },
  {
    id: 'pide',
    label: 'Turkcha Pide',
    image: '/images/menu-pide.png',
    items: [
      { name: 'Kasharli pide', desc: 'Eritilgan kashar pishloq, tuxum', price: '42 000' },
      { name: 'Qiymali pide', desc: "Maydalangan mol go'shti, ziravorlar", price: '49 000' },
      { name: 'Sucuk pide', desc: 'Turk sujugi, pishloq, qalampir', price: '54 000' },
    ],
  },
  {
    id: 'shawarma',
    label: 'Shaurma',
    image: '/images/menu-shawarma.png',
    items: [
      { name: 'Tovuqli shaurma', desc: 'Lavash, tovuq, maxsus sous', price: '32 000' },
      { name: "Go'shtli doner", desc: "Mol go'shti, sabzavot, sezon souslari", price: '39 000' },
      { name: 'Aralash shaurma', desc: "Tovuq va go'sht aralash, qo'sh pishloq", price: '44 000' },
    ],
  },
  {
    id: 'burger',
    label: 'Burger',
    image: '/images/menu-burger.png',
    items: [
      { name: 'Klassik burger', desc: 'Mol kotleti, chedder, salat', price: '38 000' },
      { name: 'Double Similan', desc: 'Ikki kotlet, bekon, maxsus sous', price: '52 000' },
      { name: 'Tovuqli krispi', desc: 'Xrustli tovuq, marinad, achchiq sous', price: '36 000' },
    ],
  },
  {
    id: 'sushi',
    label: 'Sushi',
    image: '/images/sushi-rolls.jpg',
    items: [
      { name: 'Yaki maki', desc: 'Issiq rol, unagi sous', price: '46 000' },
      { name: 'Philadelphia', desc: 'Losos, krem pishloq, bodring', price: '58 000' },
      { name: 'California', desc: 'Krab, avokado, tobiko', price: '54 000' },
    ],
  },
  {
    id: 'desert',
    label: 'Desert',
    image: '/images/dessert-waffle.jpg',
    items: [
      { name: 'Belgiya vaflisi', desc: 'Shokolad, qulupnay, banan', price: '34 000' },
      { name: 'Shokoladli fondan', desc: 'Issiq shokoladli kek, muzqaymoq', price: '38 000' },
      { name: 'Cheesecake', desc: 'Nyu-York uslubidagi chizkeyk', price: '36 000' },
    ],
  },
  {
    id: 'milkshake',
    label: 'Milkshake',
    image: '/images/menu-milkshake.png',
    items: [
      { name: 'Shokoladli', desc: 'Quyuq shokolad, qaymoq', price: '28 000' },
      { name: 'Qulupnayli', desc: 'Yangi qulupnay, sut', price: '28 000' },
      { name: 'Oreo', desc: 'Oreo pechenye, vanil', price: '32 000' },
    ],
  },
  {
    id: 'drinks',
    label: 'Ichimliklar',
    image: '/images/menu-drinks.png',
    items: [
      { name: 'Mohito', desc: 'Yalpiz, laym, gazli suv', price: '24 000' },
      { name: 'Limonad', desc: 'Sitrus yoki rezavor mevali', price: '22 000' },
      { name: 'Tabiiy choy', desc: 'Sharqona ziravorlar bilan', price: '18 000' },
    ],
  },
]
