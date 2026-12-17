export const EMAIL = 'lovina@purisaronhotels.com';
export const NAV = [['dolphins', 'Dolphins'], ['rooms', 'Rooms'], ['pools', 'Pools'], ['eat', 'Eat and unwind'], ['around', 'Around']];

export const DOLPHINS = [
  ['dol1', 'Two dolphins leaping together near a traditional outrigger boat'],
  ['dol2', 'A dolphin leaping in golden morning light with boats on the horizon'],
  ['dol3', 'Dolphins surfacing beside a white outrigger boat'],
  ['dol4', 'A dolphin leaping clear of dark blue water'],
  ['dol5', 'A pod of dolphins swimming ahead of a boat'],
];

export const ROOMS = [
  { id: 'Superior room', name: 'Superior', price: 100, beds: '1 double bed', count: 18, size: 'About 20 m²',
    text: 'A bright room that looks over the garden or out to the ocean. It has its own balcony, air conditioning and a bathroom with hot and cold water.',
    img: [['sup1', 'Superior room with red and white linen'], ['sup2', 'Beds and carved headboards in a superior room'], ['sup3', 'Stone basin filled with rose petals']] },
  { id: 'Deluxe ocean view', name: 'Deluxe ocean view', price: 125, beds: '1 double bed', count: 16, size: '2 adults',
    text: 'Sixteen rooms that face the sea. A carved four-poster bed stands under white netting, with a sitting corner beside it and a private balcony outside.',
    img: [['del1', 'Four-poster bed and sitting corner in a deluxe room'], ['del2', 'Deluxe room bed beside a window onto the garden'], ['del3', 'Deluxe room bathroom with bathtub']] },
  { id: 'One-bedroom pool villa', name: 'One-bedroom pool villa', price: 250, beds: '1 double bed', count: 4, size: '2 adults',
    text: 'Your own pool and lawn behind a garden wall. Spend the day on the shaded wooden deck, a few steps from a large, quiet bedroom.',
    img: [['one1', 'Private pool and lawn of the one-bedroom villa'], ['one2', 'Bedroom of the one-bedroom villa'], ['one3', 'Shaded deck beside the villa pool']] },
  { id: 'Two-bedroom pool villa', name: 'Two-bedroom pool villa', price: 350, beds: '2 double beds', count: 2, size: '4 adults',
    text: 'Room for a family or two couples. Two bedrooms share a living room with a carved stone wall, a dining table and a private pool with a pavilion.',
    img: [['two1', 'Private pool and pavilion of the two-bedroom villa'], ['two2', 'Main bedroom of the two-bedroom villa'], ['two3', 'Living room with a carved stone wall']] },
];
export const FACILITIES = ['Private balcony', 'Air conditioning', 'Hot and cold water', 'Satellite TV', 'Mini bar', 'Safety box', 'Hair dryer', 'IDD phone', 'Two free bottles of mineral water'];

export const POOLS = [
  ['pool1', 'Main pool', 'The big curved pool sits under old trees, with blue loungers all along the edge.'],
  ['pool2', 'Sea side', 'Pick a lounger under an umbrella and look straight out over the water.'],
  ['pool3', 'Garden', 'Grass paths and palms lead past the thatched balconies to the beach.'],
  ['pool4', 'Pool at night', 'After dark the pool glows green and the trees are lit from below.'],
  ['pool5', 'Garden at night', 'Small stone lamps light the way back to your room.'],
];

export const CARDS = [
  { id: 'Restaurant', title: 'Mawar Saro Restaurant', front: 'Open-air tables that catch the last light.', img: 'eat1', alt: 'Open-air restaurant pavilion at dusk',
    rows: [['Continental breakfast', 'US$ 8'], ['American breakfast', 'US$ 10'], ['Lunch', 'US$ 15'], ['Dinner', 'US$ 17']], note: 'European, Indonesian and seafood dishes. Room service until 23.00.', cta: 'Ask about meals' },
  { id: 'Spa', title: 'Spa and massage', front: 'A stone bath covered in fresh flowers.', img: 'spa1', alt: 'Stone bathtub filled with flower petals',
    rows: [['Massage', 'In the spa'], ['Flower bath', 'Stone tub'], ['Price', 'On request']], note: 'Spa treatments are paid separately from your room.', cta: 'Ask for the spa menu' },
  { id: 'Meeting or event', title: 'Meeting room', front: 'A tall timber hall for your group.', img: 'meet1', alt: 'Meeting hall with a high timber ceiling',
    rows: [['Guests', 'Up to 100'], ['Group rates', 'On request'], ['Tours and taxis', 'Arranged for you']], note: 'Meals for groups can be served in the hotel restaurant.', cta: 'Plan an event' },
];

export const PLACES = [
  [5, ['Dolphin statue'], 'The dolphin statue is the closest landmark, five minutes away by car.'],
  [10, ['Krisna gift shop'], 'Ten minutes by car takes you to Krisna in Singaraja, for gifts to bring home.'],
  [15, ['Banjar hot springs', 'Singaraja town'], 'Fifteen minutes by car, choose the hot springs and Buddhist monastery at Banjar, or Singaraja town.'],
  [30, ['Gitgit waterfall'], 'Half an hour by car brings you to the Gitgit waterfall.'],
];

export const TERMS = [
  ['Check-in and check-out', 'From 14.00, until 12.00 noon'],
  ['Tax and service', '21%, added to all rates'],
  ['Extra bed', 'US$ 15'],
  ['High season, 1 July to 31 August', 'US$ 15 surcharge'],
  ['Peak season, 22 December to 5 January', 'US$ 25 surcharge'],
  ['Children under 12', 'Free when sharing a bed with parents'],
  ['Groups and companies', 'Rates on request'],
];
export const FLOWER = (() => { let d = ''; for (let i = 0; i <= 200; i++) { const a = (i / 200) * Math.PI * 2 - Math.PI / 2; const r = 33 + 15 * Math.pow(Math.abs(Math.cos(2.5 * (a + Math.PI / 2))), 0.55); d += (i ? 'L' : 'M') + (50 + Math.cos(a) * r).toFixed(1) + ' ' + (50 + Math.sin(a) * r).toFixed(1); } return d + 'Z'; })();
export const RAYS = Array.from({ length: 30 }, (_, i) => { const a = (i / 30) * Math.PI * 2, b = i % 2 ? 27 : 31; return `M${(50 + Math.cos(a) * 20).toFixed(1)} ${(50 + Math.sin(a) * 20).toFixed(1)}L${(50 + Math.cos(a) * b).toFixed(1)} ${(50 + Math.sin(a) * b).toFixed(1)}`; }).join('');
export const LETTER = 'M58 41C55 35 45 37 46 43C47 49 57 48 56 55C55 62 45 63 42 58C40 54 44 52 46 55';
