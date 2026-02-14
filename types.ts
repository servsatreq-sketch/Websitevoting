
export interface Website {
  id: string;
  name: string;
  description: string;
  folder: string;
  url: string;
  thumbnail: string;
}

export interface WebsiteStats {
  sum: number;
  count: number;
  average: number;
}

export interface WebsiteWithStats extends Website {
  stats: WebsiteStats;
  userVoted: boolean;
  currentUserRating?: number;
}
