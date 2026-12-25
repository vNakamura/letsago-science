import type { ScreenshotType } from '$lib/screenshots';

export type GamesJsonEntry = {
	id: string;
	title: string | null;
	developers: string[];
	publisher: string | null;
	releaseDates: { jp: string | null; na: string | null; pal: string | null };
	wikiUrl?: string;
	otherTitles?: Record<string, string>;
	otherPublishers?: Record<string, string>;
};

export type RetroAchievementsEntry = { id: number; title: string; numAchievements: number };
export type GameAchievementsEntry = { id: number; numAchievements: number };

export type GameWikiData = {
	title: string;
	otherTitles: Record<string, string> | null;
	developers: string[];
	publisher: string | null;
	otherPublishers: Record<string, string> | null;
	releaseDateNA: string | null;
	otherReleaseDates: Record<string, string> | null;
	wikiUrl: string | null;
	screenshotUrl: string | null;
	screenshotFallbackUrl: string | null;
	zoomImages: { type: ScreenshotType; label: string; url: string; fallbackUrl: string }[];
	retroAchievementsUrl: string | null;
	achievementCount: number | null;
};

export type EpisodePart = { ep: number; ytid: string; seconds: number };

export type RankedSortKey = 'rank' | 'game' | 'ep' | 'seconds' | 'publisher' | 'releaseDateNA';
export type RemainingSortKey = 'game' | 'publisher' | 'releaseDateNA';
