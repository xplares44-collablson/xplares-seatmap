# Xplares SeatMap

[Português (Brasil)](README.pt-BR.md) · [CI results](../../actions)

A small, dependency-free JavaScript library for normalizing seat inventory supplied by authorized applications. Version 0.1.0. Node.js 20+.

## Quick start

```js
import { normalizeSeatMap, summarizeSeatMap, exportSeatMap } from './src/index.js';
const seats = normalizeSeatMap([
  'Disponível Assento, Fileira A, Número 1',
  { row: 'A', number: 2, status: 'occupied', kind: 'standard' }
]);
console.log(summarizeSeatMap(seats));
console.log(exportSeatMap(seats));
```

## API

- `parseSeatLabel(label)`: parses the supported Portuguese label format.
- `validateSeat(seat)`: validates structured input and returns a canonical record.
- `normalizeSeatMap(seats)`: accepts labels or records, rejects duplicate IDs.
- `summarizeSeatMap(seats)`: counts available, occupied and available wheelchair seats; occupancyRate is a fraction from 0 to 1.
- `exportSeatMap(seats)`: returns formatted JSON.

Rows must be one or two uppercase ASCII letters; numbers 1–999. Statuses: available, occupied. Kinds: standard, wheelchair, companion, sofa-left, sofa-right. Unsupported input throws TypeError. Selected/reserved/unknown states are not inferred. IDs are unique within one map, not across venues or sessions. No network access, booking or scraping is implemented. Data is a snapshot, not a reservation guarantee.

## Tests

Run `npm test`. No dependency installation required.

## Contributing

Propose changes with synthetic fixtures, reproducible tests and no private data. Do not submit credentials or real customer information.

## License and status

MIT license. Package publication is disabled via `private: true`. No adoption or external contribution metrics are claimed.

## Interactive demo

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open http://localhost:8000/demo/. Toggle seats, validate JSON and export normalized records. All sample data is synthetic. GitHub Pages hosting is not required for local use.

CI runs the tests on Node.js 20, 22 and 24.

## Community / Comunidade

- [Contributing / Como contribuir](CONTRIBUTING.md)
- [Integration examples / Exemplos](examples/README.md)
- [Report a bug or request a feature](../../issues/new/choose)
