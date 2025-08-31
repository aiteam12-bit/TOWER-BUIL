# Data Collection Form

A modern, responsive web form for collecting user information including name, email, and phone number.

## Features

- **Modern UI/UX**: Clean, professional design with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Real-time Validation**: Instant feedback on form field validation
- **Accessibility**: Proper labels, ARIA attributes, and keyboard navigation
- **Form Validation**: Comprehensive client-side validation for all fields
- **Success Feedback**: Animated success message after successful submission
- **Loading States**: Visual feedback during form submission

## Form Fields

1. **Full Name** (Required)
   - Accepts letters and spaces only
   - 2-50 characters minimum
   - Real-time validation

2. **Email Address** (Required)
   - Standard email format validation
   - Real-time validation

3. **Phone Number** (Required)
   - Accepts digits, plus sign, and hyphens
   - Auto-formatting as user types
   - International format support

## Files Structure

```
├── index.html      # Main HTML structure
├── styles.css      # CSS styling and animations
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## How to Use

1. **Open the form**: Simply open `index.html` in any modern web browser
2. **Fill out the form**: Enter your name, email, and phone number
3. **Submit**: Click the submit button to send your information
4. **Success**: You'll see a confirmation message after successful submission

## Customization

### Styling
- Modify `styles.css` to change colors, fonts, and layout
- The form uses CSS custom properties for easy theming
- Responsive breakpoints are included for mobile optimization

### Validation
- Edit validation patterns in `script.js` under the `patterns` object
- Modify error messages in the `errorMessages` object
- Add additional validation rules as needed

### Backend Integration
- Replace the `submitData()` function in `script.js` with your actual API endpoint
- The form data is collected in a structured format ready for backend processing

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technical Details

- **No Dependencies**: Pure HTML, CSS, and JavaScript
- **Modern JavaScript**: Uses ES6+ features like async/await
- **CSS Grid/Flexbox**: Modern layout techniques
- **Progressive Enhancement**: Works without JavaScript (basic functionality)

## Security Considerations

- Client-side validation only (add server-side validation for production)
- No sensitive data is stored locally
- Form data is sent via standard HTTP methods
- Consider adding CSRF protection for production use

## License

This project is open source and available under the MIT License.



