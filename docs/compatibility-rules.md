# System builder compatibility rules

Rules live in `app/commerce/adapters/local/compatibility.ts`. They read only
explicit audio specification fields. For the live store those values come from
Shopify product metafields (`custom.*`) mapped into `AudioSpecs`; products
without metafields have `specs: null`. Missing data always produces `unknown`.

| Check | Applies when | Rule | Result |
| --- | --- | --- | --- |
| Impedance | Loudspeaker and amplifier selected | Parse speaker `impedance` and amplifier `supportedImpedance`; inside range → compatible, outside → caution. | compatible / caution / unknown |
| Power headroom | Both publish power figures | Amplifier watts ÷ speaker watts between 0.5 and 2 → compatible, otherwise caution. Conservative sanity check only. | compatible / caution / unknown |
| Phono stage | Analog source and amplifier selected | Amplifier `hasPhonoInput` true → compatible; false → caution; absent → unknown. | compatible / caution / unknown |

The builder itself remains a local feature. Its product choices now reference
real Shopify handles and variant IDs, and "add system to cart" submits Hydrogen
cart forms for the selected products.
