import { sortProperties } from '../js/sortProperties';

test('Testing sortProperties', () => {
    const hero = {
        name: 'мечник',
        health: 10,
        level: 2,
        attack: 80,
        defence: 40
    };
    const order = ['name', 'health'];

    const expected = [
        { key: 'name', value: 'мечник' },
        { key: 'health', value: 10 },
        { key: 'attack', value: 80 },
        { key: 'defence', value: 40 },
        { key: 'level', value: 2 }
    ];

    const result = sortProperties(hero, order);

    expect(result).toEqual(expected);
});
