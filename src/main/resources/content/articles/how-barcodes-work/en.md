Yesterday a bag of coffee cost 150 crowns. Today it’s on sale for 120. The bag still has exactly the same black bars on it. How does the checkout know the new price?

On a standard bag of coffee the barcode carries a **product number**. The checkout uses it to find a record in the store’s database. Once the store changes the price in that record, the next bag with the same number rings up at 120 crowns. Some items sold by weight and some coupons follow [special rules that allow a price or value in the code](https://support.gs1.org/support/solutions/articles/43000734158-are-the-description-and-price-of-the-item-included-in-the-barcode-).

## What do the 13 digits under the bars mean?

![Parts of the product number on a package](/images/how-barcodes-work-point-1.avif)

An **EAN-13** barcode has 13 digits printed below the bars. These give you the same number the scanner reads. If a wrinkle stops the scanner from reading the bars, a cashier can type in the digits.

GS1, the organisation that sets international identification standards, allocates ranges of numbers. The opening digits identify the GS1 organisation that allocated the range. They form part of the company prefix. Company prefixes vary in length, so counting the digits alone won’t tell you where the company’s item reference begins.

A company assigns separate numbers to its 250 g and 500 g bags of coffee. The opening digits can be the same even if the coffee was roasted in different countries. [GS1 explains why the prefix cannot tell you where a product was made](https://support.gs1.org/support/solutions/articles/43000734188).

## How does a scanner read the bars?

![A scanner reading the barcode on a package](/images/how-barcodes-work-point-4.avif)

Imagine a laser beam sweeping across the bars. The white background reflects more light than the black ink. A light sensor converts the changes in reflected light into an electrical signal.

![The signal changes as the beam crosses a dark bar and a light space](/images/how-barcodes-work-point-5.avif)

At a constant speed the beam takes longer to cross a wide bar than a narrow one. The scanner compares the widths of both the bars and the spaces. Their patterns tell it which digits to report. Blank margins called **quiet zones** separate the code from the package design. A sticker too close to the bars can interfere with a scan even when every digit is visible. [How GS1 defines EAN/UPC symbols](https://ref.gs1.org/standards/genspecs/12.0.0/#page=206).

## What does the last digit check?

The thirteenth digit helps detect mistakes. You can work it out from the first twelve. Take the example **4006381333931** and cover the final 1.

1. Add the digits in odd positions from the left. You get 4 + 0 + 3 + 1 + 3 + 9 = 20.
2. Add the digits in even positions. You get 0 + 6 + 8 + 3 + 3 + 3 = 23.
3. The GS1 rule gives the second sum triple weight. Add the two contributions to get 20 + 3 × 23 = 89.

Adding **1** brings the total to 90, a multiple of ten. That’s the 1 printed at the end. If the total already ends in zero, the check digit is zero. Try another number with the [GS1 check digit calculator](https://www.gs1.org/services/check-digit-calculator).

Change only the first 4 to a 5. What check digit would the changed number need?

<details>
<summary>Recalculate the final digit</summary>
<p>The weighted sum rises by one, from 89 to 90. The next multiple of ten is already there, so the new check digit would be 0.</p>
</details>

The scanner finds the price before you tap a card. Then [a different system moves the money](/article/where-card-payment-fees-go).

If the cashier types 5 instead of the initial 4, the total including the original check digit becomes 91. The check catches the error. If the store forgot to enter the discount, the number still passes and the checkout displays yesterday’s price. That’s when it pays to compare the shelf label with your receipt.
