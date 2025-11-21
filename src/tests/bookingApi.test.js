import { initializeTimes, updateTimes } from '../utils/bookingApi';

// Describe the test suite for the booking API mock functions
describe('Booking API Functions', () => {

  // Test 1: Check if initializeTimes returns the expected default array
  test('initializeTimes returns a non-empty, default array', () => {
    const expectedTimes = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
    expect(initializeTimes()).toEqual(expectedTimes);
  });

  // Test 2: Check if updateTimes returns different values for a known busy date
  test('updateTimes returns reduced times for a busy date (2025-12-01)', () => {
    // Note: Jest environments can be sensitive to Date constructors, so we mock the date object
    const busyDate = new Date('2025-12-01T12:00:00'); // Date object for Dec 1st
    const expectedTimes = ['17:00', '19:00', '21:00'];

    // We check if the updateTimes function successfully loads the busy day schedule
    expect(updateTimes(busyDate)).toEqual(expectedTimes);
  });

  // Test 3: Check if updateTimes returns default values for a random date
  test('updateTimes returns default times for an unspecific date', () => {
    const randomDate = new Date('2025-11-20T12:00:00'); // Random date
    const expectedTimes = initializeTimes(); // Should fall back to default

    expect(updateTimes(randomDate)).toEqual(expectedTimes);
  });
});