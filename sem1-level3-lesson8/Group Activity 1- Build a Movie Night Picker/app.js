// ===============================
// Movie Night Recommender
// ===============================

// 1. Movie Data
let movie1 = "  inception  ";
let movie2 = "  the dark knight  ";
let movie3 = "  interstellar  ";

let rating1 = 9;
let rating2 = 10;
let rating3 = 8;

// 2. Clean & Format Titles
let cleanMovie1 = movie1.trim();
let cleanMovie2 = movie2.trim();
let cleanMovie3 = movie3.trim();

let displayMovie1 = cleanMovie1.toUpperCase();
let displayMovie2 = cleanMovie2.toUpperCase();
let displayMovie3 = cleanMovie3.toUpperCase();

// Check if any title contains "the"
let hasThe =
  cleanMovie1.toLowerCase().includes("the") ||
  cleanMovie2.toLowerCase().includes("the") ||
  cleanMovie3.toLowerCase().includes("the");

// Example use of slice() and length
let shortTitle = cleanMovie1.slice(0, 5);
let titleLength = cleanMovie1.length;

// 3. Calculate Ratings
let totalRatings = rating1 + rating2 + rating3;
let averageRating = totalRatings / 3;
let roundedAverage = Math.round(averageRating);

let highestRating = Math.max(rating1, rating2, rating3);
let lowestRating = Math.min(rating1, rating2, rating3);

// 4. Validate & Recommend
let validRatings =
  rating1 > 0 && rating1 <= 10 &&
  rating2 > 0 && rating2 <= 10 &&
  rating3 > 0 && rating3 <= 10;

let highlyRecommended = highestRating >= 8;

// Exact match example using ===
let perfectMovie = highestRating === 10;

// 5. Date
let today = new Date();
let currentDate = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;

// 6. Output
console.log(`
========== MOVIE NIGHT RECOMMENDER ==========

Movie 1: ${displayMovie1} | Rating: ${rating1}
Movie 2: ${displayMovie2} | Rating: ${rating2}
Movie 3: ${displayMovie3} | Rating: ${rating3}

Contains "the": ${hasThe}

Sample Title Slice: ${shortTitle}
Movie 1 Length: ${titleLength}

Total Ratings: ${totalRatings}
Average Rating: ${roundedAverage}

Highest Rating: ${highestRating}
Lowest Rating: ${lowestRating}

Valid Ratings: ${validRatings}
Highly Recommended: ${highlyRecommended}
Perfect 10 Movie Exists: ${perfectMovie}

Recommended on: ${currentDate}

=============================================
`);