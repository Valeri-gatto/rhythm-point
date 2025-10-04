import { SeatsInitialData } from "@/app/type"

// id - комбинация ряда, места и сектора
export const seatsData: SeatsInitialData = {
    seats: {
        'seat_1_1_front_sector': {
            seat_number: 1,
            row: 1,
            sector: 'front_sector',
            isOccupied: false
        },
        'seat_1_2_front_sector': {
            seat_number: 2,
            row: 1,
            sector: 'front_sector',
            isOccupied: false
        },
        'seat_1_3_front_sector': {
            seat_number: 3,
            row: 1,
            sector: 'front_sector',
            isOccupied: true
        },
        'seat_1_4_front_sector': {
            seat_number: 4,
            row: 1,
            sector: 'front_sector',
            isOccupied: false
        },
        'seat_1_5_front_sector': {
            seat_number: 5,
            row: 1,
            sector: 'front_sector',
            isOccupied: false
        },
        'seat_1_6_front_sector': {
            seat_number: 6,
            row: 1,
            sector: 'front_sector',
            isOccupied: true
        },
        'seat_1_7_front_sector': {
            seat_number: 7,
            row: 1,
            sector: 'front_sector',
            isOccupied: false
        },
        'seat_1_8_front_sector': {
            seat_number: 8,
            row: 1,
            sector: 'front_sector',
            isOccupied: false
        },
        'seat_1_9_front_sector': {
            seat_number: 9,
            row: 1,
            sector: 'front_sector',
            isOccupied: true
        },
        'seat_1_10_front_sector': {
            seat_number: 10,
            row: 1,
            sector: 'front_sector',
            isOccupied: true
        },
        'seat_2_1_central_sector': {
            seat_number: 1,
            row: 2,
            sector: 'central_sector',
            isOccupied: true
        },
        'seat_2_2_central_sector': {
            seat_number: 2,
            row: 2,
            sector: 'central_sector',
            isOccupied: false
        },
        'seat_2_3_central_sector': {
            seat_number: 3,
            row: 2,
            sector: 'central_sector',
            isOccupied: false
        },
        'seat_2_4_central_sector': {
            seat_number: 4,
            row: 2,
            sector: 'central_sector',
            isOccupied: true
        },
        'seat_2_5_central_sector': {
            seat_number: 5,
            row: 2,
            sector: 'central_sector',
            isOccupied: false
        },
        'seat_2_6_central_sector': {
            seat_number: 6,
            row: 2,
            sector: 'central_sector',
            isOccupied: false
        },
        'seat_2_7_central_sector': {
            seat_number: 7,
            row: 2,
            sector: 'central_sector',
            isOccupied: true
        },
        'seat_2_8_central_sector': {
            seat_number: 8,
            row: 2,
            sector: 'central_sector',
            isOccupied: false
        },
        'seat_3_1_rear_sector': {
            seat_number: 1,
            row: 3,
            sector: 'rear_sector',
            isOccupied: true
        },
        'seat_3_2_rear_sector': {
            seat_number: 2,
            row: 3,
            sector: 'rear_sector',
            isOccupied: false
        },
        'seat_3_3_rear_sector': {
            seat_number: 3,
            row: 3,
            sector: 'rear_sector',
            isOccupied: false
        },
        'seat_3_4_rear_sector': {
            seat_number: 4,
            row: 3,
            sector: 'rear_sector',
            isOccupied: true
        },
        'seat_3_5_rear_sector': {
            seat_number: 5,
            row: 3,
            sector: 'rear_sector',
            isOccupied: false
        },
        'seat_3_6_rear_sector': {
            seat_number: 6,
            row: 3,
            sector: 'rear_sector',
            isOccupied: false
        },
        'seat_3_7_rear_sector': {
            seat_number: 7,
            row: 3,
            sector: 'rear_sector',
            isOccupied: false
        },
        'seat_3_8_rear_sector': {
            seat_number: 8,
            row: 3,
            sector: 'rear_sector',
            isOccupied: false
        },
        'seat_4_1_rear_sector': {
            seat_number: 1,
            row: 4,
            sector: 'rear_sector',
            isOccupied: true
        },
        'seat_4_2_rear_sector': {
            seat_number: 2,
            row: 4,
            sector: 'rear_sector',
            isOccupied: false
        },
        'seat_4_3_rear_sector': {
            seat_number: 3,
            row: 4,
            sector: 'rear_sector',
            isOccupied: false
        },
        'seat_4_4_rear_sector': {
            seat_number: 4,
            row: 4,
            sector: 'rear_sector',
            isOccupied: true
        },
        'seat_4_5_rear_sector': {
            seat_number: 5,
            row: 4,
            sector: 'rear_sector',
            isOccupied: false
        },
        'seat_4_6_rear_sector': {
            seat_number: 6,
            row: 4,
            sector: 'rear_sector',
            isOccupied: false
        },
        'seat_4_7_rear_sector': {
            seat_number: 7,
            row: 4,
            sector: 'rear_sector',
            isOccupied: false
        },
        'seat_4_8_rear_sector': {
            seat_number: 8,
            row: 4,
            sector: 'rear_sector',
            isOccupied: false
        },

    },
    sectors: {
        rear_sector: {
            price: 2000,
            color: 'orange'
        },
        lateral_sector: {
            price: 2300,
            color: 'lime'
        },
        central_sector: {
            price: 2700,
            color: 'violet'
        },
        front_sector: {
            price: 3500,
            color: 'aqua'
        }
    },
}


export function groupSeatsByRow(seats: SeatsInitialData['seats']): string[][] {
    const grouped: string[][] = [];

    Object.entries(seats).forEach(([id, seat]) => {
        if (!grouped[seat.row]) {
            grouped[seat.row] = [];
        }
        grouped[seat.row].push(id);
    });

    for (const row in grouped) {
        grouped[row].sort((a, b) => seats[a].seat_number - seats[b].seat_number);
    }
    return grouped;
};