export interface Car {
  id: string;
  brand: 'Mercedes-Benz' | 'Range Rover' | 'Cadillac' | 'Lexus';
  name: string;
  image: string;
  video: string;
  price: number;
  rating: number;
  description: string;
  hp?: number; // For compare modal
  zeroToSixty?: string; // For compare modal
}

export const heroPlaylist = [
  { url: 'https://files.catbox.moe/qienl5.mp4', name: 'Mercedes-AMG GT63', rating: 4.9, thumb: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9dVl-cU-5ULPK5ZGEn3ex1L3HdNC55n15lEgZV1qorEyopLNumB-e_QXDkk8rLLhHeJDycssv6pcDGTIknVNfLoFQKjbBqFLc5uX9bLswlDXlnVMbVhNebjHBKT_7KHjCOLCK9zgGULq_GqdRvafA5fC3y4yLq4CoHqf-jLJjnXib3XgbL2N2sWWaS5ZfY1jye1ZZwtSzWydtpU3Mxnw1q8jWHERmA4UwLd3D0kpFbvxRPqZEYhhqgJ7pjZ1T-70RUJ3p9F6_qg' },
  { url: 'https://files.catbox.moe/k9qofe.mp4', name: 'Mercedes-Benz S580 4MATIC', rating: 4.7, thumb: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRdLsT4DvFkhN3ZI_biBkA9ez2eayi-GoIy161AgzesxrnjfKPGqSpvlms5TQYLQT38DzraQdggyf_q5y88QnMQaPdVHQ8Whla-SYIzYS65nbDkKqErMOOZkNQ8wsVAOxgAhu3FqylHg-cx8CM-PZkAedp3XcOM1W2EYy0M51h6iKHje9lX5Hwi_b-KdsYYwCKMX1xXlSUp-_XLZNfVDwDzuie__McCujJswX3o5cOyQYd0aY796sjBeubNh00Tqc0k78JlkoK1w' },
  { url: 'https://files.catbox.moe/3eo1jo.mp4', name: 'Range Rover Sport SV', rating: 4.8, thumb: 'https://images.unsplash.com/photo-1606148387034-7c6d66986663?auto=format&fit=crop&q=80&w=200' },
  { url: 'https://files.catbox.moe/udbnmo.mp4', name: 'Cadillac Escalade V', rating: 4.7, thumb: 'https://images.unsplash.com/photo-1627230467595-50284f3c7066?auto=format&fit=crop&q=80&w=200' },
  { url: 'https://files.catbox.moe/xkha0i.mp4', name: 'Lexus LC 500', rating: 4.9, thumb: 'https://images.unsplash.com/photo-1616455579100-2ceaa4eb2d37?auto=format&fit=crop&q=80&w=200' },
  { url: 'https://files.catbox.moe/1x6p5c.mp4', name: 'Mercedes G63 AMG', rating: 5.0, thumb: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=200' },
];

export const mercedesCars: Car[] = [
  {
    id: 'mb1',
    brand: 'Mercedes-Benz',
    image: 'https://files.catbox.moe/7o24ep.jpg',
    video: 'https://files.catbox.moe/vhshlm.mp4',
    name: 'Mercedes-AMG GT 63 S E Performance',
    price: 183000,
    rating: 4.9,
    description: '843hp hybrid that bites hard',
    hp: 843,
    zeroToSixty: '2.9s'
  },
  {
    id: 'mb2',
    brand: 'Mercedes-Benz',
    image: 'https://files.catbox.moe/2ow17b.jpg',
    video: 'https://files.catbox.moe/k9qofe.mp4',
    name: 'Mercedes-Benz S580 4MATIC',
    price: 124000,
    rating: 4.7,
    description: 'The dictator\'s daily driver',
    hp: 496,
    zeroToSixty: '4.4s'
  },
  {
    id: 'mb3',
    brand: 'Mercedes-Benz',
    image: 'https://files.catbox.moe/rdknsw.jpg',
    video: 'https://files.catbox.moe/4ljou7.mp4',
    name: 'Mercedes-Benz EQS 580',
    price: 125900,
    rating: 4.6,
    description: 'Silent assassin. 350 miles of rage.',
    hp: 516,
    zeroToSixty: '4.1s'
  },
  {
    id: 'mb4',
    brand: 'Mercedes-Benz',
    image: 'https://files.catbox.moe/5ehxpk.jpg',
    video: 'https://files.catbox.moe/3qlqea.mp4',
    name: 'Mercedes-AMG C63 S E Performance',
    price: 83000,
    rating: 4.8,
    description: 'F1 tech for the street',
    hp: 671,
    zeroToSixty: '3.3s'
  },
  {
    id: 'mb5',
    brand: 'Mercedes-Benz',
    image: 'https://files.catbox.moe/x46zjc.jpg',
    video: 'https://files.catbox.moe/kuiui1.mp4',
    name: 'Mercedes-Benz G63 AMG',
    price: 179000,
    rating: 5.0,
    description: 'Three tons of middle finger',
    hp: 577,
    zeroToSixty: '4.5s'
  },
  {
    id: 'mb6',
    brand: 'Mercedes-Benz',
    image: 'https://files.catbox.moe/wh1ark.jpg',
    video: 'https://files.catbox.moe/vhbtr5.mp4',
    name: 'Mercedes-Benz CLE 450 Cabriolet',
    price: 65000,
    rating: 4.5,
    description: 'Open air. Closed fist.',
    hp: 375,
    zeroToSixty: '4.2s'
  }
];

export const rangeRoverCars: Car[] = [
  {
    id: 'rr1',
    brand: 'Range Rover',
    image: 'https://files.catbox.moe/lwlck5.jpg',
    video: 'https://files.catbox.moe/mcyxur.mp4',
    name: 'Range Rover SV Autobiography',
    price: 215000,
    rating: 4.9,
    description: 'British royalty with a mean streak',
    hp: 606,
    zeroToSixty: '4.3s'
  },
  {
    id: 'rr2',
    brand: 'Range Rover',
    image: 'https://files.catbox.moe/l7amxa.jpg',
    video: 'https://files.catbox.moe/3653sv.mp4',
    name: 'Range Rover Sport P550e',
    price: 105000,
    rating: 4.6,
    description: 'Plug-in. Punch-out.',
    hp: 542,
    zeroToSixty: '4.7s'
  },
  {
    id: 'rr3',
    brand: 'Range Rover',
    image: 'https://files.catbox.moe/jcwlof.jpg',
    video: 'https://files.catbox.moe/vamlbc.mp4',
    name: 'Range Rover Velar SVAutobiography',
    price: 92000,
    rating: 4.7,
    description: 'Sculpted by wind. Powered by spite.',
    hp: 542,
    zeroToSixty: '4.3s'
  },
  {
    id: 'rr4',
    brand: 'Range Rover',
    image: 'https://files.catbox.moe/ro7a8m.jpg',
    video: 'https://files.catbox.moe/bqdzg3.mp4',
    name: 'Range Rover Evoque Autobiography',
    price: 58000,
    rating: 4.4,
    description: 'Small body. Big attitude.',
    hp: 246,
    zeroToSixty: '7.0s'
  },
  {
    id: 'rr5',
    brand: 'Range Rover',
    image: 'https://files.catbox.moe/3nueh5.jpg',
    video: 'https://files.catbox.moe/obgv09.mp4',
    name: 'Range Rover Vogue SE',
    price: 142000,
    rating: 4.8,
    description: 'The quiet intimidator',
    hp: 523,
    zeroToSixty: '4.4s'
  },
  {
    id: 'rr6',
    brand: 'Range Rover',
    image: 'https://files.catbox.moe/4zc6ku.jpg',
    video: 'https://files.catbox.moe/muuarh.mp4',
    name: 'Range Rover Sport SVR',
    price: 125000,
    rating: 4.9,
    description: 'Supercharged revenge',
    hp: 575,
    zeroToSixty: '4.3s'
  }
];
