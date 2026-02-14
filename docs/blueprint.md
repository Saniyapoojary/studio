# **App Name**: ClassMateAI

## Core Features:

- Authentication: Secure user authentication using Firebase Authentication (email/password, Google Sign-In optional).
- Timetable Management: Users can add, edit, and delete subjects with details like name, faculty, day, time, and room. Store the data in Firestore.
- Morning Notification System: Send daily reminders at 7:50 AM listing the day's classes, fetched from Firestore and use Firebase Cloud Messaging (FCM).
- Attendance Tracking: Allow users to mark attendance (present/absent) per class and the attendance will be recorded in Firestore.
- Attendance Percentage Calculation: Automatically calculate and display subject-wise and overall attendance percentage, including visual progress bars.
- Low Attendance Alerts: Send push notifications when attendance falls below 85%.
- Attendance Prediction: AI tool to show students how many classes they can safely miss or how many they must attend to reach 85%, helping them to make informed attendance decisions.

## Style Guidelines:

- Primary color: Light indigo (#9FA8DA), chosen for a calm and studious feel.
- Background color: Very light indigo (#F1F3F9), a desaturated variant of the primary color to establish a light color scheme.
- Accent color: Soft violet (#D1C4E9), analogous to indigo, to bring in a unique identity and flair while preserving visual cohesion.
- Body font: 'PT Sans', a humanist sans-serif font that balances a modern feel with slight warmth.
- Headline font: 'Space Grotesk', a contemporary sans-serif font to provide a sharp and modern appearance, in line with digital trends.
- Use clear, minimalist icons from Material Design for ease of understanding.
- Design a clean, minimal, and modern Material UI layout with soft color palettes and rounded cards.
- Incorporate subtle, smooth animations for transitions and user interactions to enhance the user experience.