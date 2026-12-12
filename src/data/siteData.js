const photo = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
const amazonSearch = (query) => `https://www.amazon.com/s?k=${encodeURIComponent(query)}`
const etsySearch = (query) => `https://www.etsy.com/search?q=${encodeURIComponent(query)}`

export const initialSiteData = {
  profile: {
    name: 'Mia',
    username: '@shopwithmia',
    bio: 'A little list of things worth loving. Thoughtful finds for your home, closet, and everyday.',
    avatar: photo('photo-1534528741775-53994a69daeb', 400),
  },
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/', icon: 'instagram' },
    { name: 'TikTok', url: 'https://www.tiktok.com/', icon: 'music' },
    { name: 'YouTube', url: 'https://www.youtube.com/', icon: 'youtube' },
  ],
  categories: [
    {
      slug: 'shop-my-picks',
      title: 'Shop my picks',
      description: 'The finds I reach for, gift, and recommend on repeat.',
      image: photo('photo-1490312278390-ab64016e0aa9'),
      links: [
        { title: 'The everyday tote', description: 'A roomy, goes-with-everything carryall.', image: photo('photo-1544816155-12df9643f363'), url: amazonSearch('everyday canvas tote bag'), label: 'EVERYDAY FAVORITE' },
        { title: 'Little gold hoops', description: 'An easy finishing touch for every day.', image: photo('photo-1535632066927-ab7c9ab60908'), url: amazonSearch('small gold hoop earrings'), label: 'JEWELRY' },
        { title: 'My can’t-stop-reading pick', description: 'A lovely new read for your nightstand.', image: photo('photo-1544947950-fa07a98d237f'), url: amazonSearch('bestselling fiction books'), label: 'CURRENT OBSESSION' },
        { title: 'A candle for slow evenings', description: 'Soft, cozy scents for winding down.', image: photo('photo-1603006905003-be475563bc59'), url: etsySearch('hand poured soy candle'), label: 'COZY HOME' },
      ],
    },
    {
      slug: 'home-living',
      title: 'Home & living',
      description: 'Small details that make a space feel a little more like you.',
      image: photo('photo-1616486338812-3dadae4b4ace'),
      links: [
        { title: 'Linen bedding', description: 'The soft, relaxed kind you never want to leave.', image: photo('photo-1631049307264-da0ec9d70304'), url: amazonSearch('linen duvet cover set'), label: 'BEDROOM' },
        { title: 'A favorite ceramic mug', description: 'For the first coffee and the second one too.', image: photo('photo-1514228742587-6b1558fcca3d'), url: etsySearch('handmade ceramic coffee mug'), label: 'SLOW MORNINGS' },
        { title: 'The perfect little lamp', description: 'Warm light makes everything better.', image: photo('photo-1507473885765-e6ed057f782c'), url: amazonSearch('small warm table lamp'), label: 'LIGHTING' },
        { title: 'Vases for fresh flowers', description: 'Pretty on their own, even better with blooms.', image: photo('photo-1578500494198-246f612d3b3d'), url: etsySearch('minimal ceramic bud vase'), label: 'HOME DETAILS' },
      ],
    },
    {
      slug: 'style-accessories',
      title: 'Style & accessories',
      description: 'Wear-on-repeat pieces and thoughtful finishing touches.',
      image: photo('photo-1483985988355-763728e1935b'),
      links: [
        { title: 'The classic white shirt', description: 'An effortless staple for every season.', image: photo('photo-1598554747436-c9293d6a588f'), url: amazonSearch('women classic white button down shirt'), label: 'WARDROBE STAPLE' },
        { title: 'Everyday crossbody', description: 'Cute, practical, and just the right size.', image: photo('photo-1584917865442-de89df76afd3'), url: amazonSearch('women small leather crossbody bag'), label: 'BAGS' },
        { title: 'Sunglasses season', description: 'A timeless shape that goes with everything.', image: photo('photo-1511499767150-a48a237f0083'), url: amazonSearch('classic tortoise sunglasses women'), label: 'ACCESSORIES' },
        { title: 'A soft knit layer', description: 'The cozy cardigan I keep by the door.', image: photo('photo-1576566588028-4147f3842f27'), url: amazonSearch('women soft neutral cardigan'), label: 'COZY LAYERS' },
      ],
    },
    {
      slug: 'beauty-self-care',
      title: 'Beauty & self-care',
      description: 'Little rituals and feel-good essentials for a softer reset.',
      image: photo('photo-1608248543803-ba4f8c70ae0b'),
      links: [
        { title: 'A simple skincare routine', description: 'Gentle daily essentials for happy skin.', image: photo('photo-1556229010-6c3f2c9ca5f8'), url: amazonSearch('gentle fragrance free skincare set'), label: 'SKINCARE' },
        { title: 'The everyday lip balm', description: 'A pocket-sized bit of everyday comfort.', image: photo('photo-1601049541289-9b1b7bbbfe19'), url: amazonSearch('nourishing lip balm'), label: 'BEAUTY BAG' },
        { title: 'Shower-time reset', description: 'A little eucalyptus moment at home.', image: photo('photo-1608571423902-eed4a5ad8108'), url: etsySearch('eucalyptus shower bundle'), label: 'SELF-CARE' },
        { title: 'A soft bath towel', description: 'A small everyday luxury you’ll actually use.', image: photo('photo-1620626011761-996317b8d101'), url: amazonSearch('plush cotton bath towels'), label: 'BATH & BODY' },
      ],
    },
    {
      slug: 'everyday-finds',
      title: 'Everyday finds',
      description: 'Useful little upgrades for busy days and slow weekends.',
      image: photo('photo-1494438639946-1ebd1d20bf85'),
      links: [
        { title: 'My daily planner', description: 'A calmer way to keep the week together.', image: photo('photo-1455390582262-044cdead277a'), url: amazonSearch('undated weekly planner'), label: 'ON MY DESK' },
        { title: 'The water bottle I carry', description: 'A pretty practical companion for the day.', image: photo('photo-1602143407151-7111542de6e8'), url: amazonSearch('insulated stainless steel water bottle'), label: 'ON THE GO' },
        { title: 'A tiny bit of greenery', description: 'Easy-care plants to brighten a room.', image: photo('photo-1485955900006-10f4d324d411'), url: etsySearch('easy care house plants'), label: 'PLANT CORNER' },
        { title: 'A weekend market bag', description: 'For flowers, groceries, and little adventures.', image: photo('photo-1590874103328-eac38a683ce7'), url: amazonSearch('reusable market tote bag'), label: 'WEEKEND' },
      ],
    },
    {
      slug: 'gift-guides',
      title: 'Gift guides',
      description: 'A few thoughtful ideas for the people who make life lovely.',
      image: photo('photo-1513201099705-a9746e1e201f'),
      links: [
        { title: 'For the homebody', description: 'Cozy comforts for staying in and slowing down.', image: photo('photo-1513519245088-0e12902e5a38'), url: etsySearch('cozy housewarming gift set'), label: 'GIFT IDEAS' },
        { title: 'For your best friend', description: 'A little something to make them smile.', image: photo('photo-1529139574466-a303027c1d8b'), url: amazonSearch('thoughtful gifts for best friend'), label: 'JUST BECAUSE' },
        { title: 'For the host', description: 'Easy, thoughtful gifts for your next dinner invite.', image: photo('photo-1511988617509-a57c8a288659'), url: etsySearch('unique host hostess gift'), label: 'THANK YOU' },
        { title: 'For a fresh start', description: 'Lovely little picks for a new home or new chapter.', image: photo('photo-1600210492486-724fe5c67fb0'), url: amazonSearch('new home housewarming gifts'), label: 'NEW BEGINNINGS' },
      ],
    },
  ],
}
