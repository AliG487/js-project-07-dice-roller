const dice = document.querySelector(".diceFace")
const btnRoll = document.querySelector("#rollBtn")
const result = document.querySelector("#result")
const mostFrequent = document.querySelector("#mostFrequent")
const totalRolls = document.querySelector("#total-rolls")

let numberOfRolls = 0
const diceFaces = [
  "img/dice-1.png",
  "img/dice-2.png",
  "img/dice-3.png",
  "img/dice-4.png",
  "img/dice-5.png",
  "img/dice-6.png",
]

let stats = {
  1: 0,
  2: 0,
  3: 0,
  4: 0,
  5: 0,
  6: 0,
}
btnRoll.addEventListener("click", () => {
  const roll = Math.floor(Math.random() * 6) + 1
  numberOfRolls++
  //Dice animation
  dice.classList.add("roll-animation")
  setTimeout(() => {
    dice.classList.remove("roll-animation")
  }, 300)

  //Update dice face. Have to subtract 1 as array index start at zero
  dice.src = `${diceFaces[roll - 1]}`

  // Show result
  result.textContent = `You rolled a ${roll}`
  totalRolls.textContent = `Total Rolls: ${numberOfRolls}`
  // Update statistics
  stats[roll]++

  for (let i = 1; i <= 6; i++) {
    document.getElementById(`count${i}`).textContent = stats[i]
  }

  // Find most frequent roll
  const greatestStat = Object.keys(stats).reduce((a, b) =>
    stats[a] > stats[b] ? a : b,
  )
  mostFrequent.textContent = `Most frequent roll: ${greatestStat} (${stats[greatestStat]} times)`
})
