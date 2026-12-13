export const projects = [
  {
    file: 'fittrack', title: 'FitTrack', sub: 'Your Personal Fitness Companion', tag: 'Health & fitness', num: '01', challenge: 'Daily UI #041',
    desc: 'A motivating fitness companion that makes daily activity, workouts, and progress simple to understand.',
    objective: 'Design a user interface for monitoring health and tracking different workout and training routines.',
    problem: 'People need a simple, motivating way to monitor fitness activity, track workout progress, and maintain consistent exercise habits. When steps, calories, and workouts are scattered across screens, it is harder to understand progress or know what to do next.',
    approach: 'Lead with a personal daily summary. Group steps, calories, and active minutes into a clear hierarchy, then connect that progress to workout categories and one obvious start action.',
    solution: 'A mobile fitness app with a personalized dashboard, daily workout summary, steps and calories, workout categories, a weekly progress chart, exercise duration, and a clear Start Workout action.',
    features: ['Personalized fitness dashboard and daily summary', 'Steps, activity, calories burned, and exercise duration', 'Workout categories and training routines', 'Weekly progress chart and readable progress indicators', 'Motivational message and Start Workout button'],
    decisions: 'A single progress ring gives users a quick read of the day, while labels and totals explain what is being measured. A calm green accent signals progress without making the screen feel demanding.',
    outcomes: 'The concept is designed to make health statistics easier to scan, improve visibility of workout progress, and make it simpler to return to a regular routine.',
    learned: 'Progress feels more useful when the number is clear, the goal is visible, and a relevant next step sits nearby.'
  },
  {
    file: 'crave', title: 'Crave', sub: 'Food & Recipe Experience', tag: 'Food & discovery', num: '02', challenge: 'Daily UI · Food ordering',
    desc: 'A warm food discovery experience that brings recipes, practical details, and ordering together.',
    objective: 'Design a food-related recipe or ordering interface that makes finding, understanding, and customizing food simple.',
    problem: 'People can face confusing menus, unclear food information, and complicated ordering steps. Without ingredients, preparation time, or customization details, it is difficult to choose confidently.',
    approach: 'Pair appetizing food presentation with the details needed to decide: categories, search, ingredients, preparation time, customization, and a clear route to checkout.',
    solution: 'A recipe and ordering app with food discovery, searchable categories, a featured recipe, recipe details, customization choices, and an order summary with an Add to Cart action.',
    features: ['Food discovery screen with categories and search', 'Featured recipe cards and food imagery areas', 'Ingredient list and preparation time', 'Simple food customization choices', 'Order summary and Add to Cart button'],
    decisions: 'Warm terracotta and cream create an inviting food experience. Recipe names, prep time, and key ingredients stay close to each item so users can compare without opening every detail.',
    outcomes: 'The concept aims to make food discovery easier, clarify what a recipe or order includes, and keep customization and checkout organized.',
    learned: 'Strong food presentation attracts attention, but the ingredients and ordering details help people make a confident choice.'
  },
  {
    file: 'trustspace', title: 'TrustSpace', sub: 'Customer Reviews & Testimonials', tag: 'Social proof', num: '03', challenge: 'Daily UI · Testimonials',
    desc: 'A considered review experience that puts customer voices, readable feedback, and trust signals first.',
    objective: 'Create a testimonial interface that presents customer experiences, feedback, and ratings in a trustworthy way.',
    problem: 'Potential customers often want to hear authentic experiences before trusting a product or service. Anonymous, crowded, or hard-to-read reviews make it difficult to judge the context behind a rating.',
    approach: 'Separate the overall rating from individual stories. Give each review a readable excerpt, customer identity, star rating, and a clear verified-customer cue.',
    solution: 'A testimonial experience with an overall rating, customer profile, written reviews, product context, verified badges, and customer feedback highlights.',
    features: ['Customer profiles and names beside each review', 'Clear five-star ratings and an overall customer rating', 'Verified customer badge with context', 'Readable review cards and feedback highlights', 'Product or service information connected to the review'],
    decisions: 'Calm violet and generous spacing keep attention on the people and their words. Verification is shown as supporting context rather than proof that a review is universally representative.',
    outcomes: 'The design aims to make customer feedback easier to browse, improve review readability, and present useful trust signals consistently.',
    learned: 'Trust comes from giving feedback context and letting real customer voices remain easy to read.'
  },
  {
    file: 'planease', title: 'PlanEase', sub: 'Smart Calendar & Scheduler', tag: 'Productivity', num: '04', challenge: 'Daily UI · Calendar',
    desc: 'A clear calendar and scheduler for keeping appointments, reminders, and daily priorities in view.',
    objective: 'Design a calendar interface for managing appointments, schedules, reservations, and reminders.',
    problem: 'People need an organized way to manage daily activities, remember important appointments, and avoid scheduling conflicts. A busy calendar can hide priorities and make time details hard to scan.',
    approach: 'Connect date selection to a chronological agenda. Use restrained color categories to distinguish appointments and keep time, reminders, and event details easy to find.',
    solution: 'A scheduling app with a monthly calendar, weekly overview, selected-day agenda, color-coded events, appointment details, reminders, and an Add Event action.',
    features: ['Monthly calendar view and weekly date strip', 'Daily schedule with upcoming events', 'Appointment date, time, and details', 'Color-coded event categories and reminders', 'Add Event action and reservation planning'],
    decisions: 'A quiet calendar grid keeps the month from competing with the day’s agenda. Muted event colors distinguish categories while preserving readable text and clear time labels.',
    outcomes: 'The concept aims to make upcoming activities easier to see, support appointment management, and reduce confusion around daily scheduling.',
    learned: 'A calendar is easier to use when the selected date and its agenda are visibly connected.'
  },
  {
    file: 'skycast', title: 'SkyCast', sub: 'Weather Forecast Application', tag: 'Weather & utility', num: '05', challenge: 'Daily UI · Weather',
    desc: 'A calm forecast experience that answers “What is it like outside?” and helps people plan ahead.',
    objective: 'Design a weather interface that communicates current conditions and upcoming forecasts effectively.',
    problem: 'People need understandable weather information to plan the day, but too many statistics can slow a simple decision or make the forecast difficult to scan.',
    approach: 'Prioritize city, current temperature, and condition. Place feels-like temperature and useful statistics nearby, then organize hourly and five-day forecasts below.',
    solution: 'A weather app with current location and conditions, weather visuals, feels-like temperature, humidity, wind speed, an hourly forecast, five-day outlook, sun times, and alerts.',
    features: ['Current city, location, and weather conditions', 'Temperature, feels-like value, and condition visuals', 'Hourly forecast and five-day outlook', 'Humidity, wind speed, and readable statistics', 'Sunrise, sunset, and weather alerts'],
    decisions: 'Soft blue-green surfaces suggest open air while maintaining contrast. Temperature and condition receive the strongest hierarchy, with supporting statistics grouped beneath the forecast.',
    outcomes: 'The concept aims to make weather information quicker to understand, improve forecast readability, and support everyday planning.',
    learned: 'A utility screen should answer the main question first and let people explore supporting data when they need it.'
  },
  {
    file: 'dealdrop', title: 'DealDrop', sub: 'Special Offers & Discounts', tag: 'E-commerce', num: '06', challenge: 'Daily UI · Special offer',
    desc: 'A focused promotion experience that makes savings, product details, and offer terms easier to compare.',
    objective: 'Design a promotional interface that communicates special offers and encourages users to explore available deals.',
    problem: 'Online shoppers can overlook promotions when discounts, product details, and offer conditions compete for attention. It can also be hard to compare a sale price with the original price.',
    approach: 'Lead with one campaign message, then keep product, discount, original price, sale price, and time limit together so the offer is easy to assess.',
    solution: 'An e-commerce offer experience with a promotional hero, discounted products, savings cues, deal categories, expiration details, and a focused Shop Now action.',
    features: ['Promotional hero banner and limited-time offer', 'Featured discounted products with product imagery areas', 'Original and sale price hierarchy with discount badges', 'Deal categories and featured product previews', 'Offer expiration details and Shop Now button'],
    decisions: 'Deep maroon gives the campaign emphasis, balanced by cream product surfaces. Savings stay beside the sale price, and offer conditions remain visible near the call to action.',
    outcomes: 'The concept aims to improve promotion visibility, make product prices easier to compare, and clarify what an offer includes.',
    learned: 'A promotion is more useful when savings, terms, and product choice are presented together.'
  }
];
