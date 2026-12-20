import {normalizeSeatMap,summarizeSeatMap,exportSeatMap} from '../src/index.js';
const seats=normalizeSeatMap(['Disponível Assento, Fileira A, Número 1',{row:'A',number:2,status:'occupied',kind:'standard'}]);
console.log(summarizeSeatMap(seats));
console.log(exportSeatMap(seats));
