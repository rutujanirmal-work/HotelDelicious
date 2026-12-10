# V1 hero, "The Turning Table": ChatGPT image prompts

Generate all 7 images in ONE ChatGPT chat, in this order, so the style stays consistent.
Send the style message first, then each prompt one by one.

Save the files as PNG into `src/assets/landing-v1/hero/` with these names (I convert them to WebP):
`table.png`, `biryani.png`, `butter-chicken.png`, `tandoori-platter.png`, `paneer-tikka.png`, `dal-makhani.png`, `gulab-jamun-rabri.png`

---

## 0. Style message (send first)

```
I am creating a set of images for a luxury Indian fine-dining restaurant website called "Hotel Delicious". The website has a dark, royal theme: warm black background (#0D0907), brass gold (#C99A4B), deep wine red (#7A1F2B) and cream.

Every image in this chat must follow this exact style:
- Camera: perfectly top-down overhead shot (90 degrees, flat lay), centered, no perspective tilt.
- Lighting: one warm key light from the upper-left at 45 degrees, 2700K candle-warm tone, soft directional shadows falling to the lower-right, gentle rim highlights on glossy sauces, deep moody low-key look like a Michelin restaurant food campaign.
- Tableware: hammered brass, copper and matte black stoneware with thin gold rims. Royal Indian, not rustic.
- Food: hyper-realistic, freshly cooked, glossy, steaming, generous portions, appetising and craveable, precise fine-dining garnish.
- Output: square 1:1, the plate/vessel fully inside the frame with some empty space around it, transparent background (PNG) unless I say otherwise.
- No text, no logos, no hands, no cutlery crossing the edges, no props outside the plate unless I describe them.

Reply "ready" and wait for my prompts.
```

---

## 1. Table top (`table.png`)

```
Top-down overhead photo of a large round dining table top, seen as a perfect full circle filling the square frame. Polished dark ebony wood with a deep warm grain, a thin hammered-brass inlay ring 5% in from the edge, and a delicate Mughal floral jaali pattern in brass inlay running around the outer border. The center of the table is empty and clean. Lighting: warm 2700K light pooling from the upper-left, soft glossy reflections on the varnish, the far edges fading into darkness. Background around the circle: solid warm black #0D0907 (not transparent). Ultra-detailed, 4K, luxury restaurant interior photography. No plates, no food, no text.
```

---

## 2. Hyderabadi Dum Biryani (`biryani.png`)

```
Top-down overhead shot of Hyderabadi chicken dum biryani in a round hammered copper handi with brass handles. The dough seal has just been broken and peeled back on one side, revealing long saffron-tinted and white basmati grains, tender pieces of chicken leg glistening with masala, golden fried onions (birista), fresh mint leaves, a few cashews and one boiled egg cut in half. Delicate wisps of steam rising. A small black stoneware bowl of cucumber raita with a sprinkle of red chilli powder sits beside the handi. Warm candle-light from the upper-left, rich golden highlights on the rice and copper, deep shadows to the lower-right. Hyper-realistic Michelin-style food photography, mouth-watering. Transparent background, square 1:1.
```

---

## 3. Butter Chicken (`butter-chicken.png`)

```
Top-down overhead shot of Delhi-style butter chicken (murgh makhani) in a round hammered brass kadai. Thick, velvety, glossy orange-red tomato gravy with charred tandoori chicken tikka pieces peeking through, a swirl of fresh cream drawn in a spiral, a small cube of white butter just starting to melt in the center, crushed kasuri methi and a few fresh coriander leaves scattered on top, a thin drizzle of red chilli oil around the edge. Light steam rising. Warm candle-light from the upper-left creating a glossy shine on the gravy, deep shadows to the lower-right. Hyper-realistic, rich, indulgent, Michelin-style food photography. Transparent background, square 1:1.
```

---

## 4. Tandoori Mixed Grill (`tandoori-platter.png`)

```
Top-down overhead shot of a royal tandoori mixed grill served on a round black cast-iron sizzler plate set inside a wooden board with a brass rim. Arranged in a neat fan: chicken tikka with deep charred edges, two seekh kebabs with grill marks, three jumbo tandoori prawns, and pieces of tandoori chicken leg, all glossy with smoky red marinade. Bed of sizzling sliced onions and charred bell peppers underneath, lemon wedges, a sprinkle of chaat masala and chopped coriander, and a small brass katori of bright green mint chutney on the side. Thin smoke and steam curling up. Warm fire-like light from the upper-left with ember-orange highlights, deep shadows to the lower-right. Hyper-realistic, smoky, mouth-watering food photography. Transparent background, square 1:1.
```

---

## 5. Paneer Tikka (`paneer-tikka.png`)

```
Top-down overhead shot of paneer tikka on a round matte black stoneware plate with a thin gold rim. Four short brass skewers laid in a fan, each with thick cubes of soft paneer marinated in saffron-yellow and red tandoori masala, charred at the edges, alternating with charred red onion petals, green and yellow bell pepper. A swoosh of mint-coriander chutney painted across the plate, pickled onion rings, a lemon wedge, a sprinkle of chaat masala and microgreens. Light steam rising. Warm candle-light from the upper-left, glossy highlights on the marinade, deep shadows to the lower-right. Hyper-realistic, vibrant, vegetarian fine-dining food photography. Transparent background, square 1:1.
```

---

## 6. Dal Makhani with Butter Naan (`dal-makhani.png`)

```
Top-down overhead shot of dal makhani in a round hammered brass bowl, thick, creamy and dark velvety black-lentil curry with a white swirl of fresh cream, a melting knob of butter, a few drops of ghee shining on top and a single coriander sprig. Beside the bowl, inside the same composition, a small brass basket lined with a cloth holding torn pieces of soft, blistered butter garlic naan brushed with melted butter and chopped coriander. Gentle steam rising from the dal. Warm candle-light from the upper-left, rich glossy highlights, deep shadows to the lower-right. Hyper-realistic, comforting, indulgent Michelin-style food photography. Transparent background, square 1:1.
```

---

## 7. Gulab Jamun with Rabri (`gulab-jamun-rabri.png`)

```
Top-down overhead shot of a royal dessert on a round matte black stoneware plate with a thin gold rim: three warm, glossy dark-golden gulab jamuns soaked in syrup, sitting in a pool of thick saffron rabri. Garnished with edible silver vark leaf, slivered pistachios, sliced almonds, a few saffron strands and dried rose petals. A thin drizzle of sugar syrup catching the light. Light steam from the warm jamuns. Warm candle-light from the upper-left, sticky glossy highlights, deep shadows to the lower-right. Hyper-realistic, luxurious, indulgent dessert photography. Transparent background, square 1:1.
```

---

## Re-shoot on plates (v2): biryani, butter chicken, dal makhani

Why: the code trims every image to its outer edge and fits it into the same square. Handles, side bowls and the naan basket take up that square, so the food inside the handi or kadai looks smaller than on the plated dishes (paneer tikka, gulab jamun, tandoori). These three now use the same plate so all six match.

Use the same ChatGPT chat as before (or send the style message again first). Save them in the `v1_hero` folder with the same old file names, replacing the old ones: `HyderabadiDumBiryani.png`, `Butter Chicken.png`, `Steaming Dal Makhani and Garlic Naan.png`.

### Plate rule (send first)

```
For the next 3 images, use the SAME plate as the Paneer Tikka and Gulab Jamun images: a round matte black stoneware plate with a thin gold rim, shot perfectly top-down. The plate must be a perfect circle that fills about 95% of the square frame, the same size as in those images. Everything stays INSIDE the plate rim: no handles, no side bowls, no baskets, nothing outside the plate. Keep the same warm candle-light from the upper-left, deep shadows to the lower-right, and a transparent background (PNG, square 1:1).
```

### Biryani on a plate

```
Top-down overhead shot of Hyderabadi chicken dum biryani served on the round matte black stoneware plate with a thin gold rim. A generous dome of long saffron-tinted and white basmati grains fills the centre of the plate, with two tender chicken leg pieces glistening with dark masala resting on top, golden fried onions (birista), fresh mint leaves, a few roasted cashews and one boiled egg cut in half. A small piece of broken golden dum-pastry crust leans against the rice as a nod to the handi seal. A tiny matte black katori of cucumber raita with a pinch of red chilli sits on the plate rim, inside the plate. Delicate wisps of steam. Warm candle-light from the upper-left, rich golden highlights on the rice, deep shadows to the lower-right. Hyper-realistic Michelin-style food photography. Plate fills about 95% of the frame. Transparent background, square 1:1.
```

### Butter chicken on a plate

```
Top-down overhead shot of Delhi butter chicken (murgh makhani) served on the round matte black stoneware plate with a thin gold rim, in a fine-dining style. A shallow, wide pool of thick, velvety, glossy orange-red tomato-butter gravy covers most of the plate, with charred tandoori chicken tikka pieces arranged in a loose ring, a spiral of fresh cream, a small cube of white butter melting in the centre, crushed kasuri methi, a few coriander leaves and a thin drizzle of red chilli oil. Two folded pieces of soft blistered butter naan rest on one side of the plate, inside the rim. Light steam. Warm candle-light from the upper-left, glossy shine on the gravy, deep shadows to the lower-right. Hyper-realistic, indulgent food photography. Plate fills about 95% of the frame. Transparent background, square 1:1.
```

### Dal makhani with butter naan on a plate

```
Top-down overhead shot of dal makhani served on the round matte black stoneware plate with a thin gold rim. A wide, shallow pool of thick, creamy, dark velvety black-lentil dal covers the centre of the plate, finished with a white swirl of fresh cream, a melting knob of butter, a few shining drops of ghee and a single coriander sprig. Torn pieces of soft, blistered butter garlic naan brushed with melted butter and chopped coriander are fanned along one side of the plate, inside the rim. Gentle steam. Warm candle-light from the upper-left, rich glossy highlights, deep shadows to the lower-right. Hyper-realistic, comforting Michelin-style food photography. Plate fills about 95% of the frame. Transparent background, square 1:1.
```

---

## Menu copy for the hero (left side text)

| # | Tag | Dish | Craving line | Tags | Price |
|---|---|---|---|---|---|
| 01 | HOUSE FAVOURITE | Hyderabadi Dum Biryani | Saffron basmati and tender chicken, sealed in a copper handi and slow-cooked on dum for four hours. Opened at your table. | Non-veg · Medium spice · Serves 2 | ₹549 |
| 02 | THE LEGEND | Delhi Butter Chicken | Charred tikka simmered in a velvet tomato-butter gravy, finished with cream and kasuri methi. | Non-veg · Mild · Serves 2 | ₹449 |
| 03 | FROM THE TANDOOR | Royal Tandoori Platter | Chicken tikka, seekh kebab, tandoori prawns and leg, smoky from the clay oven and still sizzling. | Non-veg · Medium spice · Serves 3–4 | ₹849 |
| 04 | CHEF'S SIGNATURE | Saffron Paneer Tikka | Soft paneer in saffron tandoori masala, kissed by the flame, served with mint chutney. | Veg · Medium spice · Serves 2 | ₹399 |
| 05 | SLOW-COOKED | Dal Makhani & Butter Naan | Black lentils simmered overnight with butter and cream, with blistered garlic naan from the tandoor. | Veg · Mild · Serves 2 | ₹379 |
| 06 | THE SWEET ENDING | Gulab Jamun with Rabri | Warm syrup-soaked jamuns in saffron rabri, finished with silver vark, pistachio and rose. | Veg · Sweet · Serves 2 | ₹249 |

Prices are demo values for the pitch.
