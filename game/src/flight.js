// Convert sampled controls into a stable, gently forgiving flight response.
export function normalizeControls(roll,pitch,throttle){return{roll:Math.max(-1,Math.min(1,roll)),pitch:Math.max(-1,Math.min(1,pitch)),throttle:Math.max(-1,Math.min(1,throttle))}}
export function compassName(degrees){return['N','NE','E','SE','S','SW','W','NW'][Math.round((((degrees%360)+360)%360)/45)%8]}
