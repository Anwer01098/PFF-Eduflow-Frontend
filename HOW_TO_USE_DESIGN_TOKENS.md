# 🎨 How to Use Design Tokens in Figma - Exact Step-by-Step Guide

## What Are Design Tokens?

Design tokens are **reusable design values** (colors, spacing, fonts, etc.) that ensure consistency across your entire design.

Instead of using random colors like `#5F7A9F`, you use tokens like `primary-blue` or `spacing-16`.

---

## 📋 Two Methods to Use Tokens

### **Method 1: Manual (No Plugins Needed) ⭐ EASIEST**
### **Method 2: Automated (With Plugin)**

---

## 🎯 METHOD 1: MANUAL COPY/PASTE (Step-by-Step)

### **STEP 1: Open the Tokens File**

1. Open `FIGMA_DESIGN_TOKENS.json` file
   - You can view it in VS Code, GitHub, or any text editor
2. Keep it open in a **second window** or **second monitor**

### **STEP 2: Create Color Styles in Figma**

**In Figma:**

1. Open your design file
2. Click **Assets** (left panel) → Click the **+** icon next to "Colors"
3. A new color swatch appears
4. Click it to edit

**For example - Creating "Primary Blue":**

```
From JSON file, find:
  "blue": {
    "600": "#0284C7"
  }

In Figma:
  1. Click the color swatch
  2. Paste color: #0284C7
  3. Rename to: "Blue / 600" or "Primary Blue"
  4. Click ✓ Save
```

**Repeat for ALL colors from JSON:**

```
Colors to create:

PRIMARY:
  □ Primary Brand          #030213
  □ White                  #FFFFFF

BLUE:
  □ Blue 50                #F0F9FF
  □ Blue 100               #E0F2FE
  □ Blue 200               #BAE6FD
  □ Blue 500               #0EA5E9
  □ Blue 600               #0284C7  (main CTA button)
  □ Blue 700               #0369A1

GRAY:
  □ Gray 50                #F9FAFB  (light bg)
  □ Gray 100               #F3F3F5  (input bg)
  □ Gray 200               #E5E5EA  (borders)
  □ Gray 500               #717182  (text)
  □ Gray 600               #515159
  □ Gray 900               #1F1F23

SEMANTIC:
  □ Success Green          #10B981
  □ Error Red              #D4183D
  □ Warning Yellow         #FBBF24
  □ Info Blue              #0EA5E9

GRADIENTS: (create as strokes/fills)
  □ Blue to Indigo         #0284C7 → #4C1D95
  □ Green to Emerald       #10B981 → #059669
  □ Purple to Indigo       #7C3AED → #4C1D95
  □ Orange to Amber        #F97316 → #F59E0B
```

**Quick Visual Guide:**

```
┌─ Assets Panel (Left)
├─ Colors ➕
│  ├─ 🔷 Primary Brand      #030213
│  ├─ ⚪ White              #FFFFFF
│  ├─ 🔵 Blue 600          #0284C7
│  ├─ 🟢 Success Green      #10B981
│  ├─ 🔴 Error Red         #D4183D
│  └─ ... (all other colors)
```

---

### **STEP 3: Create Typography Styles**

**In Figma Assets:**

1. Click **Typography** (left panel) → Click **+** to add new text style

**For example - Creating "H1 Heading":**

```
From JSON file, find:
  "h1": {
    "fontSize": 28,
    "fontWeight": 700,
    "lineHeight": 1.5,
    "letterSpacing": 0
  }

In Figma:
  1. Click Assets → Typography → ➕
  2. Name it: "Heading / H1" or "H1"
  3. Font: Inter
  4. Size: 28px
  5. Weight: Bold (700)
  6. Line Height: 1.5
  7. Letter Spacing: 0
  8. Click ✓ Save
```

**Create ALL typography styles:**

```
HEADINGS:
  □ H1            28px    Bold (700)     Line-height 1.5
  □ H2            20px    Medium (500)   Line-height 1.5
  □ H3            18px    Medium (500)   Line-height 1.5
  □ H4            16px    Medium (500)   Line-height 1.5

BODY TEXT:
  □ Body Regular  16px    Regular (400)  Line-height 1.5
  □ Body Medium   16px    Medium (500)   Line-height 1.5

LABELS:
  □ Label         14px    Medium (500)   Line-height 1.5
  □ Small         14px    Regular (400)  Line-height 1.5

CAPTION:
  □ Caption       12px    Regular (400)  Line-height 1.5
```

**Quick Visual Guide:**

```
┌─ Assets Panel (Left)
├─ Typography ➕
│  ├─ 📝 Heading / H1     28px Bold
│  ├─ 📝 Heading / H2     20px Medium
│  ├─ 📝 Body Regular     16px Regular
│  ├─ 📝 Label            14px Medium
│  └─ 📝 Caption          12px Regular
```

---

### **STEP 4: Setup Grid (8px Spacing System)**

**In Figma:**

1. Click **File** (top left) → **Preferences**
2. Go to **Guides & Rulers**
3. Enable **Layout Grid**
4. Set:
   - Grid Type: **Rectangular**
   - Grid Size: **8px** ✅
   - Color: Light gray
   - Opacity: 10%

This ensures all spacing follows the 8px grid from your JSON.

---

### **STEP 5: Use Tokens When Creating Components**

Now that you have all tokens set up, **use them in your designs:**

#### **Example 1: Create a Button Component**

1. Draw a rectangle (100px × 40px)
2. **Color**: Click fill → Choose "Blue 600" (from your color styles)
3. **Text**: Add text "Get Started"
   - Select text → Apply "Body Medium" typography style
4. **Rounded corners**: 10px
5. **Padding**: 16px horizontal, 12px vertical (from JSON spacing)
6. Right-click → **Create component**

#### **Example 2: Create an Input Field**

1. Draw rectangle (300px × 44px)
2. **Border**: 1px color "Gray 200"
3. **Background**: "Gray 50" color
4. **Border radius**: 10px
5. Add text placeholder
   - Typography: "Body Regular"
   - Color: "Gray 500"
6. Create component

#### **Example 3: Create a Card**

1. Draw rectangle (300px × 400px)
2. **Fill**: "White" color
3. **Border**: 1px "Gray 200"
4. **Border radius**: 24px
5. **Padding**: 24px (from JSON)
6. Add title text
   - Typography: "H3"
   - Color: "Primary Brand"
7. Add body text
   - Typography: "Body Regular"
   - Color: "Gray 500"
8. Create component

---

## 🔌 METHOD 2: AUTOMATED WITH PLUGIN (Faster)

### **Option A: Using "Tokens Studio for Figma" (Recommended)**

#### **Step 1: Install Plugin**

1. In Figma, click **Assets** (left panel)
2. Click **Plugins** → **Browse all plugins**
3. Search: **"Tokens Studio for Figma"**
4. Click **Install**
5. Go back to your file
6. **Plugins** (top menu) → **Tokens Studio for Figma** → **Open**

#### **Step 2: Import JSON File**

1. Tokens Studio opens on right panel
2. Click **⚙️ Settings**
3. Click **📁 Import tokens**
4. Select your `FIGMA_DESIGN_TOKENS.json` file
5. Click **Import** ✅

**That's it!** The plugin automatically creates:
- ✅ All color styles
- ✅ All typography styles
- ✅ All spacing tokens
- ✅ All shadow definitions

#### **Step 3: Use Tokens in Your Design**

When creating a button:
1. Select shape
2. In Tokens Studio panel → Colors
3. Click on token (e.g., "blue/600")
4. It applies automatically! ✅

---

### **Option B: Using "Design Tokens" Plugin**

1. **Plugins** → **Browse all plugins**
2. Search: **"Design Tokens"**
3. Install it
4. **Plugins** → **Design Tokens** → **Open**
5. Click **Upload JSON file**
6. Select `FIGMA_DESIGN_TOKENS.json`
7. All tokens import automatically ✅

---

## 📊 Real-World Example: Building a Login Page

### **Without Tokens (❌ Wrong):**
```
Button fill color: #0284C7
Text color: #FFFFFF
Padding: 16px
Font: Inter 16px Medium
Border radius: 10px

Input fill color: #F3F3F5
Input border: 1px #E5E5EA
Input text: 16px Regular
Border radius: 10px

Card background: #FFFFFF
Card border: 1px #E5E5EA
Border radius: 24px
```

### **With Tokens (✅ Correct):**
```
Button:
  - Fill: Blue / 600 token
  - Text: White token
  - Padding: 16px (from spacing token)
  - Font: Body Medium token
  - Radius: 10px (from radius token)

Input:
  - Fill: Gray / 100 token
  - Border: Gray / 200 token
  - Text: Body Regular token
  - Radius: 10px (from radius token)

Card:
  - Background: White token
  - Border: Gray / 200 token
  - Radius: 24px (from radius token)
```

**Benefits:**
- ✅ Change Blue 600 color once → updates ALL buttons
- ✅ Change Body Regular font → updates ALL body text
- ✅ Consistency across entire design
- ✅ Easy to scale/update

---

## 🎯 Quick Reference: Token Usage

### **Colors - Where to Apply:**

```
Blue 600 (#0284C7):
  ├─ Button backgrounds (primary CTA)
  ├─ Link text colors
  ├─ Active/focus states
  └─ Icon accents

Gray 100 (#F3F3F5):
  ├─ Input field backgrounds
  ├─ Subtle section backgrounds
  └─ Placeholder fill colors

Gray 200 (#E5E5EA):
  ├─ Input borders
  ├─ Card borders
  ├─ Divider lines
  └─ Light element borders

White (#FFFFFF):
  ├─ Card backgrounds
  ├─ Text backgrounds
  └─ Buttons (secondary)

Gray 500 (#717182):
  ├─ Body text
  ├─ Descriptions
  └─ Secondary labels
```

### **Typography - Where to Apply:**

```
H1 (28px Bold):
  ├─ Page titles
  └─ Major section headings

H2 (20px Medium):
  ├─ Section titles
  └─ Card headers

H3 (18px Medium):
  ├─ Subsection titles
  └─ Component headers

Body Regular (16px Regular):
  ├─ Paragraphs
  ├─ Descriptions
  ├─ Form labels
  └─ Default text

Label (14px Medium):
  ├─ Smaller section titles
  ├─ Badge text
  └─ Metadata labels

Caption (12px Regular):
  ├─ Helper text
  ├─ Timestamps
  └─ Footnotes
```

### **Spacing - Where to Apply:**

```
Base Unit: 8px

Common spacing values:
  8px   (1 unit) - small gaps
  12px  (1.5 unit) - component padding
  16px  (2 units) - medium padding
  24px  (3 units) - card padding
  32px  (4 units) - section spacing
  48px  (6 units) - large section spacing
  64px  (8 units) - major layout spacing
```

---

## ⚡ Pro Tips

### **Tip 1: Component Variants**
Create button variants using the same tokens:
```
Button/Primary/Medium
  ├─ Fill: Blue 600
  ├─ Text: White
  ├─ Padding: 12px 16px

Button/Primary/Large
  ├─ Fill: Blue 600
  ├─ Text: White
  ├─ Padding: 12px 24px

Button/Secondary/Medium
  ├─ Fill: Transparent
  ├─ Border: Blue 600
  ├─ Text: Blue 600
  ├─ Padding: 12px 16px
```

### **Tip 2: Maintain Consistency**
When updating a token:
1. Update in ONE place (color style)
2. ALL components using that style update automatically
3. No hunting for hardcoded values

### **Tip 3: Document Your Tokens**
Create a "Design System" page in Figma showing:
- All color tokens with hex values
- All typography styles
- All spacing values
- Component examples

### **Tip 4: Layer Your Tokens**
Create token hierarchy:
```
Primary Brand
  ├─ Primary Blue (main CTA)
  ├─ Primary Blue / Hover (darker)
  └─ Primary Blue / Disabled (lighter)

Gray Neutral
  ├─ Gray 50 (lightest)
  ├─ Gray 100
  ├─ Gray 200
  └─ Gray 900 (darkest)
```

---

## 🔄 Workflow Summary

```
┌─────────────────────────────────────────┐
│ 1. Open FIGMA_DESIGN_TOKENS.json        │
│    (in another window/tab)              │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│ 2. Choose your method:                  │
│    A) Manual copy/paste (30 min)        │
│    B) Use Tokens Studio plugin (5 min)  │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│ 3. Create all tokens in Figma:          │
│    ✅ Color styles                      │
│    ✅ Typography styles                 │
│    ✅ Setup 8px grid                    │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│ 4. Build components using tokens:       │
│    ✅ Buttons                           │
│    ✅ Inputs                            │
│    ✅ Cards                             │
│    ✅ All UI elements                   │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│ 5. Build pages using components:        │
│    ✅ Landing page                      │
│    ✅ Auth pages                        │
│    ✅ Dashboards                        │
└─────────────────────────────────────────┘
```

---

## ✅ Verification Checklist

Before using your design system, verify:

- [ ] All color styles created and named correctly
- [ ] All typography styles with correct sizes/weights
- [ ] 8px grid enabled
- [ ] At least 5 button component variants created
- [ ] Input field component created
- [ ] Card component created
- [ ] One full page (Landing or Auth) built with components
- [ ] All components use color/typography tokens (NO hardcoded colors)
- [ ] Spacing follows 8px multiples

---

## 🆘 Troubleshooting

**Q: I applied a color but it doesn't match the token**
A: Make sure you selected the correct color style from Assets, not just any color

**Q: My spacing doesn't look right**
A: Check if you're using the spacing values from JSON (8, 12, 16, 24, 32...)

**Q: Components don't update when I change a token**
A: Make sure you used the color/text STYLE, not a manual color fill

**Q: Plugin says "Invalid JSON format"**
A: Ensure `FIGMA_DESIGN_TOKENS.json` is a valid JSON file (no typos)

**Q: I have too many color styles in my Assets**
A: Use naming groups like "Blue/600", "Gray/200" to organize them hierarchically

---

## 📚 Next Steps

1. ✅ Import/create tokens (choose Method 1 or 2)
2. ✅ Build base components (Buttons, Inputs, Cards)
3. ✅ Create page templates
4. ✅ Set up responsive designs
5. ✅ Share design file with team
6. ✅ Use tokens in development (CSS variables match)

**You're all set! Start building with tokens! 🚀**

