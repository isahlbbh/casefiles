type Difficulty = "easy" | "medium" | "hard";

export interface Case  {
    id: string,
    title: string,
    description: string,
    image: string,
    difficulty: Difficulty,
    location: string,
    isLocked: boolean
}