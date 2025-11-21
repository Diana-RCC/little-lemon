export const initializeTimes = () => {
  // This is the default set of times offered by the restaurant
  return [
      '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'
  ];
};

export const updateTimes = (date) => {
  // Convert date object to a simple format for reliable comparison
  const dateString = date.toLocaleDateString('en-CA');
  
  // Logic to simulate server-side availability for specific dates
  if (dateString === '2025-12-01') {
      // Less availability on a busy day
      return ['17:00', '19:00', '21:00']; 
  } else if (dateString === '2025-12-05') {
      // More availability on a slow day
      return ['17:00', '18:30', '19:30', '20:30', '21:30', '22:00'];
  } else {
      // Default availability
      return initializeTimes();
  }
};