const calculateBackgroundColour = function(playerNumber: number, selected: boolean, reverse: boolean=false): string {
  if (selected) {
    return '#ffffff';
  } else {
    switch (playerNumber) {
      case 1:
        if (reverse) {
          return '#3cc5de';
        } else {
          return '#303030';
        }
      case 2:
        if (reverse) {
          return '#303030';
        } else {
          return '#3cc5de';
        }
      default:
        return '#ffffff';
    }
  }
};

export default calculateBackgroundColour

