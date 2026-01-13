export interface UserStats {
  id: number;
  username: string;
  cognition: number;
  vitality: number;
  charisma: number;
  grit: number;
  flow: number;
  o_coin_balance: number;
}

export interface Task {
  id: number;
  task_name: string;
  category: string;
  difficulty: number;
  exp_reward: number;
  suggested_duration_min: number;
  status: 'pending' | 'completed' | 'failed';
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
