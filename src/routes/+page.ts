import Papa from 'papaparse';

import extraPartsRaw from '$lib/data/extra_parts.csv?raw';
import gameAchievements from '$lib/data/gameAchievements.json';
import games from '$lib/data/games.json';
import gameScreenshots from '$lib/data/gameScreenshots.json';
import csvRaw from '$lib/data/list.csv?raw';
import { pickOtherRegions } from '$lib/regions';
import { buildZoomImages, pickRowThumbnail, type GameScreenshots } from '$lib/screenshots';
import type { EpisodePart, GameAchievementsEntry, GamesJsonEntry } from '$lib/types';

type CsvRow = { game: string; ep: number; ytid: string; seconds: number; wiki_id: string };
type ExtraPartRow = EpisodePart & { wiki_id: string };

const parseCsv = <T>(raw: string) =>
	Papa.parse(raw, { header: true, skipEmptyLines: true, dynamicTyping: true }).data as T[];

export async function load() {
	const list = parseCsv<CsvRow>(csvRaw);

	const extraParts = new Map<string, EpisodePart[]>();
	for (const { wiki_id, ep, ytid, seconds } of parseCsv<ExtraPartRow>(extraPartsRaw)) {
		extraParts.set(wiki_id, [...(extraParts.get(wiki_id) ?? []), { ep, ytid, seconds }]);
	}

	return {
		list: list.map((row, index) => {
			const gameData = games[row.wiki_id as keyof typeof games] as GamesJsonEntry | undefined;
			const shots = gameScreenshots[row.wiki_id as keyof typeof gameScreenshots] as
				GameScreenshots | undefined;
			const thumb = pickRowThumbnail(shots);
			const raEntry = gameAchievements[row.wiki_id as keyof typeof gameAchievements] as
				GameAchievementsEntry | undefined;

			return {
				rank: index + 1,
				ep: row.ep,
				ytid: row.ytid,
				seconds: row.seconds,
				parts: [
					{ ep: row.ep, ytid: row.ytid, seconds: row.seconds },
					...(extraParts.get(row.wiki_id) ?? [])
				].sort((a, b) => a.ep - b.ep || a.seconds - b.seconds),
				game: {
					title: row.game,
					otherTitles: gameData?.otherTitles ?? null,
					developers: gameData?.developers ?? [],
					publisher: gameData?.publisher ?? null,
					otherPublishers: gameData?.otherPublishers ?? null,
					releaseDateNA: gameData?.releaseDates.na ?? null,
					otherReleaseDates: gameData ? pickOtherRegions(gameData.releaseDates, 'na') : null,
					wikiUrl: gameData?.wikiUrl ?? null,
					screenshotUrl: thumb?.url ?? null,
					screenshotFallbackUrl: thumb?.fallbackUrl ?? null,
					zoomImages: buildZoomImages(shots),
					retroAchievementsUrl: raEntry ? `https://retroachievements.org/game/${raEntry.id}` : null,
					achievementCount: raEntry?.numAchievements ?? null
				}
			};
		})
	};
}
