# When two examples teach more than a longer rule

“Can I sign up for Saturday?” and “Please sign me up for Saturday” sound similar. The studio routes the first to its information queue and the second to the person who handles bookings. A sorting error could leave someone waiting.

## First try it without examples

```
Choose one label for this email.
question — the visitor wants information
request — the visitor asks us to make a booking
Email: “Could you fit the two of us in on Saturday?”
Return only the label.
```

This is **zero-shot** prompting. We described the task without supplying worked answers. Ask two friends which label they would pick. They may disagree. Before fixing the prompt, decide how the studio wants borderline cases handled.

We’ll send personal requests to hold a place to the booking desk. General questions about whether booking is possible stay in the information queue.

## Show the boundary

Insert two examples above the email. This is called **few-shot** prompting. [OpenAI’s guide to few-shot learning](https://developers.openai.com/api/docs/guides/prompt-engineering/#few-shot-learning) describes how examples steer the output.

```
“Could I sign up on the day of the class?” → question
“Could you hold two places for me?” → request
```

Both start with “Could”. The difference is whether someone wants the studio to act for them. Under our convention, “Could you fit the two of us in on Saturday?” is closer to a request. The label routes the email to a person. It never creates a booking.

## Test an unfamiliar phrase

“Please don’t hold any places yet. How long do I have to decide?” Compare the replies with and without examples. What would a model looking only for “hold any places” miss?

<details class="it-lesson-extra">
<summary>Check your answer</summary>

Expect “question”. The visitor explicitly declines a hold and asks about a deadline. If both prompts worked, keep the short one and save the case for your final test. If you add this case to the examples, find a fresh email for testing.

</details>

<p class="prompt-nav"><a href="/en/category/it-tech/articles/prompt/prompt-patterns-and-templates">Lesson 5 · Turn a message into a booking record →</a></p>
