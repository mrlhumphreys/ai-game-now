const calculateStrokeColour = function(playerNumber: number, reverse: boolean=false): string {
  switch (playerNumber) {
    case 1:
      if (reverse) {
        return '#303030';
      } else {
        return '#3cc5de';
      }
    case 2:
      if (reverse) {
        return '#3cc5de';
      } else {
        return '#303030';
      }
    default:
      return '#000000';
  }
};

export default calculateStrokeColour

