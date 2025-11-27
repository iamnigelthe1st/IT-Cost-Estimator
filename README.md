# 💰 IT Project Cost Estimator

<div align="center">
  <h3>A powerful, modern web application for estimating IT project costs with precision</h3>
  <p>
    <a href="#features">Features</a> •
    <a href="#demo">Demo</a> •
    <a href="#installation">Installation</a> •
    <a href="#usage">Usage</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#architecture">Architecture</a>
  </p>
</div>

---

## 📖 Overview

The **IT Project Cost Estimator** is a comprehensive tool designed to help project managers, developers, and business analysts estimate the cost, timeline, and resource requirements for IT projects. Built with Vue 3 and modern web technologies, it provides an intuitive interface for calculating project estimates based on complexity factors, team composition, and project type.

### 🎯 Why Use This Tool?

- **Accurate Estimates**: Calculate project costs based on real-world complexity factors
- **Team Planning**: Optimize team composition with junior, mid-level, and senior developers
- **Visual Analytics**: See cost breakdowns with interactive pie charts
- **Save & Compare**: Store multiple estimates and compare different scenarios
- **Export Ready**: Export estimates to CSV for reporting and analysis
- **Dark Mode**: Eye-friendly dark theme for extended use

---

## ✨ Features

### 🔧 Core Functionality

#### 1. **Project Configuration**

- **Project Types**: Choose from 5 different project categories
  - Web Application (1.0x multiplier)
  - Mobile Application (1.2x multiplier)
  - API Development (0.8x multiplier)
  - Database System (0.9x multiplier)
  - Integration Project (1.1x multiplier)
- **Custom Naming**: Give each estimate a unique, descriptive name

#### 2. **Complexity Assessment**

Fine-tune your estimate with 4 complexity sliders (1-10 scale):

- **Features Count**: Number and complexity of features
- **Integration Complexity**: Third-party integrations and APIs
- **UI/UX Requirements**: Design complexity and user experience needs
- **Security Requirements**: Security protocols and compliance needs

#### 3. **Team Composition**

Build your ideal team with flexible developer allocation:

- **Junior Developers**: $30-$50/hour
- **Mid-level Developers**: $60-$90/hour
- **Senior Developers**: $100-$150/hour

#### 4. **Real-time Calculations**

Instant feedback on:

- **Estimated Hours**: Total development time based on complexity
- **Timeline**: Project duration in weeks (assumes 40 hrs/week per developer)
- **Average Cost**: Middle-ground estimate for budgeting
- **Cost Range**: Minimum to maximum cost estimates

#### 5. **Visual Analytics**

- **Interactive Pie Chart**: Cost breakdown by developer level
- **Color-coded Categories**: Easy visual identification
- **Tooltips**: Hover for detailed cost information

### 💾 Data Management

#### **Save & Load System**

- Save unlimited estimates to browser localStorage
- Load previous estimates as templates for new projects
- Automatic "(Copy)" suffix when loading estimates

#### **Search & Filter**

- Real-time search by project name or type
- Sort by date, name, or cost
- Toggle ascending/descending order

#### **Export Capabilities**

- Export all estimates to CSV format
- Auto-generated filename with current date
- Includes all project details and calculations

### 🎨 User Experience

#### **Theme Customization**

- Light/Dark theme toggle
- Persistent theme preference
- Smooth theme transitions

#### **Toast Notifications**

- Success confirmations (green)
- Error alerts (red)
- Information messages (blue)
- Warning notices (yellow)
- Auto-dismiss after 3 seconds

#### **Responsive Design**

- Mobile-friendly layout
- Tablet-optimized views
- Desktop multi-column design

#### **Smooth Animations**

- Card hover effects
- Fade-in transitions
- Pulsing statistics
- Button interactions

---

## 🚀 Demo

### Live Application Flow

1. **Enter Project Details**

   - Name your project
   - Select project type from dropdown

2. **Adjust Complexity Factors**

   - Use sliders to set complexity levels (1-10)
   - Watch real-time calculation updates

3. **Configure Team**

   - Add developers by experience level
   - See cost impact immediately

4. **Review Estimates**

   - View total hours, timeline, and costs
   - Analyze cost breakdown in pie chart

5. **Save or Export**
   - Save estimate for future reference
   - Export to CSV for reporting

---

## 📦 Installation

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** (v7 or higher) or **yarn**
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Quick Start

```bash
# Clone the repository
git clone https://github.com/iamnigelthe1st/IT-Cost-Estimator.git

# Navigate to project directory
cd IT-Cost-Estimator

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

Production files will be generated in the `dist/` directory.

---

## 🎮 Usage

### Creating Your First Estimate

1. **Launch the application** in your browser
2. **Navigate to "New Estimate" tab** (default view)
3. **Fill in project details:**
   ```
   Project Name: "E-commerce Platform"
   Project Type: "Web App"
   ```
4. **Set complexity factors:**
   ```
   Features Count: 8
   Integration Complexity: 7
   UI/UX Requirements: 9
   Security Requirements: 8
   ```
5. **Configure team:**
   ```
   Junior Developers: 2
   Mid-level Developers: 3
   Senior Developers: 1
   ```
6. **Review calculations** in the right panel
7. **Click "Save Estimate"** to store your calculation

### Managing Saved Estimates

1. **Switch to "Saved Estimates" tab**
2. **Use search box** to filter by project name
3. **Sort estimates** by date, name, or cost
4. **Click "Load"** to use as template
5. **Click "View"** to see full details
6. **Click "Delete"** to remove estimate
7. **Click "Export CSV"** to download all estimates

### Keyboard Shortcuts (Future Enhancement)

- `Ctrl/Cmd + S` - Save current estimate
- `Ctrl/Cmd + R` - Reset form
- `Ctrl/Cmd + D` - Toggle dark mode

---

## 🛠️ Tech Stack

### Frontend Framework

- **Vue 3.5.24** - Progressive JavaScript framework
- **TypeScript 5.9.3** - Type-safe development
- **Vite 7.2.4** - Next-generation frontend tooling

### Styling & UI

- **Tailwind CSS 3.4.18** - Utility-first CSS framework
- **DaisyUI 5.5.5** - Component library for Tailwind
- **PostCSS 8.5.6** - CSS transformations
- **Autoprefixer 10.4.22** - Vendor prefix automation

### Data Visualization

- **Chart.js 4.5.1** - HTML5 charts library
- **vue-chartjs 5.3.3** - Vue wrapper for Chart.js

### Build Tools

- **@vitejs/plugin-vue 6.0.1** - Vue 3 plugin for Vite
- **vue-tsc 3.1.4** - TypeScript compiler for Vue

---

## 🏗️ Architecture

### Project Structure

```
it-cost-estimator/
├── src/
│   ├── components/
│   │   ├── CostEstimator.vue      # Main estimation form
│   │   ├── SavedEstimates.vue     # Saved estimates manager
│   │   ├── CostChart.vue          # Pie chart visualization
│   │   └── ToastNotification.vue  # Toast notification system
│   ├── assets/                     # Static assets
│   ├── App.vue                     # Root component
│   ├── main.ts                     # Application entry
│   └── style.css                   # Global styles
├── public/                         # Public assets
├── tailwind.config.ts              # Tailwind configuration
├── tsconfig.json                   # TypeScript configuration
├── vite.config.ts                  # Vite configuration
└── package.json                    # Dependencies
```

### Component Architecture

#### **App.vue** (Root)

- Manages global state (theme, active tab)
- Provides toast notification reference
- Handles tab switching
- Theme persistence

#### **CostEstimator.vue** (Main Form)

- Project configuration inputs
- Complexity sliders
- Team composition controls
- Real-time calculation engine
- Form validation
- Save functionality
- Load estimate capability

#### **SavedEstimates.vue** (Data Manager)

- Estimate listing with table view
- Search functionality
- Sort controls (date, name, cost)
- Load estimate feature
- Delete with confirmation
- CSV export
- Detailed view modal

#### **CostChart.vue** (Visualization)

- Pie chart rendering
- Dynamic data binding
- Interactive tooltips
- Responsive sizing

#### **ToastNotification.vue** (Feedback)

- Success/error/info/warning messages
- Auto-dismiss mechanism
- Manual close option
- Stacked notifications

### Data Flow

```
┌─────────────┐
│   App.vue   │
│  (Parent)   │
└──────┬──────┘
       │
       ├──────────────────┬──────────────────┐
       │                  │                  │
       ▼                  ▼                  ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│ CostEstimator│   │SavedEstimates│   │    Toast     │
│              │   │              │   │ Notification │
└──────┬───────┘   └──────┬───────┘   └──────────────┘
       │                  │
       ▼                  ▼
┌──────────────┐   ┌──────────────┐
│  CostChart   │   │ localStorage │
└──────────────┘   └──────────────┘
```

### State Management

- **Local Component State**: Vue 3 Composition API `ref()` and `reactive()`
- **Computed Properties**: Derived calculations using `computed()`
- **Props & Emits**: Parent-child communication
- **LocalStorage**: Persistent estimate data
- **Theme Persistence**: HTML data-theme attribute + localStorage

### Calculation Logic

#### **Estimated Hours Formula**

```typescript
baseHours = averageComplexity × 100
estimatedHours = baseHours × projectTypeMultiplier
```

#### **Timeline Calculation**

```typescript
hoursPerWeek = teamSize × 40
timelineWeeks = Math.ceil(estimatedHours / hoursPerWeek)
```

#### **Cost Range**

```typescript
minCost = Σ(developerCount × minRate × estimatedHours)
maxCost = Σ(developerCount × maxRate × estimatedHours)
averageCost = (minCost + maxCost) / 2
```

---

## 🎨 Customization

### Hourly Rates

Modify rates in `src/components/CostEstimator.vue`:

```typescript
const HOURLY_RATES = {
  junior: { min: 30, max: 50 }, // Adjust as needed
  mid: { min: 60, max: 90 }, // Adjust as needed
  senior: { min: 100, max: 150 }, // Adjust as needed
};
```

### Project Type Multipliers

Adjust complexity multipliers in `src/components/CostEstimator.vue`:

```typescript
const PROJECT_TYPE_MULTIPLIER = {
  "Web App": 1.0,
  "Mobile App": 1.2,
  "API Development": 0.8,
  "Database System": 0.9,
  "Integration Project": 1.1,
};
```

### Theme Colors

Modify DaisyUI themes in `tailwind.config.ts`:

```typescript
daisyui: {
  themes: ["light", "dark", "cupcake", "corporate"]; // Add more themes
}
```

### Chart Colors

Customize chart colors in `src/components/CostChart.vue`:

```typescript
backgroundColor: [
  "#4F46E5", // Indigo
  "#7C3AED", // Purple
  "#EC4899", // Pink
  // Add more colors
];
```

---

## 🔒 Data Privacy

- **No Server Communication**: All data stored locally in browser
- **No Analytics**: No tracking or analytics scripts
- **No External APIs**: Fully client-side application
- **User Control**: Data can be cleared via browser settings

---

## 🧪 Testing (Future Enhancement)

```bash
# Run unit tests
npm run test

# Run E2E tests
npm run test:e2e

# Generate coverage report
npm run test:coverage
```

---

## 📝 License

MIT License - Feel free to use this project for personal or commercial purposes.

---

## 👨‍💻 Author

**iamnigelthe1st**

- GitHub: [@iamnigelthe1st](https://github.com/iamnigelthe1st)

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 🙏 Acknowledgments

- Vue.js team for the amazing framework
- Tailwind CSS for the utility-first approach
- DaisyUI for beautiful components
- Chart.js for data visualization capabilities

---

<div align="center">
  <p>Made with ❤️ and ☕ by iamnigelthe1st</p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div>
