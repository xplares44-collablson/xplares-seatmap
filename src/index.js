const statuses = new Set(['available','occupied']);
const kinds = new Set(['standard','wheelchair','companion','sofa-left','sofa-right']);
export function parseSeatLabel(label) {
  if(typeof label !== 'string' || label.length > 256) throw new TypeError('Invalid seat label');
  const m = /^(Disponível|Ocupado) (?:(Acompanhante|Cadeirante|Sofá direito|Sofá esquerdo) )?Assento, Fileira ([A-Z]{1,2}), Número (\d{1,3})$/u.exec(label.trim());
  if(!m) throw new TypeError('Unsupported seat label');
  const types = {'Acompanhante':'companion','Cadeirante':'wheelchair','Sofá direito':'sofa-right','Sofá esquerdo':'sofa-left'};
  return validateSeat({row:m[3],number:Number(m[4]),status:m[1]==='Disponível'?'available':'occupied',kind:types[m[2]]??'standard'});
}
export function validateSeat(seat) {
  if(!seat || typeof seat !== 'object' || typeof seat.row !== 'string' || !/^[A-Z]{1,2}$/.test(seat.row) || !Number.isInteger(seat.number) || seat.number<1 || seat.number>999 || !statuses.has(seat.status) || !kinds.has(seat.kind)) throw new TypeError('Invalid seat');
  return {id:seat.row+seat.number,row:seat.row,number:seat.number,status:seat.status,kind:seat.kind};
}
export function normalizeSeatMap(seats) {
  if(!Array.isArray(seats) || seats.length>10000) throw new TypeError('Expected up to 10000 seats');
  const seen=new Set();
  return seats.map(raw=>{const s=typeof raw==='string'?parseSeatLabel(raw):validateSeat(raw);if(seen.has(s.id))throw new TypeError('Duplicate seat: '+s.id);seen.add(s.id);return s;});
}
export function summarizeSeatMap(seats) {
  const map=normalizeSeatMap(seats);
  const available=map.filter(s=>s.status==='available').length;
  return {total:map.length,available,occupied:map.length-available,availableWheelchair:map.filter(s=>s.kind==='wheelchair'&&s.status==='available').length,occupancyRate:map.length?(map.length-available)/map.length:0};
}
export function exportSeatMap(seats) {return JSON.stringify(normalizeSeatMap(seats),null,2);}
