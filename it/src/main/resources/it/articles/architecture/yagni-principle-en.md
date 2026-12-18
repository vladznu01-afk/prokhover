# Stage 7 - YAGNI Principle

YAGNI means You Are Not Gonna Need It. It protects a project from speculative architecture: generic engines, unused extension points, abstract factories, and configuration systems created for requirements that might never arrive. Good architecture leaves room to change; it does not implement imaginary futures.

![Stage 7 - YAGNI Principle](/it-assets/images/architecture/yagni-principle.avif)

## Do we need a plugin system for one export format?

Customers have asked for a CSV download. Nobody has specified spreadsheet templates, PDF output or custom plugins. Start by writing down what a working CSV must preserve.

```csv
Product,Quantity
"Tea, black",2
Coffee,1
```

The comma in the product name is part of the value. Use a CSV writer and round-trip the file through a parser to verify two columns per row. Keep the order query independent of formatting. If a spreadsheet exporter becomes a real requirement, that separation lets both writers share the query.
