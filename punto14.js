
export function sumar(a, b) {
  return a + b;
}
export function restar(a, b) {
  return a - b;
}
import { sumar, restar } from './math.js';
console.log("Suma 5 + 3 =", sumar(5, 3));     
console.log("Resta 10 - 4 =", restar(10, 4));  
{
  "type", "module"
}
<script type="module" src="app.js"></script>