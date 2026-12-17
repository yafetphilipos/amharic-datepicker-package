// Run: node --test tests/js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EthiopianCalendar } from '../../resources/js/ethiopian-calendar.js';

const calendar = new EthiopianCalendar();

test('Ethiopian dates fall on the same weekday as their Gregorian day', () => {
    // Gregorian days around new year, leap years and Pagume, and a long span.
    const start = new Date(2023, 0, 1, 12);
    for (let i = 0; i < 1500; i++) {
        const day = new Date(start.getTime() + i * 86400000);
        const e = calendar.fromJSDate(day);
        assert.equal(calendar.dayOfWeek(e.year, e.month, e.day), day.getDay(), `${day.toDateString()} = ${e.year}-${e.month}-${e.day}`);
    }
});

test('known dates', () => {
    assert.equal(calendar.dayNames[calendar.dayOfWeek(2019, 1, 1)], 'ዓርብ'); // 11 Sep 2026, Friday
    assert.equal(calendar.dayNames[calendar.dayOfWeek(2019, 4, 8)], 'ሓሙስ'); // 17 Dec 2026, Thursday
    assert.equal(calendar.dayNames[calendar.dayOfWeek(2018, 1, 1)], 'ሓሙስ'); // 11 Sep 2025, Thursday
});
