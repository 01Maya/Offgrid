export type Product = {
  id: string;
  name: string;
  img: string;
  pos: string;
  desc: string;
  sizes: { label: string; price: number }[];
};

export const products: Product[] = [
  {
    id: 'carry-on',
    name: 'The Carry-On',
    img: '/images/carry-on.jpg',
    pos: '50% 50%',
    desc: 'Sized for most overhead bins. A ribbed shell, quiet wheels and a one-hand handle.',
    sizes: [{ label: '33 L', price: 980 }, { label: '38 L', price: 1180 }],
  },
  {
    id: 'voyager',
    name: 'The Voyager',
    img: '/images/voyager.jpg',
    pos: '50% 60%',
    desc: 'A matte check-in for longer stays, with a flush handle and room for two weeks.',
    sizes: [{ label: '62 L', price: 1240 }, { label: '78 L', price: 1420 }],
  },
  {
    id: 'cabin-pro',
    name: 'The Cabin Pro',
    img: '/images/traveller.jpg',
    pos: '62% 55%',
    desc: 'A front pocket for your laptop and documents, so you clear security without unpacking.',
    sizes: [{ label: '34 L', price: 1060 }, { label: '40 L', price: 1260 }],
  },
];
