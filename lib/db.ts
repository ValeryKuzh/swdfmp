import * as SQLite from 'expo-sqlite';
import {Flight} from "@/types/Flight";

const db = SQLite.openDatabaseSync('flights.db');

export const dbService = {
    init: () => {
        db.execSync(`
            CREATE TABLE IF NOT EXISTS flights (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                origin TEXT NOT NULL,
                destination TEXT NOT NULL,
                price TEXT NOT NULL,
                airline TEXT NOT NULL,
                time TEXT NOT NULL
            );
        `);
    },

    getAll: (): Flight[] => {
        return db.getAllSync<Flight>('SELECT * FROM flights');
    },

    add: (flight: Omit<Flight, 'id'>) => {
        return db.runSync(
            'INSERT INTO flights (origin, destination, price, airline, time) VALUES (?, ?, ?, ?, ?)',
            [flight.origin, flight.destination, flight.price, flight.airline, flight.time]
        );
    },

    delete: (id: string | number) => {
        return db.runSync('DELETE FROM flights WHERE id = ?', [Number(id)]);
    },

    update: (id: string | number, flight: Omit<Flight, 'id'>) => {
        return db.runSync(
            'UPDATE flights SET origin = ?, destination = ?, price = ?, airline = ?, time = ? WHERE id = ?',
            [flight.origin, flight.destination, flight.price, flight.airline, flight.time, Number(id)]
        );
    }
};