# Xplares SeatMap

Biblioteca JavaScript independente de fornecedores para normalização e validação de mapas de assentos. Node.js 20+; sem dependências externas. [English](README.md).

## Uso

```js
import {normalizeSeatMap,summarizeSeatMap,exportSeatMap} from './src/index.js';
const mapa=normalizeSeatMap(['Disponível Assento, Fileira A, Número 1']);
console.log(summarizeSeatMap(mapa));
console.log(exportSeatMap(mapa));
```

## API

- parseSeatLabel: interpreta o formato de texto em português suportado.
- validateSeat: valida um registro estruturado.
- normalizeSeatMap: normaliza registros e rejeita duplicatas.
- summarizeSeatMap: calcula totais, ocupação e assentos para cadeirantes disponíveis.
- exportSeatMap: exporta JSON.

Fileiras: uma ou duas letras maiúsculas ASCII. Números: 1–999. Status: available ou occupied. Tipos: standard, wheelchair, companion, sofa-left, sofa-right. Entradas inválidas geram TypeError. A biblioteca não realiza reservas nem consultas externas.

## Demonstração

Na raiz do projeto, execute `python -m http.server 8000 --bind 127.0.0.1` e abra http://localhost:8000/demo/. Os dados são fictícios.

## Testes e contribuições

Execute `npm test`. Envie contribuições com testes reproduzíveis e dados fictícios. Não inclua dados pessoais ou credenciais. Licença MIT.

## Community / Comunidade

- [Contributing / Como contribuir](CONTRIBUTING.md)
- [Integration examples / Exemplos](examples/README.md)
- [Report a bug or request a feature](../../issues/new/choose)
