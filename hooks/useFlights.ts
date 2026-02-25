import { useState, useEffect, useCallback } from 'react';
import { dbService } from '../lib/db';
import {Flight} from "@/types/Flight";

export const useFlights = () => {
    const [flights, setFlights] = useState<Flight[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const refreshFlights = useCallback(() => {
        const data = dbService.getAll();
        setFlights(data);
        setIsLoading(false);
    }, []);

    useEffect(() => {
        dbService.init();
        refreshFlights();
    }, [refreshFlights]);

    const addFlight = (flight: Omit<Flight, 'id'>) => {
        dbService.add(flight);
        refreshFlights();
    };

    const removeFlight = (id: string) => {
        dbService.delete(id);
        refreshFlights();
    };

    const editFlight = (id: string, flight: Omit<Flight, 'id'>) => {
        dbService.update(id, flight);
        refreshFlights();
    };

    return { flights, isLoading, addFlight, removeFlight, editFlight, refreshFlights };
};