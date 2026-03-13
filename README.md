# Naviearth - Natural Skincare & Wellness Website

A modern, responsive e-commerce website for Naviearth, a natural skincare and wellness brand. Built with pure HTML, CSS, and JavaScript.

## Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, nature-inspired design with smooth animations
- **Shopping Cart**: Functional cart with add/remove items, quantity controls, and localStorage persistence
- **Product Filtering**: Filter products by category, price range, and more
- **Wishlist**: Save favorite products with localStorage persistence
- **Product Detail Pages**: Detailed product information with tabs for description, ingredients, and reviews
- **Newsletter Signup**: Email subscription functionality
- **Toast Notifications**: User feedback for actions

## Project Structure

```
naviearth-website/
├── index.html              # Homepage
├── shop.html               # Shop/Products listing page
├── product.html            # Product detail page
├── about.html              # About us page
├── css/
│   └── style.css           # Main stylesheet
├── js/
│   └── app.js              # Main JavaScript file
├── images/                 # Image assets
│   ├── logo.png
│   ├── hero_banner.png
│   ├── skincare.png
│   ├── haircare.png
│   ├── bodycare.png
│   └── sustainability.png
├── assets/                 # Other static assets
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local development server (optional but recommended)

### Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Akshay2310-cyber/naviearth-website.git
   cd naviearth-website
   ```

2. Start a local server. You can use any of these methods:

   **Using Python:**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```

   **Using Node.js (with http-server):**
   ```bash
   npx http-server -p 8000
   ```

   **Using VS Code:**
   - Install the "Live Server" extension
   - Right-click on `index.html` and select "Open with Live Server"

3. Open your browser and navigate to `http://localhost:8000`

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, Flexbox, Grid, animations
- **JavaScript (ES6+)**: Vanilla JS with no frameworks
- **Font Awesome**: Icons
- **Google Fonts**: Cormorant Garamond & Outfit

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

- **Akshay** - [Akshay2310-cyber](https://github.com/Akshay2310-cyber)

## Acknowledgments

- Design inspired by modern skincare brands
- Icons from Font Awesome
- Fonts from Google Fonts
