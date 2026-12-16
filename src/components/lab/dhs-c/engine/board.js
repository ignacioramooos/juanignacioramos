// Shared source of truth for the mechanical model, circuit schedule and KiCad export.
// Origin = upper left when looking at the components. All distances in mm.
export const size = [200,140]
export const parts = []
export const holes = [[5,5],[195,5],[5,135],[195,135]]
const part = (ref,type,value,x,y,w,h,pads) => parts.push({ref,type,value,x,y,w,h,pads})
const pitch=(nets,step,y=0)=>nets.map((net,i)=>[net,(i-(nets.length-1)/2)*step,y])
const terminal=(ref,x,y,name,nets)=>part(ref,'terminal',name,x,y,nets.length*5.08,8,pitch(nets,5.08))
const pair=(ref,type,value,x,y,d,a,b)=>part(ref,type,value,x,y,d+1,3.2,[[a,-d/2,0],[b,d/2,0]])
const header=(ref,x,name,nets)=>part(ref,'header',name,x,133,nets.length*2.54,5,pitch(nets,2.54))
terminal('J1',17,8,'PV input',['PV','GND'])
terminal('J2',48,8,'Bank A',['A','GND'])
terminal('J3',76,8,'Bank B',['B','GND'])
terminal('J4',117,8,'Pump',['PUMP','GND'])
terminal('J5',148,8,'Heat',['HEAT','GND'])
terminal('J6',179,8,'TEC',['TEC','GND'])
// Controller daughtercards use explicitly specified four-pad interfaces.
function power(ref,type,name,x,y,w,h,a,b) {
  part(ref,type,name,x,y,w,h,[[a,-w/2+3,-h/2+3],['GND',-w/2+3,h/2-3],[b,w/2-3,-h/2+3],['GND',w/2-3,h/2-3]])
}
power('M1','charger','Solar charger',26,66,44,28,'PV','CHG')
power('M2','buck','5 V buck',26,105,44,24,'AUX','V5')
// K1 is a mechanically linked, break-before-make transfer cartridge.
// All cartridges have 12 V coils. K2 and K3 open before each changeover.
part('K1','transfer','Bank transfer',62,34,29,22,[
  ['A',-10,-8],['B',10,-8],['TO_CHG',-10,-2],['TO_BUS',10,-2],
  ['B',-10,4],['A',10,4],['AUX',-4,8],['SEL',4,8]])
for(const [i,x,name,a,b,permit] of [
  [2,28,'Charge','CHG','TO_CHG','AUX'],[3,93,'Bus','TO_BUS','BUS','AUX'],
  [4,119,'Pump','PF','PUMP','AUX'],[5,150,'Heaters','HF','HEAT','WET_OK'],[6,181,'Peltier','TF','TEC','FLOW_OK']]){
  part('K'+i,'relay',name,x,34,21,18,[[a,-7,-6],[b,7,-6],[permit,-5,6],['DR'+i,5,6]])
}
for(const [i,x,net] of [[1,117,'PF'],[2,148,'HF'],[3,179,'TF']])
  part('F'+i,'fuse',net+' branch',x,54,19,6,[['BUS',-7,0],[net,7,0]])
pair('D1','diode','OR A',57,57,10,'A','OR')
pair('D2','diode','OR B',57,64,10,'B','OR')
part('F4','fuse','Control',60,75,19,6,[['OR',-7,0],['AUX',7,0]])
pair('D3','diode','Pump clamp',117,18,10,'GND','PUMP')
terminal('J7',148,70,'Wet + thermal loop',['AUX','WET_OK'])
terminal('J8',179,70,'Flow + thermal loop',['AUX','FLOW_OK'])
// U1 classic Nano, USB facing left. Numbering starts at TX1.
part('U1','nano','Nano',102,108,45,19,[
  ...pitch(['TX','RX','RST','GND','D2','D3','D4','D5','D6','D7','D8','D9','D10','D11','D12'],2.54,-7.62).map(([n,x,y])=>[n,-x,y]),
  ...pitch(['D13','3V3','AREF','A0','A1','A2','A3','A4','A5','A6','A7','V5','RST','GND','VIN'],2.54,7.62)
])
// ULN2803A (DIP18), pin 1 bottom left, common clamp to AUX.
part('U2','dip','ULN2803A',101,77,23,10,[
 ...pitch(['D5','D6','D7','D9','D10','D11','GND','GND','GND'],2.54,3.81),
 ...pitch(['AUX','NC17A','NC17B','DR6','DR5','DR4','DR3','DR2','SEL'],2.54,-3.81).reverse()
])
part('RN1','array','6 × 47k pull-down',101,91,18,3,pitch(['GND','D5','D6','D7','D9','D10','D11'],2.54))
for(const [i,y,n,bank] of [[1,88,'A0','A'],[3,104,'A1','B']]){
 pair('R'+i,'resistor','12k',62,y,10,bank,n)
 pair('R'+(i+1),'resistor','4k7',62,y+6,10,'GND',n)
 pair('C'+i,'ceramic','100n',72,y+3,2.54,n,'GND')
}
pair('C2','ceramic','100n',119,122,2.54,'V5','GND')
pair('C4','cap','100u',131,110,3.5,'V5','GND')
pair('C5','cap','220u',58,119,3.5,'AUX','GND')
header('J9',23,'Levels',['GND','D2','D3','GND'])
header('J10',48,'Light + heat',['V5','A2','A3','GND'])
header('J11',80,'Telemetry',['V5','GND','A4','A5','A6','A7'])
header('J12',105,'Service',['GND','D4','D8','D12'])
header('J13',141,'Indicators',['LED','GND','V5','TX','RX'])
header('J14',175,'Flow / hot',['V5','GND','A6','A7'])
pair('R5','resistor','1k',139,121,10,'D13','LED')
pair('R6','resistor','1k',170,110,10,'V5','L')
pair('LD1','led','Power',183,110,2.54,'L','GND')
part('SW1','switch','Reset',178,91,7,7,[['RST',-2.54,0],['GND',2.54,0]])
export const padList=parts.flatMap(p=>p.pads.map(([net,x,y],i)=>({
  ref:p.ref,pin:i+1,net,x:p.x+x,y:p.y+y,
  diameter: p.ref==='D3'||['transfer','relay','fuse','terminal','charger','buck'].includes(p.type)?3:1.65
})))
