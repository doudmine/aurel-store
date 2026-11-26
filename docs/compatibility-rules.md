# System builder compatibility rules

These rules are implemented in `app/commerce/adapters/local/compatibility.ts`.
They read **only** explicit fields from `app/commerce/adapters/local/specs.sample.ts`,
which is fictional illustrative sample data. A missing value always produces
`unknown`; the builder never infers compatibility from absence of data.

| Check | Applies when | Rule | Result |
| --- | --- | --- | --- |
| Impedance | Loudspeaker and amplifier are selected | Parse the speaker's `impedance` and the amplifier's `supportedImpedance` range. Speaker value inside the range → compatible; outside → caution. | `compatible` / `caution` / `unknown` |
| Power headroom | Both publish power figures | Amplifier watts ÷ speaker watts between 0.5 and 2 → compatible; otherwise caution. This is a conservative sanity check, not a performance prediction. | `compatible` / `caution` / `unknown` |
| Phono stage | Analog source and amplifier are selected | Amplifier `hasPhonoInput === true` → compatible; `false` → caution (external stage needed); absent → unknown. | `compatible` / `caution` / `unknown` |

Accessories have no compatibility rule; they are included in the estimated
total only.

These checks are deliberately narrow. They do not claim real-world
compatibility, and the UI labels all specifications as fictional sample data.
