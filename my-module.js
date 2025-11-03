/**
 * @param {Array<[number, number]>} ranges
 * @param {number} threshold
 * @returns {Array<[number, number]>}
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);

  const merged = [sorted[0]];

  for (let i = 1; i < sorted.length; i++) {
    const [currStart, currEnd] = sorted[i];
    const [lastStart, lastEnd] = merged[merged.length - 1];

    if (currStart <= lastEnd + threshold) {
      merged[merged.length - 1][1] = Math.max(lastEnd, currEnd);
    } else {
      merged.push([currStart, currEnd]);
    }
  }

  return merged;
};

module.exports = {
  mergeTimeRanges,
};
