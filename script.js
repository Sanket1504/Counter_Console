function createCounter() {
  let count = 0;

  return {
    inc() {
      count++;
      console.log("Count:", count);
    },
    dec() {
      count--;
      console.log("Count:", count);
    }
  };
}
const counter = createCounter();

document.getElementById("inc").onclick = counter.inc;
document.getElementById("dec").onclick = counter.dec;

