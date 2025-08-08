document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.getAttribute('data-page');

  // Common code for all pages
  console.log('Welcome to Youth in Christ website!');

  // Page-specific code
  if (page === 'home') {
    runHomePageScripts();
  } else if (page === 'about') {
    runAboutPageScripts();
  } else if (page === 'contact') {
    runContactPageScripts();
  } else {
    console.log('Unknown page');
  }
});

// Functions for each page’s scripts

function runHomePageScripts() {
  console.log('Running Home page scripts');
  // Example: Show alert welcoming visitors
  // alert('Welcome to Youth in Christ Home Page!');
}

function runAboutPageScripts() {
  console.log('Running About page scripts');
  // Example: Add interactive elements or animations on About page
}

function runContactPageScripts() {
  console.log('Running Contact page scripts');
  // Example: Validate contact form or add event listeners
}
