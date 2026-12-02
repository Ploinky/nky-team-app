import { Database } from "bun:sqlite";
import { oinky_players } from "../../data/oinky-players";
import { splits } from "../../data/splits";
import { randomUUIDv7 } from "bun";
import { isOinkyWin } from "@/utilities";

const db = new Database(":memory:");

export function seedDb() {
    console.log('Seeding db');
    // ====================================
    // Players
    // ====================================
    db.query(`
        CREATE TABLE oinky_players (
            puuid string PRIMARY KEY,
            name string NOT NULL UNIQUE
        );
    `).run();

    for (const player of oinky_players) {
        db.query(`
            INSERT INTO oinky_players (puuid, name) VALUES ($puuid, $name);
        `)
        .get({
            $puuid: player.puuid,
            $name: player.name
        });
    }

    // ====================================
    // Splits & Matches
    // ====================================
    db.query(`
        CREATE TABLE splits (
            id string PRIMARY KEY,
            name string NOT NULL UNIQUE
        );
    `).run();

    db.query(`
        CREATE TABLE matches (
            id string PRIMARY KEY,
            oinky_win boolean NOT NULL
        );
    `).run();

    for (const split of splits) {
        db.query(`
            INSERT INTO splits (id, name) VALUES ($id, $name);
        `).get({
            $id: randomUUIDv7(),
            $name: split.name
        });

        for (const match of split.matches) {
            db.query(`
                INSERT INTO matches (id, oinky_win) VALUES ($id, $oinkyWin);
            `).get({
                $id: match.matchData.metadata.matchId,
                $oinkyWin: isOinkyWin(match)
            });
        }
    }
}

export { db };