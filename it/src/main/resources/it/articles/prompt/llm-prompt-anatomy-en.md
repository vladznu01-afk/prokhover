# Separate the task from the customer’s message

The studio adds a class. At 11:00 experienced potters use the wheel. At 14:00 beginners hand-build a mug. A visitor writes, “It’s our first time. Eleven works for us.” What belongs in the reply?

## Find the ambiguity

Read this note as if you’d just joined the studio.

> Keep it short. Wheel at 11 for experienced potters, hand-building at 14 for everyone, it’s our first time, eleven works for us, say it’s suitable.

Who wants you to say it’s suitable? The last phrase might be an instruction from the manager or part of the visitor’s message. Let’s separate the text so the next email only changes the last part.

![Task, timetable and customer message appear separately. Only the message changes for the next customer.](/articles/shared/prompt-engineering/parts-en.svg)

```
Task
Recommend a class that fits the visitor’s experience.
If their preferred time is unsuitable, explain why and offer another.
Use two sentences. Do not confirm a booking.

Saturday timetable
11:00 — pottery wheel, experience required.
14:00 — hand-built mug, beginners welcome.

Visitor message
“It’s our first time. Eleven works for us.”
```

> The 11:00 wheel class requires experience. If you’re new to clay, try hand-building a mug at 14:00.

The task defines the choice, the timetable supplies evidence and the email gives a preference. Headings also help the editor. When the timetable changes, you know exactly which part to replace. [OpenAI’s guide to prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering/) shows how headings and markup can separate instructions from supporting material.

A long chat has a limit. The model processes text in small pieces called **tokens**. Only a limited number can fit into a request and its response together. Save a short template with the current timetable for your next shift. Reusing a long conversation with dozens of visitors would also make the dates harder to check.

## Change one line to test the template

Save the prompt. Replace the message with “I’ve used a wheel before and I’m only free in the morning.” Write down the time you expect before sending it in a fresh chat.

<details class="it-lesson-extra">
<summary>Check your answer</summary>

The 11:00 class now fits. If the reply still recommends 14:00, look for a stray phrase like “the visitor is a beginner” in the fixed instructions. One visitor’s circumstances would have become a rule for everyone.

</details>

<p class="prompt-nav"><a href="/en/category/it-tech/articles/prompt/role-context-and-constraints">Lesson 3 · What can a photo tell you about a mug? →</a></p>
