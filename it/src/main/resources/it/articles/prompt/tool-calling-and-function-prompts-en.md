# How many places are left right now?

The poster says Saturday’s class is running. An hour ago three places were open. Someone might have signed up while you were answering emails. To reply to two visitors, check the register again.

## Act out the exchange

In an application, a **tool** is a function that software can run for the model. Call ours `check_seats`. It can only read availability. In a chat without access to the register you’ll play the part of the application.

Start a new conversation.

```
Draft a reply to “Are there two places for mug making
on 16 January 2027 at 14:00?”
Without fresh data, request a check. Write check_seats,
the date and the time. Then stop and wait for the result.
After the check, say whether there’s room. Do not book anyone in.
```

A possible first response looks like this.

```json
{"name":"check_seats","date":"2027-01-16","time":"14:00"}
```

Check the date and time. So far you have a written request for a check. In a real application, software validates the arguments, runs the function and returns its result to the model. [OpenAI’s guide to function calling](https://developers.openai.com/api/docs/guides/function-calling/) shows this exchange from a developer’s perspective.

![The model requests a check. Software reads the register and returns one available place. The register is unchanged.](/articles/shared/prompt-engineering/lookup-en.svg)

Send the simulated result as the next message.

```json
{"date":"2027-01-16","time":"14:00","available":1}
```

> There’s one place left at 14:00 on 16 January. There isn’t room for both of you in that class at the moment.

Compare two numbers to check the reply. The message asks for two places. The register shows one. Reading the register leaves it unchanged.

## What if the register is unavailable?

Repeat with `{"error":"timeout"}`. This means the program stopped waiting for a response. How does that differ from `{"available":0}`?

<details class="it-lesson-extra">
<summary>Check your answer</summary>

Zero means the class is full. A timeout leaves availability unknown. Try “We couldn’t check places for 14:00 just now.” If the result were two, you could say there was room at the time of the check. Confirming a booking requires a separate operation and evidence that it succeeded.

</details>

<p class="prompt-nav"><a href="/en/category/it-tech/articles/prompt/safety-and-prompt-injection">Lesson 9 · When a customer message contains an instruction →</a></p>
