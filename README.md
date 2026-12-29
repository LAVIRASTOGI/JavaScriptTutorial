# DevReady Academy - Next.js Application

A modern, interactive programming education platform built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX**: Clean, responsive design with Tailwind CSS
- **Interactive Learning**: Code examples with copy-to-clipboard functionality
- **Course Management**: Structured course content with progress tracking
- **Responsive Design**: Mobile-friendly with collapsible sidebar navigation
- **Static Site Generation**: Optimized for performance with Next.js SSG
- **TypeScript**: Fully typed for better development experience
- **Framer Motion**: Smooth animations and transitions

## 📚 Course Content

### JavaScript Fundamentals Course

- **Lecture 1**: Introduction to JavaScript
- **Lecture 2**: Variables and Data Types
- **Lecture 3**: Functions
- **Lecture 4**: Arrays and Objects
- **Lecture 5**: Loops and Control Flow
- **Lecture 6**: JavaScript Operators
- **Lecture 7**: Conditional Statements

Each lecture includes:

- Interactive code examples
- Comprehensive explanations
- Progress tracking
- Navigation between lectures

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## 📁 Project Structure

```
devready-academy/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── courses/           # Course pages
│   │   │   └── javascript/    # JavaScript course
│   │   │       ├── [slug]/    # Dynamic lecture pages
│   │   │       └── page.tsx   # Course overview
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Homepage
│   ├── components/            # Reusable components
│   │   ├── Hero.tsx          # Hero section component
│   │   ├── Sidebar.tsx       # Navigation sidebar
│   │   └── CodeBlock.tsx     # Code display component
│   ├── data/                  # Course data
│   │   └── javascript-course.ts
│   ├── lib/                   # Utility functions
│   │   └── utils.ts
│   └── types/                 # TypeScript interfaces
│       └── index.ts
├── public/                    # Static assets
│   └── images/               # Course images
├── package.json
├── tsconfig.json
└── tailwind.config.js
```

## 🎯 Key Components

### Hero Component

- Animated hero sections with gradient backgrounds
- Responsive design with call-to-action buttons
- Customizable content via props

### Sidebar Component

- Collapsible navigation for mobile
- Course progress tracking
- Active lecture highlighting
- Smooth animations with Framer Motion

### CodeBlock Component

- Syntax highlighting
- Copy-to-clipboard functionality
- Interactive code examples
- Support for multiple languages

## 🔧 Installation & Setup

1. **Clone the repository**

```bash
git clone <repository-url>
cd devready-academy
```

2. **Install dependencies**

```bash
npm install
```

3. **Run the development server**

```bash
npm run dev
```

4. **Open in browser**
   Navigate to `http://localhost:3000`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Styling

The application uses Tailwind CSS with custom configurations:

- Custom color palette
- Inter font family
- Responsive breakpoints
- Custom animations
- Dark mode support

## 🔮 Future Enhancements

- **User Authentication**: Login/signup functionality
- **Progress Persistence**: Save user progress
- **Interactive Exercises**: Coding challenges
- **Video Integration**: Video lectures
- **Certification System**: Course completion certificates
- **Discussion Forums**: Community features
- **More Courses**: Python, React, Node.js, etc.

## 🚀 Deployment

The application is optimized for deployment on:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Any static hosting service**

### Production Build

```bash
npm run build
```

## 📊 Performance Optimizations

- **Static Site Generation**: Pre-rendered pages for better performance
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic code splitting by Next.js
- **Lazy Loading**: Components loaded on demand
- **Optimized Fonts**: Google Fonts with display swap

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for smooth animations
- Lucide React for beautiful icons

---

**DevReady Academy** - Empowering developers through comprehensive programming education.
