const axios = require('axios');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Exercise = require('../models/Exercise');

dotenv.config();

const mockExercises = [
  {
    id: "0001",
    name: "barbell bench press",
    bodyPart: "chest",
    equipment: "barbell",
    target: "pectorals",
    secondaryMuscles: ["triceps", "anterior deltoids"],
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZleDRkNDJ5Mm93ODV5dnhuNDI4bnZ4aTVoeHRxMTM2dmN6NjhpMSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKLJ14Y9cRqqLba/giphy.gif",
    instructions: [
      "Lie flat on the bench with your feet flat on the floor.",
      "Grip the barbell with hands slightly wider than shoulder-width.",
      "Lower the bar slowly to your chest while keeping your elbows at a 45-degree angle.",
      "Push the bar back up to the starting position, extending your arms fully."
    ]
  },
  {
    id: "0002",
    name: "bodyweight push-up",
    bodyPart: "chest",
    equipment: "body weight",
    target: "pectorals",
    secondaryMuscles: ["triceps", "deltoids"],
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdzN2eDRjZmV3eG9uYWRpMG1rbjRhMjd6MXpveHZkMmVnbjNxM2dqOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/uS18e1E4Xv8Gc/giphy.gif",
    instructions: [
      "Place your hands on the floor, slightly wider than shoulder-width apart.",
      "Extend your legs behind you, keeping your body in a straight line from head to heels.",
      "Lower your body until your chest nearly touches the floor.",
      "Push through your hands to return to the starting position."
    ]
  },
  {
    id: "0003",
    name: "barbell back squat",
    bodyPart: "upper legs",
    equipment: "barbell",
    target: "quadriceps",
    secondaryMuscles: ["glutes", "hamstrings", "calves"],
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMWR2eDRkMWs2M295NnIwdnZ6Zmt4cTcyZ2FyeGtxMmR2NTRkNGdqOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xT39D4z9e25d2SpxxK/giphy.gif",
    instructions: [
      "Rest the barbell on your upper back/traps, feet shoulder-width apart.",
      "Inhale, bend at your hips and knees, and lower your body as if sitting back in a chair.",
      "Keep your chest up and lower until your thighs are parallel to the floor.",
      "Push through your heels to return to the standing position."
    ]
  },
  {
    id: "0004",
    name: "barbell deadlift",
    bodyPart: "back",
    equipment: "barbell",
    target: "glutes",
    secondaryMuscles: ["hamstrings", "lower back", "trapezius"],
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZleDRkNDJ5Mm93ODV5dnhuNDI4bnZ4aTVoeHRxMTM2dmN6NjhpMSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKyPpWvXLG6Ns4w/giphy.gif",
    instructions: [
      "Stand with feet mid-foot under the barbell.",
      "Bend over and grab the bar with a shoulder-width grip.",
      "Bend your knees until your shins touch the bar, lift your chest, and flatten your back.",
      "Stand up with the weight by driving through your legs and pulling the bar close to your body."
    ]
  },
  {
    id: "0005",
    name: "bodyweight pull-up",
    bodyPart: "back",
    equipment: "body weight",
    target: "lats",
    secondaryMuscles: ["biceps", "shoulders"],
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZleDRkNDJ5Mm93ODV5dnhuNDI4bnZ4aTVoeHRxMTM2dmN6NjhpMSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o6Zt8qDiPE2dToJlm/giphy.gif",
    instructions: [
      "Grasp the pull-up bar with an overhand grip, hands slightly wider than shoulder-width.",
      "Hang with arms fully extended.",
      "Pull your body up by driving your elbows down until your chin clears the bar.",
      "Lower yourself back down with control to the starting position."
    ]
  },
  {
    id: "0006",
    name: "dumbbell bicep curl",
    bodyPart: "upper arms",
    equipment: "dumbbell",
    target: "biceps",
    secondaryMuscles: ["forearms"],
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMjRveDRkMm95MmN5dnhuNDI4bnZ4aTVoeHRxMTM2dmN6NjhpMSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKyPpWvXLG6Ns4w/giphy.gif",
    instructions: [
      "Stand tall holding a dumbbell in each hand, palms facing forward.",
      "Keep your elbows close to your torso.",
      "Curl the weights while contracting your biceps as you breathe out.",
      "Slowly lower the dumbbells back to the starting position."
    ]
  },
  {
    id: "0007",
    name: "bodyweight tricep dip",
    bodyPart: "upper arms",
    equipment: "body weight",
    target: "triceps",
    secondaryMuscles: ["chest", "shoulders"],
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZleDRkNDJ5Mm93ODV5dnhuNDI4bnZ4aTVoeHRxMTM2dmN6NjhpMSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o6Zt4o3m1W8m7yO8M/giphy.gif",
    instructions: [
      "Place your hands on parallel bars, arms fully extended.",
      "Bend your elbows and lower your body until your shoulders are below your elbows.",
      "Push yourself back up to the starting position by extending your arms."
    ]
  },
  {
    id: "0008",
    name: "dumbbell shoulder press",
    bodyPart: "shoulders",
    equipment: "dumbbell",
    target: "deltoids",
    secondaryMuscles: ["triceps"],
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZleDRkNDJ5Mm93ODV5dnhuNDI4bnZ4aTVoeHRxMTM2dmN6NjhpMSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKxOzWKgxGIM7S0/giphy.gif",
    instructions: [
      "Sit on a bench with back support, holding dumbbells at shoulder height, palms forward.",
      "Press the dumbbells straight up overhead until your arms are fully extended.",
      "Pause for a moment at the top, then slowly lower the weights back to the starting position."
    ]
  },
  {
    id: "0009",
    name: "treadmill running",
    bodyPart: "cardio",
    equipment: "treadmill",
    target: "cardiovascular system",
    secondaryMuscles: ["quadriceps", "hamstrings", "calves"],
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZleDRkNDJ5Mm93ODV5dnhuNDI4bnZ4aTVoeHRxMTM2dmN6NjhpMSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKSj06tqPHC7Q9a/giphy.gif",
    instructions: [
      "Step onto the treadmill belt and attach the safety clip to your clothing.",
      "Select a manual workout or program and start the belt at a slow walk.",
      "Gradually increase the speed to a run or jog as you warm up.",
      "Maintain upright posture and natural arm swing while running."
    ]
  },
  {
    id: "0010",
    name: "plank",
    bodyPart: "waist",
    equipment: "body weight",
    target: "abs",
    secondaryMuscles: ["shoulders", "glutes"],
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZleDRkNDJ5Mm93ODV5dnhuNDI4bnZ4aTVoeHRxMTM2dmN6NjhpMSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKSj06tqPHC7Q9a/giphy.gif",
    instructions: [
      "Place your forearms on the floor, elbows aligned under shoulders.",
      "Extend your legs straight behind you, toes tucked, body in a straight line.",
      "Engage your core, squeeze your glutes, and hold this position without letting your hips sag."
    ]
  },
  {
    id: "0011",
    name: "standing calf raise",
    bodyPart: "lower legs",
    equipment: "body weight",
    target: "calves",
    secondaryMuscles: ["soleus"],
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZleDRkNDJ5Mm93ODV5dnhuNDI4bnZ4aTVoeHRxMTM2dmN6NjhpMSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKLJ14Y9cRqqLba/giphy.gif",
    instructions: [
      "Stand straight on a flat surface, or on the edge of a step with heels hanging off.",
      "Slowly raise your heels as high as possible, pressing through the balls of your feet.",
      "Squeeze your calves at the peak, then lower your heels back down with control."
    ]
  },
  {
    id: "0012",
    name: "wrist roller",
    bodyPart: "lower arms",
    equipment: "wrist roller",
    target: "forearms",
    secondaryMuscles: ["wrists"],
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZleDRkNDJ5Mm93ODV5dnhuNDI4bnZ4aTVoeHRxMTM2dmN6NjhpMSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKLJ14Y9cRqqLba/giphy.gif",
    instructions: [
      "Hold the wrist roller in front of you with both hands using an overhand grip.",
      "Slowly roll the weight up by rotating your wrists forward one at a time.",
      "Once the weight reaches the top, slowly roll it back down with control."
    ]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    await Exercise.deleteMany();
    console.log('Cleared existing exercises...');

    let exercises = [];
    
    if (process.env.RAPID_API_KEY && process.env.RAPID_API_KEY.trim() !== '') {
      console.log('RAPID_API_KEY found, attempting to seed from RapidAPI...');
      try {
        const options = {
          method: 'GET',
          url: 'https://exercisedb.p.rapidapi.com/exercises',
          params: { limit: '1000' },
          headers: {
            'x-rapidapi-key': process.env.RAPID_API_KEY,
            'x-rapidapi-host': 'exercisedb.p.rapidapi.com'
          }
        };

        const response = await axios.request(options);
        exercises = response.data;
        console.log(`Fetched ${exercises.length} exercises from RapidAPI.`);
      } catch (err) {
        console.warn('⚠️ RapidAPI fetch failed, falling back to local mock exercises. Error:', err.message);
        exercises = mockExercises;
      }
    } else {
      console.log('No RAPID_API_KEY provided, seeding with local mock exercises...');
      exercises = mockExercises;
    }

    await Exercise.insertMany(exercises);
    console.log(`${exercises.length} exercises seeded successfully!`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();

