# Turn a message into a booking record

“Please sign my sister and me up for hand-building on Saturday.” The administrator can count two people but doesn’t know which Saturday they mean. Silently filling in the next Saturday could put them in the wrong class.

## Fill in a record by hand

Use three fields. Put the headcount in `people`, the calendar date in `date` and the words supporting your count in `note`. Leave an unknown date empty. **JSON**, a text format for exchanging data, has a special value for this, `null`.

```json
{
  "people": 2,
  "date": null,
  "note": "my sister and me"
}
```

Why not write `"Saturday"`? A person understands the day of the week, but the calendar needs a day, month and year. Keep the original email separately.

## Turn your decision into a template

```
Extract the details from the email. Return one JSON object.
people — number of participants if known, otherwise null.
date — YYYY-MM-DD only when all three parts are known.
Return null for an incomplete date.
note — a short exact quote about the group, or null.
Email: “Three of us would like to come on 16 January 2027.”
```

Expect `3`, `"2027-01-16"` and `"Three of us"`. Check the quote against the original. It makes a counting mistake easier to spot.

## What software can check

A **schema** defines the shape of the record. For example, `people` accepts an integer or `null`. For supported models, [Structured Outputs in the OpenAI API](https://developers.openai.com/api/docs/guides/structured-outputs/) let an application require a response that follows a schema. An API is how software talks to the model. In a regular chat, we’re still checking manually.

That schema would reject the string `"three"` in place of a number. It would happily accept 4. Checking the meaning takes us back to the email.

## Your turn

“A group of us will come on 16 January. We’ll know how many tonight.” What can you save if the sending date is unknown?

<details class="it-lesson-extra">
<summary>Check your answer</summary>

Set both `people` and `date` to `null`. You can keep “A group of us” in `note`. The words identify a group without giving its size. Zero would mean nobody is coming.

</details>

<p class="prompt-nav"><a href="/en/category/it-tech/articles/prompt/chain-of-thought-control">Lesson 6 · How to check a convincing price quote →</a></p>
