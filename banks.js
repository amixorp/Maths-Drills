/* ============================================================
   banks.js — shared content bank for ratio / sharing sheets
   ------------------------------------------------------------
   Loaded as a CLASSIC script tag (not a module, not fetch).
   This means it works when the sheet is:
     - double-clicked from disk (file://)
     - emailed as a folder
     - served from a school server
     - served from GitHub Pages
   A .json file would only work in the last two.

   Design notes
   ------------
   * Names are a flat list. They carry no metadata — a name is
     a name. The generator decides who gets which share.

   * Items are COUNTABLE things. Each one declares the range of
     totals that sound natural in a sharing question, and an
     optional step so that odd quantities (31 eggs) don't slip
     through. Grand pianos simply never appear here — they're
     not unshareable, they're implausible at every quantity,
     so the schema filters them out before generation rather
     than flagging them after.

   * Currency is handled SEPARATELY. Money isn't a countable
     object — you don't share "20 pounds", you share a sum and
     the answer is "£8 and £12". Keeping it apart lets the
     generator use the right grammar and the right formatting.

   * There is no `shareable` flag. Once min/max/step are doing
     their job, anything that would need it has been excluded
     by construction.

   How to extend
   -------------
   * Add a name: append a string to `names`. Anywhere.
   * Add an item: append an object to `items`. One line if you
     skip the optional `step`.
   * Add a currency: append to `currency`. The `step` field is
     where you'd use 0.05 for a sheet that wants pence, or
     5 for one that prefers round fives.

   Nothing in this file should ever be clever. Data only.
   ============================================================ */

window.BANKS = {

  /* ----------------------------------------------------------
     NAMES
     A flat list. Mix of origins, genders and lengths so the
     stories don't all read the same. Compound names are fine
     ("Mohammed Ali") but keep them rare — long names crowd
     the question prompt.
     ---------------------------------------------------------- */
  names: [
    // From the sample PDF
    'Leo', 'Felix', 'Clara', 'Zoe', 'Wyatt', 'Levi', 'Ruby',
    'Eleanor', 'Maya', 'Sebastian',

    // Common UK names
    'Amelia', 'Oliver', 'Isla', 'Harry', 'Freya', 'Jack',
    'Evie', 'Charlie', 'Sophie', 'George', 'Grace', 'Alfie',
    'Willow', 'Archie', 'Ivy', 'Freddie', 'Rosie', 'Theo',
    'Erin', 'Lucas', 'Poppy', 'Oscar', 'Lily', 'Henry',
    'Daisy', 'Max', 'Florence', 'Toby', 'Martha', 'Finn',

    // Names with a wider reach
    'Aisha', 'Omar', 'Priya', 'Ravi', 'Mei', 'Kai', 'Nadia',
    'Yusuf', 'Anya', 'Diego', 'Sofia', 'Mateo', 'Leila',
    'Idris', 'Amara', 'Hugo', 'Marta', 'Samir', 'Elena',

    // More UK names
    'Arthur', 'Beatrice', 'Callum', 'Dylan', 'Elsie', 'Ethan',
    'Eva', 'Ezra', 'Felicity', 'Gabriel', 'Harriet', 'Imogen',
    'Isaac', 'Jasmine', 'Joseph', 'Lottie', 'Louie', 'Matilda',
    'Muhammad', 'Nancy', 'Noah', 'Olive', 'Ralph', 'Riley',
    'Ronan', 'Sienna', 'Stanley', 'Summer', 'Thomas', 'Zach',

    // More names with a wider reach
    'Abena', 'Adil', 'Amira', 'Arjun', 'Bilal', 'Chen', 'Dalia',
    'Esther', 'Farah', 'Hana', 'Imani', 'Ines', 'Iqra', 'Jin',
    'Kofi', 'Lara', 'Linh', 'Malik', 'Mina', 'Nia', 'Noor',
    'Ola', 'Rosa', 'Saanvi', 'Tariq', 'Tomas', 'Yara', 'Zara',
    'Zainab', 'Zi', 'Ayaan', 'Fatima', 'Hassan', 'Keisha',
    'Kwame', 'Layla', 'Mariam', 'Nikhil', 'Sana', 'Thabo',

    // Compound names (kept rare)
    'Mohammed Ali', 'Ana Sofia', 'Jean-Luc', 'Maya Rose',
    'Oscar James', 'Priya Anne'
  ],

  

  /* ----------------------------------------------------------
     ITEMS
     Countable things that can plausibly be shared.

       sing  — singular form (used when a share of 1 is possible)
       plur  — plural form (the default in prompts)
       min   — smallest sensible TOTAL. Below this the question
               reads oddly ("they share 3 sweets").
       max   — largest sensible TOTAL. Above this the numbers
               get unwieldy for mental arithmetic.
       step  — OPTIONAL. Soft preference for the total to be a
               multiple of this. The generator tries to honour
               it, but falls back to any value in range if it
               can't satisfy it without breaking the ratio.

     Rule of thumb for min/max: if you'd blink at the number in
     a Year 7 textbook, it's outside the range.
     ---------------------------------------------------------- */
  items: [
    // --- Stationery ---
    { sing: 'pencil',      plur: 'pencils',        min: 10,  max: 120 },
    { sing: 'pen',         plur: 'pens',           min:  8,  max:  80 },
    { sing: 'eraser',      plur: 'erasers',        min:  6,  max:  60 },
    { sing: 'ruler',       plur: 'rulers',         min:  6,  max:  48 },
    { sing: 'crayon',      plur: 'crayons',        min: 12,  max: 120 },
    { sing: 'marker',      plur: 'markers',        min:  8,  max:  80 },
    { sing: 'notebook',    plur: 'notebooks',      min:  6,  max:  48 },
    { sing: 'envelope',    plur: 'envelopes',      min: 20,  max: 200 },
    { sing: 'paper clip',  plur: 'paper clips',    min: 20,  max: 200 },
    { sing: 'sticker',     plur: 'stickers',       min:  8,  max: 150 },

    // --- Food and drink ---
    { sing: 'sweet',       plur: 'sweets',         min: 12,  max: 200 },
    { sing: 'chocolate',   plur: 'chocolates',     min:  8,  max:  80 },
    { sing: 'biscuit',     plur: 'biscuits',       min:  6,  max:  60 },
    { sing: 'cookie',      plur: 'cookies',        min:  6,  max:  60 },
    { sing: 'apple',       plur: 'apples',         min:  6,  max:  60 },
    { sing: 'orange',      plur: 'oranges',        min:  6,  max:  60 },
    { sing: 'grape',       plur: 'grapes',         min: 12,  max: 120 },
    { sing: 'egg',         plur: 'eggs',           min:  6,  max:  60,  step: 6 },
    { sing: 'packet of crisps', plur: 'packets of crisps', min: 6, max: 48 },

    // --- Small collectables ---
    { sing: 'marble',      plur: 'marbles',        min: 10,  max: 150 },
    { sing: 'block',       plur: 'blocks',         min:  9,  max: 120 },
    { sing: 'card',        plur: 'cards',          min: 12,  max: 100 },
    { sing: 'stamp',       plur: 'stamps',         min:  8,  max: 100 },
    { sing: 'shell',       plur: 'shells',         min:  6,  max:  80 },
    { sing: 'button',      plur: 'buttons',        min: 10,  max: 120 },
    { sing: 'bead',        plur: 'beads',          min: 12,  max: 200 },
    { sing: 'domino',      plur: 'dominoes',       min: 12,  max: 120 },
    { sing: 'counter',     plur: 'counters',       min: 12,  max: 120 },
    { sing: 'badge',       plur: 'badges',         min:  6,  max:  60 },
    { sing: 'magnet',      plur: 'magnets',        min:  6,  max:  60 },

    // --- Household and garden ---
    { sing: 'candle',      plur: 'candles',        min:  6,  max:  80 },
    { sing: 'glass',       plur: 'glasses',        min:  8,  max:  72 },
    { sing: 'disk',        plur: 'disks',          min: 12,  max:  96 },
    { sing: 'tile',        plur: 'tiles',          min: 12,  max: 120 },
    { sing: 'plant',       plur: 'plants',         min:  6,  max:  48 },
    { sing: 'flower',      plur: 'flowers',        min:  6,  max:  60 },
    { sing: 'seed',        plur: 'seeds',          min: 10,  max: 100 },
    { sing: 'balloon',     plur: 'balloons',       min:  8,  max:  80 },

    // --- Books and media ---
    { sing: 'book',        plur: 'books',          min:  6,  max:  60 },
    { sing: 'comic',       plur: 'comics',         min:  6,  max:  60 },
    { sing: 'magazine',    plur: 'magazines',      min:  6,  max:  48 }
  ],

  /* ----------------------------------------------------------
     CURRENCY
     Kept separate from items because money behaves differently:
     it's a SUM, not a count. The generator will produce prompts
     like "£20" and answers like "£8 and £12".

       symbol — written before the amount
       name   — used in prose ("a sum of money" is safer; see note)
       min    — smallest sensible total
       max    — largest sensible total
       step   — smallest unit of the total. 1 = whole units.
                0.05 = pence allowed. 5 = multiples of 5.
     ---------------------------------------------------------- */
  currency: [
    { symbol: '£', name: 'pounds',  min:  5, max: 500, step: 1 },
    { symbol: '$', name: 'dollars', min:  5, max: 500, step: 1 },
    { symbol: '€', name: 'euros',   min:  5, max: 500, step: 1 }
  ],

  /* ----------------------------------------------------------
     PROPORTION
     Content bank for the Direct Proportion worksheet generator.

     Markup inside `stem`:
       `x`         → x renders in italic
       \frac{a}{b} → a/b renders as a stacked fraction

     Field meanings:
       id            — stable identifier, used in the seed and
                       in duplicate-detection keys.
       stem          — the opening sentence(s) of the question.
       Asym, Bsym    — the two quantities, in the form they
                       appear in answers ("`m` = 4`l`").
       k             — [min,max] range for the constant of
                       proportionality.  Higher GCSE runs larger
                       numbers than the Foundation set.
       B0            — [min,max] for the given B value.
       B1, B2        — [min,max] for the two test B values.
       fracAllowed   — when true, ~20% of this context's
                       questions use a fractional constant
                       (proper fractions only).  When false,
                       k is always an integer.

     Currency contexts (ribbon, pay, ticket, currency) hard-code
     £ in the stem.  The toolbar's currency selector does not
     affect these; it only affects the rate and best-value
     archetypes.
     ---------------------------------------------------------- */
  proportion: {

    /* ------------------------------------------------------
       CONTEXTS — Foundation set
       The original seven.  Kept first so nothing reorders.
       ------------------------------------------------------ */
    contexts: [
      { id:'pipe',    fracAllowed: true,
        stem:'The mass, `m` kg, of a length of pipe is directly proportional to its length, `l` m.',
        Asym:'m', Bsym:'l', k:[2,12], B0:[2,9],  B1:[2,12], B2:[2,12] },
      { id:'tap',     fracAllowed: false,
        stem:'The volume, `V` litres, of water that comes out of a tap is directly proportional to the time, `T` minutes, for which the tap is turned on.',
        Asym:'V', Bsym:'T', k:[10,60], B0:[2,6], B1:[2,8],  B2:[2,8] },
      { id:'paint',   fracAllowed: true,
        stem:'The quantity, `P` litres, of paint needed to cover a wall is directly proportional to the area, `A` m\u00B2, of the wall.',
        Asym:'P', Bsym:'A', k:[2,5],  B0:[4,12], B1:[4,15], B2:[4,15] },
      { id:'shadow',  fracAllowed: true,
        stem:'The length, `L` m, of a shadow is directly proportional to the height, `H` m, of the object casting it.',
        Asym:'L', Bsym:'H', k:[2,8],  B0:[2,8],  B1:[2,10], B2:[2,10] },
      { id:'current', fracAllowed: false,
        stem:'The electric current, `I` amps, in a lamp is directly proportional to the voltage, `V` volts.',
        Asym:'I', Bsym:'V', k:[2,8],  B0:[2,8],  B1:[2,10], B2:[2,10] },
      { id:'spring',  fracAllowed: true,
        stem:'The extension, `e` cm, of a spring is directly proportional to the force, `F` newtons, applied to it.',
        Asym:'e', Bsym:'F', k:[2,8],  B0:[2,8],  B1:[2,10], B2:[2,10] },
      { id:'flour',   fracAllowed: false,
        stem:'The mass, `m` g, of flour needed for a recipe is directly proportional to the number of people, `n`, the recipe is for.',
        Asym:'m', Bsym:'n', k:[30,90], B0:[2,8], B1:[2,10], B2:[2,10] },

      /* --------------------------------------------------
         CONTEXTS — GCSE Higher set
         Twenty additional contexts.  Numbers run larger
         than the Foundation set.  Fractional constants are
         enabled where they read naturally.
         -------------------------------------------------- */

      /* --- physics / kinematics --- */
      { id:'car', fracAllowed: false,
        stem:'The distance, `d` km, that a car travels is directly proportional to the time, `t` hours, for which it has been driving at a constant speed.',
        Asym:'d', Bsym:'t', k:[40,90], B0:[1,4], B1:[1,6], B2:[1,6] },

      /* --- money / consumer --- */
      { id:'ribbon', fracAllowed: true,
        stem:'The cost, £`c`, of a length of ribbon is directly proportional to its length, `l` metres.',
        Asym:'c', Bsym:'l', k:[1,5], B0:[2,8], B1:[2,10], B2:[2,10] },

      { id:'pay', fracAllowed: false,
        stem:'The amount earned, £`E`, is directly proportional to the number of hours, `h`, worked.',
        Asym:'E', Bsym:'h', k:[8,20], B0:[5,15], B1:[5,20], B2:[5,20] },

      { id:'ticket', fracAllowed: false,
        stem:'The total cost, £`C`, of concert tickets is directly proportional to the number of tickets, `n`, bought.',
        Asym:'C', Bsym:'n', k:[15,80], B0:[2,8], B1:[2,10], B2:[2,10] },

      { id:'currency', fracAllowed: true,
        stem:'The number of euros, `E`, that you receive is directly proportional to the number of pounds, `P`, that you exchange.',
        Asym:'E', Bsym:'P', k:[1,3], B0:[20,200], B1:[20,300], B2:[20,300] },

      /* --- construction / measurement --- */
      { id:'bricks', fracAllowed: false,
        stem:'The number of bricks, `n`, needed to build a wall is directly proportional to the length, `l` metres, of the wall.',
        Asym:'n', Bsym:'l', k:[50,90], B0:[3,10], B1:[3,12], B2:[3,12] },

      { id:'tiles', fracAllowed: false,
        stem:'The number of tiles, `n`, needed to cover a floor is directly proportional to the area, `A` m\u00B2, of the floor.',
        Asym:'n', Bsym:'A', k:[10,20], B0:[4,15], B1:[4,18], B2:[4,18] },

      { id:'map', fracAllowed: true,
        stem:'The actual distance, `D` km, represented on a map is directly proportional to the distance, `d` cm, measured on the map.',
        Asym:'D', Bsym:'d', k:[1,5], B0:[3,10], B1:[3,12], B2:[3,12] },

      /* --- physics / materials --- */
      { id:'block', fracAllowed: true,
        stem:'The mass, `m` grams, of a solid block of material is directly proportional to its volume, `V` cm\u00B3.',
        Asym:'m', Bsym:'V', k:[2,10], B0:[20,200], B1:[20,300], B2:[20,300] },

      { id:'wire', fracAllowed: true,
        stem:'The resistance, `R` ohms, of a wire is directly proportional to its length, `l` metres.',
        Asym:'R', Bsym:'l', k:[1,8], B0:[2,15], B1:[2,20], B2:[2,20] },

      { id:'pressure', fracAllowed: false,
        stem:'The pressure, `P` kPa, on an object below the surface of the sea is directly proportional to its depth, `d` metres.',
        Asym:'P', Bsym:'d', k:[5,15], B0:[2,10], B1:[2,15], B2:[2,15] },

      /* --- mechanical / digital --- */
      { id:'copier', fracAllowed: false,
        stem:'The number of pages, `n`, that a photocopier can print is directly proportional to the time, `t` minutes, for which it is running.',
        Asym:'n', Bsym:'t', k:[15,40], B0:[2,10], B1:[2,15], B2:[2,15] },

      { id:'stream', fracAllowed: false,
        stem:'The amount of data, `D` MB, used is directly proportional to the time, `t` minutes, spent streaming.',
        Asym:'D', Bsym:'t', k:[3,15], B0:[10,60], B1:[10,90], B2:[10,90] },

      { id:'typing', fracAllowed: false,
        stem:'The number of words, `n`, that a typist can type is directly proportional to the time, `t` minutes, spent typing at a steady rate.',
        Asym:'n', Bsym:'t', k:[30,90], B0:[3,15], B1:[3,20], B2:[3,20] },

      /* --- craft / everyday --- */
      { id:'necklace', fracAllowed: true,
        stem:'The length, `L` cm, of a necklace is directly proportional to the number of beads, `n`, that it contains.',
        Asym:'L', Bsym:'n', k:[1,3], B0:[10,40], B1:[10,50], B2:[10,50] },

      { id:'paper', fracAllowed: true,
        stem:'The mass, `m` grams, of a stack of paper is directly proportional to the number of sheets, `n`, in the stack.',
        Asym:'m', Bsym:'n', k:[3,8], B0:[50,200], B1:[50,250], B2:[50,250] },

      { id:'cylinder', fracAllowed: true,
        stem:'The volume, `V` cm\u00B3, of water in a cylindrical jar is directly proportional to the height, `h` cm, of the water.',
        Asym:'V', Bsym:'h', k:[10,50], B0:[5,20], B1:[5,25], B2:[5,25] },

      { id:'candle', fracAllowed: false,
        stem:'The amount, `h` cm, by which a candle has shortened is directly proportional to the time, `t` hours, for which it has been burning.',
        Asym:'h', Bsym:'t', k:[1,4], B0:[1,5], B1:[1,8], B2:[1,8] },

      /* --- transport / fuel --- */
      { id:'fuel', fracAllowed: false,
        stem:'The distance, `d` km, that a van can travel is directly proportional to the amount of fuel, `V` litres, that it uses.',
        Asym:'d', Bsym:'V', k:[8,20], B0:[5,40], B1:[5,50], B2:[5,50] },

      /* --- food / cooking --- */
      { id:'cooking', fracAllowed: false,
        stem:'The cooking time, `T` minutes, for a joint of meat is directly proportional to its mass, `m` kilograms.',
        Asym:'T', Bsym:'m', k:[15,40], B0:[1,4], B1:[1,5], B2:[1,5] }
    ],

    /* ------------------------------------------------------
       RATES
       Used by the unit-rate and best-value archetypes.
       Each entry is a shop item sold by weight or volume.

         noun — what is being sold
         unit — ml, g, etc.
       ------------------------------------------------------ */
    rates: [
      { noun:'olive oil',     unit:'ml' },
      { noun:'sunflower oil', unit:'ml' },
      { noun:'orange juice',  unit:'ml' },
      { noun:'honey',         unit:'g'  },
      { noun:'flour',         unit:'g'  },
      { noun:'rice',          unit:'g'  },
      { noun:'coffee beans',  unit:'g'  }
    ]
  },

  /* ----------------------------------------------------------
     RECIPES
     Content bank for the recipe-scaling and recipe archetypes.

     Each dish:
       name        — used in prose ("apple crumble")
       servesPool  — base serving sizes to draw from. All must
                     divide by at least one k in [2..6] with
                     servesN/k >= 2, so part (b) works.
       ingredients — ordered list. Each has:
                       name  — singular, as it appears in the box
                       unit  — 'g' or 'ml' (never empty)
                       pool  — amounts to draw from

     All amounts are whole numbers. The generator filters the
     pool for the "divide" ingredient at generation time, so
     a pool doesn't need to be uniformly divisible — it just
     needs at least one divisible value for each possible k.

     To add a dish: copy any block below and edit. Nothing
     else in banks.js needs to change.
     ---------------------------------------------------------- */
  recipes: {
    dishes: [
      {
        name: 'apple crumble',
        servesPool: [4, 6, 8, 10, 12],
        ingredients: [
          { name: 'apple',  unit: 'g', pool: [400, 500, 600, 700, 800] },
          { name: 'sugar',  unit: 'g', pool: [100, 150, 200, 250, 300] },
          { name: 'flour',  unit: 'g', pool: [120, 180, 240, 300, 360, 420] },
          { name: 'butter', unit: 'g', pool: [ 20,  30,  40,  60,  80, 100, 120, 150, 180, 240, 300] }
        ]
      },
      {
        name: 'fruit cake',
        servesPool: [6, 8, 10, 12],
        ingredients: [
          { name: 'mixed fruit', unit: 'g', pool: [200, 300, 400, 500] },
          { name: 'flour',       unit: 'g', pool: [150, 180, 240, 300] },
          { name: 'butter',      unit: 'g', pool: [100, 120, 150, 200, 240] },
          { name: 'sugar',       unit: 'g', pool: [ 80, 100, 120, 160, 200] }
        ]
      },
      {
        name: 'chocolate brownie',
        servesPool: [4, 6, 8, 10, 12],
        ingredients: [
          { name: 'chocolate', unit: 'g', pool: [100, 150, 200, 250, 300] },
          { name: 'butter',    unit: 'g', pool: [100, 120, 150, 200, 250] },
          { name: 'sugar',     unit: 'g', pool: [150, 200, 240, 300] },
          { name: 'flour',     unit: 'g', pool: [ 80, 100, 120, 160, 200] }
        ]
      },
      {
        name: 'banana bread',
        servesPool: [6, 8, 10, 12],
        ingredients: [
          { name: 'banana', unit: 'g', pool: [200, 250, 300, 350, 400] },
          { name: 'sugar',  unit: 'g', pool: [100, 120, 150, 180, 200] },
          { name: 'flour',  unit: 'g', pool: [180, 240, 300, 360] },
          { name: 'butter', unit: 'g', pool: [ 80, 100, 120, 150, 180] }
        ]
      },
      {
        name: 'lemon drizzle',
        servesPool: [6, 8, 10, 12],
        ingredients: [
          { name: 'lemon',  unit: 'g', pool: [ 50,  80, 100, 120, 150] },
          { name: 'sugar',  unit: 'g', pool: [150, 180, 200, 240, 300] },
          { name: 'flour',  unit: 'g', pool: [180, 240, 300, 360] },
          { name: 'butter', unit: 'g', pool: [100, 120, 150, 180, 200] }
        ]
      },
      {
        name: 'flapjack',
        servesPool: [4, 6, 8, 10, 12],
        ingredients: [
          { name: 'oats',   unit: 'g', pool: [200, 250, 300, 400] },
          { name: 'butter', unit: 'g', pool: [100, 120, 150, 200] },
          { name: 'syrup',  unit: 'g', pool: [ 80, 100, 120, 150] },
          { name: 'sugar',  unit: 'g', pool: [ 60,  80, 100, 120] }
        ]
      },
      {
        name: 'shortbread',
        servesPool: [4, 6, 8, 10, 12],
        ingredients: [
          { name: 'flour',     unit: 'g', pool: [180, 240, 300, 360] },
          { name: 'butter',    unit: 'g', pool: [120, 150, 180, 240] },
          { name: 'sugar',     unit: 'g', pool: [ 60,  80, 100, 120] },
          { name: 'cornflour', unit: 'g', pool: [ 40,  60,  80, 100] }
        ]
      },
      {
        name: 'scone',
        servesPool: [6, 8, 10, 12],
        ingredients: [
          { name: 'flour',  unit: 'g',  pool: [250, 300, 400, 500] },
          { name: 'butter', unit: 'g',  pool: [ 50,  60,  80, 100] },
          { name: 'milk',   unit: 'ml', pool: [100, 120, 150, 200] },
          { name: 'sugar',  unit: 'g',  pool: [ 30,  40,  50,  60] }
        ]
      },
      {
        name: 'pancake batter',
        servesPool: [4, 6, 8, 10, 12],
        ingredients: [
          { name: 'flour',  unit: 'g',  pool: [120, 150, 200, 240, 300] },
          { name: 'milk',   unit: 'ml', pool: [200, 240, 300, 400] },
          { name: 'butter', unit: 'g',  pool: [ 30,  40,  50,  60] },
          { name: 'sugar',  unit: 'g',  pool: [ 20,  30,  40,  50] }
        ]
      },
      {
        name: 'muffin',
        servesPool: [6, 8, 10, 12],
        ingredients: [
          { name: 'flour',  unit: 'g',  pool: [200, 240, 300, 400] },
          { name: 'sugar',  unit: 'g',  pool: [100, 120, 150, 200] },
          { name: 'butter', unit: 'g',  pool: [ 80, 100, 120, 160] },
          { name: 'milk',   unit: 'ml', pool: [100, 120, 150, 200] }
        ]
      },
      {
        name: 'carrot cake',
        servesPool: [6, 8, 10, 12],
        ingredients: [
          { name: 'carrot', unit: 'g',  pool: [150, 200, 250, 300, 350] },
          { name: 'flour',  unit: 'g',  pool: [180, 240, 300, 360] },
          { name: 'sugar',  unit: 'g',  pool: [150, 180, 200, 240, 300] },
          { name: 'oil',    unit: 'ml', pool: [ 80, 100, 120, 160] }
        ]
      },
      {
        name: 'gingerbread',
        servesPool: [6, 8, 10, 12],
        ingredients: [
          { name: 'flour',  unit: 'g', pool: [200, 240, 300, 400] },
          { name: 'butter', unit: 'g', pool: [ 80, 100, 120, 160] },
          { name: 'syrup',  unit: 'g', pool: [100, 120, 150, 200] },
          { name: 'sugar',  unit: 'g', pool: [ 60,  80, 100, 120] }
        ]
      },
      {
        name: 'oat cookies',
        servesPool: [6, 8, 10, 12],
        ingredients: [
          { name: 'oats',   unit: 'g', pool: [100, 150, 200, 250] },
          { name: 'flour',  unit: 'g', pool: [100, 120, 150, 200] },
          { name: 'butter', unit: 'g', pool: [ 80, 100, 120, 160] },
          { name: 'sugar',  unit: 'g', pool: [ 60,  80, 100, 120] }
        ]
      },
      {
        name: 'victoria sponge',
        servesPool: [4, 6, 8, 10, 12],
        ingredients: [
          { name: 'flour',  unit: 'g',  pool: [150, 180, 200, 240, 300] },
          { name: 'butter', unit: 'g',  pool: [150, 180, 200, 240, 300] },
          { name: 'sugar',  unit: 'g',  pool: [150, 180, 200, 240, 300] },
          { name: 'milk',   unit: 'ml', pool: [ 50,  80, 100, 120, 150] }
        ]
      },
      {
        name: 'rock cakes',
        servesPool: [6, 8, 10, 12],
        ingredients: [
          { name: 'flour',  unit: 'g', pool: [250, 300, 400, 500] },
          { name: 'butter', unit: 'g', pool: [ 80, 100, 120, 160] },
          { name: 'sugar',  unit: 'g', pool: [ 60,  80, 100, 120] },
          { name: 'raisin', unit: 'g', pool: [ 80, 100, 120, 160] }
        ]
      },
      {
        name: 'cheese scone',
        servesPool: [6, 8, 10, 12],
        ingredients: [
          { name: 'flour',  unit: 'g',  pool: [250, 300, 400, 500] },
          { name: 'butter', unit: 'g',  pool: [ 50,  60,  80, 100] },
          { name: 'cheese', unit: 'g',  pool: [ 80, 100, 120, 160] },
          { name: 'milk',   unit: 'ml', pool: [100, 120, 150, 200] }
        ]
      },
      {
        name: 'pizza dough',
        servesPool: [4, 6, 8, 10, 12],
        ingredients: [
          { name: 'flour', unit: 'g',  pool: [250, 300, 400, 500] },
          { name: 'water', unit: 'ml', pool: [150, 200, 240, 300] },
          { name: 'oil',   unit: 'ml', pool: [ 30,  40,  50,  60] },
          { name: 'sugar', unit: 'g',  pool: [ 10,  20,  30,  40] }
        ]
      },
      {
        name: 'bread rolls',
        servesPool: [6, 8, 10, 12],
        ingredients: [
          { name: 'flour', unit: 'g',  pool: [400, 500, 600, 800] },
          { name: 'water', unit: 'ml', pool: [250, 300, 350, 450] },
          { name: 'oil',   unit: 'ml', pool: [ 30,  40,  50,  70] },
          { name: 'sugar', unit: 'g',  pool: [ 20,  30,  40,  50] }
        ]
      },
      {
        name: 'crumble topping',
        servesPool: [4, 6, 8, 10, 12],
        ingredients: [
          { name: 'flour',  unit: 'g', pool: [100, 120, 150, 200] },
          { name: 'butter', unit: 'g', pool: [ 60,  80, 100, 120] },
          { name: 'sugar',  unit: 'g', pool: [ 60,  80, 100, 120] },
          { name: 'oats',   unit: 'g', pool: [ 60,  80, 100, 120] }
        ]
      },
      {
        name: 'rice pudding',
        servesPool: [4, 6, 8, 10, 12],
        ingredients: [
          { name: 'rice',   unit: 'g',  pool: [ 80, 100, 120, 160] },
          { name: 'milk',   unit: 'ml', pool: [400, 500, 600, 800] },
          { name: 'sugar',  unit: 'g',  pool: [ 40,  50,  60,  80] },
          { name: 'butter', unit: 'g',  pool: [ 30,  40,  50,  60] }
        ]
      }
    ]
  },

  // 👇 PASTE THE NEW "PEOPLE" BLOCK HERE 👇
  people: {
    female: [
      'Sofia', 'Amelia', 'Isla', 'Grace', 'Maya', 'Priya', 'Aisha',
      'Hannah', 'Leila', 'Nadia', 'Chloe', 'Daisy', 'Fatima', 'Megan',
      'Bella', 'Abena', 'Natalie', 'Jasmine', 'Ella', 'Emily',
      'Sophie', 'Lucy', 'Ruby', 'Evie', 'Willow', 'Freya', 'Aoife',
      'Zara', 'Yasmin', 'Saanvi', 'Anya', 'Bethany', 'Caitlin', 'Demi'
    ],
    male: [
      'Marcus', 'Oliver', 'Yusuf', 'Callum', 'Dev', 'Freddie', 'Ben',
      'Andrew', 'Chris', 'Daniel', 'Ellis', 'Finn', 'Hassan', 'Isaac',
      'Jordan', 'Leo', 'Mohammed', 'Noah', 'Owen', 'Raj',
      'Jack', 'Harry', 'Charlie', 'George', 'Alfie', 'Theo', 'Arjun',
      'Ravi', 'Kai', 'Ethan', 'Liam', 'Jacob', 'Samuel', 'Tom'
    ]
  }

  
};

/* ============================================================
   BOUNDS (limits of accuracy) — data pools
   ============================================================ */
window.BANKS = window.BANKS || {};
window.BANKS.bounds = {

  /* ---- Simple rounded measurements (whole-number / 5 / 10 /
     50 / 100 roundings).  Used by 'bounds-simple'. */
  simple: {
    roundings: [
      { u: 1,   d: 'the nearest whole number' },
      { u: 10,  d: 'the nearest 10' },
      { u: 100, d: 'the nearest 100' },
      { u: 5,   d: 'the nearest 5' },
      { u: 50,  d: 'the nearest 50' }
    ],
    /* Each unit carries a pool of values sensible at that scale.
       The topic filters each pool to those divisible by the
       chosen rounding. */
    units: [
      { u: 'cm', pool: [20, 40, 60, 80, 100, 200, 300, 500, 600] },
      { u: 'm',  pool: [50, 100, 200, 300, 500, 800, 1000, 5000] },
      { u: 'g',  pool: [100, 200, 300, 500, 800, 1000, 5000] },
      { u: 'kg', pool: [2, 4, 6, 10, 20, 30, 50, 80] },
      { u: 'ml', pool: [100, 200, 300, 500, 800, 1000] }
    ]
  },

  /* ---- Measurements rounded to significant figures.
     Used by 'bounds-sf'.  Values chosen so both 1 s.f. and 2 s.f.
     interpretations are sensible. */
  sigFigs: {
    units: [
      { u: 'm',  pool: [3, 8, 20, 60, 80, 200, 400] },
      { u: 'cm', pool: [4, 7, 30, 50, 90, 100, 600] },
      { u: 'g',  pool: [7, 50, 80, 200, 400, 900] },
      { u: 'mg', pool: [4, 6, 30, 80] },
      { u: 'km', pool: [3, 8, 20, 60, 90] },
      { u: 'ml', pool: [24, 36, 48, 82, 360, 800] },
      { u: 'kg', pool: [0.83, 0.42, 0.65, 0.14, 3.6, 8.9] }
    ]
  },

  /* ---- Contextual word problems.  Used by 'bounds-context'.
     Each array is a family of contexts the topic can pick from;
     add more entries to the array to introduce further variants
     of the same shape.  The topic itself holds the template. */
  contexts: {

    /* (a) "N identical containers"; bounds on the total. */
    containers: [
      { noun: 'pot of paint', plural: 'pots of paint', quantity: 'volume', unit: 'ml',
        sizes:    [200, 300, 400, 500, 800],
        roundings: [10, 20, 50, 100],
        counts:   [3, 4, 5, 6, 8, 10] },
      { noun: 'bottle of water', plural: 'bottles of water', quantity: 'volume', unit: 'ml',
        sizes:    [250, 500, 750, 1000, 1500],
        roundings: [10, 25, 50, 100],
        counts:   [2, 3, 4, 5, 6] },
      { noun: 'tin of beans', plural: 'tins of beans', quantity: 'mass', unit: 'g',
        sizes:    [200, 300, 400, 500],
        roundings: [10, 20, 50, 100],
        counts:   [3, 4, 5, 6] },
      { noun: 'carton of juice', plural: 'cartons of juice', quantity: 'volume', unit: 'ml',
        sizes:    [200, 250, 330, 500, 1000],
        roundings: [5, 10, 25, 50],
        counts:   [3, 4, 5, 6, 8] },
      { noun: 'bag of rice', plural: 'bags of rice', quantity: 'mass', unit: 'g',
        sizes:    [250, 500, 750, 1000],
        roundings: [10, 25, 50, 100],
        counts:   [2, 3, 4, 5] },
      { noun: 'box of tea bags', plural: 'boxes of tea bags', quantity: 'mass', unit: 'g',
        sizes:    [100, 125, 200, 250, 400],
        roundings: [5, 10, 25, 50],
        counts:   [3, 4, 5, 6] }
    ],

    /* (b) Daily distance over a week; least possible total. */
    runners: [
      { name: 'runner', distanceUnit: 'km',
        distances: [4, 5, 6, 7, 8, 9, 10, 12],
        days: 7 },
      { name: 'runner', distanceUnit: 'miles',
        distances: [2, 3, 4, 5, 6, 8, 10],
        days: 7 },
      { name: 'cyclist', distanceUnit: 'km',
        distances: [10, 12, 15, 18, 20, 24, 25, 30],
        days: 7 },
      { name: 'walker', distanceUnit: 'km',
        distances: [3, 4, 5, 6, 7, 8, 9],
        days: 7 }
    ],

    /* (c) Bag of flour vs recipe target; yes/no on "definitely
       enough". */
    bags: [
      { noun: 'bag of flour', plural: 'bags of flour', unit: 'g',
        sizes:    [200, 250, 300, 400, 500],
        roundings: [5, 10, 20, 25, 50],
        counts:   [3, 4, 5, 6],
        targets:  [600, 700, 740, 800, 1000, 1200, 1500] },
      { noun: 'packet of sugar', plural: 'packets of sugar', unit: 'g',
        sizes:    [250, 500, 750, 1000],
        roundings: [10, 25, 50, 100],
        counts:   [2, 3, 4, 5],
        targets:  [1500, 2000, 2500, 3000, 4000] },
      { noun: 'bag of potatoes', plural: 'bags of potatoes', unit: 'kg',
        sizes:    [1.5, 2, 2.5, 5, 10],
        roundings: [0.1, 0.5, 1],
        counts:   [2, 3, 4, 5],
        targets:  [6, 8, 10, 12, 15] },
      { noun: 'tin of paint', plural: 'tins of paint', unit: 'litres',
        sizes:    [1, 2, 2.5, 5],
        roundings: [0.1, 0.5],
        counts:   [2, 3, 4, 5],
        targets:  [5, 6, 8, 10, 12] }
    ],

    /* (d) Bookshelf — max count that will definitely fit. */
    books: [
      { noun: 'paperback book',
        thicknessUnit: 'cm',
        thicknesses: [1.5, 1.8, 2.2, 2.4, 2.5, 2.6, 3.2, 3.5],
        thicknessRounding: 0.1,
        shelfUnit: 'm',
        shelves: [0.80, 0.90, 1.00, 1.10, 1.20, 1.30, 1.40, 1.50],
        shelfRounding: 0.01,
        count: 50 },
      { noun: 'hardback book',
        thicknessUnit: 'cm',
        thicknesses: [2.2, 2.5, 2.8, 3.0, 3.5, 4.0],
        thicknessRounding: 0.1,
        shelfUnit: 'm',
        shelves: [0.90, 1.00, 1.10, 1.20, 1.30, 1.40],
        shelfRounding: 0.01,
        count: 40 },
      { noun: 'DVD case',
        thicknessUnit: 'cm',
        thicknesses: [1.2, 1.4, 1.5, 1.6, 1.8],
        thicknessRounding: 0.1,
        shelfUnit: 'm',
        shelves: [0.80, 0.90, 1.00, 1.10, 1.20],
        shelfRounding: 0.01,
        count: 60 }
    ]
  },

  /* ---- Rectangle perimeter & area.  Used by
     'bounds-area-perimeter'. */
  rectangles: {
    lengths: [30, 40, 50, 60, 80, 100, 120],
    widths:  [10, 15, 20, 25, 30, 40, 50],
    roundings: [
      { u: 1,  d: '1 m' },
      { u: 5,  d: '5 m' },
      { u: 10, d: '10 m' }
    ]
  },

  /* ---- Two-part limits-of-accuracy scenarios.  Used by
     'bounds-show-that': part (a) completes an error interval, part
     (b) verifies a "must be less than / greater than" claim about a
     total.  Each entry supplies its own prose so the wording stays
     natural for both the individual measurement and the claim. */
  showThat: [
    {
      id: 'fence panel', noun: 'fence panel', plural: 'fence panels',
      label: 'length', totalLabel: 'total length',
      aUnit: 'cm', aStep: 10,
      aValues: [140, 150, 160, 170, 180, 190, 200, 210],
      aRoundingText: '10 cm', aHalfText: '5 cm',
      aText: function (v) {
        return 'The length of a fence panel is ' + v +
               ' cm, to the nearest 10 cm.';
      },
      bUnit: 'm', bStep: 0.1,
      bValues: [1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5],
      bRoundingText: '10 cm', bHalfText: '5 cm = 0.05 m',
      bText: function (v) {
        return 'A different fence panel is ' + v +
               ' m long, to the nearest 10 cm.';
      },
      counts: [3, 4, 5], claimStep: 0.1, claim: 'less'
    },
    {
      id: 'wooden plank', noun: 'wooden plank', plural: 'wooden planks',
      label: 'length', totalLabel: 'total length',
      aUnit: 'cm', aStep: 10,
      aValues: [120, 140, 160, 180, 200],
      aRoundingText: '10 cm', aHalfText: '5 cm',
      aText: function (v) {
        return 'The length of a wooden plank is ' + v +
               ' cm, to the nearest 10 cm.';
      },
      bUnit: 'm', bStep: 0.1,
      bValues: [1.5, 2.0, 2.5, 3.0, 3.5],
      bRoundingText: '10 cm', bHalfText: '5 cm = 0.05 m',
      bText: function (v) {
        return 'A different wooden plank is ' + v +
               ' m long, to the nearest 10 cm.';
      },
      counts: [4, 5, 6], claimStep: 0.1, claim: 'less'
    },
    {
      id: 'curtain pole', noun: 'curtain pole', plural: 'curtain poles',
      label: 'length', totalLabel: 'total length',
      aUnit: 'cm', aStep: 5,
      aValues: [150, 155, 160, 165, 170],
      aRoundingText: '5 cm', aHalfText: '2.5 cm',
      aText: function (v) {
        return 'The length of a curtain pole is ' + v +
               ' cm, to the nearest 5 cm.';
      },
      bUnit: 'm', bStep: 0.05,
      bValues: [1.8, 1.9, 2.0, 2.1, 2.2],
      bRoundingText: '5 cm', bHalfText: '2.5 cm = 0.025 m',
      bText: function (v) {
        return 'A different curtain pole is ' + v +
               ' m long, to the nearest 5 cm.';
      },
      counts: [3, 4], claimStep: 0.1, claim: 'less'
    },
    {
      id: 'garden slab', noun: 'garden slab', plural: 'garden slabs',
      label: 'mass', totalLabel: 'total mass',
      aUnit: 'kg', aStep: 0.1,
      aValues: [1.5, 2.0, 2.5, 3.0],
      aRoundingText: '0.1 kg', aHalfText: '0.05 kg',
      aText: function (v) {
        return 'The mass of a garden slab is ' + v +
               ' kg, to the nearest 0.1 kg.';
      },
      bUnit: 'kg', bStep: 0.1,
      bValues: [4.0, 4.5, 5.0, 5.5],
      bRoundingText: '0.1 kg', bHalfText: '0.05 kg',
      bText: function (v) {
        return 'A different garden slab has a mass of ' + v +
               ' kg, to the nearest 0.1 kg.';
      },
      counts: [5, 6, 8], claimStep: 0.1, claim: 'less'
    },
    {
      id: 'bag of sugar', noun: 'bag of sugar', plural: 'bags of sugar',
      label: 'mass', totalLabel: 'total mass',
      aUnit: 'kg', aStep: 0.1,
      aValues: [0.8, 1.0, 1.2, 1.5],
      aRoundingText: '0.1 kg', aHalfText: '0.05 kg',
      aText: function (v) {
        return 'The mass of a bag of sugar is ' + v +
               ' kg, to the nearest 0.1 kg.';
      },
      bUnit: 'kg', bStep: 0.1,
      bValues: [2.0, 2.5, 3.0],
      bRoundingText: '0.1 kg', bHalfText: '0.05 kg',
      bText: function (v) {
        return 'A different bag of sugar has a mass of ' + v +
               ' kg, to the nearest 0.1 kg.';
      },
      counts: [4, 5, 6], claimStep: 0.1, claim: 'less'
    },
    {
      id: 'bottle of water', noun: 'bottle of water', plural: 'bottles of water',
      label: 'volume', totalLabel: 'total volume',
      aUnit: 'ml', aStep: 10,
      aValues: [200, 250, 330, 500],
      aRoundingText: '10 ml', aHalfText: '5 ml',
      aText: function (v) {
        return 'The volume of water in a bottle is ' + v +
               ' ml, to the nearest 10 ml.';
      },
      bUnit: 'ml', bStep: 10,
      bValues: [750, 1000, 1250, 1500],
      bRoundingText: '10 ml', bHalfText: '5 ml',
      bText: function (v) {
        return 'A different bottle of water holds ' + v +
               ' ml, to the nearest 10 ml.';
      },
      counts: [4, 5, 6], claimStep: 1, claim: 'less'
    },
    {
      id: 'carton of juice', noun: 'carton of juice', plural: 'cartons of juice',
      label: 'volume', totalLabel: 'total volume',
      aUnit: 'ml', aStep: 10,
      aValues: [200, 250, 330, 500],
      aRoundingText: '10 ml', aHalfText: '5 ml',
      aText: function (v) {
        return 'The volume of juice in a carton is ' + v +
               ' ml, to the nearest 10 ml.';
      },
      bUnit: 'ml', bStep: 10,
      bValues: [750, 1000, 1500],
      bRoundingText: '10 ml', bHalfText: '5 ml',
      bText: function (v) {
        return 'A different carton of juice holds ' + v +
               ' ml, to the nearest 10 ml.';
      },
      counts: [3, 4, 5], claimStep: 1, claim: 'less'
    },
    {
      id: 'stopwatch reading', noun: 'stopwatch reading',
      plural: 'stopwatch readings',
      label: 'time', totalLabel: 'total time',
      aUnit: 'seconds', aStep: 0.1,
      aValues: [1.4, 1.6, 1.8, 2.0, 2.2],
      aRoundingText: '0.1 seconds', aHalfText: '0.05 seconds',
      aText: function (v) {
        return 'A stopwatch reading is ' + v +
               ' seconds, to the nearest 0.1 seconds.';
      },
      bUnit: 'seconds', bStep: 0.1,
      bValues: [4.5, 5.0, 5.5, 6.0],
      bRoundingText: '0.1 seconds', bHalfText: '0.05 seconds',
      bText: function (v) {
        return 'A different stopwatch reading is ' + v +
               ' seconds, to the nearest 0.1 seconds.';
      },
      counts: [4, 5, 6], claimStep: 0.1, claim: 'less'
    },
    {
      id: 'pack of pasta', noun: 'pack of pasta', plural: 'packs of pasta',
      label: 'mass', totalLabel: 'total mass',
      aUnit: 'g', aStep: 10,
      aValues: [400, 450, 500, 750],
      aRoundingText: '10 g', aHalfText: '5 g',
      aText: function (v) {
        return 'The mass of a pack of pasta is ' + v +
               ' g, to the nearest 10 g.';
      },
      bUnit: 'kg', bStep: 0.1,
      bValues: [1.5, 2.0, 2.5],
      bRoundingText: '100 g', bHalfText: '50 g = 0.05 kg',
      bText: function (v) {
        return 'A different pack of pasta has a mass of ' + v +
               ' kg, to the nearest 100 g.';
      },
      counts: [4, 5, 6], claimStep: 0.1, claim: 'less'
    },
    {
      id: 'brick', noun: 'brick', plural: 'bricks',
      label: 'height', totalLabel: 'total height',
      aUnit: 'cm', aStep: 0.5,
      aValues: [6.0, 6.5, 7.0, 7.5],
      aRoundingText: '5 mm', aHalfText: '2.5 mm',
      aText: function (v) {
        return 'The height of a brick is ' + v +
               ' cm, to the nearest 5 mm.';
      },
      bUnit: 'cm', bStep: 0.5,
      bValues: [7.0, 7.5, 8.0],
      bRoundingText: '5 mm', bHalfText: '2.5 mm',
      bText: function (v) {
        return 'A different brick is ' + v +
               ' cm high, to the nearest 5 mm.';
      },
      counts: [5, 6, 8, 10], claimStep: 1, claim: 'less'
    },
    {
      id: 'roll of ribbon', noun: 'roll of ribbon', plural: 'rolls of ribbon',
      label: 'length', totalLabel: 'total length',
      aUnit: 'cm', aStep: 1,
      aValues: [45, 50, 55, 60],
      aRoundingText: '1 cm', aHalfText: '0.5 cm',
      aText: function (v) {
        return 'The length of a roll of ribbon is ' + v +
               ' cm, to the nearest cm.';
      },
      bUnit: 'm', bStep: 0.1,
      bValues: [1.2, 1.5, 1.8, 2.0],
      bRoundingText: '10 cm', bHalfText: '5 cm = 0.05 m',
      bText: function (v) {
        return 'A different roll of ribbon is ' + v +
               ' m long, to the nearest 10 cm.';
      },
      counts: [3, 4, 5], claimStep: 0.1, claim: 'less'
    },
    {
      id: 'model railway track', noun: 'model railway track',
      plural: 'model railway tracks',
      label: 'length', totalLabel: 'total length',
      aUnit: 'cm', aStep: 1,
      aValues: [18, 20, 22, 25],
      aRoundingText: '1 cm', aHalfText: '0.5 cm',
      aText: function (v) {
        return 'A model railway track is ' + v +
               ' cm long, to the nearest cm.';
      },
      bUnit: 'cm', bStep: 1,
      bValues: [30, 40, 50],
      bRoundingText: '1 cm', bHalfText: '0.5 cm',
      bText: function (v) {
        return 'A different model railway track is ' + v +
               ' cm long, to the nearest cm.';
      },
      counts: [5, 6], claimStep: 1, claim: 'less'
    },
    {
      id: 'bag of flour', noun: 'bag of flour', plural: 'bags of flour',
      label: 'mass', totalLabel: 'total mass',
      aUnit: 'kg', aStep: 0.1,
      aValues: [1.2, 1.5, 2.0, 2.5],
      aRoundingText: '0.1 kg', aHalfText: '0.05 kg',
      aText: function (v) {
        return 'The mass of a bag of flour is ' + v +
               ' kg, to the nearest 0.1 kg.';
      },
      bUnit: 'kg', bStep: 0.1,
      bValues: [2.0, 2.5, 3.0],
      bRoundingText: '0.1 kg', bHalfText: '0.05 kg',
      bText: function (v) {
        return 'A different bag of flour has a mass of ' + v +
               ' kg, to the nearest 0.1 kg.';
      },
      counts: [4, 5, 6], claimStep: 0.1, claim: 'greater'
    },
    {
      id: 'water butt', noun: 'water butt', plural: 'water butts',
      label: 'volume', totalLabel: 'total volume',
      aUnit: 'litres', aStep: 5,
      aValues: [150, 200, 250, 300],
      aRoundingText: '5 litres', aHalfText: '2.5 litres',
      aText: function (v) {
        return 'The volume of water in a water butt is ' + v +
               ' litres, to the nearest 5 litres.';
      },
      bUnit: 'litres', bStep: 5,
      bValues: [200, 250, 300],
      bRoundingText: '5 litres', bHalfText: '2.5 litres',
      bText: function (v) {
        return 'A different water butt holds ' + v +
               ' litres of water, to the nearest 5 litres.';
      },
      counts: [3, 4], claimStep: 1, claim: 'greater'
    },
    {
      id: 'cable drum', noun: 'cable drum', plural: 'cable drums',
      label: 'length', totalLabel: 'total length',
      aUnit: 'm', aStep: 1,
      aValues: [40, 45, 50, 60],
      aRoundingText: '1 m', aHalfText: '0.5 m',
      aText: function (v) {
        return 'The length of cable on a drum is ' + v +
               ' m, to the nearest m.';
      },
      bUnit: 'm', bStep: 1,
      bValues: [50, 60, 70],
      bRoundingText: '1 m', bHalfText: '0.5 m',
      bText: function (v) {
        return 'A different drum holds ' + v +
               ' m of cable, to the nearest m.';
      },
      counts: [4, 5], claimStep: 1, claim: 'greater'
    }
  ]
};

/* ============================================================
   STANDARD FORM — real-world comparison data
   ------------------------------------------------------------
   Used by the 'std-form-compare' topic. Each category holds
   a list of named quantities that share a unit, so any two
   entries can be meaningfully compared as a ratio.

   Accuracy notes:
     • Country areas, planet data, building heights, ocean
       depths and mountain heights are stable reference
       figures and can be treated as exact for worksheet use.
     • Country populations carry a `year` field. They drift
       and should be re-checked periodically.
     • Animal masses and speeds are approximate species
       averages and vary by individual and by source.
     • River lengths vary by source; the figures below use
       the most commonly cited measurements.
   ============================================================ */
window.BANKS = window.BANKS || {};
window.BANKS.standardForm = {
  categories: [

    /* ---- Country areas, km² (CIA World Factbook) ---- */
    {
      id: 'country-area',
      noun: 'area',
      unit: 'km\u00B2',
      entries: [
        { name: 'Russia',        value: 17098242 },
        { name: 'Canada',        value:  9984670 },
        { name: 'USA',           value:  9833517 },
        { name: 'China',         value:  9596960 },
        { name: 'Brazil',        value:  8515770 },
        { name: 'Australia',     value:  7692024 },
        { name: 'India',         value:  3287263 },
        { name: 'Argentina',     value:  2780400 },
        { name: 'Kazakhstan',    value:  2724900 },
        { name: 'Algeria',       value:  2381741 },
        { name: 'DR Congo',      value:  2344858 },
        { name: 'Saudi Arabia',  value:  2149690 },
        { name: 'Mexico',        value:  1964375 },
        { name: 'Indonesia',     value:  1904569 },
        { name: 'Iran',          value:  1648195 },
        { name: 'Mongolia',      value:  1564110 },
        { name: 'Peru',          value:  1285216 },
        { name: 'Egypt',         value:  1001450 },
        { name: 'Nigeria',       value:   923768 },
        { name: 'Pakistan',      value:   796095 },
        { name: 'Turkey',        value:   783562 },
        { name: 'France',        value:   551695 },
        { name: 'Thailand',      value:   513120 },
        { name: 'Spain',         value:   505370 },
        { name: 'Sweden',        value:   450295 },
        { name: 'Japan',         value:   377915 },
        { name: 'Germany',       value:   357022 },
        { name: 'Italy',         value:   301340 },
        { name: 'New Zealand',   value:   268838 },
        { name: 'UK',            value:   243610 },
        { name: 'Greece',        value:   131957 },
        { name: 'Iceland',       value:   103000 },
        { name: 'Portugal',      value:    92090 },
        { name: 'Ireland',       value:    70273 },
        { name: 'Switzerland',   value:    41277 },
        { name: 'Belgium',       value:    30528 },
        { name: 'Cyprus',        value:     9251 },
        { name: 'Luxembourg',    value:     2586 },
        { name: 'Singapore',     value:      719 },
        { name: 'Malta',         value:      316 },
        { name: 'Monaco',        value:     2.02 }
      ]
    },

    /* ---- Country populations, 2024 UN estimates ---- */
    {
      id: 'country-population',
      noun: 'population',
      unit: '',
      year: 2024,
      entries: [
        { name: 'India',         value: 1441719852 },
        { name: 'China',         value: 1425178782 },
        { name: 'USA',           value:  341814420 },
        { name: 'Indonesia',     value:  279798049 },
        { name: 'Pakistan',      value:  245209815 },
        { name: 'Nigeria',       value:  229152217 },
        { name: 'Brazil',        value:  217637297 },
        { name: 'Bangladesh',    value:  174701211 },
        { name: 'Russia',        value:  144820423 },
        { name: 'Ethiopia',      value:  129719719 },
        { name: 'Mexico',        value:  129388467 },
        { name: 'Japan',         value:  123753041 },
        { name: 'Philippines',   value:  119106224 },
        { name: 'Egypt',         value:  114535772 },
        { name: 'DR Congo',      value:  105789731 },
        { name: 'Vietnam',       value:  100987686 },
        { name: 'Iran',          value:   89809780 },
        { name: 'Turkey',        value:   87473805 },
        { name: 'Germany',       value:   84552242 },
        { name: 'Thailand',      value:   71885799 },
        { name: 'UK',            value:   68459055 },
        { name: 'France',        value:   64756584 },
        { name: 'Tanzania',      value:   67462121 },
        { name: 'South Africa',  value:   61020221 },
        { name: 'Italy',         value:   58697744 },
        { name: 'Myanmar',       value:   54964694 },
        { name: 'Kenya',         value:   56432944 },
        { name: 'South Korea',   value:   51741963 },
        { name: 'Colombia',      value:   52340774 },
        { name: 'Spain',         value:   47889958 },
        { name: 'Uganda',        value:   49924252 },
        { name: 'Argentina',     value:   45851378 },
        { name: 'Algeria',       value:   46278751 },
        { name: 'Sudan',         value:   49358228 },
        { name: 'Iraq',          value:   46042015 },
        { name: 'Afghanistan',   value:   43372950 },
        { name: 'Poland',        value:   38746310 },
        { name: 'Canada',        value:   39107046 },
        { name: 'Morocco',       value:   38211459 },
        { name: 'Saudi Arabia',  value:   36544431 },
        { name: 'Uzbekistan',    value:   35673804 },
        { name: 'Peru',          value:   34683444 },
        { name: 'Angola',        value:   37202061 },
        { name: 'Malaysia',      value:   35389637 },
        { name: 'Mozambique',    value:   34858402 },
        { name: 'Ghana',         value:   34589092 },
        { name: 'Yemen',         value:   35219853 },
        { name: 'Nepal',         value:   29964614 },
        { name: 'Venezuela',     value:   28838499 },
        { name: 'Madagascar',    value:   30325732 },
        { name: 'Cameroon',      value:   29123744 },
        { name: 'Australia',     value:   26699482 },
        { name: 'Niger',         value:   27032412 }
      ]
    },

    /* ---- Planet diameters, km (NASA) ---- */
    {
      id: 'planet-diameter',
      noun: 'diameter',
      unit: 'km',
      entries: [
        { name: 'Sun',      value: 1392700 },
        { name: 'Jupiter',  value:  139820 },
        { name: 'Saturn',   value:  116460 },
        { name: 'Uranus',   value:   50724 },
        { name: 'Neptune',  value:   49244 },
        { name: 'Earth',    value:   12742 },
        { name: 'Venus',    value:   12104 },
        { name: 'Mars',     value:    6779 },
        { name: 'Mercury',  value:    4879 },
        { name: 'Moon',     value:    3475 },
        { name: 'Pluto',    value:    2377 }
      ]
    },

    /* ---- Planet masses, kg (NASA) ---- */
    {
      id: 'planet-mass',
      noun: 'mass',
      unit: 'kg',
      entries: [
        { name: 'Sun',      value: 1.989e30 },
        { name: 'Jupiter',  value: 1.898e27 },
        { name: 'Saturn',   value: 5.683e26 },
        { name: 'Neptune',  value: 1.024e26 },
        { name: 'Uranus',   value: 8.681e25 },
        { name: 'Earth',    value: 5.972e24 },
        { name: 'Venus',    value: 4.867e24 },
        { name: 'Mars',     value: 6.417e23 },
        { name: 'Mercury',  value: 3.301e23 },
        { name: 'Moon',     value: 7.342e22 }
      ]
    },

    /* ---- Planet distances from Sun, km (semi-major axis) ---- */
    {
      id: 'planet-distance',
      noun: 'distance from the Sun',
      unit: 'km',
      entries: [
        { name: 'Mercury',  value: 5.791e7 },
        { name: 'Venus',    value: 1.082e8 },
        { name: 'Earth',    value: 1.496e8 },
        { name: 'Mars',     value: 2.279e8 },
        { name: 'Jupiter',  value: 7.785e8 },
        { name: 'Saturn',   value: 1.433e9 },
        { name: 'Uranus',   value: 2.872e9 },
        { name: 'Neptune',  value: 4.495e9 },
        { name: 'Pluto',    value: 5.906e9 }
      ]
    },

    /* ---- Animal masses, kg (approximate adult averages) ---- */
    {
      id: 'animal-mass',
      noun: 'mass',
      unit: 'kg',
      entries: [
        { name: 'blue whale',        value: 150000 },
        { name: 'fin whale',         value:  70000 },
        { name: 'sperm whale',       value:  41000 },
        { name: 'humpback whale',    value:  30000 },
        { name: 'whale shark',       value:  19000 },
        { name: 'African elephant',  value:   6000 },
        { name: 'orca',              value:   6000 },
        { name: 'white rhinoceros',  value:   2300 },
        { name: 'hippopotamus',      value:   1500 },
        { name: 'giraffe',           value:   1200 },
        { name: 'great white shark', value:   1100 },
        { name: 'cow',               value:    700 },
        { name: 'horse',             value:    500 },
        { name: 'polar bear',        value:    450 },
        { name: 'grizzly bear',      value:    360 },
        { name: 'tiger',             value:    220 },
        { name: 'lion',              value:    190 },
        { name: 'dolphin',           value:    200 },
        { name: 'human',             value:     70 },
        { name: 'domestic dog',      value:     25 },
        { name: 'domestic cat',      value:      4 },
        { name: 'chicken',           value:    2.5 },
        { name: 'rabbit',            value:      2 },
        { name: 'guinea pig',        value:    0.9 },
        { name: 'squirrel',          value:    0.5 },
        { name: 'rat',               value:    0.3 },
        { name: 'mouse',             value:   0.02 },
        { name: 'honey bee',         value: 0.0001 },
        { name: 'house fly',         value: 0.000012 },
        { name: 'ant',               value: 0.000003 },
        { name: 'mosquito',          value: 0.0000025 }
      ]
    },

    /* ---- Animal speeds, km/h (approximate maximum) ---- */
    {
      id: 'animal-speed',
      noun: 'top speed',
      unit: 'km/h',
      entries: [
        { name: 'peregrine falcon (dive)', value: 389 },
        { name: 'cheetah',                 value: 112 },
        { name: 'sailfish',                value: 110 },
        { name: 'pronghorn antelope',      value:  88 },
        { name: 'springbok',               value:  88 },
        { name: 'lion',                    value:  80 },
        { name: 'blackbuck',               value:  80 },
        { name: 'marlin',                  value:  80 },
        { name: 'blue wildebeest',         value:  80 },
        { name: 'greyhound',               value:  72 },
        { name: 'jackrabbit',              value:  72 },
        { name: 'horse',                   value:  71 },
        { name: 'kangaroo',                value:  71 },
        { name: 'ostrich',                 value:  70 },
        { name: 'coyote',                  value:  65 },
        { name: 'dolphin',                 value:  60 },
        { name: 'grizzly bear',            value:  56 },
        { name: 'orca',                    value:  56 },
        { name: 'dragonfly',               value:  55 },
        { name: 'domestic cat',            value:  48 },
        { name: 'grey fox',                value:  50 },
        { name: 'Usain Bolt',              value:  45 },
        { name: 'elephant',                value:  40 },
        { name: 'great white shark',       value:  40 },
        { name: 'penguin',                 value:  35 },
        { name: 'domestic dog',            value:  40 },
        { name: 'honey bee',               value:  25 },
        { name: 'butterfly',               value:  19 },
        { name: 'human (average)',         value:  15 },
        { name: 'house fly',               value:   7 }
      ]
    },

    /* ---- Building heights, m (architectural height) ---- */
    {
      id: 'building-height',
      noun: 'height',
      unit: 'm',
      entries: [
        { name: 'Burj Khalifa',                  value: 828 },
        { name: 'Shanghai Tower',                value: 632 },
        { name: 'Abraj Al-Bait Clock Tower',     value: 601 },
        { name: 'Ping An Finance Centre',        value: 599 },
        { name: 'Lotte World Tower',             value: 555 },
        { name: 'One World Trade Center',        value: 541 },
        { name: 'Tianjin CTF Finance Centre',    value: 530 },
        { name: 'Guangzhou CTF Finance Centre',  value: 530 },
        { name: 'China Zun',                     value: 528 },
        { name: 'Taipei 101',                    value: 508 },
        { name: 'Shanghai World Financial Centre', value: 492 },
        { name: 'International Commerce Centre', value: 484 },
        { name: 'Petronas Towers',               value: 452 },
        { name: 'Willis Tower',                  value: 442 },
        { name: 'KK100',                         value: 442 },
        { name: 'Guangzhou International Finance Centre', value: 439 },
        { name: 'Jin Mao Tower',                 value: 421 },
        { name: 'Two International Finance Centre', value: 412 },
        { name: 'CITIC Plaza',                   value: 391 },
        { name: 'Shun Hing Square',              value: 384 },
        { name: 'Empire State Building',         value: 381 },
        { name: 'Central Plaza',                 value: 374 },
        { name: 'Bank of China Tower',           value: 367 },
        { name: 'Emirates Tower One',            value: 355 },
        { name: 'Eiffel Tower',                  value: 330 },
        { name: 'Burj Al Arab',                  value: 321 },
        { name: 'Chrysler Building',             value: 319 },
        { name: 'The Shard',                     value: 310 },
        { name: 'U.S. Bank Tower',               value: 310 },
        { name: 'Sydney Tower',                  value: 305 },
        { name: 'Eureka Tower',                  value: 297 },
        { name: 'Great Pyramid of Giza',         value: 138, note: 'original height 146 m' },
        { name: 'Blackpool Tower',               value: 158 },
        { name: 'Big Ben (Elizabeth Tower)',     value:  96 },
        { name: 'Statue of Liberty',             value:  93, note: 'including pedestal' },
        { name: 'Leaning Tower of Pisa',         value:  56 },
        { name: "Nelson's Column",               value:  52 },
        { name: 'Angel of the North',            value:  20 }
      ]
    },

    /* ---- River lengths, km (commonly cited figures) ---- */
    {
      id: 'river-length',
      noun: 'length',
      unit: 'km',
      entries: [
        { name: 'Nile',                 value: 6650 },
        { name: 'Amazon',               value: 6400 },
        { name: 'Yangtze',              value: 6300 },
        { name: 'Mississippi-Missouri', value: 6275 },
        { name: 'Yenisei',              value: 5539 },
        { name: 'Yellow River',         value: 5464 },
        { name: 'Ob-Irtysh',            value: 5410 },
        { name: 'Congo',                value: 4700 },
        { name: 'Amur',                 value: 4444 },
        { name: 'Lena',                 value: 4400 },
        { name: 'Mekong',               value: 4350 },
        { name: 'Mackenzie',            value: 4241 },
        { name: 'Niger',                value: 4200 },
        { name: 'Volga',                value: 3531 },
        { name: 'Indus',                value: 3180 },
        { name: 'Rio Grande',           value: 3051 },
        { name: 'Danube',               value: 2850 },
        { name: 'Euphrates',            value: 2800 },
        { name: 'Zambezi',              value: 2574 },
        { name: 'Ganges',               value: 2525 },
        { name: 'Colorado',             value: 2330 },
        { name: 'Rhine',                value: 1230 },
        { name: 'Elbe',                 value: 1091 },
        { name: 'Loire',                value: 1012 },
        { name: 'Seine',                value:  775 },
        { name: 'Thames',               value:  346 }
      ]
    },

    /* ---- Ocean depths, m ---- */
    {
      id: 'ocean-depth',
      noun: 'depth',
      unit: 'm',
      entries: [
        { name: 'Mariana Trench (Challenger Deep)', value: 10935, note: 'older sources say 10,994' },
        { name: 'Tonga Trench',                     value: 10882 },
        { name: 'Kuril-Kamchatka Trench',           value: 10542 },
        { name: 'Philippine Trench',                value: 10540 },
        { name: 'Kermadec Trench',                  value: 10047 },
        { name: 'Izu-Ogasawara Trench',             value:  9780 },
        { name: 'Puerto Rico Trench',               value:  8376 },
        { name: 'Peru-Chile Trench',                value:  8065 },
        { name: 'Japan Trench',                     value:  8046 },
        { name: 'Aleutian Trench',                  value:  7679 },
        { name: 'Sunda Trench',                     value:  7290 },
        { name: 'Middle America Trench',            value:  6669 },
        { name: 'average ocean depth',              value:  3688 }
      ]
    },

    /* ---- Mountain heights, m (above sea level) ---- */
    {
      id: 'mountain-height',
      noun: 'height',
      unit: 'm',
      entries: [
        { name: 'Mount Everest',    value: 8849 },
        { name: 'K2',               value: 8611 },
        { name: 'Kangchenjunga',    value: 8586 },
        { name: 'Lhotse',           value: 8516 },
        { name: 'Makalu',           value: 8485 },
        { name: 'Cho Oyu',          value: 8188 },
        { name: 'Dhaulagiri I',     value: 8167 },
        { name: 'Manaslu',          value: 8163 },
        { name: 'Nanga Parbat',     value: 8126 },
        { name: 'Annapurna I',      value: 8091 },
        { name: 'Gasherbrum I',     value: 8080 },
        { name: 'Broad Peak',       value: 8051 },
        { name: 'Gasherbrum II',    value: 8035 },
        { name: 'Shishapangma',     value: 8027 },
        { name: 'Aconcagua',        value: 6961 },
        { name: 'Denali',           value: 6190 },
        { name: 'Kilimanjaro',      value: 5895 },
        { name: 'Mount Elbrus',     value: 5642 },
        { name: 'Mont Blanc',       value: 4808 },
        { name: 'Ben Nevis',        value: 1345 },
        { name: 'Snowdon',          value: 1085 },
        { name: 'Scafell Pike',     value:  978 }
      ]
    },

    /* ---- Data storage, bytes ---- */
    {
      id: 'data-storage',
      noun: 'storage capacity',
      unit: 'bytes',
      entries: [
        { name: 'floppy disk (3.5")',          value: 1440000 },
        { name: 'human genome',                value: 3200000000 },
        { name: 'CD',                          value: 700000000 },
        { name: 'DVD',                         value: 4700000000 },
        { name: 'single-layer Blu-ray',        value: 25000000000 },
        { name: 'Wikipedia (English, text)',   value: 20000000000 },
        { name: 'typical USB stick',           value: 32000000000 },
        { name: 'typical SD card',             value: 64000000000 },
        { name: 'modern phone storage',        value: 128000000000 },
        { name: '1 TB hard drive',             value: 1000000000000 },
        { name: 'Library of Congress (digital)', value: 20000000000000 },
        { name: 'human brain (estimate)',      value: 2500000000000000 },
        { name: 'total data on the Internet (2018)', value: 3.3e22, year: 2018 }
      ]
    },

    /* ---- Microscopic sizes, m ---- */
    {
      id: 'microscopic-size',
      noun: 'size',
      unit: 'm',
      entries: [
        { name: 'proton',                   value: 8.4e-16 },
        { name: 'electron',                 value: 2.8e-15 },
        { name: 'hydrogen atom',            value: 1.2e-10 },
        { name: 'uranium atom',             value: 1.75e-10 },
        { name: 'DNA width',                value: 2.5e-9 },
        { name: 'influenza virus',          value: 1.0e-7 },
        { name: 'coronavirus',              value: 1.2e-7 },
        { name: 'E. coli bacterium',        value: 2.0e-6 },
        { name: 'typical bacterium',        value: 2.0e-6 },
        { name: 'human red blood cell',     value: 8.0e-6 },
        { name: 'dust particle',            value: 1.0e-5 },
        { name: 'human hair width',         value: 7.0e-5 },
        { name: 'pollen grain',             value: 2.5e-5 },
        { name: 'human egg cell',           value: 1.2e-4 }
      ]
    },

    /* ---- Earth distances, km ---- */
    {
      id: 'earth-distance',
      noun: 'distance',
      unit: 'km',
      entries: [
        { name: 'London to Paris',              value: 344 },
        { name: 'New York to Los Angeles',      value: 3940 },
        { name: 'London to New York',           value: 5570 },
        { name: 'New York to Tokyo',            value: 10850 },
        { name: 'London to Sydney',             value: 17000 },
        { name: 'Earth circumference',          value: 40075 },
        { name: 'Earth to Moon',                value: 384400 },
        { name: 'Earth to Venus (closest)',     value: 38000000 },
        { name: 'Earth to Mars (closest)',      value: 54600000 },
        { name: 'Earth to Sun',                 value: 149600000 },
        { name: 'Earth to Mars (farthest)',     value: 401000000 },
        { name: 'Earth to Jupiter (closest)',   value: 588000000 },
        { name: 'Earth to Saturn (closest)',    value: 1200000000 },
        { name: 'Earth to Proxima Centauri',    value: 4.0e13 },
        { name: 'diameter of the Milky Way',    value: 9.5e17 }
      ]
    }

  ]
};

/* ============================================================
   REVERSE PERCENTAGES — context bank
   ------------------------------------------------------------
   Used by the 'reverse-pct' topic.  Reductions (the final value
   is lower than the original) and increases (the final value is
   higher).  Count and bare-number families are included so that
   worksheets can mix prices with non-money contexts.

   Placeholders:
     {item}   noun, lower-case
     {Item}   noun, capitalised (start of sentence)
     {pct}    percentage change (a number)
     {final}  final value, already formatted
   ============================================================ */
/* ============================================================
   SHARED PERCENTAGE CONTENT
   ------------------------------------------------------------
   A single home for percentage-change content that more than one
   topic can use.  The reverse-percentage worksheet reads
   `percentages.compound`; other percentage topics can reuse the
   same narratives, rates and ranges rather than copying them.

   `percentages.reverse` is attached after the reversePercent
   bank is defined, so those pools are shared too.
   ============================================================ */
window.BANKS = window.BANKS || {};
window.BANKS.percentages = {
  compound: {
    years: [1, 2, 3],
    growthRates: [2, 3, 4, 5, 6, 7, 8, 10, 12, 15],
    decayRates: [5, 8, 10, 12, 15, 18, 20, 25],

    growth: [
      { id: 'savings', unit: 'money', min: 400, max: 8000, finance: true,
        rates: [2, 3, 4, 5, 6],
        templates: [
          '{Name} invests some money in a savings account. The account earns compound interest at a rate of {rate}% per year. After {yearsText} the investment is worth {final}. Work out how much {Name} invested.',
          '{Name} puts some money into a savings account that pays compound interest at {rate}% per year. After {yearsText} the account contains {final}. Work out the amount {Name} put into the account.'
        ] },
      { id: 'bond', unit: 'money', min: 1000, max: 15000, finance: true,
        rates: [3, 4, 5, 6, 7],
        templates: [
          '{Name} buys an investment bond. The value of the bond increases by {rate}% each year. After {yearsText} the bond is worth {final}. Work out the original value of the bond.',
          '{Name} invested some money in a bond. It grows by {rate}% each year. After {yearsText} it is worth {final}. Work out how much {Name} invested.'
        ] },
      { id: 'antique', unit: 'money', min: 200, max: 5000,
        rates: [5, 6, 7, 8, 10, 12],
        templates: [
          'The value of an antique vase increases by {rate}% each year. After {yearsText} it is worth {final}. Work out the value of the vase {yearsText} ago.',
          '{Name} bought an antique vase as an investment. Its value has increased by {rate}% each year. After {yearsText} it is worth {final}. Work out what {Name} paid for the vase.'
        ] },
      { id: 'classic-car', unit: 'money', min: 5000, max: 45000,
        rates: [4, 5, 6, 7, 8, 10],
        templates: [
          'The value of a classic car increases by {rate}% each year. After {yearsText} it is worth {final}. Work out the value of the car {yearsText} ago.',
          '{Name} bought a classic car {yearsText} ago. Its value has increased by {rate}% each year and it is now worth {final}. Work out what {Name} paid.'
        ] },
      { id: 'painting', unit: 'money', min: 800, max: 25000,
        rates: [5, 6, 7, 8, 10, 12],
        templates: [
          'A painting increases in value by {rate}% each year. After {yearsText} it is worth {final}. Work out its value {yearsText} ago.',
          '{Name} bought a painting {yearsText} ago. Its value has risen by {rate}% each year and it is now worth {final}. Work out the price {Name} paid.'
        ] },
      { id: 'watch', unit: 'money', min: 500, max: 9000,
        rates: [4, 5, 6, 7, 8, 10],
        templates: [
          '{Name} bought a vintage watch {yearsText} ago. Its value has increased by {rate}% each year. It is now worth {final}. Work out what {Name} paid for the watch.',
          'A vintage watch increases in value by {rate}% each year. After {yearsText} it is worth {final}. Work out its value {yearsText} ago.'
        ] },
      { id: 'comic', unit: 'money', min: 100, max: 3000,
        rates: [5, 6, 8, 10, 12, 15],
        templates: [
          'A rare comic increases in value by {rate}% each year. After {yearsText} it is worth {final}. Work out its value {yearsText} ago.',
          '{Name} bought a rare comic {yearsText} ago. It has increased in value by {rate}% each year and is now worth {final}. Work out what {Name} paid.'
        ] },
      { id: 'wine', unit: 'money', min: 200, max: 4000,
        rates: [4, 5, 6, 7, 8],
        templates: [
          'A case of wine increases in value by {rate}% each year. After {yearsText} it is worth {final}. Work out its value {yearsText} ago.',
          '{Name} bought a case of wine as an investment. It has increased in value by {rate}% each year. After {yearsText} it is worth {final}. Work out what {Name} paid.'
        ] },
      { id: 'population', unit: 'count', unitLabel: 'people', min: 800, max: 30000,
        rates: [2, 3, 4, 5, 6, 8],
        templates: [
          'The population of a village increases by {rate}% each year. After {yearsText} the population is {final}. Work out the population {yearsText} ago.',
          'The population of a town grows by {rate}% each year. After {yearsText} there are {final} people. Work out the population {yearsText} ago.'
        ] },
      { id: 'subscribers', unit: 'count', unitLabel: 'subscribers', min: 1000, max: 60000,
        rates: [5, 8, 10, 12, 15, 20],
        templates: [
          'A YouTube channel has {final} subscribers. The number of subscribers has increased by {rate}% each year for the last {yearsText}. Work out the number of subscribers {yearsText} ago.',
          'The number of subscribers to an app increases by {rate}% each year. After {yearsText} there are {final} subscribers. Work out the number before the increase.'
        ] },
      { id: 'wildlife', unit: 'count', unitLabel: 'otters', min: 500, max: 20000,
        rates: [3, 4, 5, 6, 8],
        templates: [
          'The number of otters in a nature reserve increases by {rate}% each year. After {yearsText} there are {final} otters. Work out the number of otters {yearsText} ago.',
          'A conservation project helps an otter population grow by {rate}% each year. After {yearsText} there are {final} otters. Work out the population {yearsText} ago.'
        ] },
      { id: 'trees', unit: 'count', unitLabel: 'trees', min: 1000, max: 40000,
        rates: [2, 3, 4, 5, 6],
        templates: [
          'The number of trees in a forest increases by {rate}% each year. After {yearsText} there are {final} trees. Work out the number of trees {yearsText} ago.',
          'A tree-planting scheme increases the number of trees in a wood by {rate}% each year. After {yearsText} there are {final} trees. Work out the number {yearsText} ago.'
        ] }
    ],

    decay: [
      { id: 'car', unit: 'money', min: 6000, max: 35000,
        rates: [8, 10, 12, 15, 18, 20],
        templates: [
          'A car depreciates in value by {rate}% each year. After {yearsText} it is worth {final}. Work out the value of the car when it was new.',
          '{Name} bought a car {yearsText} ago. It has depreciated by {rate}% each year and is now worth {final}. Work out what {Name} paid for the car.'
        ] },
      { id: 'laptop', unit: 'money', min: 400, max: 2500,
        rates: [10, 12, 15, 18, 20, 25],
        templates: [
          'A laptop loses value at a rate of {rate}% each year. After {yearsText} it is worth {final}. Work out the original price of the laptop.',
          '{Name} bought a laptop {yearsText} ago. It has lost {rate}% of its value each year and is now worth {final}. Work out what {Name} paid.'
        ] },
      { id: 'phone', unit: 'money', min: 300, max: 1500,
        rates: [12, 15, 18, 20, 25],
        templates: [
          'A phone depreciates by {rate}% each year. After {yearsText} it is worth {final}. Work out its original price.',
          '{Name} bought a phone {yearsText} ago. Its value has fallen by {rate}% each year and it is now worth {final}. Work out the original price.'
        ] },
      { id: 'machinery', unit: 'money', min: 5000, max: 50000,
        rates: [8, 10, 12, 15, 18, 20],
        templates: [
          'A machine depreciates by {rate}% each year. After {yearsText} it is worth {final}. Work out the value of the machine when it was new.',
          'A factory buys a machine. Its value falls by {rate}% each year. After {yearsText} it is worth {final}. Work out the original value.'
        ] },
      { id: 'boat', unit: 'money', min: 8000, max: 60000,
        rates: [8, 10, 12, 15, 18],
        templates: [
          'A boat depreciates in value by {rate}% each year. After {yearsText} it is worth {final}. Work out its value when it was new.',
          '{Name} bought a boat {yearsText} ago. It has depreciated by {rate}% each year and is now worth {final}. Work out what {Name} paid.'
        ] },
      { id: 'caravan', unit: 'money', min: 5000, max: 30000,
        rates: [8, 10, 12, 15, 18],
        templates: [
          'A caravan loses value at a rate of {rate}% each year. After {yearsText} it is worth {final}. Work out the original price.',
          '{Name} bought a caravan {yearsText} ago. It has lost {rate}% of its value each year and is now worth {final}. Work out what {Name} paid.'
        ] },
      { id: 'camera', unit: 'money', min: 300, max: 3000,
        rates: [10, 12, 15, 18, 20],
        templates: [
          'A camera depreciates by {rate}% each year. After {yearsText} it is worth {final}. Work out its original price.',
          '{Name} bought a camera {yearsText} ago. Its value has fallen by {rate}% each year and it is now worth {final}. Work out the original price.'
        ] },
      { id: 'furniture', unit: 'money', min: 200, max: 4000,
        rates: [8, 10, 12, 15],
        templates: [
          'A piece of furniture loses {rate}% of its value each year. After {yearsText} it is worth {final}. Work out its original price.',
          '{Name} bought a piece of furniture {yearsText} ago. It has lost {rate}% of its value each year and is now worth {final}. Work out what {Name} paid.'
        ] },
      { id: 'fish', unit: 'count', unitLabel: 'fish', min: 1000, max: 50000,
        rates: [3, 4, 5, 6, 8, 10],
        templates: [
          'The number of fish in a lake decreases by {rate}% each year. After {yearsText} there are {final} fish. Work out the number of fish {yearsText} ago.',
          'The fish population of a lake falls by {rate}% each year. After {yearsText} there are {final} fish. Work out the population {yearsText} ago.'
        ] },
      { id: 'forest', unit: 'count', unitLabel: 'trees', min: 1000, max: 40000,
        rates: [2, 3, 4, 5, 6, 8],
        templates: [
          'The number of trees in a forest decreases by {rate}% each year. After {yearsText} there are {final} trees. Work out the number of trees {yearsText} ago.',
          'A disease causes the number of trees in a wood to fall by {rate}% each year. After {yearsText} there are {final} trees. Work out the number {yearsText} ago.'
        ] },
      { id: 'bees', unit: 'count', unitLabel: 'bees', min: 500, max: 20000,
        rates: [5, 8, 10, 12, 15],
        templates: [
          'The number of bees in a hive decreases by {rate}% each year. After {yearsText} there are {final} bees. Work out the number of bees {yearsText} ago.',
          'A bee population falls by {rate}% each year. After {yearsText} there are {final} bees. Work out the population {yearsText} ago.'
        ] }
    ]
  },

  /* ----------------------------------------------------------
     MEASUREMENT / READING ERRORS
     ----------------------------------------------------------
     Contextual single-step reverse percentages.  A gauge, meter
     or sensor gives a reading that is a percentage higher or
     lower than the true value; the pupil works back to the
     actual value.  Shared here so other percentage topics can
     reuse the same narratives and ranges.

     Placeholders:
       {Name}       pupil name
       {pct}        percentage error
       {direction}  higher / lower
       {quantity}   what is being measured (temperature, speed...)
       {item}       the measuring instrument
       {reading}    displayed value, already formatted with units
     ---------------------------------------------------------- */
  readings: {
    percentages: [3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 18, 22],
    contexts: [
      { id: 'thermometer', item: 'thermometer', quantity: 'temperature',
        unit: '°C', glue: '', min: 15, max: 42, step: 0.5,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'scales', item: 'set of scales', quantity: 'weight',
        unit: 'kg', glue: ' ', min: 40, max: 95, step: 0.1,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'speedometer', item: 'speedometer', quantity: 'speed',
        unit: 'mph', glue: ' ', min: 25, max: 80, step: 1,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'fuel-gauge', item: 'fuel gauge', quantity: 'amount of fuel',
        unit: 'litres', glue: ' ', min: 20, max: 65, step: 0.5,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'rain-gauge', item: 'rain gauge', quantity: 'rainfall',
        unit: 'mm', glue: ' ', min: 10, max: 60, step: 0.2,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'voltmeter', item: 'voltmeter', quantity: 'voltage',
        unit: 'V', glue: ' ', min: 5, max: 24, step: 0.1,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'ammeter', item: 'ammeter', quantity: 'current',
        unit: 'A', glue: ' ', min: 0.5, max: 5, step: 0.1,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'depth-sensor', item: 'depth sensor', quantity: 'depth',
        unit: 'm', glue: ' ', min: 5, max: 40, step: 0.5,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'heart-monitor', item: 'heart-rate monitor', quantity: 'heart rate',
        unit: 'bpm', glue: ' ', min: 60, max: 160, step: 1,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'barometer', item: 'barometer', quantity: 'air pressure',
        unit: 'hPa', glue: ' ', min: 980, max: 1040, step: 0.5,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'laser-measure', item: 'laser measure', quantity: 'length',
        unit: 'm', glue: ' ', min: 1, max: 12, step: 0.1,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'stopwatch', item: 'stopwatch', quantity: 'time',
        unit: 's', glue: ' ', min: 20, max: 120, step: 0.5,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'altimeter', item: 'altimeter', quantity: 'altitude',
        unit: 'm', glue: ' ', min: 500, max: 3000, step: 10,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'oven-thermometer', item: 'oven thermometer', quantity: 'temperature',
        unit: '°C', glue: '', min: 150, max: 220, step: 1,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'torque-wrench', item: 'torque wrench', quantity: 'torque',
        unit: 'Nm', glue: ' ', min: 20, max: 200, step: 1,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] },
      { id: 'anemometer', item: 'anemometer', quantity: 'wind speed',
        unit: 'm/s', glue: ' ', min: 2, max: 20, step: 0.1,
        templates: [
          'The {item} gives a reading that is {pct}% {direction} than the actual {quantity}. What is the actual {quantity} when the {item} shows {reading}?',
          '{Name} uses the {item}. Its reading is {pct}% {direction} than the actual {quantity}. The reading is {reading}. Work out the actual {quantity}.',
          'A fault makes the {item} show a value {pct}% {direction} than the actual {quantity}. When it displays {reading}, work out the actual {quantity}.'
        ] }
    ]
  }
};

window.BANKS = window.BANKS || {};
window.BANKS.reversePercent = {

  decrease: {
    items: [
      'jacket', 'coat', 'pair of shoes', 'pair of trainers', 'laptop',
      'phone', 'watch', 'camera', 'bicycle', 'sofa', 'armchair', 'TV',
      'rucksack', 'hoodie', 'dress', 'desk', 'bookcase', 'guitar',
      'smart watch', 'games console', 'wireless speaker', 'pair of headphones',
      'tablet', 'office chair', 'dining table', 'kettle', 'toaster',
      'microwave', 'vacuum cleaner', 'wardrobe', 'rug', 'electric guitar',
      'digital camera', 'mountain bike', 'winter coat', 'pair of jeans',
      'handbag', 'electric scooter', 'treadmill', 'rowing machine',
      'coffee machine', 'air fryer', 'blender', 'food processor',
      'garden bench', 'patio heater', 'electric bike', 'drone',
      'projector', 'soundbar', 'gaming chair', 'bedside table'
    ],
    templates: [
      'In a sale, the price of a {item} is reduced by {pct}%. The sale price is {final}. Work out the original price.',
      'A {item} is in a sale with {pct}% off. The sale price is {final}. Work out the price before the sale.',
      'The price of a {item} is reduced by {pct}% in a sale. The sale price is {final}. Work out the original price.',
      'A shop reduces the price of a {item} by {pct}%. The new price is {final}. Work out the price before the reduction.',
      'In a sale, a {item} has {pct}% off. Its sale price is {final}. Work out the price before the sale.',
      'The price of a {item} falls by {pct}% to {final}. Work out the original price.',
      'After a {pct}% discount, a {item} costs {final}. Work out the price before the discount.',
      'A {item} is sold for {final} after a {pct}% reduction. Work out its original price.',
      '{Name} buys a {item} for {final} in a sale. The price had been reduced by {pct}%. Work out the original price.',
      '{Name} pays {final} for a {item} after a {pct}% discount. Work out the price before the discount.',
      'A {item} that {Name} wants costs {final} after a {pct}% reduction. Work out the original price.'
    ]
  },

  increase: {
    items: [
      'train ticket', 'bus fare', 'phone contract', 'gym membership',
      'insurance policy', 'season ticket', 'utility bill', 'subscription',
      'haircut', 'car service', 'repair', 'cleaning service',
      'train fare', 'bus pass', 'electricity bill', 'gas bill',
      'water bill', 'broadband package', 'car insurance policy', 'home insurance policy',
      'swimming lesson', 'piano lesson', 'childcare bill', 'delivery charge',
      'mobile phone bill', 'gym class', 'garden service', 'boiler service',
      'storage unit', 'parking permit', 'music lesson', 'tennis lesson',
      'driving lesson', 'dog grooming', 'window cleaning', 'tutoring session',
      'car MOT', 'house survey', 'waste collection', 'museum entry',
      'leisure centre pass', 'cinema ticket', 'theatre ticket',
      'wedding venue hire', 'photography session'
    ],
    templates: [
      'The price of a {item} is increased by {pct}%. The new price is {final}. Work out the original price.',
      'The price of a {item} rises by {pct}%. The new price is {final}. Work out the price before the increase.',
      'A company adds {pct}% to the price of a {item}. The new price is {final}. Work out the price before the increase.',
      'The price of a {item} goes up by {pct}%. The new price is {final}. Work out the original price.',
      'The price of a {item} increases by {pct}% to {final}. Work out the original price.',
      'A {item} now costs {final} after a {pct}% increase. Work out the price before the increase.',
      'After a {pct}% price rise, a {item} costs {final}. Work out the price before the rise.',
      'The cost of a {item} rises by {pct}% to {final}. Work out the original cost.',
      '{Name} pays {final} for a {item} after a {pct}% price rise. Work out the price before the rise.',
      'A {item} that {Name} needs now costs {final} after a {pct}% increase. Work out the original price.',
      '{Name} now pays {final} for a {item}. The price had gone up by {pct}%. Work out the price before the increase.'
    ]
  },

  countIncrease: [
    { unit: 'students', text: 'The number of students at a school increased by {pct}%. There are now {final} students. Work out the number of students before the increase.' },
    { unit: 'members', text: 'The number of members of a gym increased by {pct}% to {final}. Work out the number of members before the increase.' },
    { unit: 'people', text: 'The population of a village increased by {pct}%. The population is now {final}. Work out the population before the increase.' },
    { unit: 'followers', text: 'The number of followers of an online channel increased by {pct}% to {final}. Work out the number of followers before the increase.' },
    { unit: 'tickets', text: 'The number of tickets sold for a concert increased by {pct}%. {final} tickets were sold. Work out the number of tickets sold before the increase.' },
    { unit: 'people', text: 'The number of people working for a company increased by {pct}% to {final}. Work out the number of people before the increase.' },
    { unit: 'books', text: 'The number of books in a library increased by {pct}% to {final}. Work out the number of books before the increase.' },
    { unit: 'visitors', text: 'The number of visitors to a museum increased by {pct}%. There were {final} visitors. Work out the number of visitors before the increase.' },
    { unit: 'subscribers', text: 'The number of subscribers to a magazine increased by {pct}% to {final}. Work out the number of subscribers before the increase.' },
    { unit: 'cars', text: 'The number of cars produced by a factory increased by {pct}%. The factory produced {final} cars. Work out the number produced before the increase.' },
    { unit: 'trees', text: 'The number of trees in a woodland increased by {pct}% to {final}. Work out the number of trees before the increase.' },
    { unit: 'pupils', text: 'The number of pupils at a school increased by {pct}%. There are now {final} pupils. Work out the number of pupils before the increase.' }
  ],

  countDecrease: [
    { unit: 'students', text: 'The number of students at a school decreased by {pct}%. There are now {final} students. Work out the number of students before the decrease.' },
    { unit: 'members', text: 'The number of members of a gym decreased by {pct}% to {final}. Work out the number of members before the decrease.' },
    { unit: 'people', text: 'The population of a village decreased by {pct}%. The population is now {final}. Work out the population before the decrease.' },
    { unit: 'followers', text: 'The number of followers of an online channel decreased by {pct}% to {final}. Work out the number of followers before the decrease.' },
    { unit: 'tickets', text: 'The number of tickets sold for a concert decreased by {pct}%. {final} tickets were sold. Work out the number of tickets sold before the decrease.' },
    { unit: 'people', text: 'The number of people working for a company decreased by {pct}% to {final}. Work out the number of people before the decrease.' },
    { unit: 'books', text: 'The number of books in a library decreased by {pct}% to {final}. Work out the number of books before the decrease.' },
    { unit: 'visitors', text: 'The number of visitors to a museum decreased by {pct}%. There were {final} visitors. Work out the number of visitors before the decrease.' },
    { unit: 'subscribers', text: 'The number of subscribers to a magazine decreased by {pct}% to {final}. Work out the number of subscribers before the decrease.' },
    { unit: 'cars', text: 'The number of cars produced by a factory decreased by {pct}%. The factory produced {final} cars. Work out the number produced before the decrease.' },
    { unit: 'trees', text: 'The number of trees in a woodland decreased by {pct}% to {final}. Work out the number of trees before the decrease.' },
    { unit: 'pupils', text: 'The number of pupils at a school decreased by {pct}%. There are now {final} pupils. Work out the number of pupils before the decrease.' }
  ],

  bareIncrease: [
    { text: 'A number is increased by {pct}% to {final}. Work out the original number.' },
    { text: 'A value is increased by {pct}% and becomes {final}. Work out the original value.' },
    { text: 'After a {pct}% increase, an amount is {final}. Work out the amount before the increase.' },
    { text: 'A quantity is increased by {pct}%, giving {final}. Work out the original quantity.' }
  ],

  bareDecrease: [
    { text: 'A number is decreased by {pct}% to {final}. Work out the original number.' },
    { text: 'A value is reduced by {pct}% to {final}. Work out the original value.' },
    { text: 'After a {pct}% decrease, an amount is {final}. Work out the amount before the decrease.' },
    { text: 'A quantity is reduced by {pct}%, giving {final}. Work out the original quantity.' }
  ],

  /* ----------------------------------------------------------
     CALCULATOR REVERSE PERCENTAGES
     ----------------------------------------------------------
     Percentages chosen so that the multiplier is awkward for
     mental arithmetic (e.g. 1.06, 0.86, 1.175).  The worksheet
     expects the pupil to undo the change by dividing by the
     decimal multiplier.

       {pct}   percentage change, possibly with one decimal
       {final} final value, already formatted
       {rate}  VAT rate for the VAT family
     ---------------------------------------------------------- */
  calculator: {
    percentages: [
      4.5, 6, 7, 8, 9, 11, 12.5, 13, 14, 15, 16, 17.5,
      18, 21, 22, 23, 27, 32, 37.5, 42
    ],

    decrease: {
      items: [
        'winter coat', 'leather jacket', 'mountain bike', 'electric scooter',
        'dining table', 'upright freezer', 'dishwasher', 'tumble dryer',
        'electric guitar', 'digital piano', 'sewing machine', '3D printer',
        'air conditioner', 'fridge freezer', 'wooden desk', 'bed frame',
        'garden shed', 'patio set', 'robot vacuum', 'coffee machine',
        'studio headphones', 'road bike', 'electric keyboard', 'lawn mower'
      ],
      templates: [
        'A {item} is reduced by {pct}% in a sale. The sale price is {final}. Work out the original price.',
        'The price of a {item} falls by {pct}% to {final}. Work out the price before the reduction.',
        'In a sale, a {item} has {pct}% off. Its sale price is {final}. Work out the price before the sale.',
        'A shop reduces the price of a {item} by {pct}%. The new price is {final}. Work out the original price.',
        'After a {pct}% discount, a {item} costs {final}. Work out the price before the discount.'
      ]
    },

    increase: {
      items: [
        'train fare', 'season ticket', 'gas bill', 'electricity bill',
        'car insurance policy', 'home insurance policy', 'boiler service',
        'childcare bill', 'music lesson', 'tennis lesson', 'gym membership',
        'phone contract', 'broadband package', 'storage unit',
        'parking permit', 'waste collection', 'dog grooming', 'house survey',
        'car service', 'theatre ticket', 'wedding venue hire',
        'photography session', 'tutoring session', 'leisure centre pass',
        'digger hire', 'plant hire', 'tool hire', 'restaurant meal',
        'hotel room', 'coach trip'
      ],
      templates: [
        'The price of a {item} is increased by {pct}%. The new price is {final}. Work out the price before the increase.',
        'The price of a {item} rises by {pct}% to {final}. Work out the original price.',
        'A company adds {pct}% to the price of a {item}. The new price is {final}. Work out the original price.',
        'The cost of a {item} goes up by {pct}%. The new cost is {final}. Work out the cost before the increase.',
        'After a {pct}% increase, a {item} costs {final}. Work out the original cost.'
      ]
    },

    countIncrease: [
      { unit: 'students', text: 'The number of students at a college increased by {pct}% to {final}. Work out the number of students before the increase.' },
      { unit: 'members', text: 'The number of members of a sports club increased by {pct}%. There are now {final} members. Work out the number before the increase.' },
      { unit: 'visitors', text: 'The number of visitors to a castle increased by {pct}% to {final}. Work out the number of visitors before the increase.' },
      { unit: 'followers', text: 'The number of followers of an online channel increased by {pct}% to {final}. Work out the number of followers before the increase.' },
      { unit: 'tickets', text: 'Ticket sales for a festival increased by {pct}%. {final} tickets were sold. Work out the number sold before the increase.' },
      { unit: 'cars', text: 'The number of cars produced by a factory increased by {pct}% to {final}. Work out the number produced before the increase.' },
      { unit: 'trees', text: 'The number of trees in a woodland increased by {pct}%. There are now {final} trees. Work out the number before the increase.' },
      { unit: 'subscribers', text: 'The number of subscribers to a service increased by {pct}% to {final}. Work out the number before the increase.' }
    ],

    countDecrease: [
      { unit: 'students', text: 'The number of students at a college decreased by {pct}% to {final}. Work out the number of students before the decrease.' },
      { unit: 'members', text: 'The number of members of a sports club decreased by {pct}%. There are now {final} members. Work out the number before the decrease.' },
      { unit: 'visitors', text: 'The number of visitors to a castle decreased by {pct}% to {final}. Work out the number of visitors before the decrease.' },
      { unit: 'followers', text: 'The number of followers of an online channel decreased by {pct}% to {final}. Work out the number of followers before the decrease.' },
      { unit: 'tickets', text: 'Ticket sales for a festival decreased by {pct}%. {final} tickets were sold. Work out the number sold before the decrease.' },
      { unit: 'cars', text: 'The number of cars produced by a factory decreased by {pct}% to {final}. Work out the number produced before the decrease.' },
      { unit: 'trees', text: 'The number of trees in a woodland decreased by {pct}%. There are now {final} trees. Work out the number before the decrease.' },
      { unit: 'subscribers', text: 'The number of subscribers to a service decreased by {pct}% to {final}. Work out the number before the decrease.' }
    ],

    bareIncrease: [
      { text: 'A number is increased by {pct}% to {final}. Work out the original number.' },
      { text: 'A value is increased by {pct}% and becomes {final}. Work out the original value.' },
      { text: 'After a {pct}% increase, an amount is {final}. Work out the amount before the increase.' },
      { text: 'A quantity is increased by {pct}%, giving {final}. Work out the original quantity.' }
    ],

    bareDecrease: [
      { text: 'A number is decreased by {pct}% to {final}. Work out the original number.' },
      { text: 'A value is reduced by {pct}% to {final}. Work out the original value.' },
      { text: 'After a {pct}% decrease, an amount is {final}. Work out the amount before the decrease.' },
      { text: 'A quantity is reduced by {pct}%, giving {final}. Work out the original quantity.' }
    ],

    vat: {
      rates: [17.5, 20],
      items: [
        'camera', 'amplifier', 'printer', 'monitor', 'tablet', 'laptop',
        'projector', 'games console', 'smart speaker', 'widescreen TV',
        'photocopier', 'coffee machine', 'dishwasher', 'microwave',
        'electric drill', 'garden furniture set'
      ],
      templates: [
        'The price of a {item} is {final} including VAT at {rate}%. Work out the price excluding VAT.',
        'A {item} is advertised at {final} including VAT at {rate}%. Calculate the price before VAT is added.',
        'A {item} costs {final} including VAT at {rate}%. Work out the price of the {item} without VAT.'
      ]
    }
  }
};

/* Expose the reverse-percentage pools to other percentage topics
   through the same shared namespace. */
window.BANKS.percentages.reverse = window.BANKS.reversePercent;

/* ============================================================
   REPEATED PERCENTAGE CHANGE — content bank
   ------------------------------------------------------------
   Items that can be depreciated.  Each is chosen so that
   "X buys a {item} for £P.  Its value depreciates by R% per
   year." reads naturally for any of the principal values the
   topic can draw.  Vehicles, tech and household goods.
   ============================================================ */
window.BANKS = window.BANKS || {};
window.BANKS.repeatedPercent = {
  depreciationItems: [
    'car', 'motorbike', 'moped', 'van', 'caravan', 'boat',
    'laptop', 'phone', 'tablet', 'camera', 'television',
    'washing machine', 'dishwasher', 'sofa', 'bicycle'
  ]
};

/* ============================================================
   COMPOUND INTEREST — content bank
   ------------------------------------------------------------
   Used by the compound-interest cases in Str235_WS.html.
   Each template is a complete opening sentence.  The generator
   appends the question and the nearest-penny instruction.

   Placeholders:
     {Name}    a random pupil name
     {amount}  money already formatted with the chosen currency
     {rate}    the annual percentage rate (a number)
     {oneYear} money after one year (for oneYear templates)
     {years}   number of years (for oneYear templates)

   Add more entries to any list to increase the variety; the
   generator falls back to its own inline list if this bank is
   missing or incomplete.
   ============================================================ */
window.BANKS = window.BANKS || {};
window.BANKS.compoundInterest = {
  savings: [
    { id: 'bond',
      template: '{Name} invests {amount} in a fixed-rate savings bond. ' +
                'The bond pays {rate}% compound interest each year.' },
    { id: 'cinema',
      template: 'A community cinema puts {amount} into a savings account ' +
                'that earns {rate}% compound interest each year.' },
    { id: 'house',
      template: '{Name} invests {amount} towards a house deposit. The ' +
                'investment earns {rate}% compound interest each year.' },
    { id: 'charity',
      template: 'A small charity invests {amount} in a bond paying {rate}% ' +
                'compound interest each year.' },
    { id: 'first-car',
      template: '{Name} saves {amount} for a first car. The account pays ' +
                '{rate}% compound interest each year.' },
    { id: 'museum',
      template: 'A museum invests {amount} in a savings account paying ' +
                '{rate}% compound interest each year.' },
    { id: 'business',
      template: '{Name} puts {amount} of savings into a small business account ' +
                'that pays {rate}% compound interest each year.' },
    { id: 'university',
      template: '{Name} saves {amount} for university. The savings account pays ' +
                '{rate}% compound interest each year.' },
    { id: 'community-garden',
      template: 'A community garden invests {amount} in a fund paying {rate}% ' +
                'compound interest each year.' },
    { id: 'sports-club',
      template: 'A sports club invests {amount} towards new equipment. The ' +
                'account pays {rate}% compound interest each year.' }
  ],

  interest: [
    { id: 'cycling',
      template: 'A cycling club invests {amount} in an account paying ' +
                '{rate}% compound interest each year.' },
    { id: 'savings',
      template: '{Name} leaves {amount} in a savings account that pays ' +
                '{rate}% compound interest each year.' },
    { id: 'wildlife',
      template: 'A wildlife trust invests {amount} in a legacy fund paying ' +
                '{rate}% compound interest each year.' },
    { id: 'pta',
      template: 'A school PTA invests {amount} for new library books. The ' +
                'account pays {rate}% compound interest each year.' },
    { id: 'choir',
      template: 'A choir puts {amount} aside for a tour. The money earns ' +
                '{rate}% compound interest each year.' },
    { id: 'rainy-day',
      template: '{Name} puts {amount} into a rainy-day fund paying {rate}% ' +
                'compound interest each year.' },
    { id: 'scouts',
      template: 'A scout group invests {amount} towards a camping trip. The ' +
                'account pays {rate}% compound interest each year.' },
    { id: 'food-bank',
      template: 'A food bank invests {amount} in a reserve fund paying {rate}% ' +
                'compound interest each year.' },
    { id: 'theatre',
      template: 'A theatre group invests {amount} for a new production. The ' +
                'money earns {rate}% compound interest each year.' },
    { id: 'grandparent',
      template: '{Name} puts {amount} aside for a grandchild. The account pays ' +
                '{rate}% compound interest each year.' }
  ],

  /* Complete question stems for the "find the rate from one year,
     then project further" cases.  The generator fills every
     placeholder before appending the nearest-penny instruction. */
  oneYear: [
    { id: 'savings',
      template: '{Name} puts {amount} into a savings account that pays ' +
                'compound interest at a fixed rate. One year later the account ' +
                'holds {oneYear}. Work out the value of the account {years} ' +
                'years after the money was invested.' },
    { id: 'community',
      template: 'A community group invests {amount} in a savings account. ' +
                'After one year the account contains {oneYear}. The account ' +
                'pays compound interest at the same rate each year. Work out ' +
                'the value of the investment {years} years after it was made.' },
    { id: 'bond',
      template: '{Name} opens a fixed-rate savings bond with {amount}. After ' +
                'one year the bond is worth {oneYear}. Work out the value of ' +
                'the bond {years} years after it was opened.' },
    { id: 'charity',
      template: 'A small charity puts {amount} into a savings account. One ' +
                'year later the balance is {oneYear}. The account pays ' +
                'compound interest at a fixed rate. Work out the balance ' +
                '{years} years after the money was invested.' },
    { id: 'museum',
      template: 'A museum invests {amount} in a savings account. After one ' +
                'year the investment is worth {oneYear}. Work out the value ' +
                'of the investment {years} years after it was made.' },
    { id: 'trip',
      template: '{Name} saves {amount} for a school trip. One year later the ' +
                'savings account holds {oneYear}. The account earns compound ' +
                'interest at a fixed rate. Work out the value of the account ' +
                '{years} years after the money was saved.' },
    { id: 'business',
      template: 'A small business invests {amount} in a savings account. After ' +
                'one year the account holds {oneYear}. Work out the value of ' +
                'the investment {years} years after it was made.' },
    { id: 'sports-club',
      template: 'A sports club puts {amount} into a savings account. One year ' +
                'later the balance is {oneYear}. Work out the balance {years} ' +
                'years after the money was invested.' },
    { id: 'allotment',
      template: 'An allotment society invests {amount} in a savings account. ' +
                'After one year the investment is worth {oneYear}. Work out ' +
                'the value of the investment {years} years after it was made.' }
  ],

  loans: [
    { id: 'bike',
      template: '{Name} borrows {amount} to buy a delivery bike. The loan ' +
                'charges {rate}% compound interest each year.' },
    { id: 'roof',
      template: 'A youth club borrows {amount} to replace its roof. The loan ' +
                'charges {rate}% compound interest each year.' },
    { id: 'equipment',
      template: 'A repair shop borrows {amount} for new equipment. The loan ' +
                'charges {rate}% compound interest each year.' },
    { id: 'greenhouse',
      template: 'A community garden borrows {amount} for a new greenhouse. ' +
                'The loan charges {rate}% compound interest each year.' },
    { id: 'oven',
      template: 'A small bakery borrows {amount} to buy a new oven. The loan ' +
                'charges {rate}% compound interest each year.' },
    { id: 'van',
      template: '{Name} borrows {amount} to buy a second-hand van for a ' +
                'delivery business. The loan charges {rate}% compound ' +
                'interest each year.' },
    { id: 'studio',
      template: 'A music studio borrows {amount} for new recording equipment. ' +
                'The loan charges {rate}% compound interest each year.' },
    { id: 'stables',
      template: 'A riding school borrows {amount} to repair its stables. The ' +
                'loan charges {rate}% compound interest each year.' }
  ],

  collectibles: [
    'rare vinyl record', 'first-edition comic', 'vintage watch',
    'limited-edition pair of trainers', 'classic arcade machine',
    'rare stamp', 'vintage camera', 'signed football shirt',
    'antique pocket watch', 'rare book', 'vintage poster',
    'signed cricket bat', 'old board game', 'rare coin',
    'vintage train set', 'first-edition novel'
  ]
};

/* ============================================================
   ITERATIVE PERCENTAGE CHANGE — content bank
   ------------------------------------------------------------
   Used by the 'pct-iteration' topic.  Generates questions of
   the form:

     "Clio plants a tree that is 2 m in height.  The height
      increases by 10% each year.  How many years will it take
      for the tree to reach a height of 4 m?"

   The pupil is expected to iterate on a calculator: apply the
   percentage multiplier repeatedly until the target is crossed.

   Each context provides:
     id         — stable identifier used in the topic key.
     startPool  — possible starting values.
     ratePool   — possible percentages (per period).
     template   — sentence with placeholders:
                    {Name}   a random pupil name
                    {start}  starting value (no units — write the
                             unit directly into the template)
                    {rate}   the percentage change (a number)
                    {target} the threshold to cross

   Templates should read naturally for any (start, rate, target)
   triple the generator can produce from the matching pools.
   ============================================================ */
window.BANKS = window.BANKS || {};
window.BANKS.growthIteration = {
  growth: [
    {
      id: 'tree',
      startPool: [1.5, 2, 2.5, 3],
      ratePool: [8, 10, 12, 15, 20],
      template: '{Name} plants a tree that is {start} m in height. ' +
                'The height of the tree increases by {rate}% each year. ' +
                'How many years will it take for the tree to reach a height of {target} m?'
    },
    {
      id: 'savings',
      startPool: [400, 500, 600, 800, 1000, 1200],
      ratePool: [3, 4, 5, 6, 7, 8],
      template: '{Name} invests £{start} in a savings account. ' +
                'The value of the investment increases by {rate}% each year. ' +
                'After how many years is the investment worth more than £{target}?'
    },
    {
      id: 'population',
      startPool: [8000, 10000, 12000, 15000, 20000],
      ratePool: [4, 5, 6, 8, 10],
      template: 'The population of a village is {start}. ' +
                'The population increases by {rate}% each year. ' +
                'After how many years does the population first exceed {target}?'
    },
    {
      id: 'bacteria',
      startPool: [200, 500, 800, 1000, 1500],
      ratePool: [15, 20, 25, 30, 40],
      template: 'A scientist starts with {start} bacteria in a culture. ' +
                'The number of bacteria increases by {rate}% each hour. ' +
                'After how many hours are there more than {target} bacteria?'
    },
    {
      id: 'shrub',
      startPool: [40, 50, 60, 80, 100],
      ratePool: [10, 15, 20, 25],
      template: '{Name} plants a shrub that is {start} cm tall. ' +
                'The shrub grows by {rate}% each year. ' +
                'After how many years is the shrub taller than {target} cm?'
    },
    {
      id: 'followers',
      startPool: [200, 400, 500, 800, 1000],
      ratePool: [10, 15, 20, 25, 30],
      template: 'A social media account has {start} followers. ' +
                'The number of followers increases by {rate}% each week. ' +
                'After how many weeks does the account first have more than {target} followers?'
    },
    {
      id: 'books',
      startPool: [500, 800, 1000, 1500, 2000],
      ratePool: [5, 8, 10, 12, 15],
      template: 'A school library has {start} books. The number of books increases ' +
                'by {rate}% each year. After how many years does the library first ' +
                'have more than {target} books?'
    },
    {
      id: 'members',
      startPool: [60, 80, 100, 120, 150],
      ratePool: [10, 12, 15, 18, 20],
      template: 'A swimming club has {start} members. The number of members grows ' +
                'by {rate}% each year. After how many years does the club first ' +
                'have more than {target} members?'
    },
    {
      id: 'cycle-hire',
      startPool: [300, 400, 500, 600, 800],
      ratePool: [8, 10, 12, 15],
      template: 'A cycle-hire scheme has {start} bicycles. The number of bicycles ' +
                'increases by {rate}% each year. After how many years does the ' +
                'scheme first have more than {target} bicycles?'
    },
    {
      id: 'village',
      startPool: [1200, 1500, 1800, 2000, 2500],
      ratePool: [3, 4, 5, 6, 8],
      template: 'The population of a village is {start}. It increases by {rate}% ' +
                'each year. After how many years does the population first ' +
                'exceed {target}?'
    }
  ],

  decay: [
    {
      id: 'car',
      startPool: [8000, 10000, 12000, 15000, 18000, 20000],
      ratePool: [10, 12, 15, 18, 20, 25],
      template: '{Name} buys a new car for £{start}. ' +
                'The value of the car depreciates by {rate}% each year. ' +
                'After how many years is the car worth less than £{target}?'
    },
    {
      id: 'laptop',
      startPool: [600, 800, 1000, 1200, 1500],
      ratePool: [15, 20, 25, 30],
      template: '{Name} buys a laptop for £{start}. ' +
                'The value of the laptop depreciates by {rate}% each year. ' +
                'After how many years is the laptop worth less than £{target}?'
    },
    {
      id: 'medicine',
      startPool: [200, 300, 400, 500, 600],
      ratePool: [20, 25, 30, 40, 50],
      template: 'A patient is given a dose of {start} mg of medicine. ' +
                'The amount of medicine in the bloodstream decreases by {rate}% each hour. ' +
                'After how many hours is the amount less than {target} mg?'
    },
    {
      id: 'forest',
      startPool: [2000, 3000, 4000, 5000, 8000],
      ratePool: [5, 8, 10, 12, 15],
      template: 'A forest covers an area of {start} km². ' +
                'The area decreases by {rate}% each year. ' +
                'After how many years is the area less than {target} km²?'
    },
    {
      id: 'radioactive',
      startPool: [400, 500, 600, 800, 1000],
      ratePool: [10, 15, 20, 25, 30],
      template: 'A radioactive sample has a mass of {start} g. ' +
                'The mass decreases by {rate}% each year. ' +
                'After how many years is the mass less than {target} g?'
    },
    {
      id: 'fish',
      startPool: [10000, 15000, 20000, 25000, 30000],
      ratePool: [8, 10, 12, 15, 20],
      template: 'A lake contains {start} fish. ' +
                'The number of fish decreases by {rate}% each year due to pollution. ' +
                'After how many years does the number of fish first fall below {target}?'
    },
    {
      id: 'phone',
      startPool: [500, 600, 800, 1000, 1200],
      ratePool: [15, 20, 25, 30],
      template: '{Name} buys a phone for £{start}. Its value falls by {rate}% ' +
                'each year. After how many years is the phone worth less than £{target}?'
    },
    {
      id: 'machinery',
      startPool: [12000, 15000, 18000, 20000, 25000],
      ratePool: [8, 10, 12, 15],
      template: 'A factory buys a machine for £{start}. The value of the machine ' +
                'falls by {rate}% each year. After how many years is it worth ' +
                'less than £{target}?'
    },
    {
      id: 'forest-fire',
      startPool: [3000, 4000, 5000, 6000, 8000],
      ratePool: [6, 8, 10, 12, 15],
      template: 'A forest covers {start} hectares. A disease destroys {rate}% of ' +
                'the trees each year. After how many years does the forest cover ' +
                'less than {target} hectares?'
    },
    {
      id: 'battery',
      startPool: [800, 1000, 1200, 1500, 2000],
      ratePool: [10, 12, 15, 20, 25],
      template: 'A battery starts with {start} units of charge. The charge falls ' +
                'by {rate}% each hour. After how many hours is the charge less ' +
                'than {target} units?'
    }
  ]
};

/* ============================================================
   CONTEXTUAL STANDARD FORM — 13 distinct real-world families
   ------------------------------------------------------------
   Each family supplies its own data pool.  The topic
   'std-form-context' picks a family at random and applies
   the appropriate calculation.  This guarantees variety:
   a single sheet is unlikely to repeat a theme, and over
   several generations you'll see everything from astronomy
   to biology to computing.

   Families (with the calculation each performs):

     light-year      distance in km  = ly × 9.46e12
     journey         time in years   = dist ÷ speed ÷ 8760
     chain           count           = distance ÷ item size
     data-centre     growth over n   = init + n × (gain − loss)
     chip            area ÷ area ; percentage
     light-travel    time in seconds = distance ÷ c
     paper-fold      thickness       = t0 × 2^n
     blood-replacement rate          = total ÷ (days × 86400)
     ocean-volume    pools           = km³ × 1e12 ÷ poolLitres
     earth-sun       ratio (across / inside / mass)
     salt-atoms      atoms           = (mass ÷ M) × Nₐ × n
     heartbeats      beats           = bpm × 60 × 24 × 365 × yr
     breath-atoms    atoms           = vol ÷ 22.4 × Nₐ × n
   ============================================================ */
window.BANKS.contextualStandardForm = {
  families: [

    /* ---- 1. Light-year distance ---- */
    {
      id: 'light-year',
      lightYearKm: 9.46e12,
      stars: [
        { name: 'the Andromeda Galaxy',         ly: 2.5e6  },
        { name: 'the Triangulum Galaxy',        ly: 2.73e6 },
        { name: 'the Sombrero Galaxy',          ly: 3.1e7  },
        { name: 'the Whirlpool Galaxy',         ly: 2.3e7  },
        { name: 'the Large Magellanic Cloud',   ly: 1.63e5 },
        { name: 'the Small Magellanic Cloud',   ly: 2.0e5  },
        { name: 'Betelgeuse',                   ly: 5.48e2 },
        { name: 'Proxima Centauri',             ly: 4.24   },
        { name: 'Sirius',                       ly: 8.6    },
        { name: 'the centre of the Milky Way',  ly: 2.6e4  }
      ]
    },

    /* ---- 2. Journey time to a destination ---- */
    {
      id: 'journey',
      hoursPerYear: 8.76e3,
      destinations: [
        { name: 'the Moon',     km: 3.84e5 },
        { name: 'the Sun',      km: 1.496e8 },
        { name: 'Mars',         km: 2.25e8,  note: 'at its closest point' },
        { name: 'Jupiter',      km: 5.88e8,  note: 'at its closest point' },
        { name: 'Saturn',       km: 1.2e9,   note: 'at its closest point' },
        { name: 'Neptune',      km: 4.3e9,   note: 'at its closest point' },
        { name: 'the Andromeda Galaxy',  km: 2.37e19 },
        { name: 'the Triangulum Galaxy', km: 2.58e19 },
        { name: 'the Sombrero Galaxy',   km: 2.93e20 },
        { name: 'the Whirlpool Galaxy',  km: 2.18e20 }
      ],
      speeds: [
        { name: 'a family car',            kmh: 1.0e2, minDist: 0 },
        { name: 'a commercial jet',        kmh: 9.0e2, minDist: 0 },
        { name: 'a rocket',                kmh: 4.0e4, minDist: 0 },
        { name: 'the Parker Solar Probe',  kmh: 6.9e5, minDist: 0 },
        { name: 'light',                   kmh: 1.08e9, minDist: 1e9 }
      ]
    },

    /* ---- 3. Items needed to span a distance ---- */
    {
      id: 'chain',
      items: [
        { noun: 'a red blood cell', size: 7.5e-6, plural: 'red blood cells' },
        { noun: 'a bacterium',      size: 2.0e-6, plural: 'bacteria'         },
        { noun: 'an ant',           size: 5.0e-3, plural: 'ants'             },
        { noun: 'a grain of sand',  size: 5.0e-4, plural: 'grains of sand'   },
        { noun: 'a grain of rice',  size: 6.0e-3, plural: 'grains of rice'   },
        { noun: 'a human hair',     size: 7.0e-5, plural: 'human hairs'      }
      ],
      distances: [
        { label: "Earth's Equator",                    value: 4.0075e7, chainPhrase: "around the Earth's Equator" },
        { label: 'diameter of the Earth',              value: 1.2742e7, chainPhrase: 'across the Earth'             },
        { label: 'diameter of the Moon',               value: 3.475e6,  chainPhrase: 'across the Moon'              },
        { label: 'diameter of the Sun',                value: 1.3927e9, chainPhrase: 'across the Sun'               },
        { label: 'distance between the Earth and the Moon', value: 3.84e8, chainPhrase: 'from the Earth to the Moon'   },
        { label: 'length of a marathon',               value: 4.2195e4, chainPhrase: 'along a marathon'             },
        { label: 'distance from London to Paris',      value: 3.44e5,   chainPhrase: 'from London to Paris'         }
      ]
    },

    /* ---- 4. Data-centre storage growth ---- */
    {
      id: 'data-centre',
      scenarios: [
        { initial: 3.2e15, gain: 2.75e13, loss: 9.4e12, days: 30 },
        { initial: 5.0e14, gain: 1.20e13, loss: 3.0e12, days: 60 },
        { initial: 8.4e15, gain: 6.00e13, loss: 2.0e13, days: 14 },
        { initial: 2.0e15, gain: 4.50e12, loss: 1.5e12, days: 45 },
        { initial: 6.4e14, gain: 8.00e12, loss: 2.4e12, days: 90 }
      ]
    },

    /* ---- 5. Chip transistor density ---- */
    {
      id: 'chip',
      chips: [
        { name: 'A smartphone processor', area: 1.0e-4, side: 1.0e-8, real: 5.0e10 },
        { name: 'A desktop CPU',          area: 2.0e-4, side: 1.0e-8, real: 1.0e11 },
        { name: 'A graphics processor',   area: 5.0e-4, side: 1.0e-8, real: 3.0e11 }
      ]
    },

    /* ---- 6. Light-travel time ---- */
    {
      id: 'light-travel',
      speedOfLightKmPerSec: 3.0e5,
      distances: [
        { from: 'the Sun',                     to: 'the Earth',          km: 1.496e8 },
        { from: 'the Sun',                     to: 'Neptune',            km: 4.50e9  },
        { from: 'the Sun',                     to: 'Proxima Centauri',   km: 4.0e13  },
        { from: 'one side of the Milky Way',   to: 'the other side',     km: 9.5e17  }
      ]
    },

    /* ---- 7. Paper-folding thickness ---- */
    {
      id: 'paper-fold',
      initialThickness: 1.0e-4,
      folds: [20, 30, 40, 42, 50]
    },

    /* ---- 8. Blood-cell replacement rate ---- */
    {
      id: 'blood-replacement',
      totalCells: 2.5e13,
      lifetimeDays: 120
    },

    /* ---- 9. Ocean volume in Olympic pools ---- */
    {
      id: 'ocean-volume',
      olympicPoolLitres: 2.5e6,
      oceans: [
        { name: 'the Atlantic Ocean', km3: 3.1e8 },
        { name: 'the Pacific Ocean',  km3: 6.7e8 },
        { name: 'the Indian Ocean',   km3: 2.6e8 },
        { name: 'the Arctic Ocean',   km3: 1.4e7 }
      ]
    },

    /* ---- 10. Earth-vs-Sun comparison ---- */
    {
      id: 'earth-sun',
      earthDiameter: 1.2742e7,
      sunDiameter:   1.3927e9,
      earthMass:     5.972e24,
      sunMass:       1.989e30
    },

    /* ---- 11. Atoms in a grain of salt ---- */
    {
      id: 'salt-atoms',
      grainMass: 6.5e-5,
      molarMass: 58.44,
      avogadro:  6.02e23,
      atomsPerFormula: 2
    },

    /* ---- 12. Heartbeats in a lifetime ---- */
    {
      id: 'heartbeats',
      bpmPool:      [60, 70, 80, 90],
      lifespanPool: [70, 80, 90]
    },

    /* ---- 13. Atoms in a breath ---- */
    {
      id: 'breath-atoms',
      breathVolumePool: [0.4, 0.5, 0.6],
      molarVolumeLitres: 22.4,
      avogadro:          6.02e23,
      atomsPerMolecule:  2
    }
  ]
};

/* ============================================================
   WORD PROBLEMS - everyday money contexts
   ------------------------------------------------------------
   Shared content for Foundation four-operation word problems.
   Placeholders used by the worksheet generators:
     {Name}   a pupil name
     {amount} spending / earning amount
     {total}  total cost
     {price}  price of one ticket or item
     {unit}   tickets / pupils / people / families / teams
   ============================================================ */
window.BANKS = window.BANKS || {};
window.BANKS.wordProblems = {
  shoppingItems: [
    { phrase: 'a top',              min: 18, max: 32 },
    { phrase: 'a pair of jeans',    min: 25, max: 45 },
    { phrase: 'a belt',             min:  8, max: 15 },
    { phrase: 'a hoodie',           min: 20, max: 35 },
    { phrase: 'a scarf',            min:  6, max: 14 },
    { phrase: 'a pair of trainers', min: 30, max: 60 },
    { phrase: 'a cap',              min:  6, max: 12 },
    { phrase: 'a rucksack',         min: 15, max: 35 },
    { phrase: 'a pair of gloves',   min:  5, max: 12 },
    { phrase: 'a jacket',           min: 25, max: 55 },
    { phrase: 'a dress',            min: 20, max: 40 },
    { phrase: 'a pair of shorts',   min: 12, max: 25 },
    { phrase: 'a jumper',           min: 18, max: 35 },
    { phrase: 'a shirt',            min: 12, max: 28 },
    { phrase: 'a pair of boots',    min: 28, max: 55 },
    { phrase: 'a hat',              min:  5, max: 14 },
    { phrase: 'a pair of sandals',  min: 12, max: 26 }
  ],

  additionSettings: [
    'is going on a school trip and needs some new clothes',
    'is buying a present for a friend',
    'is getting ready for a party',
    'is packing for a weekend away',
    'is shopping in town with friends',
    'is buying clothes for the new school year',
    'is shopping for a birthday present',
    'is getting ready for a family wedding'
  ],

  earningContexts: [
    'earned £{amount} washing cars',
    'earned £{amount} walking dogs',
    'earned £{amount} babysitting',
    'earned £{amount} doing a paper round',
    'was given £{amount} for a birthday',
    'saved £{amount} from a weekend job',
    'earned £{amount} mowing lawns',
    'earned £{amount} helping at a café'
  ],

  purchaseItems: [
    { plur: 'cinema tickets', min:  7, max: 13 },
    { plur: 'books',          min:  5, max: 12 },
    { plur: 'CDs',            min:  8, max: 15 },
    { plur: 'computer games', min: 10, max: 20 },
    { plur: 'magazines',      min:  3, max:  6 },
    { plur: 'art pens',       min:  4, max:  8 },
    { plur: 'phone cases',    min:  5, max: 10 },
    { plur: 'pairs of socks', min:  3, max:  6 },
    { plur: 'bus tickets',    min:  2, max:  5 },
    { plur: 'ice creams',     min:  2, max:  4 },
    { plur: 'pizza slices',   min:  2, max:  4 },
    { plur: 'cinema snacks',  min:  3, max:  7 }
  ],

  smallItems: [
    { plur: 'pens',      min: 25, max: 45 },
    { plur: 'pencils',   min: 15, max: 30 },
    { plur: 'stickers',  min: 10, max: 25 },
    { plur: 'sweets',    min:  5, max: 15 },
    { plur: 'marbles',   min: 10, max: 20 },
    { plur: 'beads',     min:  8, max: 18 },
    { plur: 'cards',     min: 20, max: 40 },
    { plur: 'badges',    min: 15, max: 30 },
    { plur: 'key rings', min: 30, max: 60 },
    { plur: 'bookmarks', min: 10, max: 25 },
    { plur: 'rulers',    min: 20, max: 40 },
    { plur: 'erasers',   min: 10, max: 25 },
    { plur: 'paint pots', min: 15, max: 30 },
    { plur: 'glitter pens', min: 25, max: 50 }
  ],

  multiplicationSettings: [
    'is making party bags for a birthday party',
    'is running a stall at the school fair',
    'is making gift bags for a charity event',
    'is preparing craft packs for a holiday club',
    'is helping at the summer fete',
    'is putting together prizes for a raffle',
    'is filling party boxes for a school disco',
    'is sorting goody bags for a sports day'
  ],

  divisionContexts: [
    { unit: 'tickets', singular: 'ticket',
      text: '{Name} is organising a school disco. The hall and DJ cost £{total}. Tickets cost £{price} each. How many tickets must {Name} sell to cover the cost?' },
    { unit: 'pupils', singular: 'pupil',
      text: '{Name} is arranging a class trip to a theme park. The coach costs £{total}. Each pupil pays £{price}. How many pupils must go to cover the coach cost?' },
    { unit: 'people', singular: 'person',
      text: '{Name} is running a charity quiz night. The venue and prizes cost £{total}. Entry is £{price} per person. How many people must attend to cover the costs?' },
    { unit: 'families', singular: 'family',
      text: '{Name} is planning a community picnic. The marquee and music cost £{total}. Each family pays £{price}. How many families must attend to cover the costs?' },
    { unit: 'teams', singular: 'team',
      text: '{Name} is organising a sports tournament. The pitch hire and trophies cost £{total}. Each team pays £{price}. How many teams must enter to cover the costs?' },
    { unit: 'tickets', singular: 'ticket',
      text: '{Name} is organising a school fair. The bouncy castle and stalls cost £{total}. Raffle tickets cost £{price} each. How many tickets must be sold to cover the costs?' },
    { unit: 'clubs', singular: 'club',
      text: '{Name} is arranging a five-a-side football tournament. The pitch hire and referees cost £{total}. Each club pays £{price} to enter. How many clubs must enter to cover the costs?' },
    { unit: 'pupils', singular: 'pupil',
      text: '{Name} is planning a trip to a science museum. The coach costs £{total}. Each pupil pays £{price}. How many pupils must go to cover the coach cost?' },
    { unit: 'people', singular: 'person',
      text: '{Name} is organising a school quiz night. The hall and prizes cost £{total}. Each person pays £{price} to take part. How many people must take part to cover the costs?' }
  ]
};

/* ============================================================
   FOUNDATION NUMBER TOPICS - multiples, factors and rounding
   ------------------------------------------------------------
   Shared content for the Foundation revision sheet.
   commonMultiplePairs are [first number, second number, limit].
   commonFactorPairs are [first number, second number].
   Headlines use {n}; the worksheet fills in a generated number.
   ============================================================ */
window.BANKS.foundationNumber = {
  multipleNumbers: [6, 7, 8, 9, 11, 12, 15, 20, 25],
  multipleLimits: [50, 60, 80, 100, 120, 130],

  commonMultiplePairs: [
    [9, 12, 100],
    [6, 8, 100],
    [8, 10, 100],
    [10, 15, 100],
    [12, 16, 100],
    [6, 15, 100],
    [8, 12, 100],
    [9, 15, 100],
    [14, 21, 100],
    [20, 25, 130]
  ],

  factorNumbers: [
    20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 56, 60
  ],

  commonFactorPairs: [
    [20, 36],
    [60, 24],
    [18, 27],
    [24, 36],
    [16, 40],
    [30, 45],
    [28, 42],
    [36, 48],
    [45, 60],
    [40, 56]
  ],

  factorChoices: [2, 3, 5, 7],

  headlines: [
    { text: 'Blues win with a majority of {n}!',          prefix: '', min:  2000, max:   90000 },
    { text: '£{n} wasted by "red tape"!',                 prefix: '£', min: 250000, max: 7500000 },
    { text: 'Moody goes to Real for €{n}!',               prefix: '€', min: 18000000, max: 45000000 },
    { text: 'Number passing goes up by {n}!',             prefix: '', min:  1500, max:   85000 },
    { text: 'New stadium costs £{n}!',                    prefix: '£', min: 45000000, max: 350000000 },
    { text: 'Charity raises £{n} in a week!',             prefix: '£', min:  25000, max:  850000 },
    { text: 'Record crowd of {n} at the final!',          prefix: '', min:  18000, max:   95000 },
    { text: 'Village lottery winner scoops £{n}!',        prefix: '£', min:  50000, max: 1000000 }
  ]
};

/* ============================================================
   QUICK-FIRE FOUNDATION - extra everyday contexts
   ------------------------------------------------------------
   Shared content for the quick-fire topics on the Foundation
   revision sheet. Values are deliberately small and realistic.
   ============================================================ */
window.BANKS.quickFire = {
  algebraLetters: ['a', 'b', 'k', 'm', 'n', 'p', 'x', 'y'],

  decimalFractions: [
    0.2, 0.4, 0.5, 0.6, 0.7, 0.8,
    0.15, 0.25, 0.35, 0.45, 0.65, 0.75
  ],

  percentages: [
    5, 10, 15, 20, 25, 30, 35, 40, 45, 50,
    55, 60, 65, 70, 75, 80, 85, 90, 95
  ],

  rectangleContexts: [
    { noun: 'a school playground', unit: 'm' },
    { noun: 'a classroom floor',   unit: 'm' },
    { noun: 'a garden lawn',       unit: 'm' },
    { noun: 'a book cover',        unit: 'cm' },
    { noun: 'a phone screen',      unit: 'cm' },
    { noun: 'a notebook cover',    unit: 'cm' },
    { noun: 'a postcard',          unit: 'cm' },
    { noun: 'a whiteboard',        unit: 'cm' },
    { noun: 'a table top',         unit: 'cm' },
    { noun: 'a swimming pool',     unit: 'm' },
    { noun: 'a garden path',       unit: 'm' },
    { noun: 'a classroom door',    unit: 'cm' },
    { noun: 'a rug',               unit: 'cm' },
    { noun: 'a photo',             unit: 'cm' }
  ],

  triangleContexts: [
    { noun: 'a triangular piece of card', unit: 'cm' },
    { noun: 'a sail',                     unit: 'm' },
    { noun: 'a triangular flower bed',    unit: 'm' },
    { noun: 'a flag',                     unit: 'cm' },
    { noun: 'a triangular sandwich',      unit: 'cm' },
    { noun: 'a roof gable',               unit: 'm' },
    { noun: 'a triangular sign',          unit: 'cm' },
    { noun: 'a piece of bunting',         unit: 'cm' }
  ],

  cuboidContexts: [
    { noun: 'a small box',     unit: 'cm' },
    { noun: 'a wooden block',  unit: 'cm' },
    { noun: 'a jewellery box', unit: 'cm' },
    { noun: 'a gift box',      unit: 'cm' },
    { noun: 'a cereal box',    unit: 'cm' },
    { noun: 'a shoe box',      unit: 'cm' },
    { noun: 'a lunch box',     unit: 'cm' },
    { noun: 'a storage crate', unit: 'cm' }
  ],

  profitItems: [
    { plur: 'books',        singular: 'book',        costMin: 3, costMax: 7,  sellMin: 5,  sellMax: 11 },
    { plur: 'mugs',         singular: 'mug',         costMin: 2, costMax: 5,  sellMin: 4,  sellMax: 8  },
    { plur: 'T-shirts',     singular: 'T-shirt',     costMin: 4, costMax: 8,  sellMin: 7,  sellMax: 14 },
    { plur: 'phone cases',  singular: 'phone case',  costMin: 2, costMax: 4,  sellMin: 4,  sellMax: 7  },
    { plur: 'scarves',      singular: 'scarf',       costMin: 3, costMax: 6,  sellMin: 6,  sellMax: 10 },
    { plur: 'notebooks',    singular: 'notebook',    costMin: 1, costMax: 3,  sellMin: 3,  sellMax: 6  },
    { plur: 'candles',      singular: 'candle',      costMin: 2, costMax: 4,  sellMin: 4,  sellMax: 8  },
    { plur: 'water bottles', singular: 'water bottle', costMin: 2, costMax: 5, sellMin: 5,  sellMax: 9  },
    { plur: 'key rings',    singular: 'key ring',    costMin: 1, costMax: 2,  sellMin: 3,  sellMax: 5  },
    { plur: 'pens',         singular: 'pen',         costMin: 1, costMax: 2,  sellMin: 2,  sellMax: 4  },
    { plur: 'badges',       singular: 'badge',       costMin: 1, costMax: 2,  sellMin: 2,  sellMax: 4  },
    { plur: 'bookmarks',    singular: 'bookmark',    costMin: 1, costMax: 2,  sellMin: 2,  sellMax: 4  },
    { plur: 'key chains',   singular: 'key chain',   costMin: 1, costMax: 3,  sellMin: 3,  sellMax: 6  },
    { plur: 'pencil cases', singular: 'pencil case', costMin: 2, costMax: 4,  sellMin: 4,  sellMax: 8  },
    { plur: 'tote bags',    singular: 'tote bag',    costMin: 3, costMax: 6,  sellMin: 6,  sellMax: 12 },
    { plur: 'phone stands', singular: 'phone stand', costMin: 1, costMax: 3,  sellMin: 3,  sellMax: 6  },
    { plur: 'picture frames', singular: 'picture frame', costMin: 2, costMax: 5, sellMin: 5, sellMax: 9 },
    { plur: 'plant pots',   singular: 'plant pot',   costMin: 1, costMax: 3,  sellMin: 3,  sellMax: 6  }
  ],

  baggedItems: [
    { noun: 'carrots',  weightMin: 350, weightMax: 900,  priceMin: 55, priceMax: 110 },
    { noun: 'potatoes', weightMin: 750, weightMax: 1500, priceMin: 85, priceMax: 160 },
    { noun: 'apples',   weightMin: 500, weightMax: 900,  priceMin: 90, priceMax: 150 },
    { noun: 'onions',   weightMin: 500, weightMax: 1000, priceMin: 60, priceMax: 120 },
    { noun: 'oranges',  weightMin: 500, weightMax: 900,  priceMin: 85, priceMax: 140 },
    { noun: 'lemons',   weightMin: 400, weightMax: 800,  priceMin: 70, priceMax: 130 },
    { noun: 'tomatoes', weightMin: 400, weightMax: 800,  priceMin: 80, priceMax: 150 },
    { noun: 'pears',    weightMin: 500, weightMax: 900,  priceMin: 90, priceMax: 160 },
    { noun: 'sprouts',  weightMin: 400, weightMax: 800,  priceMin: 70, priceMax: 130 }
  ],

  producePrices: [
    { noun: 'onions',   priceMin: 55,  priceMax: 95  },
    { noun: 'potatoes', priceMin: 45,  priceMax: 85  },
    { noun: 'carrots',  priceMin: 40,  priceMax: 80  },
    { noun: 'apples',   priceMin: 95,  priceMax: 150 },
    { noun: 'bananas',  priceMin: 70,  priceMax: 120 },
    { noun: 'rice',     priceMin: 90,  priceMax: 160 },
    { noun: 'lemons',   priceMin: 80,  priceMax: 140 },
    { noun: 'tomatoes', priceMin: 100, priceMax: 180 },
    { noun: 'pears',    priceMin: 90,  priceMax: 150 },
    { noun: 'sprouts',  priceMin: 70,  priceMax: 120 }
  ],

  shopItems: {
    cheap: [
      { plur: 'newspapers', sing: 'newspaper', min: 55,  max: 80  },
      { plur: 'pens',       sing: 'pen',       min: 80,  max: 150 },
      { plur: 'magazines',  sing: 'magazine',  min: 120, max: 250 },
      { plur: 'cards',      sing: 'card',      min: 150, max: 300 },
      { plur: 'drinks',     sing: 'drink',     min: 90,  max: 180 },
      { plur: 'sandwiches', sing: 'sandwich',  min: 200, max: 350 },
      { plur: 'bottles of water', sing: 'bottle of water', min: 80, max: 150 },
      { plur: 'packs of stickers', sing: 'pack of stickers', min: 100, max: 200 }
    ],
    dear: [
      { plur: 'books',               sing: 'book',               min: 400,  max: 900  },
      { plur: 'scarves',             sing: 'scarf',              min: 600,  max: 900  },
      { plur: 'T-shirts',            sing: 'T-shirt',            min: 700,  max: 1200 },
      { plur: 'pairs of shoes',      sing: 'pair of shoes',      min: 2500, max: 4000 },
      { plur: 'rucksacks',           sing: 'rucksack',           min: 1500, max: 3000 },
      { plur: 'pairs of headphones', sing: 'pair of headphones', min: 1200, max: 2500 },
      { plur: 'jackets',             sing: 'jacket',             min: 2000, max: 4500 },
      { plur: 'board games',         sing: 'board game',         min: 1500, max: 3000 },
      { plur: 'pairs of trainers',   sing: 'pair of trainers',   min: 3000, max: 5500 },
      { plur: 'watches',             sing: 'watch',              min: 3000, max: 6000 }
    ]
  },

  shareContexts: [
    'Share £{total} in the ratio {a} : {b}.',
    '{Name} and {Name2} share £{total} in the ratio {a} : {b}. How much does each get?',
    '{Name} and {Name2} win £{total} on a scratch card. They share it in the ratio {a} : {b}. How much does each receive?',
    'A prize of £{total} is shared between two clubs in the ratio {a} : {b}. How much does each club get?',
    '{Name} and {Name2} share a payment of £{total} in the ratio {a} : {b}. How much does each get?'
  ],

  modeContexts: [
    { id: 'boysPractice', stem: 'The numbers of boys at ten different sports practices were as follows.', ask: 'Find the modal number of boys at a practice.', unit: 'boys', min: 5, max: 20 },
    { id: 'testMarks', stem: 'The marks scored in a test were as follows.', ask: 'Find the modal number of marks scored.', unit: 'marks', min: 5, max: 20 },
    { id: 'heights', stem: 'Here is a list of the heights of ten people.', ask: 'Find the modal height.', unit: 'cm', min: 150, max: 185, measure: true },
    { id: 'ages', stem: 'The ages of a group of friends are as follows.', ask: 'Find the modal age.', unit: 'years', min: 16, max: 25 },
    { id: 'goals', stem: 'The numbers of goals scored in ten hockey matches were as follows.', ask: 'Find the modal number of goals.', unit: 'goals', min: 0, max: 8 },
    { id: 'books', stem: 'The numbers of books read by ten pupils last month were as follows.', ask: 'Find the modal number of books.', unit: 'books', min: 0, max: 10 },
    { id: 'quizScores', stem: 'The scores in a class quiz were as follows.', ask: 'Find the modal score.', unit: 'points', min: 5, max: 20 },
    { id: 'temperatures', stem: 'The midday temperatures, in °C, over ten days were as follows.', ask: 'Find the modal temperature.', unit: '°C', min: 5, max: 30 },
    { id: 'pets', stem: 'The numbers of pets owned by ten pupils were as follows.', ask: 'Find the modal number of pets.', unit: 'pets', min: 0, max: 8 },
    { id: 'siblings', stem: 'The numbers of brothers and sisters of ten pupils were as follows.', ask: 'Find the modal number of brothers and sisters.', unit: 'brothers and sisters', min: 0, max: 8 },
    { id: 'homework', stem: 'The numbers of minutes spent on homework by ten pupils were as follows.', ask: 'Find the modal number of minutes.', unit: 'minutes', min: 10, max: 60, step: 5 },
    { id: 'pages', stem: 'The numbers of pages read by ten pupils were as follows.', ask: 'Find the modal number of pages.', unit: 'pages', min: 5, max: 30 },
    { id: 'shopping', stem: 'The amounts spent by ten pupils in a shop, in pence, were as follows.', ask: 'Find the modal amount spent.', unit: 'pence', min: 50, max: 300, step: 10 },
    { id: 'exercise', stem: 'The numbers of minutes of exercise taken by ten pupils were as follows.', ask: 'Find the modal number of minutes.', unit: 'minutes', min: 10, max: 60, step: 5 }
  ],

  placeValueBases: [1200, 1500, 2400, 2700, 3600, 4800, 5200, 6400, 7500, 8100],
  decimalMultipliers: [10, 20, 30, 40, 50, 60, 70, 80, 90],

  /* Countable things for "fraction and percentage of an amount
     remaining" questions. Each context supplies the container, the
     item names, a verb that reads naturally for that item, and a
     sensible total range. Keep totals small and friendly. */
  remainingContexts: [
    { container: 'bag',    itemSingular: 'sweet',     itemPlural: 'sweets',     verb: 'eats',   min: 24, max: 160 },
    { container: 'tin',    itemSingular: 'biscuit',   itemPlural: 'biscuits',   verb: 'eats',   min: 24, max: 120 },
    { container: 'box',    itemSingular: 'chocolate', itemPlural: 'chocolates', verb: 'eats',   min: 24, max:  96 },
    { container: 'basket', itemSingular: 'apple',     itemPlural: 'apples',     verb: 'eats',   min: 24, max:  96 },
    { container: 'bowl',   itemSingular: 'orange',    itemPlural: 'oranges',    verb: 'eats',   min: 24, max:  96 },
    { container: 'bag',    itemSingular: 'marble',    itemPlural: 'marbles',    verb: 'takes',  min: 24, max: 160 },
    { container: 'box',    itemSingular: 'sticker',   itemPlural: 'stickers',   verb: 'takes',  min: 24, max: 144 },
    { container: 'packet', itemSingular: 'card',      itemPlural: 'cards',      verb: 'takes',  min: 24, max: 120 },
    { container: 'jar',    itemSingular: 'button',    itemPlural: 'buttons',    verb: 'takes',  min: 24, max: 120 },
    { container: 'drawer', itemSingular: 'pencil',    itemPlural: 'pencils',    verb: 'takes',  min: 24, max:  96 },
    { container: 'box',    itemSingular: 'crayon',    itemPlural: 'crayons',    verb: 'takes',  min: 24, max: 120 },
    { container: 'box',    itemSingular: 'magnet',    itemPlural: 'magnets',    verb: 'takes',  min: 24, max:  72 },
    { container: 'tray',   itemSingular: 'seed',      itemPlural: 'seeds',      verb: 'plants', min: 24, max: 120 },
    { container: 'bag',    itemSingular: 'balloon',   itemPlural: 'balloons',   verb: 'takes',  min: 24, max:  96 },
    { container: 'basket', itemSingular: 'flower',    itemPlural: 'flowers',    verb: 'takes',  min: 24, max:  96 },
    { container: 'tin',    itemSingular: 'chocolate', itemPlural: 'chocolates', verb: 'eats',   min: 24, max: 120 },
    { container: 'box',    itemSingular: 'biscuit',   itemPlural: 'biscuits',   verb: 'eats',   min: 24, max: 120 },
    { container: 'jar',    itemSingular: 'sweet',     itemPlural: 'sweets',     verb: 'takes',  min: 24, max: 160 },
    { container: 'tray',   itemSingular: 'counter',   itemPlural: 'counters',   verb: 'takes',  min: 24, max: 120 },
    { container: 'pot',     itemSingular: 'seed',     itemPlural: 'seeds',      verb: 'plants', min: 24, max: 120 },
    { container: 'basket', itemSingular: 'egg',       itemPlural: 'eggs',       verb: 'takes',  min: 24, max:  96, step: 6 },
    { container: 'bag',    itemSingular: 'badge',     itemPlural: 'badges',     verb: 'takes',  min: 24, max: 120 }
  ],

  probability: {
    spinnerPatterns: [
      { segments: 6, counts: [3, 2, 1] },
      { segments: 7, counts: [4, 2, 1] },
      { segments: 8, counts: [4, 3, 1] },
      { segments: 8, counts: [5, 2, 1] },
      { segments: 8, counts: [4, 2, 2] }
    ],

    spinnerLetters: ['A', 'B', 'C', 'D', 'E', 'F', 'J', 'K', 'L', 'M', 'P', 'Q', 'R', 'S', 'T'],
    spinnerNumbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
    spinnerStyles: ['even', 'odd', 'greater', 'less'],

    cardSets: [
      { id: 'mixed1', cards: [
        { colour: 'black', shape: 'square' },
        { colour: 'white', shape: 'triangle' },
        { colour: 'white', shape: 'rectangle' },
        { colour: 'grey',  shape: 'triangle' },
        { colour: 'black', shape: 'circle' },
        { colour: 'grey',  shape: 'circle' },
        { colour: 'white', shape: 'circle' }
      ] },
      { id: 'mixed2', cards: [
        { colour: 'grey',  shape: 'square' },
        { colour: 'black', shape: 'triangle' },
        { colour: 'white', shape: 'square' },
        { colour: 'black', shape: 'rectangle' },
        { colour: 'white', shape: 'triangle' },
        { colour: 'grey',  shape: 'circle' },
        { colour: 'white', shape: 'circle' }
      ] },
      { id: 'mixed3', cards: [
        { colour: 'white', shape: 'square' },
        { colour: 'grey',  shape: 'square' },
        { colour: 'black', shape: 'circle' },
        { colour: 'white', shape: 'triangle' },
        { colour: 'grey',  shape: 'triangle' },
        { colour: 'black', shape: 'rectangle' },
        { colour: 'black', shape: 'square' }
      ] },
      { id: 'mixed4', cards: [
        { colour: 'black', shape: 'circle' },
        { colour: 'white', shape: 'rectangle' },
        { colour: 'grey',  shape: 'circle' },
        { colour: 'white', shape: 'square' },
        { colour: 'black', shape: 'triangle' },
        { colour: 'grey',  shape: 'rectangle' },
        { colour: 'white', shape: 'triangle' }
      ] }
    ],

    ballContexts: [
      { container: 'bag', itemSingular: 'ball', itemPlural: 'balls' },
      { container: 'box', itemSingular: 'ball', itemPlural: 'balls' }
    ],

    bagContexts: [
      { container: 'box',    itemSingular: 'cube',    itemPlural: 'cubes' },
      { container: 'bag',    itemSingular: 'counter', itemPlural: 'counters' },
      { container: 'bag',    itemSingular: 'marble',  itemPlural: 'marbles' },
      { container: 'tin',    itemSingular: 'sweet',   itemPlural: 'sweets' },
      { container: 'drawer', itemSingular: 'sock',    itemPlural: 'socks' },
      { container: 'jar',    itemSingular: 'bead',    itemPlural: 'beads' },
      { container: 'box',    itemSingular: 'button',  itemPlural: 'buttons' },
      { container: 'bag',    itemSingular: 'ball',    itemPlural: 'balls' },
      { container: 'box',    itemSingular: 'pencil',  itemPlural: 'pencils' },
      { container: 'tin',    itemSingular: 'biscuit', itemPlural: 'biscuits' }
    ],

    colours: ['red', 'blue', 'green', 'yellow', 'purple', 'orange',
              'pink', 'black', 'white', 'grey'],

    mixedBags: [
      { container: 'bag', itemSingular: 'cookie', itemPlural: 'cookies',
        kinds: ['dark chocolate', 'raisin', 'white chocolate'],
        groupLabel: 'a chocolate cookie', groupIndices: [0, 2] },
      { container: 'bag', itemSingular: 'sweet', itemPlural: 'sweets',
        kinds: ['strawberry', 'lemon', 'orange'],
        groupLabel: 'a lemon or orange sweet', groupIndices: [1, 2] },
      { container: 'box', itemSingular: 'pencil', itemPlural: 'pencils',
        kinds: ['red', 'blue', 'green'],
        groupLabel: 'a red or blue pencil', groupIndices: [0, 1] }
    ]
  }
};

/* ============================================================
   WORDED CONTEXTS FOR GCSE HIGHER SHEETS
   ------------------------------------------------------------
   Shared by Str2357_WS.html.  These are deliberately plain
   data: the worksheet picks an entry, fills the placeholders
   and supplies the numbers.  Add entries freely.
   ============================================================ */
window.BANKS = window.BANKS || {};

/* ---- Percentage change: shops, sales and price rises ---- */
window.BANKS.percentChange = {
  items: [
    'a jacket', 'a coat', 'a pair of trainers', 'a ticket', 'a laptop',
    'a phone', 'a bicycle', 'a camera', 'a rucksack', 'a desk',
    'a dining table', 'an electric guitar', 'a games console',
    'a pair of headphones', 'a TV', 'a microwave', 'a kettle',
    'a sofa', 'a watch', 'a dress', 'a hoodie', 'a pair of jeans',
    'a pair of boots', 'an electric scooter', 'a skateboard',
    'a tent', 'a sleeping bag', 'a bookshelf', 'a coffee machine',
    'an air fryer', 'a printer', 'a monitor', 'a smart speaker'
  ],

  increase: [
    'A shop raises the price of {item} from {amount} by {pct}%. Work out the new price.',
    '{Name} wants to buy {item} priced at {amount}. The price goes up by {pct}% before they buy it. Work out the new price.',
    'The price of {item} rises from {amount} by {pct}%. Work out the new price.',
    'A supplier adds {pct}% to the price of {item}, which was {amount}. Work out the new price.',
    'The cost of {item} increases by {pct}% from {amount}. Work out the new cost.'
  ],

  decrease: [
    'In a sale, the price of {item} is reduced from {amount} by {pct}%. Work out the sale price.',
    'A shop reduces the price of {item} by {pct}%. The original price was {amount}. Work out the sale price.',
    '{Name} buys {item} in a sale. The original price was {amount} and there is {pct}% off. Work out how much {Name} pays.',
    'The price of {item} falls by {pct}% from {amount}. Work out the new price.',
    'After a {pct}% discount, {item} that cost {amount} is sold. Work out the sale price.'
  ]
};

/* ---- Ratio sharing: named people and everyday prizes ---- */
window.BANKS.ratioShare = {
  contexts: [
    '{Name} and {Name2} share {total} in the ratio {a} : {b}. Work out how much each person gets.',
    '{Name} and {Name2} win {total} on a scratch card and share it in the ratio {a} : {b}. Work out how much each person receives.',
    'A prize of {total} is shared between {Name} and {Name2} in the ratio {a} : {b}. Work out how much each person gets.',
    '{Name} and {Name2} are paid {total} for a weekend job. They share the money in the ratio {a} : {b}. Work out how much each person receives.',
    '{Name}, {Name2} and {Name3} share {total} in the ratio {a} : {b} : {c}. Work out how much each person gets.',
    '{Name}, {Name2} and {Name3} win {total} in a competition. They share the prize in the ratio {a} : {b} : {c}. Work out how much each person receives.',
    'Three friends, {Name}, {Name2} and {Name3}, are paid {total} for a job. They share the money in the ratio {a} : {b} : {c}. How much does each person get?',
    'A club has {total} to share between three helpers, {Name}, {Name2} and {Name3}. They share it in the ratio {a} : {b} : {c}. How much does each helper receive?'
  ]
};

/* ---- Speed, distance and time ---- */
window.BANKS.speed = {
  contexts: [
    { id: 'car', subject: 'A car', verb: 'travels',
      speedUnit: 'km/h', distanceUnit: 'km', timeUnit: 'hours',
      speeds: [30, 40, 45, 50, 60, 70, 80],
      times: [1.5, 2, 2.5, 3, 4, 5] },
    { id: 'cyclist', subject: 'A cyclist', verb: 'travels',
      speedUnit: 'km/h', distanceUnit: 'km', timeUnit: 'hours',
      speeds: [12, 15, 18, 20, 24, 25],
      times: [1, 1.5, 2, 2.5, 3, 4] },
    { id: 'train', subject: 'A train', verb: 'travels',
      speedUnit: 'km/h', distanceUnit: 'km', timeUnit: 'hours',
      speeds: [60, 75, 80, 90, 100, 120],
      times: [1, 1.5, 2, 2.5, 3] },
    { id: 'bus', subject: 'A bus', verb: 'travels',
      speedUnit: 'km/h', distanceUnit: 'km', timeUnit: 'hours',
      speeds: [30, 40, 45, 50, 60],
      times: [1, 1.5, 2, 2.5, 3] },
    { id: 'van', subject: 'A delivery van', verb: 'travels',
      speedUnit: 'km/h', distanceUnit: 'km', timeUnit: 'hours',
      speeds: [40, 45, 50, 55, 60, 70],
      times: [1, 1.5, 2, 2.5, 3] },
    { id: 'runner', subject: 'A runner', verb: 'runs',
      speedUnit: 'km/h', distanceUnit: 'km', timeUnit: 'hours',
      speeds: [8, 10, 12, 14, 16],
      times: [0.5, 1, 1.5, 2, 2.5] },
    { id: 'ferry', subject: 'A ferry', verb: 'sails',
      speedUnit: 'km/h', distanceUnit: 'km', timeUnit: 'hours',
      speeds: [15, 20, 25, 30, 35],
      times: [2, 3, 4, 5] },
    { id: 'lorry', subject: 'A lorry', verb: 'travels',
      speedUnit: 'km/h', distanceUnit: 'km', timeUnit: 'hours',
      speeds: [50, 55, 60, 65, 70],
      times: [1.5, 2, 2.5, 3, 4] }
  ]
};

/* ---- Best value for money ---- */
window.BANKS.bestBuy = {
  items: [
    { plur: 'pens', sing: 'pen' },
    { plur: 'pencils', sing: 'pencil' },
    { plur: 'notebooks', sing: 'notebook' },
    { plur: 'erasers', sing: 'eraser' },
    { plur: 'highlighters', sing: 'highlighter' },
    { plur: 'glue sticks', sing: 'glue stick' },
    { plur: 'cereal bars', sing: 'cereal bar' },
    { plur: 'juice cartons', sing: 'juice carton' },
    { plur: 'apples', sing: 'apple' },
    { plur: 'tea bags', sing: 'tea bag' },
    { plur: 'biscuits', sing: 'biscuit' },
    { plur: 'yoghurts', sing: 'yoghurt' },
    { plur: 'oranges', sing: 'orange' },
    { plur: 'packs of stickers', sing: 'pack of stickers' }
  ],

  contexts: [
    { a: 'Pack A', b: 'Pack B',
      text: '{a} contains {qtyA} {items} and costs {priceA}. {b} contains {qtyB} {items} and costs {priceB}. Which pack is better value for money? Show your working.' },
    { a: 'Shop A', b: 'Shop B',
      text: '{a} sells {qtyA} {items} for {priceA}. {b} sells {qtyB} {items} for {priceB}. Which shop is better value for money? Show your working.' },
    { a: 'Deal A', b: 'Deal B',
      text: '{a} is {qtyA} {items} for {priceA}. {b} is {qtyB} {items} for {priceB}. Which deal is better value? Show your working.' },
    { a: 'The standard pack', b: 'The large pack',
      text: 'A shop sells {items} in two sizes. {a} has {qtyA} and costs {priceA}. {b} has {qtyB} and costs {priceB}. Which pack is better value for money? Show your working.' },
    { a: 'The small box', b: 'the family box',
      text: '{a} contains {qtyA} {items} and costs {priceA}. {b} contains {qtyB} {items} and costs {priceB}. Which box is better value? Show your working.' }
  ]
};

/* ---- Two-way tables ---- */
window.BANKS.twoWay = {
  contexts: [
    { stem: 'The two-way table shows how a group of students travel to school.',
      row1: 'Boys', row2: 'Girls', col1: 'Walk', col2: 'Bus' },
    { stem: 'The two-way table shows how a group of students travel to school.',
      row1: 'Year 7', row2: 'Year 8', col1: 'Cycle', col2: 'Walk' },
    { stem: 'The two-way table shows the pets owned by a group of students.',
      row1: 'Year 7', row2: 'Year 8', col1: 'Cat', col2: 'Dog' },
    { stem: 'The two-way table shows the clubs chosen by a group of students.',
      row1: 'Boys', row2: 'Girls', col1: 'Football', col2: 'Chess' },
    { stem: 'The two-way table shows the instruments played by a group of students.',
      row1: 'Year 10', row2: 'Year 11', col1: 'Guitar', col2: 'Drums' },
    { stem: 'The two-way table shows the lunches chosen by a group of students.',
      row1: 'Boys', row2: 'Girls', col1: 'Packed lunch', col2: 'School dinner' },
    { stem: 'The two-way table shows the languages studied by a group of students.',
      row1: 'Year 9', row2: 'Year 10', col1: 'French', col2: 'Spanish' },
    { stem: 'The two-way table shows how a group of students keep fit.',
      row1: 'Boys', row2: 'Girls', col1: 'Swimming', col2: 'Running' }
  ]
};

/* ---- Geometry worded contexts ---- */
window.BANKS.geometry = {
  rectangles: [
    { phrase: 'rectangular school playground', unit: 'm' },
    { phrase: 'rectangular garden lawn', unit: 'm' },
    { phrase: 'rectangular classroom floor', unit: 'm' },
    { phrase: 'rectangular book cover', unit: 'cm' },
    { phrase: 'rectangular phone screen', unit: 'cm' },
    { phrase: 'rectangular table top', unit: 'cm' },
    { phrase: 'rectangular swimming pool', unit: 'm' },
    { phrase: 'rectangular garden path', unit: 'm' },
    { phrase: 'rectangular rug', unit: 'cm' },
    { phrase: 'rectangular whiteboard', unit: 'cm' }
  ],
  triangles: [
    { phrase: 'triangular flag', unit: 'cm' },
    { phrase: 'triangular sandwich', unit: 'cm' },
    { phrase: 'triangular flower bed', unit: 'm' },
    { phrase: 'triangular sail', unit: 'm' },
    { phrase: 'triangular piece of card', unit: 'cm' },
    { phrase: 'triangular roof gable', unit: 'm' },
    { phrase: 'triangular sign', unit: 'cm' },
    { phrase: 'triangular piece of bunting', unit: 'cm' }
  ],
  parallelograms: [
    { phrase: 'parallelogram-shaped field', unit: 'm' },
    { phrase: 'parallelogram-shaped tile', unit: 'cm' },
    { phrase: 'parallelogram-shaped sign', unit: 'cm' },
    { phrase: 'parallelogram-shaped garden bed', unit: 'm' }
  ],
  trapezia: [
    { phrase: 'trapezium-shaped garden', unit: 'm' },
    { phrase: 'trapezium-shaped field', unit: 'm' },
    { phrase: 'trapezium-shaped tile', unit: 'cm' },
    { phrase: 'trapezium-shaped piece of card', unit: 'cm' }
  ],
  circles: [
    { phrase: 'circular pizza', unit: 'cm' },
    { phrase: 'circular garden pond', unit: 'm' },
    { phrase: 'circular table top', unit: 'cm' },
    { phrase: 'circular clock face', unit: 'cm' },
    { phrase: 'circular flower bed', unit: 'm' },
    { phrase: 'circular window', unit: 'cm' },
    { phrase: 'circular rug', unit: 'cm' },
    { phrase: 'circular swimming pool', unit: 'm' }
  ],
  cuboids: [
    { phrase: 'storage crate', unit: 'cm' },
    { phrase: 'fish tank', unit: 'cm' },
    { phrase: 'shoe box', unit: 'cm' },
    { phrase: 'cereal box', unit: 'cm' },
    { phrase: 'wooden block', unit: 'cm' },
    { phrase: 'gift box', unit: 'cm' },
    { phrase: 'lunch box', unit: 'cm' }
  ],
  cylinders: [
    { phrase: 'water tank', unit: 'cm' },
    { phrase: 'tin of soup', unit: 'cm' },
    { phrase: 'storage drum', unit: 'cm' },
    { phrase: 'wooden log', unit: 'cm' },
    { phrase: 'cake tin', unit: 'cm' },
    { phrase: 'plant pot', unit: 'cm' }
  ]
};

/* ---- Currency exchange ---- */
window.BANKS.exchange = {
  destinations: [
    { country: 'France', currency: 'euros', symbol: '€',
      ratePct: [105, 108, 110, 112, 115, 118, 120, 125] },
    { country: 'Spain', currency: 'euros', symbol: '€',
      ratePct: [105, 108, 110, 112, 115, 118, 120, 125] },
    { country: 'Italy', currency: 'euros', symbol: '€',
      ratePct: [105, 108, 110, 112, 115, 118, 120, 125] },
    { country: 'the USA', currency: 'US dollars', symbol: '$',
      ratePct: [115, 120, 125, 130, 135, 140, 145] },
    { country: 'Switzerland', currency: 'Swiss francs', symbol: 'CHF',
      ratePct: [105, 110, 115, 120, 125, 130] },
    { country: 'Canada', currency: 'Canadian dollars', symbol: 'C$',
      ratePct: [160, 165, 170, 175, 180, 185] },
    { country: 'Australia', currency: 'Australian dollars', symbol: 'A$',
      ratePct: [180, 185, 190, 195, 200, 205] }
  ],

  contexts: [
    '{Name} is going on holiday to {country}. The exchange rate is {cur}1 = {sym}{rate}. Convert {amount} into {currency}.',
    'Before a trip to {country}, {Name} changes {amount} into {currency}. The exchange rate is {cur}1 = {sym}{rate}. How much does {Name} receive?',
    'A bank advertises {cur}1 = {sym}{rate} for holidays to {country}. {Name} exchanges {amount}. How many {currency} does {Name} get?',
    '{Name} is saving for a holiday to {country}. The exchange rate is {cur}1 = {sym}{rate}. How many {currency} does {amount} buy?'
  ]
};

/* ---- Profit / selling contexts ---- */
window.BANKS.profit = {
  sellingPlaces: [
    'at a school fair', 'at a car boot sale', 'at a craft market',
    'online', 'at a summer fete', 'at a charity event',
    'at a weekend market', 'at a school disco', 'at a local festival'
  ]
};

/* ============================================================
   SUCCESSIVE PERCENTAGE CHECKS — content bank
   ------------------------------------------------------------
   Used by F2H1_Number_WS.html.  Each context supplies a realistic
   opening sentence plus a pool of starting values and percentage
   pairs.  The generator applies the two changes in turn and asks
   the pupil to check a rounded threshold.

   Placeholders in `template`:
     {start}   starting amount or count (formatted by the sheet)
     {verb1}   increase or decrease
     {rate1}   first percentage
     {verb2}   increase or decrease
     {rate2}   second percentage

   Placeholders in `asks`:
     {quantity}    noun phrase, e.g. "the number of passengers"
     {threshold}   rounded threshold (formatted by the sheet)
     {Name}        a random pupil name
     {comparison}  more or less (for the "show that" wording)
   ============================================================ */
window.BANKS = window.BANKS || {};
window.BANKS.successivePercent = {
  asks: [
    { id: 'more', weight: 5,
      text: 'Is {quantity} next year more than {threshold}?' },
    { id: 'claim', weight: 3,
      text: '{Name} says that {quantity} next year will be more than ' +
            '{threshold}. Is {Name} correct?' },
    { id: 'show', weight: 2,
      text: 'Show that {quantity} next year will be {comparison} than ' +
            '{threshold}.' }
  ],

  contexts: [
    { id: 'bus-route',
      startPool: [60000, 75000, 90000],
      ratePairs: [[3, 8], [4, 6], [5, 7], [2, 9]],
      quantity: 'the number of passengers',
      unit: 'passengers',
      template: 'A bus route had {start} passengers last year. The number ' +
                'of passengers was predicted to {verb1} by {rate1}% this ' +
                'year and then {verb2} by {rate2}% next year.' },

    { id: 'school-library',
      startPool: [40000, 50000, 60000],
      ratePairs: [[2, 5], [3, 4], [6, 5], [4, 7]],
      quantity: 'the number of library loans',
      unit: 'loans',
      template: 'A school library lent {start} books last year. The ' +
                'librarian expects the number of loans to {verb1} by ' +
                '{rate1}% this year and then {verb2} by {rate2}% next year.' },

    { id: 'repair-cafe',
      startPool: [20000, 25000, 30000],
      ratePairs: [[4, 6], [5, 8], [3, 7], [2, 9]],
      quantity: 'the number of repairs',
      unit: 'repairs',
      template: 'A repair cafe fixed {start} items last year. Volunteers ' +
                'hope the number of repairs will {verb1} by {rate1}% this ' +
                'year and then {verb2} by {rate2}% next year.' },

    { id: 'bottle-bank',
      startPool: [80000, 100000, 120000],
      ratePairs: [[3, 5], [4, 6], [2, 8], [7, 4]],
      quantity: 'the number of bottles collected',
      unit: 'bottles',
      template: 'A bottle bank collected {start} bottles last year. The ' +
                'council predicts the number collected to {verb1} by ' +
                '{rate1}% this year and then {verb2} by {rate2}% next year.' },

    { id: 'wildlife-visitors',
      startPool: [30000, 40000, 50000],
      ratePairs: [[5, 6], [4, 8], [3, 10], [2, 7]],
      quantity: 'the number of visitors',
      unit: 'visitors',
      template: 'A wildlife reserve had {start} visitors last year. The ' +
                'trust expects visitor numbers to {verb1} by {rate1}% this ' +
                'year and then {verb2} by {rate2}% next year.' },

    { id: 'bike-hire',
      startPool: [45000, 60000, 75000],
      ratePairs: [[5, 7], [4, 9], [6, 3], [2, 8]],
      quantity: 'the number of journeys',
      unit: 'journeys',
      template: 'A bike-hire scheme recorded {start} journeys last year. ' +
                'The operator predicts journeys to {verb1} by {rate1}% this ' +
                'year and then {verb2} by {rate2}% next year.' },

    { id: 'food-bank',
      startPool: [20000, 24000, 30000],
      ratePairs: [[4, 6], [5, 8], [3, 7], [2, 9]],
      quantity: 'the number of food parcels',
      unit: 'parcels',
      template: 'A food bank gave out {start} food parcels last year. ' +
                'Organisers expect the number of parcels to {verb1} by ' +
                '{rate1}% this year and then {verb2} by {rate2}% next year.' },

    { id: 'theatre-tickets',
      startPool: [50000, 60000, 80000],
      ratePairs: [[2, 6], [4, 5], [3, 8], [5, 7]],
      quantity: 'the number of tickets sold',
      unit: 'tickets',
      template: 'A theatre sold {start} tickets last year. The manager ' +
                'expects ticket sales to {verb1} by {rate1}% this year and ' +
                'then {verb2} by {rate2}% next year.' },

    { id: 'online-orders',
      startPool: [70000, 90000, 120000],
      ratePairs: [[3, 5], [4, 6], [2, 9], [5, 7]],
      quantity: 'the number of orders',
      unit: 'orders',
      template: 'An online shop received {start} orders last year. The ' +
                'owner expects the number of orders to {verb1} by {rate1}% ' +
                'this year and then {verb2} by {rate2}% next year.' },

    { id: 'bat-colony',
      startPool: [8000, 10000, 12000],
      ratePairs: [[6, 8], [5, 10], [4, 7], [3, 9]],
      quantity: 'the number of bats',
      unit: 'bats',
      template: 'A bat colony was counted at {start} bats last year. ' +
                'Conservationists expect the colony to {verb1} by {rate1}% ' +
                'this year and then {verb2} by {rate2}% next year.' },

    { id: 'cinema-admissions',
      startPool: [60000, 75000, 90000],
      ratePairs: [[4, 7], [3, 6], [5, 8], [2, 5]],
      quantity: 'the number of admissions',
      unit: 'admissions',
      template: 'A cinema had {start} admissions last year. The manager ' +
                'predicts admissions to {verb1} by {rate1}% this year and ' +
                'then {verb2} by {rate2}% next year.' },

    { id: 'village-fete',
      startPool: [20000, 25000, 30000],
      ratePairs: [[4, 6], [5, 8], [3, 7]],
      money: true,
      quantity: 'the amount raised',
      unit: '',
      template: 'A village fete raised {start} last year. The organisers ' +
                'expect the amount raised to {verb1} by {rate1}% this year ' +
                'and then {verb2} by {rate2}% next year.' }
  ]
};
