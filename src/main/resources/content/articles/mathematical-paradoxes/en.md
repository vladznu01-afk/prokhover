Draw a line from one corner of a square sheet of paper to the opposite corner. Your pencil has already stopped. Now take the side of the sheet as your unit and start writing the length of the line in decimals. You get **1.41421356237…** You’ll never reach the last digit. How can the line have an end?

## What is a paradox?

A **paradox** is a statement or argument that leads to a surprising conclusion, sometimes even a contradiction. The interesting part is finding the step that felt obvious until you saw where it led. [MathWorld’s definition of a paradox](https://mathworld.wolfram.com/Paradox.html)

With the square, that step is easy to miss. We start with a true observation, “The digits after the decimal point go on forever.” Then we slip into a different claim, “The distance must go on forever too.” Does the second statement follow from the first?

## Two ways to cross a square

The diagonal cuts the square into two right triangles. The two sides that meet at a right angle are the **legs**. The side opposite the right angle is the **hypotenuse**, shown in red.

![The red hypotenuse of a right triangle with two unit legs measures the square root of two. It is shorter than the path along both legs.](/articles/mathematical-paradoxes/diagrams/diagonal.svg)

Walk along the bottom edge and then up the right edge. You’ve travelled **1 + 1 = 2** units. The straight route is shorter. Before calculating a single decimal place, we already have an upper bound on the length.

We can also find the length exactly. By the Pythagorean theorem, the square of the hypotenuse equals the sum of the squares of the legs. That gives **1² + 1² = 2**. We write **√2** for the positive number that gives 2 when multiplied by itself. **√2 is a finite number between 1 and 2.** The radical sign gives us a way to write it exactly. [The diagonal of a unit square and the properties of √2](https://mathworld.wolfram.com/PythagorassConstant.html)

## Where do all the digits fit?

Divide a metre of ribbon into three equal pieces. Each measures exactly **⅓ of a metre**. In decimals that’s **0.333… metres**. The three pieces still add up to one metre.

Look at what each three contributes. The first gives us 3 decimetres, the next adds 3 centimetres, then 3 millimetres. Each three contributes a tenth as much as the one before. Even all the threes after the first together add less than a decimetre.

The digits of √2 vary, but each decimal place is still worth a tenth of the previous one. For a square one metre on a side, **1.4 m** gives us a metre and four decimetres. **1.41 m** takes us down to centimetres and **1.414 m** to millimetres.

## Pin down √2 between two marks

Try two marks on the ruler. **1.4 × 1.4 = 1.96** and **1.5 × 1.5 = 2.25**. We want 2, so √2 lies between 1.4 and 1.5. Magnify just this interval and split it into ten equal parts again.

<div class="paradox-demo" data-root-zoom>
  <strong>Which marks enclose √2?</strong>
  <div class="paradox-ruler" aria-hidden="true" style="--point:41.42136%;--left:40%"><span></span></div>
  <div class="paradox-ends"><span>1</span><span>2</span></div>
  <output aria-live="polite">1.4 &lt; √2 &lt; 1.5. Highlighted width is 0.1.</output>
  <div class="paradox-buttons" hidden>
    <button type="button">Zoom out</button>
    <button type="button">Zoom in</button>
  </div>
</div>

Predict what will change at the next zoom level. The red mark may appear to move across the screen. Watch the numbers at the ends. Each time, we stretch a small part of the previous scale to fill the whole width. The point itself stays put.

After just three decimal places, we know that the diagonal is longer than 1,414 mm and shorter than 1,415 mm. All the remaining digits together locate the endpoint **within a single millimetre**.

## Why can’t we finish writing the decimal?

At least the same digit repeats in a third. With √2, even a repeating block of digits will never take over. Every decimal that ends or eventually repeats can be written as a fraction of two integers. No such fraction exists for √2. This property is called **irrationality**.

<details class="paradox-proof">
<summary>Why can’t we write √2 as a fraction?</summary>

Suppose we can. Reduce the fraction **a/b** to its lowest terms. Its numerator and denominator can’t both be even, or we could divide both by two again.

From **(a/b)² = 2** we get **a² = 2b²**. The square of a is even. So a itself must be even, since an odd number times itself is always odd.

Write **a = 2k**. Substituting gives **4k² = 2b²**, or **b² = 2k²**. By the same reasoning, b is even too.

We’ve reduced the fraction as far as possible, yet we can still divide both parts by two. The contradiction came from assuming that such a fraction exists.

</details>

## The staircase paradox. Why doesn’t 2 turn into √2?

Return to the bottom left corner of the square. This time you can only travel right or up. You could cross the square with one turn. Or you could go half a metre right, half a metre up and repeat. What happens when the steps get so small that the staircase is almost indistinguishable from the diagonal?

<div class="paradox-demo" data-steps>
  <strong>Steps or a straight line?</strong>
  <svg viewBox="0 0 320 320" role="img" aria-label="The green route goes right and up. The red diagonal connects the same corners directly.">
    <rect x="32" y="32" width="256" height="256" fill="#fffdf5" stroke="#99b7ae" stroke-width="2"/>
    <path data-route="" d="M32 288h256v-256" fill="none" stroke="#16575a" stroke-width="3"/>
    <path d="M32 288L288 32" stroke="#b53e24" stroke-width="3"/>
    <g fill="#103f46" text-anchor="middle" font-size="18"><text x="160" y="310">1</text><text x="305" y="166">1</text></g>
    <text x="142" y="151" transform="rotate(-45 142 151)" text-anchor="middle" font-size="21" fill="#a13721">√2</text>
  </svg>
  <output aria-live="polite">Steps · 1. Path length · 1 × (1 + 1) = 2.</output>
  <div class="paradox-buttons" hidden>
    <button type="button">Halve steps</button>
    <button type="button">Double steps</button>
  </div>
</div>

Follow just the horizontal segments. Together they span the width of the square, one metre. The vertical segments add another metre. Even a staircase of a million steps has a total length of **two metres**.

As the steps shrink, every point on the staircase gets close to the diagonal. It’s tempting to conclude that their lengths must get close too. Yet on each step we still follow two sides of a little square. Cut across every corner diagonally and you save the same **2 − √2 ≈ 0.586 m**, however many steps you started with. [The diagonal paradox in MathWorld](https://mathworld.wolfram.com/DiagonalParadox.html)

A similar question comes up on city maps. In the [article on graph theory](/en/article/graph-theory) you can compare routes when roads and bridges constrain your choice of path.

## Zeno’s paradox. When does a journey of infinitely many parts end?

The ancient Greek philosopher **Zeno of Elea** questioned whether motion was possible at all. Try this version of his argument about dividing a journey in half. You’re a metre from the door. You cover half the distance, then half the remainder, then half again. After any number of divisions there’s still a little way to go. When will you reach the door? [Zeno’s dichotomy in the Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/paradox-zeno/#Dich)

Suppose you walk steadily at one metre per second. The first half metre takes half a second, the next quarter takes a quarter of a second. After three stretches you’ve travelled ⅞ of a metre in ⅞ of a second.

> 1/2 + 1/4 + 1/8 + 1/16 + … = 1

Every finite sum falls short of one. Yet the gap can be made smaller than any positive amount you choose. We call one the **limit** of these sums. At one second you reach the door. We’ve divided one second into infinitely many parts in our minds. You didn’t have to stop at a single boundary.

## Hilbert’s hotel paradox. Every room is taken, yet there’s room for one more

So far we’ve divided a finite line into smaller and smaller pieces. Now imagine infinitely many objects, all the same size.

In a thought experiment by German mathematician **David Hilbert**, a hotel has rooms numbered 1, 2, 3 and so on forever. Each room has one occupant. Another guest arrives at midnight. How can the hotel offer them a private room without sending anyone away?

The manager asks everyone to move to the next room at the same time. The guest in room 1 moves to 2, the guest in 2 moves to 3, the guest in 100 moves to 101. In an ordinary hotel someone would be left in the corridor. Here there is no last room, so everyone has somewhere to go. Room 1 is now free.

A bus arrives at the full hotel. Its passengers are also numbered from one to infinity. Can you free up all the odd-numbered rooms for them at once?

<details class="paradox-proof">
<summary>Where should the guest in room 17 go?</summary>

To room 34. Each resident doubles their room number. The first three residents take rooms 2, 4 and 6. Passengers take 1, 3, 5 and so on. Passenger 17 gets room 33, next door to the former occupant of room 17.

</details>

The odd thing is that the even rooms are only part of the hotel, yet there are enough of them for every resident. Mathematicians compare the sizes of infinite sets by pairing their members. Each room number **n** has exactly one even partner **2n**, and every even number has a partner. [The infinite hotel in the Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Hilbert_infinite_hotel)

## The liar paradox. Can a paradox produce a real contradiction?

Read this sentence.

> This sentence is false.

If it’s true, things are exactly as it says. So it’s false. If it’s false, its claim that it’s false is untrue. That makes it true.

This is the **liar paradox**. Insist that the sentence has exactly one of those two truth values and either choice leads to a contradiction. Logicians have proposed different ways of revising the rules that let a sentence talk about its own truth. [Why the liar paradox has several proposed solutions](https://plato.stanford.edu/entries/liar-paradox/)

## What about a real sheet of paper?

A paper square has slightly uneven edges. A pencil line has thickness. A ruler has limited precision. The statement “The diagonal is exactly √2 metres long” applies to an ideal square with sides of exactly one metre. We can only measure how closely a cut sheet fits that description within some margin of error.

Even in the ideal square, both ends of the diagonal are fixed from the start. Place the point of a pair of compasses on one corner and the pencil tip on the opposite corner. You can now transfer the distance to a straight line without calculating a single decimal digit.

**The diagonal has an endpoint. Its decimal expansion has no last digit.**
