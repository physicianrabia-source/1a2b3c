
export const SUBJECTS = [
  "Movies", "Music", "Math", "English", "Geography", "Science", "General Knowledge"
];

export const GRADES = [
  "Elementary", "Middle School", "High School", "College"
];

export const DIFFICULTIES = [
  "Easy", "Medium", "Hard"
];

export const THEMES: { [key: string]: { name: string; bg: string; text: string; primary: string; secondary: string; } } = {
  cinema: {
    name: "Cinema",
    bg: "bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2&random=1')]",
    text: "text-white",
    primary: "bg-red-700 hover:bg-red-800",
    secondary: "bg-gray-800 border-gray-600 placeholder-gray-400"
  },
  classroom: {
    name: "Classroom",
    bg: "bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2&random=2')]",
    text: "text-gray-800",
    primary: "bg-blue-600 hover:bg-blue-700",
    secondary: "bg-white border-gray-300 placeholder-gray-500 text-black"
  },
  space: {
    name: "Space",
    bg: "bg-[url('https://picsum.photos/1920/1080?random=3')]",
    text: "text-cyan-300",
    primary: "bg-purple-700 hover:bg-purple-800",
    secondary: "bg-gray-900/50 border-purple-500 placeholder-gray-400 text-white"
  },
  ocean: {
    name: "Ocean",
    bg: "bg-[url('https://picsum.photos/1920/1080?random=4')]",
    text: "text-white",
    primary: "bg-teal-500 hover:bg-teal-600",
    secondary: "bg-blue-900/60 border-teal-400 placeholder-gray-300"
  },
  retro: {
    name: "Retro",
    bg: "bg-[url('https://picsum.photos/1920/1080?random=5')]",
    text: "text-pink-300",
    primary: "bg-pink-500 hover:bg-pink-600",
    secondary: "bg-black/50 border-cyan-400 placeholder-pink-300 text-cyan-300"
  }
};

export const MUSIC_STYLES = [
  "Pop Instrumental", "Rock Instrumental", "Classical", "Lo-Fi", "8-Bit / Game Theme"
];

export const INITIAL_LIVES = 3;
export const MAIN_GAME_QUESTIONS_COUNT = 20;
export const PENALTY_ROUND_QUESTIONS_COUNT = 10;
