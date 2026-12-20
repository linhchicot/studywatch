// LCS line diff — pure, testable in Node and browser.
function diffLines(before, after) {
  const A = before.split('\n'), B = after.split('\n');
  const dp = Array.from({length: A.length + 1}, () => new Array(B.length + 1).fill(0));
  for (let i = A.length - 1; i >= 0; i--)
    for (let j = B.length - 1; j >= 0; j--)
      dp[i][j] = A[i] === B[j] ? dp[i+1][j+1] + 1 : Math.max(dp[i+1][j], dp[i][j+1]);
  const lines = []; let i = 0, j = 0, added = 0, removed = 0;
  while (i < A.length && j < B.length) {
    if (A[i] === B[j]) { lines.push({t:' ', s:A[i]}); i++; j++; }
    else if (dp[i+1][j] >= dp[i][j+1]) { lines.push({t:'-', s:A[i]}); removed++; i++; }
    else { lines.push({t:'+', s:B[j]}); added++; j++; }
  }
  while (i < A.length) { lines.push({t:'-', s:A[i++]}); removed++; }
  while (j < B.length) { lines.push({t:'+', s:B[j++]}); added++; }
  return {lines, added, removed};
}
if (typeof module !== 'undefined') module.exports = {diffLines};
