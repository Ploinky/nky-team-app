import { db } from "@/db/database";
import { Player } from "@/types";

const PlayersService = {
    validatePlayer(p: unknown): p is Player {
        if (p === null || typeof p !== "object") {
            return false;
        }

        if (!Object.keys(p).includes('puuid')
            || !Object.keys(p).includes('puuid')
            || Object.keys(p).length !== 2) {
            return false;
        }

        return true;
    },
    validatePlayers(p: unknown): p is Player[] {
        if (!Array.isArray(p)) {
            return false;
        }

        if (p.some((v) => !this.validatePlayer(v))) {
            return false;
        }

        return true;
    },

    async getAllPlayers(): Promise<Player[]> {
        const value = db.query('SELECT name, puuid FROM oinky_players;').all();

        if (!this.validatePlayers(value)) {
            throw new Error();
        }

        return value;
    }
};

export { PlayersService };