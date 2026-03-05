export interface Task {
    id: number;
    title: string;
    priority: "low" | "normal" | "high";
    isDone: boolean;
}