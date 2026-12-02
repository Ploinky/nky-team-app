import { db } from "@/db/database";
import { Match } from "@/types";

export const MatchesService = {
    validateMatch(p: unknown): p is Match {
        if (p === null || typeof p !== "object") {
            return false;
        }

        const validKeys = ['id', 'oinkyWin'];

        if (Object.keys(p).length !== validKeys.length
            || !Object.keys(p).every((k) => validKeys.includes(k))
            || !validKeys.every((k) => Object.keys(p).includes(k))
        ) {
            return false;
        }

        return true;
    },

    validateMatches(p: unknown): p is Match[] {
        if (!Array.isArray(p)) {
            return false;
        }

        if (p.some((v) => !this.validateMatch(v))) {
            return false;
        }

        return true;
    },

    async getAllMatches(): Promise<Match[]> {
        const value = db.query('SELECT id, oinky_win as "oinkyWin" FROM matches;').all();

        if (!this.validateMatches(value)) {
            throw new Error();
        }

        return value;
    }
};
