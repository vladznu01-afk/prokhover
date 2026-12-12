# How to check a convincing price quote

“Three of us are coming. What’s the total including firing?” The studio’s new price list says 1,200 roubles per person for the class and 300 roubles per group to fire the pieces in the kiln. The draft says 4,500 roubles. Find the error before reading on.

## Two prices have different units

You get 4,500 by adding 300 to every ticket. The arithmetic works. Two words from the price list have disappeared, “per group”.

![Three tickets at 1,200 roubles total 3,600. One firing fee of 300 brings the bill to 3,900 roubles.](/articles/shared/prompt-engineering/bill-en.svg)

Ask for the part of the solution you can compare with the price list.

```
Quote a total for three people.
Prices: class 1,200 ₽ per person, firing 300 ₽ per group.
Give one line per service.
Show the price, the billing unit and the multiplier on each line.
Finish with the total.
```

> Class — 1,200 ₽ per person × 3 = 3,600 ₽.
>
> Firing — 300 ₽ per group × 1 = 300 ₽.
>
> Total 3,900 ₽.

You can now point to one line, correct its multiplier and request a new total. For reasoning models, [OpenAI recommends direct instructions](https://developers.openai.com/api/docs/guides/reasoning-best-practices/). We don’t need a transcript of internal reasoning. An itemised quote lets us check the calculation independently.

## Change one condition

Suppose four people come instead of three. Predict how much the price should increase. Then change the headcount in the prompt.

<details class="it-lesson-extra">
<summary>Check your answer</summary>

Another visitor adds 1,200 ₽. There’s still just one group, so the new total is 5,100 ₽. An increase of 1,500 ₽ would reveal a repeated firing charge. You can use this test even before you know the final total.

</details>

## The same mistake in code

Suppose you find this line of Python in the studio calculator. Here `people` is the group size and `total` is the bill. Give the model enough information to review the code without telling it where the bug is.

```
Review this line of Python for a single group of one or more people.
A ticket costs 1200 ₽. Firing costs 300 ₽ for the whole group.
total = people * (1200 + 300)
Find the smallest group size where the calculation is wrong.
Show the expected bill, the actual result and a corrected line.
```

For one visitor both formulas give 1,500 ₽. For two, the code charges 3,000 ₽ instead of 2,700 ₽. The fix `total = people * 1200 + 300` moves the shared charge outside the multiplication. Testing only single tickets would have missed the bug.

<p class="prompt-nav"><a href="/en/category/it-tech/articles/prompt/rag-grounding-and-citations">Lesson 7 · Which price list should you cite? →</a></p>
