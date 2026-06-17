# SafeHer — Women Safety Web Application

SafeHer is a comprehensive, responsive web application designed to provide women with essential safety resources, emergency contacts, legal awareness, nearby help centers, and educational content in one unified, accessible platform.

## 🌟 Features

- **🚨 Emergency SOS:** A globally accessible floating SOS button that triggers an emergency modal with immediate click-to-call functionality for essential helplines.
- **📞 Emergency Contacts:** A searchable, categorized directory of vital contacts (Police, Women Helpline, Medical, Cyber Crime, etc.) with click-to-call and copy-to-clipboard support.
- **📍 Nearby Help Centers:** An interactive, dark-themed map powered by Leaflet.js that displays nearby police stations, hospitals, NGOs, and women help centers. Supports geolocation and direct navigation links.
- **⚖️ Legal Rights Awareness:** A categorized guide covering laws on domestic violence, workplace harassment, property rights, and more, complete with rights overviews, reporting steps, and FAQs.
- **💡 Safety Tips:** Practical, categorized safety advice (Home, Travel, Online, Public Transport) featuring clear "Do's and Don'ts."
- **📚 Awareness Resources:** A curated library of articles, videos, government schemes, and self-defense guides to empower users with knowledge.

## 💻 Tech Stack

- **Frontend:** HTML5, Vanilla CSS, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Templating Engine:** EJS (Embedded JavaScript templates)
- **Map Integration:** Leaflet.js (OpenStreetMap / CartoDB Dark Matter tiles)
- **Icons:** Font Awesome 6
- **Fonts:** Google Fonts (Inter, Outfit)
- **Data Storage:** Local JSON files (`/data`) for quick, database-free data serving.

## 🎨 Design System

SafeHer features a modern, premium design system focusing on:
- **Color Palette:** Deep violets (`#7C3AED`) and vivid pinks (`#EC4899`) against a dark midnight blue (`#0B0A10`) background.
- **Glassmorphism:** Elegant blurred card backgrounds for content containers.
- **Micro-Animations:** Smooth hover states, scroll-reveal animations, and pulsing notification elements.

## 🚀 Getting Started

### Prerequisites

You need [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone or download the repository.
2. Open a terminal and navigate to the project directory:
   ```bash
   cd "women safety project"
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running the Application

To start the development server, run:
```bash
npm run dev
```
Alternatively, for a standard start:
```bash
npm start
```

The server will start on `http://localhost:3000`. Open this URL in your browser to access SafeHer.

## 📂 Project Structure

```
women safety project/
├── data/                  # JSON files acting as the database
│   ├── contacts.json
│   ├── help-centers.json
│   ├── legal-rights.json
│   ├── resources.json
│   └── safety-tips.json
├── public/                # Static assets
│   ├── css/
│   │   └── style.css      # Design system and component styles
│   ├── images/            # Hero illustrations and assets
│   └── js/                # Page-specific client-side JavaScript
├── views/                 # EJS view templates
│   ├── partials/          # Reusable UI components (header, footer, sos-button)
│   ├── contacts.ejs
│   ├── help-centers.ejs
│   ├── index.ejs          # Home page
│   ├── legal-rights.ejs
│   ├── resources.ejs
│   └── safety-tips.ejs
├── server.js              # Express application entry point
└── package.json           # Project metadata and dependencies
```

## 🤝 Contribution
Contributions, issues, and feature requests are welcome!

## 📄 License
This project is licensed under the ISC License.
