Why does a staircase stay longer than the diagonal even as the steps shrink? Across a square one metre wide, you still travel **one metre across and one metre up**. Smaller steps change how closely you follow the diagonal. They leave the total distance unchanged.

## What is a paradox?

A **paradox** is a statement or argument that leads to a surprising conclusion, sometimes even a contradiction. The interesting part is finding the step that felt obvious until you saw where it led. [MathWorld’s definition of a paradox](https://mathworld.wolfram.com/Paradox.html)

## Two ways to cross a square

The diagonal cuts the square into two right triangles. The two sides that meet at a right angle are the **legs**. The side opposite the right angle is the **hypotenuse**, shown in red.

![The red hypotenuse of a right triangle with two unit legs measures the square root of two. It is shorter than the path along both legs.](/articles/mathematical-paradoxes/diagrams/diagonal.svg)

The route along the bottom edge and up the right edge measures **1 + 1 = 2** units. The straight route is shorter. Before calculating a single decimal place, we already have an upper bound on the length.

We can also find the length exactly. By the Pythagorean theorem, the square of the hypotenuse equals the sum of the squares of the legs. That gives **1² + 1² = 2**. We write **√2** for the positive number that gives 2 when multiplied by itself. **√2 is a finite number between 1 and 2.** The radical sign gives us a way to write it exactly. [The diagonal of a unit square and the properties of √2](https://mathworld.wolfram.com/PythagorassConstant.html)

## The staircase paradox. Why doesn’t 2 turn into √2?

A staircase connects the bottom left and top right corners of a one-metre square. With two steps, each step is half a metre wide and half a metre high. With a hundred steps, each is just a centimetre wide and a centimetre high. From a distance the staircase looks like a straight line.

The horizontal segments together span the width of the square, one metre. The vertical segments add another metre. Even a staircase of a million steps has a total length of **two metres**.

As the steps shrink, every point on the staircase gets close to the diagonal. It’s tempting to conclude that their lengths must get close too. Yet on each step we still follow two sides of a little square. Cut across every corner diagonally and you save the same **2 − √2 ≈ 0.586 m**, however many steps you started with. [The diagonal paradox in MathWorld](https://mathworld.wolfram.com/DiagonalParadox.html)

A similar question comes up on city maps. In the [article on graph theory](/en/article/graph-theory) you can compare routes when roads and bridges constrain your choice of path.

## Where do all the digits fit?

A pencil line joins opposite corners of a square sheet of paper. Taking the side of the sheet as one unit, the line measures **1.41421356237…** The line has an endpoint. Why does its decimal expansion have no last digit?

We start with a true observation, “The digits after the decimal point go on forever.” Then we slip into a different claim, “The distance must go on forever too.” Does the second statement follow from the first?

A metre of ribbon is cut into three equal pieces. Each measures exactly **⅓ of a metre**. In decimals that’s **0.333… metres**. The three pieces still add up to one metre.

The first 3 gives us 3 decimetres, the next adds 3 centimetres, then 3 millimetres. Each three contributes a tenth as much as the one before. Even all the threes after the first together add less than a decimetre.

The digits of √2 vary, but each decimal place is still worth a tenth of the previous one. For a square one metre on a side, **1.4 m** gives us a metre and four decimetres. **1.41 m** takes us down to centimetres and **1.414 m** to millimetres.

After just three decimal places, we know that the diagonal is longer than 1,414 mm and shorter than 1,415 mm. All the remaining digits together locate the endpoint **within a single millimetre**.

## Why can’t we finish writing the decimal?

At least the same digit repeats in a third. With √2, even a repeating block of digits will never take over. Every decimal that ends or eventually repeats can be written as a fraction of two integers. No such fraction exists for √2. This property is called **irrationality**.

If √2 were a fraction, we could write it in lowest terms as **a/b**. Its numerator and denominator could not both be even.

From **(a/b)² = 2** we get **a² = 2b²**. The square of a is even. So a itself must be even, since an odd number times itself is always odd.

Write **a = 2k**. Substituting gives **4k² = 2b²**, or **b² = 2k²**. By the same reasoning, b is even too.

We’ve reduced the fraction as far as possible, yet we can still divide both parts by two. The contradiction came from assuming that such a fraction exists.

## Zeno’s paradox. When does a journey of infinitely many parts end?

The ancient Greek philosopher **Zeno of Elea** questioned whether motion was possible at all. Try this version of his argument about dividing a journey in half. You’re a metre from the door. You cover half the distance, then half the remainder, then half again. After any number of divisions there’s still a little way to go. When will you reach the door? [Zeno’s dichotomy in the Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/paradox-zeno/#Dich)

Suppose you walk steadily at one metre per second. The first half metre takes half a second, the next quarter takes a quarter of a second. After three stretches you’ve travelled ⅞ of a metre in ⅞ of a second.

> 1/2 + 1/4 + 1/8 + 1/16 + … = 1

Every finite sum falls short of one. Yet the gap can be made smaller than any positive amount you choose. We call one the **limit** of these sums. At one second you reach the door. We’ve divided one second into infinitely many parts in our minds. You didn’t have to stop at a single boundary.

## Hilbert’s hotel paradox. Every room is taken, yet there’s room for one more

So far we’ve divided a finite line into smaller and smaller pieces. Now imagine infinitely many objects, all the same size.

In a thought experiment by German mathematician **David Hilbert**, a hotel has rooms numbered 1, 2, 3 and so on forever. Each room has one occupant. Another guest arrives at midnight. How can the hotel offer them a private room without sending anyone away?

The manager asks everyone to move to the next room at the same time. The guest in room 1 moves to 2, the guest in 2 moves to 3, the guest in 100 moves to 101. In an ordinary hotel someone would be left in the corridor. Here there is no last room, so everyone has somewhere to go. Room 1 is now free.

![The top row shows the full hotel. Below, the guest with a suitcase takes room 1 as the residents move from room 1 to 2, from 2 to 3, and so on.](/articles/mathematical-paradoxes/diagrams/hilbert-hotel.svg)

Even a bus with infinitely many passengers can be accommodated. Each resident moves to the room with twice their old number. The first three residents take rooms 2, 4 and 6. That leaves all the odd rooms for the passengers. The resident of room 17 moves to room 34, and passenger 17 gets room 33 next door.
The odd thing is that the even rooms are only part of the hotel, yet there are enough of them for every resident. Mathematicians compare the sizes of infinite sets by pairing their members. Each room number **n** has exactly one even partner **2n**, and every even number has a partner. [The infinite hotel in the Encyclopedia of Mathematics](https://encyclopediaofmath.org/wiki/Hilbert_infinite_hotel)

## The liar paradox. Can a paradox produce a real contradiction?

> This sentence is false.

If it’s true, things are exactly as it says. So it’s false. If it’s false, its claim that it’s false is untrue. That makes it true.

This is the **liar paradox**. Insist that the sentence has exactly one of those two truth values and either choice leads to a contradiction. Logicians have proposed different ways of revising the rules that let a sentence talk about its own truth. [Why the liar paradox has several proposed solutions](https://plato.stanford.edu/entries/liar-paradox/)

## What about a real sheet of paper?

A paper square has slightly uneven edges. A pencil line has thickness. A ruler has limited precision. The statement “The diagonal is exactly √2 metres long” applies to an ideal square with sides of exactly one metre. We can only measure how closely a cut sheet fits that description within some margin of error.

In the ideal square, both ends of the diagonal are fixed from the start. A pair of compasses spanning opposite corners transfers that length to a straight line without calculating a single decimal digit.

**The diagonal has an endpoint. Its decimal expansion has no last digit.**
