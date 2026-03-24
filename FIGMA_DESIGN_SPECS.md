# EduFlow - Design Specifications for Figma

## 🎨 Design System Foundation

### Typography
- **Font Family**: Inter (Google Fonts)
- **Font Weights**: 300, 400, 500, 600, 700, 800
- **Default Font Weight**: 
  - Body text: 400
  - Labels/Buttons: 500

#### Type Scale
- **H1**: 28px (2xl) - Bold (600-700) - Line Height 1.5
- **H2**: 20px (xl) - Medium (500) - Line Height 1.5
- **H3**: 18px (lg) - Medium (500) - Line Height 1.5
- **H4**: 16px (base) - Medium (500) - Line Height 1.5
- **Body**: 16px (base) - Regular (400) - Line Height 1.5
- **Label**: 14px (sm) - Medium (500) - Line Height 1.5
- **Small Text**: 12px (xs) - Regular (400) - Line Height 1.5

### Color Palette
**Primary Brand Colors:**
- Primary: #030213 (Dark Navy)
- Primary Foreground: #FFFFFF (White)

**Accent Colors:**
- Blue: #0066FF (used for CTAs and primary actions)
- Blue Light: #E3F2FD (light backgrounds)
- Indigo: #4C1D95 (gradients)
- Purple: #7C3AED (gradients)
- Green: #10B981 (success states)
- Red: #D4183D (destructive/error)
- Yellow/Amber: #FBBF24 (warnings)

**Neutral Palette:**
- Gray-50: #F9FAFB
- Gray-100: #F3F3F5
- Gray-200: #E5E5EA
- Gray-400: #A1A1A6
- Gray-500: #717182
- Gray-600: #515159
- Gray-700: #3F3F4F
- Gray-900: #1F1F23

**Semantic Colors:**
- Background: #FFFFFF
- Card: #FFFFFF
- Border: rgba(0, 0, 0, 0.1)
- Destructive: #D4183D
- Muted: #ECECF0
- Muted Foreground: #717182

### Spacing System
- **Base Unit**: 4px
- **Spacing Scale**: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px, 80px, 96px

### Border Radius
- **Small (sm)**: 4px (10px - 4px)
- **Medium (md)**: 6px (10px - 2px)
- **Large (lg)**: 10px (8px + 2px)
- **XL (xl)**: 14px (10px + 4px)
- **Button/Card default**: 10px (rounded-2xl in code = 16px, rounded-3xl = 24px)

### Shadows
- **sm**: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
- **md**: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
- **lg**: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
- **xl**: 0 20px 25px -5px rgba(0, 0, 0, 0.1)
- **Card Shadow (Login/Register)**: shadow-xl shadow-gray-100 = 0 20px 25px -5px rgba(0, 0, 0, 0.1) with color overlay

---

## 📄 Page Specifications

### 1. LANDING PAGE (`/`)

#### Layout Structure
- **Full width** responsive layout
- **Sticky Navigation** at top
- Multiple **scrollable sections** with anchors

#### Sections:

##### A. Navigation Bar
- **Height**: 64px
- **Background**: bg-white/80 with backdrop-blur-xl
- **Border**: bottom border gray-100
- **Position**: sticky top-0 z-50
- **Padding**: x: 6 (24px), y: 0
- **Grid Layout**: flex justify-between items-center

**Components:**
- **Logo/Brand**: 
  - Icon: GraduationCap (lucide-react)
  - Icon Container: 10x10 rounded-2xl gradient (blue-500 to indigo-600)
  - Text: "EduFlow" - 2xl font bold
  - Clickable (navigate to /)
  
- **Nav Links** (hidden on mobile, visible on desktop):
  - Links: Features, How it Works, Pricing, FAQ
  - Style: text-gray-600 hover:text-gray-900 transition
  - Underline on active section
  
- **CTA Buttons**:
  - "Sign In": text-gray-700 hover:text-gray-900
  - "Get Started": bg-blue-600 text-white rounded-xl px-6 py-2.5

- **Mobile Menu**:
  - Hamburger icon (visible on mobile)
  - Toggle menu overlay

##### B. Hero Section
- **Background**: gradient-to-b from-blue-50 via-white to-indigo-50
- **Padding**: pt-20 pb-28 (top 80px, bottom 112px)
- **Min Height**: min-h-screen

**Hero Content:**
- **Badge**: 
  - Text: "AI-Powered Learning Management"
  - Background: light blue/indigo
  - Icon: Lightning/Zap
  - Border-radius: xl

- **Main Heading (H1)**:
  - "The Future of Education is Here"
  - Part 1: "The Future of Education is"
  - Part 2: "Here" (gradient text: from-blue-600 to-indigo-600)
  - Color: text-gray-900
  - Font Size: text-4xl md:text-5xl

- **Subtitle**:
  - "EduFlow combines powerful course management with AI-driven student analytics to help educators identify at-risk students and take action before they fall behind."
  - Color: text-gray-600
  - Font Size: text-lg

- **Hero Buttons**:
  1. "Get Started Free" - bg-blue-600 text-white rounded-xl px-8 py-3
  2. "View Demo" - border-2 border-gray-300 text-gray-700 rounded-xl px-8 py-3

- **Trust Text** (under buttons):
  - "No credit card required · Free forever for small classes"
  - Color: text-gray-500
  - Font: text-sm

- **Hero Image/Dashboard Mock**:
  - Image from Unsplash (dashboard/analytics mock)
  - Rounded corners: rounded-2xl
  - Shadow: shadow-2xl
  - Position: mt-16 relative with overlay cards

**Hero Stat Cards** (on top of image):
  - Position: absolute
  - 3 Cards:
    1. Active Students - count + label
    2. AI Accuracy - percentage + label
    3. Features - number + label
  - Style: bg-white rounded-xl shadow-lg p-4 with icons

##### C. Features Section
- **ID**: #features
- **Padding**: py-24 (96px)
- **Background**: white

**Section Header:**
- Badge: "Core Features"
- Title: "Everything you need to succeed"
- Subtitle description

**Feature Grid:**
- **Grid**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
- **6 Features** (from features array):
  1. AI-Powered Analytics - Brain icon, purple gradient
  2. Smart Course Management - BookOpen icon, blue gradient
  3. Advanced Analytics - BarChart2 icon, green gradient
  4. Multi-Role Platform - Users icon, orange gradient
  5. Secure & Compliant - Shield icon, red gradient
  6. Accessible Anywhere - Globe icon, teal gradient

**Feature Card** (each):
- **Background**: white with hover effect
- **Border**: border border-gray-100
- **Rounded**: rounded-2xl
- **Padding**: p-8
- **Hover**: shadow lift, scale slight increase

**Icon Container** (in card):
- Size: 12x12 (48px)
- Background: gradient (color varies by feature)
- Rounded: rounded-xl
- Icon: 24x24, white color

**Card Content:**
- Title: text-xl font-bold text-gray-900
- Description: text-gray-600 mt-2

##### D. How it Works Section
- **ID**: #how-it-works
- **Padding**: py-24 (96px)
- **Background**: bg-gray-50

**Section Header:**
- Badge: "Easy Setup"
- Title: "Get started in 3 simple steps"

**Steps Grid:**
- **Grid**: grid-cols-1 md:grid-cols-3 gap-8
- **3 Steps** (from steps array):

**Step Card:**
- **Background**: white
- **Border**: border-l-4 (colored border left)
- **Padding**: p-8
- **Rounded**: rounded-2xl

**Step Number:**
- "01", "02", "03"
- Font: text-5xl font-bold
- Color: gradient (blue to indigo)
- Opacity: 10%

**Step Content:**
- Title: text-xl font-bold text-gray-900
- Description: text-gray-600 mt-4

##### E. Role Benefits Section
- **Padding**: py-24
- **Background**: white

**Section Header:**
- Title: "Tailored for Every User"
- Subtitle: "Different roles, different superpowers"

**Role Cards Grid:**
- **Grid**: grid-cols-1 md:grid-cols-3 gap-8
- **3 Role Cards** (Admin, Teacher, Student):

**Role Card:**
- **Background**: gradient (color varies)
- **Rounded**: rounded-2xl
- **Padding**: p-8
- **Text Color**: text-white (on gradient)

**Card Content:**
- Role Icon: 40x40
- Role Title: text-2xl font-bold
- Benefits List: ul with checkmarks
  - Each benefit: flex gap-3, Check icon in green

##### F. Testimonials Section
- **ID**: N/A (before pricing, no ID)
- **Padding**: py-24
- **Background**: bg-gradient-to-br from-blue-50 to-indigo-50

**Section Header:**
- Title: "Loved by educators worldwide"
- Subtitle: "Join thousands of institutions transforming education"

**Testimonials Carousel/Grid:**
- **Grid**: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6
- **4 Testimonials** (from testimonials array):

**Testimonial Card:**
- **Background**: white
- **Rounded**: rounded-2xl
- **Padding**: p-6
- **Border**: border border-gray-100

**Card Content:**
- Star Rating: 5 stars (★★★★★) or 4 stars
- Quote text: italic text-gray-700
- Avatar: 40x40 circle, colored background (varies)
- Name: font-bold text-gray-900
- Role: text-sm text-gray-500

##### G. Pricing Section
- **ID**: #pricing
- **Padding**: py-24
- **Background**: white

**Section Header:**
- Badge: "Transparent Pricing"
- Title: "Choose your plan"
- Subtitle: "All plans include core features. Scale as you grow."

**Pricing Cards Grid:**
- **Grid**: grid-cols-1 md:grid-cols-3 gap-8
- **3 Plans** (Starter, Pro, Enterprise):

**Pricing Card:**
- **Background**: white
- **Border**: border-2 (color varies: gray-200, blue-600, gray-200)
- **Rounded**: rounded-2xl
- **Padding**: p-8

**"Pro" Card (Popular):**
- **Ring**: ring-2 ring-blue-600 or shadow-2xl highlight
- Slight scale up or highlight effect

**Card Header:**
- Plan Name: text-xl font-bold text-gray-900
- Price: text-4xl font-bold text-gray-900
- Period: text-gray-500 (e.g., "/month" or empty)
- Description: text-sm text-gray-500

**Features List:**
- Bullet points (✓ or check icon)
- text-gray-600
- List items

**CTA Button:**
- Full width
- Color varies: blue-600 (Starter & Pro), gray (Enterprise)
- Rounded: rounded-xl
- Padding: py-3

##### H. FAQ Section
- **ID**: #faq
- **Padding**: py-24
- **Background**: bg-gray-50

**Section Header:**
- Title: "Frequently asked questions"
- Subtitle: "Get answers to common questions about EduFlow"

**FAQ Accordion:**
- **Layout**: max-w-3xl mx-auto
- **Grid**: space-y-4
- **5 FAQs** (from faqs array):

**FAQ Item:**
- **Background**: white
- **Rounded**: rounded-2xl
- **Padding**: p-6
- **Cursor**: cursor-pointer
- **Hover**: bg-gray-50

**Question Row:**
- **Flex**: flex justify-between items-start gap-4
- Question text: font-semibold text-gray-900
- Chevron icon: text-gray-400, rotates on open

**Answer Row:**
- **Hidden/Visible** based on state
- Conditional render
- Text: text-gray-600
- Margin-top: mt-4

##### I. CTA Section (Bottom)
- **Background**: gradient (blue/indigo)
- **Padding**: py-16
- **Text Color**: white
- **Centered**: text-center

**Content:**
- Headline: "Ready to transform your institution?"
- Subtext: "Join the thousands of educators already using EduFlow."
- CTA Button: "Get Started Free" (white bg, dark text)
- Secondary: "View Demo" (transparent, white border)

##### J. Footer
- **Background**: gray-900
- **Padding**: py-12
- **Text Color**: white

**Footer Grid:**
- 4 Columns (Product, Company, Resources, Legal)
- Links under each
- Social icons

---

### 2. LOGIN PAGE (`/login`)

#### Layout
- **Full Height**: min-h-screen
- **Background**: gradient-to-br from-blue-50 via-white to-indigo-50
- **Centered**: flex items-center justify-center
- **Max Width**: max-w-md (28rem)

#### Components:

##### Header
- **Logo/Brand** (clickable back to home):
  - Icon: GraduationCap in gradient box (blue-500 to indigo-600)
  - Text: "EduFlow"
  - Gap: 2.5 (10px)

- **Title**: "Welcome back" - text-3xl font-bold text-gray-900
- **Subtitle**: "Sign in to your account to continue" - text-gray-500

##### Card Container
- **Background**: white
- **Border**: border border-gray-100
- **Rounded**: rounded-3xl
- **Padding**: p-8
- **Shadow**: shadow-xl shadow-gray-100

##### Form Content:

1. **Google Button**:
   - Width: full
   - Border: border-2 border-gray-100
   - Padding: py-3
   - Rounded: rounded-2xl
   - Content: Google SVG icon + "Continue with Google"
   - Hover: bg-gray-50

2. **Divider**:
   - Flex with lines and "or" text
   - Color: gray-100 / gray-400

3. **Error Message** (conditional):
   - Background: bg-red-50
   - Border: border-red-100
   - Color: text-red-600
   - Rounded: rounded-xl
   - Icon: AlertCircle

4. **Email Input**:
   - Label: "Email address" - text-sm font-medium text-gray-700
   - Input: 
     - Placeholder: "you@example.com"
     - Border: border-gray-200
     - Background: bg-gray-50 focus:bg-white
     - Focus: ring-2 ring-blue-500
     - Rounded: rounded-xl
     - Padding: px-4 py-3

5. **Password Input**:
   - Label: "Password" with "Forgot password?" link right-aligned
   - Link: text-blue-600 hover:text-blue-700
   - Input:
     - Same styling as email
     - Show/Hide toggle icon (Eye/EyeOff)

6. **Forgot Password Link**:
   - Text: "Forgot password?"
   - Text: text-sm text-blue-600
   - Navigate to: /forgot-password

7. **Login Button**:
   - Width: full
   - Background: bg-blue-600 text-white
   - Padding: py-3
   - Rounded: rounded-xl
   - Font: font-semibold
   - Hover: bg-blue-700
   - Loading: shows spinner (Loader2 icon)

8. **Divider** (before signup link)

9. **Signup Link**:
   - Text: "Don't have an account? Sign up"
   - Link color: text-blue-600
   - Navigate to: /register

---

### 3. REGISTER PAGE (`/register`)

#### Layout
- **Full Height**: min-h-screen
- **Background**: gradient-to-br from-blue-50 via-white to-indigo-50
- **Centered**: flex items-center justify-center
- **Max Width**: max-w-md (28rem)

#### Components:

##### Header (same as login)
- Logo/Brand clickable
- Title: "Create an account"
- Subtitle: "Join thousands of learners and educators"

##### Card Container (same styling)

##### Form Content:

1. **Role Selection**:
   - Label: "I am a..." - text-sm font-medium text-gray-700
   - Grid: grid-cols-2 gap-3
   
   **Student Button**:
   - Icon: User (22px)
   - Text: "Student"
   - Active state: border-blue-600 bg-blue-50 text-blue-700
   - Inactive state: border-gray-200 text-gray-600
   - Check icon: visible when selected (blue-600)
   - Rounded: rounded-2xl
   - Padding: py-4
   
   **Teacher Button** (same styling, different icon: BookOpen)
   - When selected, warning message appears:
     - Background: bg-amber-50
     - Border: border-amber-100
     - Color: text-amber-600
     - Icon: Warning/Alert
     - Text: "Teacher accounts require admin approval before access is granted."

2. **Google Button** (same as login)

3. **Divider** (same as login)

4. **Name Input**:
   - Label: "Full name"
   - Input styling same as email above

5. **Email Input** (same as login)

6. **Password Input**:
   - Label: "Password"
   - Input styling same as login
   - Show/Hide toggle

7. **Confirm Password Input**:
   - Label: "Confirm password"
   - Input styling same as login
   - Show/Hide toggle

8. **Terms Checkbox**:
   - Checkbox + text
   - Text: "I agree to the Terms of Service and Privacy Policy"
   - Links in text

9. **Sign Up Button**:
   - Width: full
   - Background: bg-blue-600 text-white
   - Rounded: rounded-xl
   - Padding: py-3
   - Loading state with spinner

10. **Login Link**:
    - Text: "Already have an account? Sign in"
    - Link to: /login

---

### 4. VERIFY EMAIL PAGE (`/verify-email`)

#### Layout
- **Full Height**: min-h-screen
- **Background**: gradient-to-br from-blue-50 via-white to-indigo-50
- **Centered**: flex items-center justify-center

#### Components:
- Logo/Brand
- **Title**: "Verify your email"
- **Subtitle**: "We've sent a verification link to your email"
- **Verification Input**: 6-digit code input or email input field
- **Verify Button**: primary CTA
- **Resend Link**: "Didn't receive code? Resend"
- **Back to Login**: link

---

### 5. FORGOT PASSWORD PAGE (`/forgot-password`)

#### Layout
- Same as Login/Register (centered card)

#### Components:
- Logo/Brand
- **Title**: "Reset your password"
- **Subtitle**: "Enter your email and we'll send you a link to reset your password"
- **Email Input**: with label
- **Send Reset Link Button**: primary CTA
- **Back to Login**: link
- **Sign Up Link**: alternative "Create account"

---

### 6. ADMIN DASHBOARD (`/admin/dashboard`)

#### Layout
- **Sidebar**: Left navigation with logo, menu items
- **Topbar**: Navigation bar with user profile, notifications
- **Main Content**: Full width grid layout with padding p-6

#### Sidebar Components:
- **Logo**: EduFlow icon + text
- **Menu Items** (with icons):
  - Dashboard (home icon)
  - Users (users icon)
  - Teacher Approval (check icon)
  - Classes (book icon)
  - Settings (gear icon)
- **Collapsed/Expanded states**

#### Topbar Components:
- **Breadcrumbs**: Dashboard / Admin
- **Search Bar**: search input with icon
- **Icons**: Notifications, Messages
- **User Profile**: dropdown with avatar and name

#### Main Content (p-6 space-y-6):

**Header Section:**
- **Title**: "Admin Dashboard" - text-2xl font-bold
- **Subtitle**: "Welcome back! Here's what's happening today."
- **AI Insights Button**: bg-blue-600 text-white, rounded-xl with Brain icon

**KPI Cards Grid** (grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4):
1. **Total Users**: 1,482 | +12% (blue)
2. **Active Courses**: 87 | +5% (green)
3. **Success Rate**: 78.4% | -2% (purple)
4. **Certificates Issued**: 342 | +18% (orange)

**Card Components:**
- Icon container: 40x40, rounded-xl, colored background
- Value: text-3xl font-bold
- Label: text-sm
- Trend badge: text-xs with arrow icon (green/amber)

**Charts Section** (grid-cols-1 lg:grid-cols-2 gap-6):
1. **Enrollment Trend Chart** (7 months):
   - Line/Area chart showing Students and Teachers growth
   - X-axis: Jan-Jul
   - Legend: Students (blue), Teachers (purple)

2. **Role Distribution Pie Chart**:
   - Students: 1248 (blue)
   - Teachers: 186 (purple)
   - Admins: 48 (orange)
   - Percentage labels on segments

**Activity Section** (full width):
- **Bar Chart**: Daily submissions vs logins
  - X-axis: Mon-Sun
  - 2 series: submissions, logins
  - Responsive container

**Recent Activity Table**:
- **Columns**: User, Action, Time, Avatar
- **4 Rows** with different actions:
  - User avatars with colored backgrounds
  - Action descriptions
  - Relative time (2 min ago, 15 min ago, etc.)

---

### 7. ADMIN USERS PAGE (`/admin/users`)

#### Components:
- **Page Title**: "Users"
- **Action Bar**: 
  - Search input
  - Filter dropdown
  - "Add User" button (primary)
- **Users Table**:
  - Columns: Name, Email, Role, Status, Actions
  - Rows with edit/delete icons
  - Pagination

---

### 8. ADMIN TEACHER APPROVAL (`/admin/teacher-approval`)

#### Components:
- **Page Title**: "Pending Teacher Approvals"
- **Table**:
  - Columns: Name, Email, Credentials, Applied Date, Actions
  - Action buttons: Approve (green), Reject (red), View Details
- **Status indicators**: Pending, Approved, Rejected

---

### 9. ADMIN CLASSES PAGE (`/admin/classes`)

#### Components:
- **Page Title**: "Classes Management"
- **Action Bar**: Search, Filter, "Create Class" button
- **Classes Grid/Table**:
  - Cards or table rows showing: Class Name, Teacher, Students, Status
  - Edit/Delete actions

---

### 10. ADMIN SETTINGS PAGE (`/admin/settings`)

#### Components:
- **Sidebar Navigation**: Settings categories
  - General
  - Security
  - Notifications
  - Integrations
- **Form Sections**:
  - Input fields with labels
  - Toggle switches
  - Dropdowns
  - Save button

---

### 11-16. TEACHER PAGES

All teacher pages share the same **Sidebar + Topbar + Main Content** layout structure.

#### Teacher Dashboard
- **Layout**: Sidebar + Topbar + Main content (p-6 space-y-6)

**Header Section:**
- **Title**: "Teacher Dashboard" - text-2xl font-bold
- **Subtitle**: "Hello, Dr. Smith! Here's your teaching overview."

**Stats Cards Grid** (grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4):
1. **Active Courses**: 6 | +1 this month (blue)
2. **Total Students**: 142 | +18 this week (green)
3. **Pending Submissions**: 23 | 3 overdue (amber)
4. **Avg. Course Rating**: 4.7 | +0.2 this month (purple)

**Charts Section** (grid-cols-1 lg:grid-cols-2 gap-6):
1. **Grade Distribution Bar Chart**:
   - Range: 0-5, 6-10, 11-14, 15-17, 18-20
   - Student count in each range

2. **Weekly Submissions Area Chart**:
   - X-axis: Mon-Sun
   - Submissions trend line
   - Filled area under line

**My Courses Section** (grid layout):
- **4 Courses** with cards showing:
  - Course name
  - Student count
  - Progress bar (0-100%)
  - Status badge (published/draft)
  - Gradient icon background (varies)

**Recent Submissions Table**:
- **Columns**: Student, Course, Assignment, Time, Status
- **Entries**: pending/graded status with badges
- Clickable rows for grading

#### Teacher Courses
- **Courses List/Grid**:
  - Cards with course name, description, student count
  - "Create Course" button
  - Edit/Delete actions

#### Teacher Course Detail
- **Course Header**: Course title, description
- **Tabs**: Content, Assignments, Students, Settings
- **Content Section**: Upload materials, manage modules
- **Assignment Management**: Create, edit, view submissions

#### Teacher Assignments
- **Assignments Table**:
  - Columns: Title, Course, Due Date, Submissions, Status
  - Bulk actions

#### Teacher Submissions
- **Submissions Table**:
  - Columns: Student, Assignment, Submitted Date, Grade, Actions
  - Grade/Feedback interface

#### Teacher AI Analytics
- **Charts**: Risk analysis, student performance metrics
- **Alert List**: Students at risk
- **Recommendations**: AI-powered suggestions

#### Teacher Profile
- **Profile Info**: Name, email, bio, avatar
- **Edit Form**: Editable fields
- **Preferences**: Notification settings, privacy settings
- **Change Password**: Current and new password fields

---

### 17-22. STUDENT PAGES

All student pages share the same **Sidebar + Topbar + Main Content** layout structure.

#### Student Dashboard
- **Layout**: Sidebar + Topbar + Main content (p-6 space-y-6)

**Welcome Hero Section**:
- **Background**: Gradient (blue-600 to indigo-700)
- **Border Radius**: rounded-3xl
- **Text Color**: White
- **Content**:
  - Welcome message: "Welcome back, Alex! 👋" - text-2xl font-bold
  - Subtitle: "You have 2 pending assignments this week. Keep it up!" - text-blue-100
  - CTA Button: "Browse Courses" with ArrowRight icon
  - Button: bg-white text-blue-700, rounded-xl

**Stats Cards Grid** (grid-cols-2 lg:grid-cols-4 gap-4):
1. **Enrolled Courses**: 3 (BookOpen icon, blue)
2. **Avg. Progress**: 69% (TrendingUp icon, green)
3. **Avg. Grade**: 15/20 (Award icon, amber)
4. **Pending Tasks**: 1 (ClipboardList icon, purple)

**Main Content Grid** (grid-cols-1 lg:grid-cols-2 gap-6):

**My Courses Section** (left side):
- **Header**: "My Courses" with "View all" link
- **3 Course Cards** showing:
  - Course name
  - Teacher name
  - Progress bar
  - Current grade
  - Next class time
  - Gradient background (varies)

**Grade Progress Section** (right side):
- **Title**: "Grade Progress"
- **Line Chart**: Grade history over months (Nov-Mar)
- **Axis Labels**: Months and grades

**Assignments Section** (full width below):
- **Title**: "Pending Assignments"
- **3 Assignment Items**:
  - Assignment name
  - Course name
  - Due date
  - Status badge (pending/overdue/submitted)
  - Different colors for status

#### Student Catalog
- **Course List**:
  - Search, filter by category
  - Cards with course info, instructor, students enrolled
  - "Enroll" button

#### Student Course Detail
- **Course Header**: Title, instructor, description
- **Tabs**: Content, Assignments, Grades, Resources
- **Course Content**: Modules, lessons, videos, PDFs
- **Assignments Tab**: Upcoming and submitted assignments
- **Grades Tab**: Performance chart, assignment grades

#### Student Assignments
- **Assignments List**:
  - Columns: Course, Title, Due Date, Status, Grade
  - Filter by status (Pending, Submitted, Graded)
  - "Submit Assignment" button/modal

#### Student Grades
- **Grade Report**:
  - GPA/Overall grade
  - Course-by-course breakdown
  - Charts showing performance over time
  - Grade distribution

#### Student Profile
- **Profile Info**: Name, email, bio, avatar
- **Edit Form**: Editable fields
- **Preferences**: Notifications, privacy
- **Academic Info**: Enrollment history

---

## 🎯 Component Library (Reusable Components)

### Buttons
- **Primary**: bg-blue-600 text-white rounded-xl
- **Secondary**: border-2 border-gray-300 text-gray-700 rounded-xl
- **Danger**: bg-red-600 text-white rounded-xl
- **Outlined**: border-2 border-blue-600 text-blue-600 rounded-xl
- **Sizes**: sm (py-2 px-3), md (py-3 px-4), lg (py-3 px-6)
- **States**: normal, hover, active, disabled, loading

### Input Fields
- **Text Input**: rounded-xl border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500
- **Textarea**: same styling as text input
- **Dropdown/Select**: border-gray-200 rounded-xl
- **Checkbox**: blue-600 rounded
- **Radio**: blue-600
- **Toggle Switch**: bg-gray-300 (off), bg-blue-600 (on)

### Cards
- **Standard Card**: white bg, border-gray-100, rounded-2xl shadow
- **Elevated Card**: shadow-lg
- **Interactive Card**: hover shadow, scale effect

### Modals/Dialogs
- **Backdrop**: black/50 opacity
- **Modal Box**: white, rounded-2xl, shadow-2xl
- **Close Button**: X icon top-right
- **Header/Footer**: gray-50 background
- **Content**: padding 6-8

### Tables
- **Header**: bg-gray-50 font-semibold
- **Rows**: alternating white/transparent
- **Hover**: bg-gray-50
- **Borders**: bottom only, gray-100 color
- **Pagination**: centered, numbered buttons

### Navigation
- **Sidebar**: collapsible, dark theme option
- **Menu Items**: text-gray-600 hover:text-gray-900, active:bg-blue-50 active:text-blue-600
- **Icons**: 20-24px

### Badges
- **Colors**: blue, green, red, yellow, gray
- **Styles**: solid, outline, subtle
- **Sizes**: sm, md

### Alerts
- **Success**: bg-green-50 border-green-200 text-green-700
- **Error**: bg-red-50 border-red-200 text-red-700
- **Warning**: bg-yellow-50 border-yellow-200 text-yellow-700
- **Info**: bg-blue-50 border-blue-200 text-blue-700

### Avatars
- **Sizes**: 32px, 40px, 48px, 56px
- **Shape**: circle
- **Fallback**: initials or default icon
- **Colors**: gradient backgrounds

### Loading States
- **Spinner**: rotating icon, blue-600
- **Skeleton**: gray-200 animated shimmer
- **Progress Bar**: blue-600 background, gray-200 track

---

## 🎨 Motion & Animations

### Transitions
- All hover states: transition-all 200ms
- Color changes: transition-colors 150ms
- Opacity: transition-opacity 200ms

### Animations
- **Fade In**: opacity 0 to 1, 300ms
- **Slide In**: transform translateY/X with opacity
- **Scale**: transform scale on card hover
- **Rotate**: chevron rotate on accordion open

### Mobile Menu
- Slide in from left/right
- Overlay backdrop
- Close on click outside or close button

---

## 📱 Responsive Breakpoints

### Tailwind Breakpoints
- **Mobile**: 0px - 640px (sm)
- **Tablet**: 640px - 1024px (md)
- **Desktop**: 1024px+ (lg)
- **Large Desktop**: 1280px+ (xl)

### Responsive Changes
- **Hero Section**: text-4xl (mobile) → text-5xl (desktop)
- **Grid Layouts**: 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop)
- **Navigation**: hamburger menu (mobile) → full nav (desktop)
- **Sidebar**: hidden (mobile) → visible (desktop), or full-screen mobile nav

---

## 🎭 Dark Mode (Future Implementation)

- CSS variables already defined for dark theme
- Dark mode colors defined in root element
- Can be toggled with `.dark` class on root

---

## 📋 Checklist for Figma Setup

- [ ] Create main EduFlow design file
- [ ] Set up color styles (all hex/oklch values)
- [ ] Create typography styles (headings, body, labels)
- [ ] Build component library:
  - [ ] Button variants
  - [ ] Input fields
  - [ ] Cards
  - [ ] Modals
  - [ ] Navigation (Sidebar, Topbar)
  - [ ] Tables
  - [ ] Badges & Alerts
  - [ ] Avatars
- [ ] Create page templates:
  - [ ] Public pages (Landing, Auth)
  - [ ] Admin dashboard layout
  - [ ] Teacher dashboard layout
  - [ ] Student dashboard layout
- [ ] Document spacing grid (8px base)
- [ ] Add interactions/prototyping
- [ ] Export components for documentation

---

## 🔗 Key Files Reference

- **Landing Page**: `src/app/components/landing/LandingPage.tsx`
- **Login Page**: `src/app/components/auth/LoginPage.tsx`
- **Register Page**: `src/app/components/auth/RegisterPage.tsx`
- **Verify Email**: `src/app/components/auth/VerifyEmailPage.tsx`
- **Forgot Password**: `src/app/components/auth/ForgotPasswordPage.tsx`
- **Admin Dashboards**: `src/app/components/admin/*`
- **Teacher Pages**: `src/app/components/teacher/*`
- **Student Pages**: `src/app/components/student/*`
- **Styles/Theme**: `src/styles/theme.css` (color variables)
- **Fonts**: `src/styles/fonts.css` (Inter font)

---

## 📧 Design System Colors Quick Reference

| Purpose | Light Theme | Variable |
|---------|-------------|----------|
| Primary Brand | #030213 | --primary |
| Primary Text | #FFFFFF | --primary-foreground |
| Background | #FFFFFF | --background |
| Card | #FFFFFF | --card |
| Border | rgba(0,0,0,0.1) | --border |
| Muted | #ECECF0 | --muted |
| Error/Destructive | #D4183D | --destructive |
| Input Background | #F3F3F5 | --input-background |

**Blue Accent Scale**:
- Primary Blue: #0066FF
- Blue-50: #F0F9FF
- Blue-100: #E0F2FE
- Blue-200: #BAE6FD
- Blue-500: #0EA5E9
- Blue-600: #0284C7
- Blue-700: #0369A1

