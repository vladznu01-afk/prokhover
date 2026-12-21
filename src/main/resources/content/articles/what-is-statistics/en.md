A shop says delivery takes eight days on average. Yet four of its last five orders arrived in two, three, three, and four days. The fifth took almost a month. Both accounts are right. To know when to expect a parcel, you need to ask **what story the number is telling**.

**Statistics** helps us collect observations, find patterns, and judge how confidently we can draw conclusions. The numbers below are made up for teaching. The charts show how separate observations come together into a picture.

## The mean and the median answer different questions

Imagine five deliveries that took **2, 3, 3, 4, and 28 days**. Each bar in the chart is one order. Its height shows how many days the parcel was in transit. The vertical scale starts at zero, so you can compare the heights directly.

<figure class="statistics-chart">
  <svg viewBox="0 0 400 255" role="img" aria-label="Five deliveries took 2, 3, 3, 4, and 28 days. The mean is 8 days and the median is 3 days." width="400" height="255">
    <use href="/articles/what-is-statistics/diagrams/charts.svg?v=2#delivery-grid"></use>
    <text x="47" y="23" fill="#233e36" font-size="16">Days</text>
    <text x="384" y="249" fill="#233e36" font-size="16" text-anchor="end">Order</text>
    <rect x="64" y="192.8" width="36" height="11.2" rx="3" fill="#2c7967"/>
    <rect x="130" y="187.2" width="36" height="16.8" rx="3" fill="#2c7967"/>
    <rect x="196" y="187.2" width="36" height="16.8" rx="3" fill="#2c7967"/>
    <rect x="262" y="181.6" width="36" height="22.4" rx="3" fill="#2c7967"/>
    <rect x="328" y="47.2" width="36" height="156.8" rx="3" fill="#b87430"/>
    <g><path d="M47 159.2H384" stroke="#79430e" stroke-width="2" stroke-dasharray="6 4"/><text x="51" y="152" fill="#79430e" font-size="16">Mean · 8</text></g>
    <g><path d="M47 187.2H384" stroke="#174e42" stroke-width="2"/><text x="190" y="182" fill="#174e42" font-size="16">Median · 3</text></g>
    <text x="346" y="41" fill="#79430e" font-size="16" text-anchor="middle">28</text>
  </svg>
</figure>

- **The mean is 8 days.** Add the five times and divide by five: 40 ÷ 5 = 8. The 28-day delivery pulls the mean up. This measure helps a shop estimate the total time that a batch of orders will spend in transit.
- **The median is 3 days.** Put the times in order and pick the middle number, the third of these five. Even if the last delivery took 40 days instead of 28, the middle would still be three days.

The median gives a shopper a better sense of the typical delivery in this example. If you want to know how often there are long delays, look at all the bars and ask what held up that fifth order. [Mean and median in OpenStax](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data)

Change only the 28-day delivery to eight days. Which measure moves?

<details>
<summary>Check the new mean and median</summary>
<p>The five values now total 20 days. Dividing by five gives a mean of four days. The middle order still took three days, so the median stays at three.</p>
</details>

A similar question comes up when comparing [holiday spending surveys](/article/christmas-holiday-spending). Check whether a figure describes the middle shopper, the average among shoppers who spent anything or the total for all retailers.

## Who was asked, and who was left out?

A city wants to know whether passengers are happy with its bus schedule. It puts a survey in its ticket app. App users can answer. People who buy paper tickets and do not use the app never see the question.

<figure class="statistics-chart">
  <svg viewBox="0 0 400 182" role="img" aria-label="Illustration: only some passengers can see a survey in the ticket app." width="400" height="182">
    <use href="/articles/what-is-statistics/diagrams/charts.svg?v=2#sample-grid"></use>
    <g fill="#233e36" font-size="16" text-anchor="middle"><text x="98" y="26">All passengers</text><text x="302" y="26">Can see the survey</text></g>
    <g>
      <circle cx="42" cy="62" r="8" fill="#96aaa0"/>
      <circle cx="70" cy="62" r="8" fill="#2c7967"/>
      <circle cx="274" cy="62" r="8" fill="#2c7967"/>
      <circle cx="98" cy="62" r="8" fill="#96aaa0"/>
      <circle cx="126" cy="62" r="8" fill="#2c7967"/>
      <circle cx="330" cy="62" r="8" fill="#2c7967"/>
      <circle cx="154" cy="62" r="8" fill="#96aaa0"/>
      <circle cx="42" cy="90" r="8" fill="#96aaa0"/>
      <circle cx="70" cy="90" r="8" fill="#96aaa0"/>
      <circle cx="98" cy="90" r="8" fill="#96aaa0"/>
      <circle cx="126" cy="90" r="8" fill="#96aaa0"/>
      <circle cx="154" cy="90" r="8" fill="#2c7967"/>
      <circle cx="358" cy="90" r="8" fill="#2c7967"/>
      <circle cx="42" cy="118" r="8" fill="#2c7967"/>
      <circle cx="246" cy="118" r="8" fill="#2c7967"/>
      <circle cx="70" cy="118" r="8" fill="#96aaa0"/>
      <circle cx="98" cy="118" r="8" fill="#2c7967"/>
      <circle cx="302" cy="118" r="8" fill="#2c7967"/>
      <circle cx="126" cy="118" r="8" fill="#96aaa0"/>
      <circle cx="154" cy="118" r="8" fill="#96aaa0"/>
      <circle cx="42" cy="146" r="8" fill="#96aaa0"/>
      <circle cx="70" cy="146" r="8" fill="#96aaa0"/>
      <circle cx="98" cy="146" r="8" fill="#96aaa0"/>
      <circle cx="126" cy="146" r="8" fill="#2c7967"/>
      <circle cx="330" cy="146" r="8" fill="#2c7967"/>
      <circle cx="154" cy="146" r="8" fill="#96aaa0"/>
    </g>
    <path d="M190 104H209m-6-6 6 6-6 6" fill="none" stroke="#37554c" stroke-width="2"/>
  </svg>
  <figcaption>Each dot represents a passenger. The right-hand group can see the survey in the app. The number of dots is illustrative.</figcaption>
</figure>

A **sample** is the group included in a study. Ask separately who could have been invited and who actually responded. Ten thousand app responses might describe the respondents well. To say something about all passengers, the city could also survey riders on different routes and at different times, including people who buy paper tickets. [AAPOR’s guide to survey research](https://aapor.org/standards-and-ethics/best-practices/)

For a real example of a survey that asks people to look back, see the [research on how quickly the holidays seem to return](/article/why-time-feels-faster-during-the-holidays).

## How past observations help estimate risk

Of 100 identical devices, 10 needed repair within a year. If the next batch runs under similar conditions, **10 out of 100**, or 10%, is a rough estimate of the risk for one device. It tells you what to expect across a group. It cannot tell you which device will break.

If each repair costs €120, the hundred devices cost €1,200 to repair altogether. That works out to €12 per device purchased, even though most owners spent nothing on repairs. That’s useful for budgeting. A new supplier or a shared manufacturing defect could make the earlier records a poor guide to future costs.

## Spotting a pattern and finding its cause

A kiosk records the temperature and its bottled-water sales each day. To make a **scatter plot**, find the temperature along the bottom, find the number of bottles along the left, and put a dot where they meet. The dot at 20 °C and 28 bottles represents one day.

<figure class="statistics-chart">
  <svg viewBox="0 0 400 255" role="img" aria-label="Scatter plot with temperature along the bottom and water sales on the left. Sales tend to be higher on hotter days." width="400" height="255">
    <use href="/articles/what-is-statistics/diagrams/charts.svg?v=2#scatter-grid"></use>
    <text x="47" y="23" fill="#233e36" font-size="16">Bottles</text>
    <text x="384" y="249" fill="#233e36" font-size="16" text-anchor="end">Temperature, °C</text>
    <circle cx="63.85" cy="172" r="6" fill="#2c7967"/>
    <circle cx="97.55" cy="154" r="6" fill="#2c7967"/>
    <circle cx="131.25" cy="148" r="6" fill="#2c7967"/>
    <circle cx="164.95" cy="160" r="6" fill="#2c7967"/>
    <circle cx="181.8" cy="124" r="6" fill="#2c7967"/>
    <circle cx="215.5" cy="136" r="6" fill="#2c7967"/>
    <circle cx="249.2" cy="104" r="6" fill="#2c7967"/>
    <circle cx="266.05" cy="116" r="6" fill="#2c7967"/>
    <circle cx="299.75" cy="80" r="6" fill="#2c7967"/>
    <circle cx="333.45" cy="92" r="6" fill="#2c7967"/>
    <circle cx="367.15" cy="54" r="6" fill="#2c7967"/>
  </svg>
  <figcaption>Each point represents one day. In this example, higher temperatures usually go with higher sales.</figcaption>
</figure>

The dots generally rise as you move to the right. The kiosk tended to sell more water on hotter days. That’s a **positive correlation**. The pattern is handy for stocking the kiosk, though some days don’t follow it. A nearby festival or a late opening could change sales. If a statistician fits a line to the dots to make a rough sales prediction, that’s a simple **regression**. It’s harder to rely on that line for temperatures outside the observed range.

Water and ice cream sales might also rise together. Heat could explain both. Rising water sales alone don’t establish that buying water makes someone buy ice cream. [Scatter plots and prediction in OpenStax](https://openstax.org/books/introductory-statistics-2e/pages/12-chapter-review)

## How to check whether a change worked

Suppose an editor changes a “Read next” button. Last week, 10% of readers clicked it. This week, 12% did. The button changed, but the articles and the mix of readers might have changed too.

In an **A/B test**, we show the old and new buttons to different visitors at the same time. We randomly choose a version for each visitor and keep it the same throughout the test. Each group has 1,000 people. The old button gets 100 clicks from 1,000 visitors, and the new one gets 120. That’s a difference of **2 percentage points**, or a 20% increase relative to the old 10% rate.

<figure class="statistics-chart">
  <svg viewBox="0 0 400 208" role="img" aria-label="Difference of 2 percentage points. The approximate 95% interval, from minus 0.7 to plus 4.7 points, crosses zero." width="400" height="208">
    <use href="/articles/what-is-statistics/diagrams/charts.svg?v=2#test-grid"></use>
    <text x="62" y="26" fill="#233e36" font-size="16">Difference, percentage points</text>
    <g stroke="#2c7967" stroke-width="3"><path d="M77.6 111H358.4 M77.6 101V121 M358.4 101V121"/></g>
    <circle cx="218" cy="111" r="7" fill="#174e42"/>
    <g fill="#233e36" font-size="16" text-anchor="middle"><text x="77.6" y="88">−0.7</text><text x="218" y="88">+2</text><text x="358.4" y="88">+4.7</text></g>
  </svg>
  <figcaption>Zero means equal click rates. The dot is the observed difference. The line is the approximate 95% confidence interval.</figcaption>
</figure>

Random assignment makes the comparison fairer. A repeat test could still produce slightly different numbers simply because the visitors change. A **confidence interval** helps show that uncertainty. In this example, a rough 95% interval runs from **−0.7 to +4.7 points**. It includes zero, so the result is compatible with no difference and with an improvement. This test on its own gives us little reason to declare a clear winner. [Comparing two proportions in OpenStax](https://openstax.org/books/introductory-statistics-2e/pages/10-introduction)

## Four questions to ask about the next number

1. **What did they calculate?** A mean, a median, a percentage of a group, or a change from an earlier value?
2. **Who did they count?** Who could be included in the data, and who could not?
3. **What did they compare it with?** The same conditions, another week, or a separate group?
4. **How sure are we?** Could chance or the way the data were collected have shifted the result?

The next time you see “Delivery takes eight days,” find out where that eight came from. Then you can tell what it means for you.

Inspired by Charles Wheelan’s [Naked Statistics](https://wwnorton.com/books/9780393089820).
