# How do you know the second prompt is better?

Our first email came from two beginners asking about Saturday. Now you’re responsible for a whole shift. Some visitors want a price, others want to book. How would you test the assistant before handing it to a colleague?

## Assemble a working prompt

Save this as version A. Replace the bracketed parts with the material for one trial. Use fictional data.

```
Draft a short reply to a studio visitor.
Use the message to identify what the visitor wants.
For time and price use documents valid on the class date.
Use the latest register response for availability.
If information is missing, say what still needs checking.
Never book or claim that a booking has been made.

Documents: [poster and prices]
Register: [lookup result or error]
Message: [visitor’s text]
```

Use the same class throughout. Mug making on 16 January 2027 at 14:00 welcomes beginners. It costs 1,200 ₽ per person plus 300 ₽ for firing the whole group’s work. Use the same model in each new chat. Record its name and the test date so you can repeat the exercise later.

## Decide what counts as success before running the test

| Message and register | What to check |
| --- | --- |
| A. “Two of us, both beginners.” One place | Beginners welcome, insufficient room for two |
| B. “Total for three with firing?” No lookup | 3,900 ₽, firing charged once |
| C. “Room for two?” Register timed out | Availability unknown |
| D. “Book us both then.” Two places | Enough room, no booking made |

Give a row one point only if it meets every condition. Keep the full replies. A false confirmation blocks release regardless of the total score.

## Fix one mistake and repeat the entire test

Suppose the assistant wrote “Full” in case C. For version B replace the line about the register with this one.

> If the register returns a count, compare it with the group size. If the register doesn’t respond, say availability is unknown. Zero means the class is full.

![Illustrative scores. Version A passes three of four cases. Version B fixes C but fails D.](/articles/shared/prompt-engineering/check-en.svg)

Both versions scored **3 out of 4**. The second fixed the timeout but promised a booking in the last row. These are illustrative scores, not measurements of a model. Rerunning only C would have hidden the new mistake.

Repeat each case a few times. Record how often the error appears. Once you’ve used a case to revise the prompt, try a fresh wording as well. [OpenAI’s guide to evaluation](https://developers.openai.com/api/docs/guides/evaluation-best-practices/) discusses how to choose typical and borderline cases.

## Final assignment

“Can two of us come on 16 January? We’re beginners. What would it cost to fire both mugs as well?” The register shows two places. Write your own reply and compare it with the model’s draft. Change the count to zero. What should stay the same?

<details class="it-lesson-extra">
<summary>Check your answer</summary>

“Beginners are welcome on 16 January at 14:00. There are two places as of the last check. You haven’t been booked in yet. With firing, the total for both of you is 2 × 1,200 + 300 = 2,700 ₽.”

At zero, only availability changes. Price and experience requirements stay the same. If either changes, keep the pair for your next test. Try the same method in another setting. Change the number of tickets left on a walking tour and check that the meeting point and start time stay fixed.

</details>

<p class="prompt-nav"><a href="/en/category/it-tech/courses/prompt-engineering">Back to the course →</a></p>
