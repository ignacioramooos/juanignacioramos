// Report v2 branch-current estimates. Inputs are all minutes, except Ah.
export function cycle(heat=3, cool=5, reserve=30, overhead=0){
 const charge=(5.82*heat+2.78*cool+overhead*(heat+cool))/60
 const usable=7*(1-reserve/100)
 return {charge, usable, count:usable/charge, minutes:usable*(heat+cool)/charge, watts:12*charge*60/(heat+cool)}
}
export function sensible(mass, rise, watts){
 const joules=mass*4190*rise
 return {joules,hours:joules/watts/3600}
}
