import { Match, Team, CommentaryBall } from "@/data/types";

export interface ArchiveFeatureCardProps {
    icon: React.ReactNode;
    title: string;
    desc: string;
}

export interface FeaturedCardProps {
    title: string;
    category: string;
    image: string;
    icon: React.ReactNode;
    color?: string;
}

export interface TeamDisplayProps {
    team?: Team;
    score?: { runs: number; wickets: number; overs: number };
    isRight?: boolean;
}

export interface CommentaryItemProps {
    over: string;
    event: string;
    text: string;
    isWicket?: boolean;
    isSix?: boolean;
}

export interface ScoreRowProps {
    label: string;
    player: string;
    value: string;
}

export interface StatCardProps {
    title: string;
    player: string;
    value: string;
    team: string;
    color: string;
}
