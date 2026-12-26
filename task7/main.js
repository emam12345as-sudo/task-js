var recipes = [
  {
    badge: 'Easy Italian',
    title: 'Creamy Spaghetti Carbonara',
    desc: 'A classic Italian pasta dish with eggs, cheese, and pancetta',
    image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/c987e47793-062e728ad4ccc343589c.png',
    rating: 4.8, reviews: 234, prep: 15, cook: 20, servings: 4,
    ingredients: ['400g spaghetti pasta', '150g pancetta, diced', '4 large eggs', '100g Pecorino Romano, grated', 'Freshly ground black pepper', 'Salt for the pasta water'],
    steps: [
      'Boil the spaghetti in well-salted water until al dente.',
      'Fry the pancetta in a pan until golden and crisp.',
      'Whisk the eggs with the grated cheese and plenty of pepper.',
      'Toss the hot pasta with the pancetta, then remove from heat and stir in the egg mixture, adding a splash of pasta water until creamy.',
      'Serve immediately with extra cheese.'
    ],
    nutrition: { kcal: 520, protein: '28g', carbs: '62g', fat: '18g', fiber: '3g', sodium: '680mg' },
    tip: 'Use room temperature eggs for a smoother sauce consistency'
  },
  {
    badge: 'Quick Asian', emoji: '🍜',
    title: 'Garlic Chicken Stir-Fry',
    desc: 'A fast weeknight stir-fry with crisp vegetables and a savory garlic sauce',
    rating: 4.6, reviews: 187, prep: 15, cook: 12, servings: 3,
    ingredients: ['500g chicken breast, sliced', '1 red bell pepper', '1 cup broccoli florets', '4 garlic cloves, minced', '3 tbsp soy sauce', '1 tbsp sesame oil'],
    steps: [
      'Heat oil in a wok over high heat.',
      'Cook the chicken until golden, then set aside.',
      'Stir-fry the vegetables and garlic for 3 minutes.',
      'Return the chicken, add the soy sauce and sesame oil, and toss for 1 minute.',
      'Serve over rice.'
    ],
    nutrition: { kcal: 410, protein: '38g', carbs: '22g', fat: '19g', fiber: '4g', sodium: '890mg' },
    tip: 'Keep the heat high and the pan uncrowded so the vegetables stay crisp'
  },
  {
    badge: 'Slow Cooked', emoji: '🍲',
    title: 'Hearty Beef Stew',
    desc: 'Tender beef and root vegetables simmered in a rich, savory broth',
    rating: 4.9, reviews: 312, prep: 25, cook: 120, servings: 6,
    ingredients: ['800g beef chuck, cubed', '3 carrots, chopped', '3 potatoes, cubed', '1 onion, diced', '4 cups beef stock', '2 tbsp tomato paste'],
    steps: [
      'Brown the beef in batches in a heavy pot.',
      'Soften the onion, then stir in the tomato paste.',
      'Add the beef, stock and vegetables, and bring to a simmer.',
      'Cover and cook gently for about 2 hours until the beef is tender.',
      'Season and serve hot with bread.'
    ],
    nutrition: { kcal: 480, protein: '36g', carbs: '34g', fat: '20g', fiber: '5g', sodium: '720mg' },
    tip: 'Even better the next day, so make extra and reheat gently'
  }
];
var $ = (id) => document.getElementById(id);
var current = 0;
function render(r) {
  var hero = $('hero');
  if (r.image) {
    hero.style.backgroundImage = `url("${r.image}")`;
    hero.textContent = '';
  } else {
    hero.style.backgroundImage = 'none';
    hero.textContent = r.emoji;
  }
  $('badge').textContent = r.badge;
  $('rating').textContent = r.rating;
  $('reviews').textContent = `(${r.reviews} reviews)`;
  $('title').textContent = r.title;
  $('desc').textContent = r.desc;
  $('prep').textContent = `${r.prep} min`;
  $('cook').textContent = `${r.cook} min`;
  $('servings').textContent = r.servings;
  $('tip').textContent = r.tip;
  $('notice').hidden = r.prep + r.cook <= 45;
  $('ingredients').innerHTML = r.ingredients.map((i) => `<li>${i}</li>`).join('');
  $('steps').innerHTML = r.steps.map((s) => `<li>${s}</li>`).join('');
  var n = r.nutrition;
  var items = [
    [n.kcal, 'kcal'], [n.protein, 'protein'], [n.carbs, 'carbs'],
    [n.fat, 'fat'], [n.fiber, 'fiber'], [n.sodium, 'sodium']
  ];
  $('nutrition').innerHTML = items.map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join('');
}
$('another').addEventListener('click', () => {
  var next;
  do { next = Math.floor(Math.random() * recipes.length); } while (next === current);
  current = next;
  render(recipes[current]);
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
render(recipes[current]);