# 📈 Charts & Graphs Guide - LifeHub

## 🎨 Available Chart Types

### **Bar Charts** 📊
- **Best for**: Comparing discrete values
- **Visual**: Vertical bars with values on top
- **Colors**: Custom gradients per module
- **Hover**: Shows bar value

### **Line Graphs** 📈 ✨ NEW!
- **Best for**: Showing trends over time
- **Visual**: Connected line with area fill
- **Features**: 
  - Smooth curved lines
  - Shaded area below line
  - Grid lines for reference
  - Interactive data points
  - Hover tooltips

---

## 📊 Chart Types by Module

### 💰 Finance Module
- **Default**: Bar Chart
- **Shows**: Spending by category
- **Toggle**: Not available (bars better for comparison)
- **Colors**: Purple gradient

### 🎮 Habits Module
- **Default**: Line Graph 📈
- **Shows**: Daily habit completions over 7 days
- **Toggle**: ✅ Switch between Bar/Line
- **Colors**: Blue gradient (#667eea)
- **Tooltip**: "X habits" on hover

### 🌈 Mood Module
- **Type**: Distribution Chart (Pie-style legend)
- **Shows**: Mood percentages
- **Toggle**: Not available (distribution view only)
- **Colors**: Unique color per mood

### 💪 Fitness Module
- **Default**: Line Graph 📈
- **Shows**: Workout duration (minutes) over 7 days
- **Toggle**: ✅ Switch between Bar/Line
- **Colors**: Green gradient (#48bb78)
- **Tooltip**: "X min" on hover

### ⚡ Productivity Module
- **Default**: Line Graph 📈
- **Shows**: Tasks completed over 7 days
- **Toggle**: ✅ Switch between Bar/Line
- **Colors**: Purple gradient (#764ba2)
- **Tooltip**: "X tasks" on hover

---

## 🎯 How to Use Toggle Buttons

Each chart with toggle capability shows two buttons at the top:

```
📊 Bar  |  📈 Line
```

- **Click 📊 Bar** - Switch to bar chart view
- **Click 📈 Line** - Switch to line graph view
- **Active button** - Highlighted with gradient
- **Inactive button** - White background

### Toggle Available In:
✅ Habits Module
✅ Fitness Module  
✅ Productivity Module

### No Toggle:
❌ Finance (bars only)
❌ Mood (distribution only)

---

## 📈 Line Graph Features

### Interactive Elements

1. **Hover on Data Points**
   - Shows tooltip with exact value
   - Point expands on hover
   - Displays day + value

2. **Visual Elements**
   - **Line**: Main trend line (3px thick)
   - **Area**: Shaded region below line
   - **Grid**: Horizontal reference lines
   - **Points**: Circles at each data point
   - **Labels**: Day names below chart

3. **Responsive Design**
   - Scales with container
   - Maintains aspect ratio
   - Works on mobile/tablet/desktop

### Example Tooltips:
- Habits: "Mon: 3 habits"
- Fitness: "Tue: 45 min"
- Tasks: "Wed: 5 tasks"

---

## 🎨 Color Coding

### Line Colors by Module:
| Module | Color | Hex Code |
|--------|-------|----------|
| Habits | Blue | #667eea |
| Fitness | Green | #48bb78 |
| Productivity | Purple | #764ba2 |
| Finance | Purple | #667eea |

### Bar Colors:
- **Finance**: Purple gradient
- **Habits**: Blue gradient  
- **Fitness**: Green gradient
- **Productivity**: Purple gradient

---

## 💡 When to Use Each Chart Type

### Use **Bar Charts** when:
✅ Comparing multiple categories (Finance spending)
✅ Discrete data points
✅ Emphasizing individual values
✅ Need clear value labels

### Use **Line Graphs** when:
✅ Showing trends over time (Habits, Fitness, Tasks)
✅ Continuous data
✅ Identifying patterns
✅ Spotting ups/downs in progress

---

## 🔧 Technical Details

### Line Graph Rendering
- Uses SVG (Scalable Vector Graphics)
- Pure CSS/JS (no external libraries)
- viewBox: 0 0 100 100 (percentage-based)
- preserveAspectRatio: controlled per layer

### Data Format:
```javascript
{
    value: 5,           // Numeric value
    label: 'Mon',       // X-axis label
    raw: '5 habits'     // Tooltip text
}
```

### Chart Dimensions:
- Height: 250px
- Width: 100% (responsive)
- Padding: 30px top, 20px sides, 40px bottom

---

## 🎯 Chart Update Behavior

Charts auto-update when:
- ✅ You add new data
- ✅ You complete tasks/habits
- ✅ You log workouts
- ✅ You switch sections
- ✅ You toggle chart type

**No manual refresh needed!**

---

## 📱 Mobile Responsive

### Desktop (1024px+)
- Full chart with all labels
- Large interactive points
- Hover tooltips work

### Tablet (768px-1024px)
- Slightly smaller charts
- All features maintained
- Touch-friendly points

### Mobile (<768px)
- Compact chart view
- Larger touch targets
- Simplified labels
- Tap for tooltips

---

## 🎨 Customization Options

### Available in Code:
```javascript
renderLineChart(container, data, {
    color: '#667eea',      // Line color
    label: 'Value',        // Data label
    showArea: true,        // Fill below line
    showGrid: true         // Show grid lines
});
```

### Current Settings:
- **showArea**: ✅ Enabled (shaded fill)
- **showGrid**: ✅ Enabled (reference lines)
- **smooth**: ✅ Smooth line connections

---

## 🚀 Performance

### Optimizations:
- Lightweight SVG rendering
- No external chart libraries
- CSS transforms for animations
- Efficient data calculations
- Minimal DOM updates

### File Size Impact:
- CSS: +2KB for line graph styles
- JS: +3KB for rendering functions
- **Total overhead: ~5KB**

---

## 🎯 Best Practices

1. **Use Line Graphs for Trends**
   - Perfect for tracking progress over time
   - Shows patterns clearly
   - Easy to spot improvements

2. **Use Bar Charts for Comparison**
   - Better for side-by-side comparison
   - Clear individual values
   - Good for categories

3. **Toggle Based on Need**
   - Line: See overall trend
   - Bar: Compare specific days
   - Switch freely!

---

## 🔥 Quick Tips

### Get the Most from Line Graphs:
1. ✅ Log data daily for smooth trends
2. ✅ Hover on points for exact values
3. ✅ Look for upward trends (progress!)
4. ✅ Identify dips (areas to improve)
5. ✅ Use tooltips for specific days

### Visual Indicators:
- **Rising line** = Progress! 📈
- **Falling line** = Need attention 📉
- **Flat line** = Consistent 📊
- **Peaks** = Best days ⭐
- **Valleys** = Slow days 💤

---

## 📊 Example Use Cases

### Habits Module (Line Graph)
**What it shows**: Daily habit completion trend
**Why line graph**: See consistency patterns
**Insight**: Rising trend = building good habits!

### Fitness Module (Line Graph)
**What it shows**: Workout duration trend
**Why line graph**: Track activity consistency
**Insight**: Consistent peaks = great routine!

### Productivity Module (Line Graph)
**What it shows**: Task completion trend
**Why line graph**: Identify productive days
**Insight**: Higher lines = getting things done!

---

## 🎨 Visual Examples

### Line Graph Anatomy:
```
    Grid Lines (dashed) →  - - - - - - - - -
    Data Point (circle) →      ●
    Line (smooth) →           /  \
    Area (shaded) →         /▓▓▓▓\
    Label (day) →         Mon  Tue
```

### Toggle Buttons:
```
[📊 Bar] [📈 Line] ← Both available
   ↑        ↑
inactive  active (highlighted)
```

---

## 🎯 Summary

### Total Charts: 5
- Bar Charts: 4 (Finance + toggleable)
- Line Graphs: 3 (Habits, Fitness, Productivity)
- Distribution: 1 (Mood)

### Interactive Features:
- ✅ Toggle buttons (3 modules)
- ✅ Hover tooltips (all line graphs)
- ✅ Animated transitions
- ✅ Color-coded by module
- ✅ Auto-updating data

### Key Benefits:
- 📈 Better trend visualization
- 🎯 Pattern recognition
- 💡 Progress insights
- 🎨 Beautiful design
- ⚡ Lightweight & fast

---

**Now you have both Bar Charts AND Line Graphs to visualize your data in the best way!** 📊📈

Toggle between them anytime to see your data from different perspectives! 🚀
