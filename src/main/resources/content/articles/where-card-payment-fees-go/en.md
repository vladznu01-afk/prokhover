Imagine you spend **$100** at a shop. That’s the amount on your statement. In our example the shop keeps **$98** after fees. The other two dollars pay for several services. Some goes to the bank that issued your card, some to the card network, and some to the company that helps the shop accept card payments. A marketplace or point-of-sale platform can take a share too.

In [What Is Money?](/article/what-is-money), we looked at a bank balance as an entry in a bank’s records. Now let’s follow the entries behind one purchase and see who gets paid along the way.

## What happens when you tap your card?

The **issuer** is the bank that issued your card. The **acquirer** connects the shop to card payments and handles settlement on the merchant’s side. A **card network**, such as Visa or Mastercard, connects them. A **processor** handles payment messages, and a **payment gateway** or terminal takes the request from the shop. One provider may fill several roles, so there isn’t always a separate business for each step.

<figure class="money-diagram">
  <ol role="list">
    <li><strong>Shop</strong>The terminal or website sends a request to the acquirer or processor.</li>
    <li><strong>Card network</strong>Visa or Mastercard routes the request to the customer’s bank.</li>
    <li><strong>Customer’s bank</strong>Checks the transaction and sends its response back.</li>
  </ol>
  <figcaption>An authorization request travels along this route. The payment settles later.</figcaption>
</figure>

1. **Authorization.** The terminal or website sends a request to the merchant’s provider. It travels through the network to the issuer, which decides whether to approve it. Approval usually reserves the amount or reduces the balance available to spend.
2. **Capture.** The shop confirms how much to charge. At a typical checkout that may follow approval almost immediately. At a hotel or online shop it may happen later.
3. **Clearing and settlement.** The network helps reconcile transactions and figure out who owes what. The banks then settle, and the shop receives its payout on the agreed schedule. If fees are deducted from the payout, the amount it receives will be lower than the amount on your receipt. [Authorization, clearing and settlement — Mastercard](https://www.mastercard.com/eea/switching-services/our-technology/transaction.html)

## Who gets the two dollars?

Take a single transaction with made-up terms. The customer pays **$100**, the platform withholds **$2** from the merchant’s proceeds, and the platform pays its payment provider **$1.80**. Of that $1.80, just 30 cents in this example pay for the provider’s own services.

<figure class="money-diagram card-fees">
  <div class="card-fees-total"><strong>$100 purchase</strong><span aria-hidden="true">→</span><strong>$98 to the shop</strong></div>
  <strong class="card-fees-label">A closer look at the $2 fee</strong>
  <div class="card-fees-bar" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
  <dl>
    <div><dt>Customer’s bank</dt><dd>$1.20</dd></div>
    <div><dt>Card network</dt><dd>$0.30</dd></div>
    <div><dt>Acquiring and processing</dt><dd>$0.30</dd></div>
    <div><dt>Platform</dt><dd>$0.20</dd></div>
  </dl>
</figure>

- **$1.20 to the customer’s bank.** This is **interchange**. In the typical setup, the merchant’s acquirer pays it to the card issuer. The merchant covers the cost through its card acceptance fee. [How interchange works — Visa](https://www.visa.com/en-us/support/business/regulation-fees)
- **30 cents to the card network.** This is the **scheme fee**. In practice, networks may assess multiple charges, including charges to issuers and acquirers. Here we’re looking at the portion passed on to the merchant.
- **30 cents for acquiring and processing.** This pays for services on the merchant’s side, such as processing the payment and settling it. A single provider might earn all 30 cents in this example. If several companies are involved, their contracts determine how they share it.
- **20 cents to the platform.** It withheld $2 from the shop’s proceeds and paid the provider $1.80. The 20-cent difference comes before the platform’s other costs. A shop with its own acquiring agreement may have no separate platform fee. [How fees appear in Adyen reports](https://docs.adyen.com/platforms/reports-and-fees/)

The percentage depends on the denominator. **Thirty cents is 0.3% of the $100 purchase and 15% of the $2 fee.** It’s easy to confuse them when a report shows a single provider charge.

## Why one fee line can cover several payouts

**Adyen** is a payment provider. Like other providers, it can have different terms for different payment methods and customers. Under **Interchange++** pricing, the issuer’s interchange and the network’s charges are shown separately from the acquirer’s markup. Depending on the contract, there may also be a fixed processing charge. With a **blended rate**, the merchant sees a combined price, while the participants still settle their fees among themselves. [Adyen’s pricing explanation](https://www.adyen.com/pricing)

If a report only shows total fees, it can’t tell you the actual split between the issuer, network and processor. Look for the **Interchange**, **Scheme Fees**, **Markup** and, where applicable, **Processing** lines. To compare channels, calculate fees as a share of sales, then compare similar transactions: card type, transaction size, countries and contract terms. A flat 10 cents is 2% of a $5 purchase and 0.1% of a $100 purchase. [Adyen’s reference for reports and fee types](https://docs.adyen.com/platforms/reports-and-fees/)

A platform may subsidize payments for one merchant and charge another. If the first merchant gets the full $100 and the provider bills the platform $1.80, the platform bears that cost. Total payments volume alone can’t tell you how much the platform earned. You also need what it charged merchants and what it paid for processing.

## Why two identical receipts can cost different amounts

The price depends on the kind of card used, where the card was issued, where the seller is based, and whether the sale happened online or at a terminal. The contract, fixed charges and any currency conversion can also affect the total.

### A separate question about EU consumer cards

Set aside the hypothetical dollar amounts above. The next figures concern one component of an eligible transaction in the EU. They cannot be applied to every sale or used to infer the shop’s total fee.

For example, the EU’s baseline **interchange** caps for covered consumer cards are **0.2% on debit** and **0.3% on credit**. There are exclusions, including commercial cards. These figures apply to the fee between banks. The merchant also pays for network and provider services. [EU Regulation 2015/751, Articles 1, 3 and 4](https://eur-lex.europa.eu/eli/reg/2015/751/oj/eng)

If you’re the shopper, start with the amount on your receipt and statement. If you’re the merchant, compare gross sales with the payout and look at the itemized fees. That shows what went to the bank that issued the card, what went to the network, and what paid for the provider or platform.
