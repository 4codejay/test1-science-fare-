# 🧠 Bionic Reading Lab - Science Fair Project

## 📋 Overview
This is a complete web-based application for conducting reading speed experiments using the "Bionic Reading" technique. Perfect for science fair projects investigating how typography affects reading efficiency.

## 🎯 The Science
**Hypothesis:** Bolding the first portion of each word creates "artificial fixation points" that may increase reading speed and comprehension.

**Your Experiment:** Test whether different bolding percentages (30%, 50%, 70%) affect reading speed differently for various participants.

## 📁 Project Files
- `index.html` - Main webpage structure
- `styles.css` - All styling and animations
- `script.js` - Core functionality and data tracking
- `README.md` - This file!

## 🚀 How to Use

### Setup (Super Easy!)
1. **Download all files** to the same folder on your computer
2. **Double-click `index.html`** - it will open in your web browser
3. That's it! No installation needed.

### Running Experiments

#### For Participants:
1. **Paste test text** into the text box (or use the default paragraph)
2. **Adjust the slider** to set the bolding percentage
3. **Click "Start Reading Test"** to convert text to bionic format
4. **Read the text** at your normal pace
5. **Click "Finished Reading"** when done
6. Your results (Words Per Minute) will be recorded!

#### For You (The Researcher):
- **Export Data**: Click "Export Data as CSV" to get all results in a spreadsheet
- **Export Chart**: Save the visualization as an image for your poster
- **View Statistics**: Check the cards showing Average WPM, Total Trials, Best WPM

## 📊 Science Fair Presentation Tips

### The Hook
Set up your laptop/tablet at your booth with the app running. Let visitors test their own reading speed - people LOVE seeing their own data!

### Your Hypothesis Board
```
H₀ (Null): Bolding percentage has no effect on reading speed
H₁ (Alternative): There exists an optimal bolding percentage (40-50%) 
                  that maximizes reading speed
```

### Methodology
1. **Participants:** Test 20-30 people (mix of ages if possible)
2. **Control Group:** Half read normal text
3. **Experimental Groups:** Others read at 30%, 50%, 70% bolding
4. **Measure:** Words Per Minute (WPM) for each trial
5. **Same Passage:** Use the same text for all participants (included by default)

### Data Collection Strategy
- Run 3-5 trials per participant to account for practice effects
- Randomize which bolding percentage they get first
- Record age, reading habits (optional demographics)
- Note any participants with ADHD/dyslexia (with permission) for sub-analysis

## 📈 Analyzing Your Results

### In the Browser Console
Open Developer Tools (F12) and type:
```javascript
generateStatisticalSummary()
```

This gives you:
- Average WPM across all trials
- Standard deviation
- **Optimal bolding percentage** (the one with highest average WPM)
- Min/Max values

### For Your Report
1. **Graph:** Use the built-in chart showing WPM vs Trial Number
2. **Box Plot:** Create in Excel/Google Sheets with your exported CSV
3. **Bar Chart:** Compare average WPM at different bold percentages
4. **Scatter Plot:** Bold % (x-axis) vs WPM (y-axis)

## 🏆 What Makes This Project Stand Out

### The "Unobserved" Angle
Most people have heard of Bionic Reading, but **almost no one has quantified which ratio works best**. You're not just showing "it works" - you're finding the **optimal percentage**.

### Real-World Application
- Browser extension for ADHD students
- E-reader accessibility feature
- Reducing "information fatigue" in long articles
- Helping dyslexic readers

### Interactive Element
Unlike boring poster boards, visitors can **test it themselves** and see their results instantly. This engagement is memorable!

## 💡 Advanced Features (If You Want to Go Further)

### Add to Your Code:
1. **Participant IDs**: Track individuals across multiple trials
2. **Comprehension Test**: Add questions after reading to test understanding
3. **Eye Tracking**: Note where people's eyes move (if you have equipment)
4. **Different Fonts**: Test if font choice matters

### Possible Extensions:
- Test with different languages
- Compare children vs. adults
- Test with longer passages (500+ words)
- Try different bolding patterns (first 3 letters, first syllable, etc.)

## 🔧 Troubleshooting

### Chart Not Showing?
Make sure you're connected to the internet (it loads Chart.js from a CDN)

### Data Disappeared?
Data is saved in browser localStorage - don't clear your browser cache during the experiment!

### Export Not Working?
Some browsers block downloads. Try Chrome or Firefox.

## 📚 Key Talking Points for Judges

1. **Why This Matters:** "Information overload is a real problem. If we can help people read 10-20% faster without losing comprehension, that's hours saved per week."

2. **Your Findings:** "I found that [X]% bolding produced the highest average reading speed of [Y] WPM, which is [Z]% faster than normal text."

3. **Limitations:** "Sample size was limited to [N] participants. Future work could test larger groups and different age ranges."

4. **Real Impact:** "This could become a browser extension to help students with ADHD stay focused on long reading assignments."

## 🎨 Customization

### Change Colors
Edit `styles.css` and modify the gradient colors:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Change Default Text
Edit `index.html` and replace the paragraph in the `<textarea>` tag

### Adjust Bold Ratio Range
In `index.html`, change the slider:
```html
<input type="range" min="10" max="90" value="40" ...>
```

## 📝 Sample Science Fair Abstract

"This experiment investigates the effect of typographic bolding on reading speed. Using a custom web application, 25 participants read identical passages with varying bold percentages (30%, 50%, 70%, and control). Results showed that [X]% bolding increased reading speed by an average of [Y]% compared to normal text (p < 0.05). These findings suggest that strategic bolding could improve reading efficiency, particularly for individuals with attention difficulties."

## 🌟 Good Luck!

Remember:
- ✅ Test multiple people
- ✅ Keep careful records
- ✅ Export your data frequently
- ✅ Practice your presentation
- ✅ Have fun with it!

The best science projects are the ones where you're genuinely curious about the answer. Let your enthusiasm show!

---

**Questions?** Debug in the browser console (F12) or check if files are in the same folder.

**Pro Tip:** Bring a printed QR code linking to your project so judges can test it on their phones!
