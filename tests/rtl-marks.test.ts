import { expect, test } from 'bun:test';
import { RTLDetector } from '../src/utils/rtlDetector';
import { RegexStrategy } from '../src/utils/strategies/RegexStrategy';

test('punctuation and vowel marks cannot satisfy a letter minimum', () => {
  const detector = new RTLDetector({ minRTLChars: 2 });
  expect(detector.detectRTL('ַּ،؟')).toBe(false);
  expect(detector.detectRTL('אַּ')).toBe(false);
  expect(detector.detectRTL('שָׁלוֹם')).toBe(true);
  expect(new RegexStrategy(false, true, 0.1, 2).detect('مَ؟')).toBe(false);
});
