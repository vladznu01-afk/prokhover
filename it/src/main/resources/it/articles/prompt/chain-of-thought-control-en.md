# How to check a convincing price quote

“Three of us are coming. What’s the total including firing?” The studio’s new price list says €12 per person for the class and €3 per group to fire the pieces in the kiln. The draft says €45. Find the error before reading on.

## Two prices have different units

You get €45 by adding €3 to every ticket. The arithmetic works. Two words from the price list have disappeared, “per group”.

![Three tickets at €12 total €36. One firing fee of €3 brings the bill to €39.](/articles/shared/prompt-engineering/bill-en.svg?v=2)

Ask for the part of the solution you can compare with the price list.

```
Quote a total for three people.
Prices: class €12 per person, firing €3 per group.
Give one line per service.
Show the price, the billing unit and the multiplier on each line.
Finish with the total.
```

> Class — €12 per person × 3 = €36.
>
> Firing — €3 per group × 1 = €3.
>
> Total €39.

You can now point to one line, correct its multiplier and request a new total. For reasoning models, [OpenAI recommends direct instructions](https://developers.openai.com/api/docs/guides/reasoning-best-practices/). We don’t need a transcript of internal reasoning. An itemised quote lets us check the calculation independently.

## Change one condition

Suppose four people come instead of three. Predict how much the price should increase. Then change the headcount in the prompt.

<details class="it-lesson-extra">
<summary>Check your answer</summary>

Another visitor adds €12. There’s still just one group, so the new total is €51. An increase of €15 would reveal a repeated firing charge. You can use this test even before you know the final total.

</details>

## The same mistake in code

Suppose you find this line of Python in the studio calculator. Here `people` is the group size and `total` is the bill. Give the model enough information to review the code without telling it where the bug is.

```
Review this line of Python for a single group of one or more people.
A ticket costs €12. Firing costs €3 for the whole group.
total = people * (12 + 3)
Find the smallest group size where the calculation is wrong.
Show the expected bill, the actual result and a corrected line.
```

For one visitor both formulas give €15. For two, the code charges €30 instead of €27. The fix `total = people * 12 + 3` moves the shared charge outside the multiplication. Testing only single tickets would have missed the bug.

<p class="prompt-nav"><a href="/en/category/it-tech/articles/prompt/rag-grounding-and-citations">Lesson 7 · Which price list should you cite? →</a></p>
