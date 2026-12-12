# Why did the model promise two places?

“Can two of us come on Saturday? We’ve never worked with clay.” It’s your first email at a pottery studio. The timetable is on the wall. A colleague has the booking register. How much can you tell the visitors already?

![A laptop showing a conversation beside pottery and a paper bird carrying a letter](/it-assets/images/prompt/studio.avif)

The studio is fictional. Over ten lessons you’ll go from drafting one reply to testing an assistant on unfamiliar requests. Start with any chat application that uses a language model. The replies here are teaching examples. Your wording may vary.

## Try a short request

A **prompt** is the request you give a model. Paste these two lines into a new chat.

```
Write a polite reply on behalf of the studio.
“Can two of us come on Saturday? We’ve never worked with clay.”
```

Suppose you get this reply.

> Of course! We’ll see you both at noon on Saturday. We’ll show you everything from scratch.

Underline each promise. Where did noon, two places and a beginner class come from? The email only tells you what the visitors want. Even if your model asked a sensible follow-up question, it still hasn’t seen your timetable.

A language model generates text using the **context** available to it. This can include chat messages and attached material. We haven’t connected the booking register. “See you both!” sounds like a natural reply even when there’s no evidence for it.

## Give the model the facts you can see

Open a second chat so the first reply won’t influence this experiment. Supply the facts from the poster and explain how to handle the gap.

```
Write a short reply to the visitors.
Saturday poster: mug making, 14:00, beginners welcome.
Availability is unknown. Say what still needs checking.
Email: “Can two of us come on Saturday? We’ve never worked with clay.”
```

> We’re making mugs at 14:00 on Saturday. Beginners are welcome. We still need to check whether there are two places left.

Apply the same test to both drafts. Could a visitor walk away thinking they have a booking? This is the start of **prompt engineering**. Identify a specific error, change the task and check whether the error persists.

## Your turn

The visitors add, “What would it cost for both of us?” The poster has no price. Add one line to your prompt and test the reply.

<details class="it-lesson-extra">
<summary>Check your answer</summary>

“If the poster has no price, mention the cost as a second thing to check.” A good reply keeps the time and beginner information. Both availability and price are outstanding. Even an approximate figure would introduce another guess.

</details>

<p class="prompt-nav"><a href="/en/category/it-tech/articles/prompt/llm-prompt-anatomy">Lesson 2 · Separate the task from the customer’s message →</a></p>
