export function required(val){ return val ? '' : 'Required'; }
export function minLen(val, n){ return val && val.length >= n ? '' : `Must be at least ${n}`; }
