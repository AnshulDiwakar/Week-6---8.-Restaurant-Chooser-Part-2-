# Week 6–8 — Restaurant Chooser (Part 2)

## Overview
Part 2 enhances the Restaurant Chooser project by adding decision-making
features based on the stored data from Part 1.

## Features Completed

### Decision Tab (New Functionality)
• Displays list of **People**  
• Displays list of **Restaurants**  
• Allows selecting **who is going**  
• Allows **vetoing restaurants**  
• Randomly selects a restaurant from allowed options

### Veto Rules
• Tap a restaurant to mark it vetoed  
• Vetoed restaurants are excluded from random choices  
• If all restaurants are vetoed, the app shows a warning

### Participation Rules
• Tap people to mark them as “going”  
• If no one is selected, the app prevents selection and shows a notice

### Data Persistence
• Vetoes are stored using AsyncStorage  
• People and restaurants still persist from Part 1

## Technology Used
• React Native  
• Expo CLI  
• AsyncStorage  
• Scrollable dynamic views  
• Conditional rendering and filtering logic

## How to Run the App
```
npm install
npx expo start
```
Test using Expo Go or browser.

## Status
Part 2 completed.
Next step is Week 9–10 validation polish.
