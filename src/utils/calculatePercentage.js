const calculatePercentage = (marksObtained, totalMarks) => {
  if (!totalMarks || totalMarks === 0) return 0;
  return (marksObtained / totalMarks) * 100;
};

module.exports = calculatePercentage;
