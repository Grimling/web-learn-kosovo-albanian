export const lessons = [
    {
        id: 1,
        title: "Greetings & Introductions",
        description: "Learn how to say hello, goodbye, and introduce yourself.",
        exercises: [
            {
                id: 1,
                type: "vocabulary",
                question: "Hello",
                answer: "Tungjatjeta",
                options: ["Tungjatjeta", "Mirupafshim", "Faleminderit", "Ju lutem"],
                audio: "hello.mp3" // Placeholder
            },
            {
                id: 2,
                type: "vocabulary",
                question: "Goodbye",
                answer: "Mirupafshim",
                options: ["Tungjatjeta", "Mirupafshim", "Natën e mirë", "Mirëdita"],
                audio: "goodbye.mp3"
            },
            {
                id: 3,
                type: "vocabulary",
                question: "Thank you",
                answer: "Faleminderit",
                options: ["Më falni", "Faleminderit", "Po", "Jo"],
                audio: "thankyou.mp3"
            }
        ]
    },
    {
        id: 2,
        title: "Common Phrases",
        description: "Essential phrases for everyday conversation.",
        exercises: []
    },
    {
        id: 3,
        title: "Numbers 1-10",
        description: "Learn to count in Albanian.",
        exercises: []
    }
];

export const userStats = {
    xp: 120,
    streak: 3,
    dailyGoal: 5,
    dailyProgress: 2
};
