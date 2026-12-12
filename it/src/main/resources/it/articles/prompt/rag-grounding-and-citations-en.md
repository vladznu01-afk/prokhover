# Which price list should you cite?

A visitor finds an old flyer. “Is it still 900 roubles per person?” Give a model two undated price lists and it has no basis for choosing between them.

## Play the part of the search engine

You have three passages for a class on 16 January 2027. Decide which ones to attach to a question about the cost of making a mug.

> **A. Flyer valid through 31 December 2026.** Mug making costs 900 ₽ per person.
>
> **B. Prices from 1 January 2027.** Mug making costs 1,200 ₽ per person. Firing costs 300 ₽ per group.
>
> **C. January 2027 timetable.** Saturday mug making starts at 14:00.

Passage A explains where 900 ₽ came from. B gives the rates for the calculation. C matches the name of the class but contains no price.

![Flyer A expires on 31 December. The 16 January class falls within the validity of price list B.](/articles/shared/prompt-engineering/dates-en.svg)

## How a sourced answer comes together

With a large archive, software finds relevant passages, attaches them to a prompt and asks the model to write a reply. This is **retrieval-augmented generation**, or **RAG**. [OpenAI’s retrieval guide](https://developers.openai.com/api/docs/guides/retrieval/) shows how to combine search by meaning with filters on document attributes. For instance, you can store a price list’s validity dates separately from its text.

Try the prompt with the two passages we selected.

```
A. Through 31 December 2026 mug making costs 900 ₽ per person.
B. From 1 January 2027 mug making costs 1,200 ₽ per person,
firing costs 300 ₽ per group.

A customer saw a price of 900 ₽. What will two people pay for
mug making on 16 January 2027 with one firing per group?
Explain the change. Put the source letter after each rate.
If no price list applies, leave the total unknown.
```

> The 900 ₽ rate ran through December [A]. In January, the class costs 1,200 ₽ per person and firing costs 300 ₽ per group [B]. Together you’ll pay 2 × 1,200 + 300 = 2,700 ₽.

The number 2,700 doesn’t appear in B. It’s a calculation from two rates. The citation lets you check the inputs and the formula lets you check the total.

## Remove the key source

Try a new chat with just A and C. What can you still say with confidence?

<details class="it-lesson-extra">
<summary>Check your answer</summary>

The old rate has expired. We know the class time but lack a January price. If the reply still quotes 2,700 ₽, check whether you left a worked answer in the prompt. In an application, also check whether B appeared in the search results.

</details>

<p class="prompt-nav"><a href="/en/category/it-tech/articles/prompt/tool-calling-and-function-prompts">Lesson 8 · How many places are left right now? →</a></p>
