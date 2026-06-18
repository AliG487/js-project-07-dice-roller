# Dice Roller

![Status](https://img.shields.io/badge/status-completed-brightgreen)
![Level](https://img.shields.io/badge/level-beginner-yellow)

## 📋 Description

Simulate rolling dice. Users can roll standard dice, see results, and track statistics like most frequent rolls.

**Live Demo:** [View Live](https://alig487.github.io/js-project-07-dice-roller/)

## ✨ Features

- ✅ Dice rolling button
- ✅ Dice animation
- ✅ Dice result
- ✅ Total number of dice rolls
- ✅ Roll statistics
- ✅ Most frequent rolls

## 🎯 Technologies Used

- **HTML5** - Page structure
- **CSS3** - Styling
- **Vanilla JavaScript** - DOM manipulation and logic

## 📸 Screenshots

![Screenshot 1](img/screenshot-1.png)

![Screenshot 2](img/screenshot-2.png)

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/AliG487/js-project-07-dice-roller

# Navigate to project folder
cd js-project-07-dice-roller

# Open in browser
# Method 1: Direct open
open index.html

# Method 2: Using Python server
python -m http.server 8000
# Visit http://localhost:8000

# Method 3: VS Code Live Server
# Right-click index.html → Open with Live Server
```

## 📖 How to Use

1. Open the application in your browser
2. Click "Roll Dice" to roll the dice
3. See the results after rolling the dice

## 🎓 Key Concepts Learned

- **Random Number Generation** - How to generate random number with ranges
- **Counter Logic** - How to increment a counter with button clicks
- **Array Accumulation** - How to accumulate arrays
- **statistics calculation** - How to extract/calculate statistics from arrays and objects

## 🔄 Challenges Faced

### Challenge: Finding most frequent roll

```javascript
const greatestStat = Object.keys(stats).reduce((a, b) =>
  stats[a] > stats[b] ? a : b,
)
```

## 📚 Files Explained

- `index.html` - HTML structure with input field and greeting display
- `style.css` - Styling with gradient background
- `script.js` - JavaScript logic for greeting functionality

## ✅ Features Breakdown

| Feature             | Implementation                                                                |
| ------------------- | ----------------------------------------------------------------------------- |
| Dice Rolling        | `querySelector()`, `Math.random()` and `Math.floor()`                         |
| Dice animation      | `dice.classList.add("roll-animation") ` `dice.src = `${diceFaces[roll - 1]}`` |
| Dice results        | `element.textContent` property                                                |
| Roll statistics     | `stats[roll]++` array, object access                                          |
| Most frequent rolls | `Object.keys()` and `array.reduce()` methods                                  |

## 🔮 Future Improvements

1. **Roll history ** - showing last 10 rolls
2. **Multiple Rolls** - Select number of dice to roll
3. **Rolls Average** - Showing Average

## 🎯 Learning Outcomes

This project helped me understand:

- ✅ How to manipulate the DOM with JavaScript
- ✅ How to trigger animation
- ✅ How to generate random numbers with different ranges
- ✅ How to extract data from Objects and Arrays using Object and array methods
- ✅ How to build conditional logic

## 📝 License

MIT License - Feel free to use this project!

## 👨‍💻 Author

**Gohar Ali**

- GitHub: [@AliG487](https://github.com/AliG487)
- Email: engr.ali487@gmail.com

---

Made with ❤️ by Gohar Ali
