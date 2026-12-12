const photo = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const initialSiteData = {
  profile: {
    name: 'Alex Morgan',
    username: '@alexmorgan',
    bio: 'Designer, photographer & curious human. Collecting little moments and making things with feeling.',
    avatar: photo('photo-1534528741775-53994a69daeb', 400),
    location: 'Brooklyn, NY',
  },
  socials: [
    { name: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
    { name: 'YouTube', url: 'https://youtube.com', icon: 'youtube' },
    { name: 'X', url: 'https://x.com', icon: 'x' },
    { name: 'TikTok', url: 'https://tiktok.com', icon: 'music' },
    { name: 'GitHub', url: 'https://github.com', icon: 'github' },
  ],
  categories: [
    {
      slug: 'my-websites',
      title: 'My websites',
      description: 'A few corners of the internet I’ve made my own.',
      image: photo('photo-1498050108023-c5249f4df085'),
      links: [
        { title: 'Studio Morgan', description: 'Independent design & digital studio', image: photo('photo-1460925895917-afdab827c52f'), url: 'https://example.com', label: 'DESIGN' },
        { title: 'The Sunday Edit', description: 'A slower kind of creative newsletter', image: photo('photo-1499750310107-5fef28a66643'), url: 'https://example.com', label: 'NEWSLETTER' },
        { title: 'Objects for Living', description: 'Thoughtful things for everyday rituals', image: photo('photo-1490312278390-ab64016e0aa9'), url: 'https://example.com', label: 'SHOP' },
      ],
    },
    {
      slug: 'photography',
      title: 'Photography',
      description: 'Light, places, and the people who make them memorable.',
      image: photo('photo-1516035069371-29a1b244cc32'),
      links: [
        { title: 'A week in Lisbon', description: 'Salt air, tiled streets & slow mornings.', image: photo('photo-1555881400-74d7acaacd8b'), url: 'https://unsplash.com', label: 'TRAVEL' },
        { title: 'Golden hour, at home', description: 'An afternoon in the neighborhood.', image: photo('photo-1470252649378-9c29740c9fa8'), url: 'https://unsplash.com', label: 'JOURNAL' },
        { title: 'Somewhere in the desert', description: 'The quiet I didn’t know I needed.', image: photo('photo-1509316785289-025f5b846b35'), url: 'https://unsplash.com', label: 'PLACES' },
        { title: 'Sunday flowers', description: 'A little color for the kitchen table.', image: photo('photo-1490750967868-88aa4486c946'), url: 'https://unsplash.com', label: 'STILL LIFE' },
        { title: 'Blue hour in the city', description: 'The streets just before everything slows.', image: photo('photo-1519608487953-e999c86e7455'), url: 'https://unsplash.com', label: 'CITY' },
        { title: 'A cabin by the lake', description: 'A long weekend with nowhere to be.', image: photo('photo-1449158743715-0a90ebb6d2d8'), url: 'https://unsplash.com', label: 'GETAWAY' },
      ],
    },
    {
      slug: 'my-projects',
      title: 'My projects',
      description: 'Experiments, collaborations & things I’m proud of.',
      image: photo('photo-1455390582262-044cdead277a'),
      links: [
        { title: 'Good Things Take Time', description: 'A little reminder for the in-between.', image: photo('photo-1455390582262-044cdead277a'), url: 'https://example.com', label: 'PERSONAL' },
        { title: 'Common Ground', description: 'A community garden, designed together.', image: photo('photo-1466692476868-aef1dfb1e735'), url: 'https://example.com', label: 'COLLABORATION' },
        { title: 'Soft Shapes', description: 'A small collection of digital objects.', image: photo('photo-1550859492-d5da9d8e45f3'), url: 'https://example.com', label: 'EXPERIMENT' },
      ],
    },
    {
      slug: 'favourite-products',
      title: 'Favourite things',
      description: 'Tools, objects, and little everyday favourites.',
      image: photo('photo-1490312278390-ab64016e0aa9'),
      links: [
        { title: 'The everyday camera', description: 'My favorite way to carry memories.', image: photo('photo-1516035069371-29a1b244cc32'), url: 'https://example.com', label: 'GEAR' },
        { title: 'A very good notebook', description: 'For the ideas that show up at 2am.', image: photo('photo-1531346878377-a5be20888e57'), url: 'https://example.com', label: 'DESK' },
        { title: 'Sunday coffee ritual', description: 'A small upgrade to slow mornings.', image: photo('photo-1495474472287-4d71bcdd2085'), url: 'https://example.com', label: 'HOME' },
      ],
    },
    {
      slug: 'resources',
      title: 'Resources I love',
      description: 'Generous tools and references for making things.',
      image: photo('photo-1456324504439-367cee3b3c32'),
      links: [
        { title: 'A little design library', description: 'References I come back to again and again.', image: photo('photo-1507842217343-583bb7270b66'), url: 'https://example.com', label: 'READING' },
        { title: 'Color in the wild', description: 'A collection of palettes from everyday life.', image: photo('photo-1494438639946-1ebd1d20bf85'), url: 'https://example.com', label: 'DESIGN' },
        { title: 'Tools for making', description: 'The practical things that keep me creating.', image: photo('photo-1455390582262-044cdead277a'), url: 'https://example.com', label: 'TOOLKIT' },
      ],
    },
    {
      slug: 'contact',
      title: 'Say hello',
      description: 'Have a good idea or just want to say hi? I’d love to hear from you.',
      image: photo('photo-1516321318423-f06f85e504b3'),
      links: [
        { title: 'Send me a note', description: 'For projects, collaborations or a simple hello.', image: photo('photo-1497366754035-f200968a6e72'), url: 'mailto:hello@alexmorgan.studio', label: 'EMAIL' },
      ],
    },
  ],
}
