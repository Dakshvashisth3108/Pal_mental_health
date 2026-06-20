import { describe, it, expect } from 'vitest';
import { detectCrisis } from './crisis-detector';

describe('detectCrisis', () => {
  describe('edge cases', () => {
    it('returns not detected for empty string', () => {
      const result = detectCrisis('');
      expect(result.detected).toBe(false);
      expect(result.severity).toBe('none');
      expect(result.matchedPatterns).toEqual([]);
    });

    it('returns not detected for null/undefined input', () => {
      const result = detectCrisis(null as unknown as string);
      expect(result.detected).toBe(false);
      expect(result.severity).toBe('none');
      expect(result.matchedPatterns).toEqual([]);
    });

    it('returns not detected for undefined input', () => {
      const result = detectCrisis(undefined as unknown as string);
      expect(result.detected).toBe(false);
      expect(result.severity).toBe('none');
      expect(result.matchedPatterns).toEqual([]);
    });
  });

  describe('severe patterns', () => {
    it('detects "i want to die"', () => {
      const result = detectCrisis('I want to die');
      expect(result.detected).toBe(true);
      expect(result.severity).toBe('severe');
      expect(result.matchedPatterns).toContain('i want to die');
    });

    it('detects "suicide" keyword', () => {
      const result = detectCrisis('I have been thinking about suicide');
      expect(result.detected).toBe(true);
      expect(result.severity).toBe('severe');
      expect(result.matchedPatterns).toContain('suicide');
    });

    it('detects "self-harm" with hyphen', () => {
      const result = detectCrisis('I feel like self-harm is the only option');
      expect(result.detected).toBe(true);
      expect(result.severity).toBe('severe');
      expect(result.matchedPatterns).toContain('self-harm');
    });

    it('detects "better off dead"', () => {
      const result = detectCrisis('Everyone would be better off dead without me around');
      expect(result.detected).toBe(true);
      expect(result.severity).toBe('severe');
      expect(result.matchedPatterns).toContain('better off dead');
    });

    it('is case-insensitive', () => {
      const result = detectCrisis('I WANT TO KILL MYSELF');
      expect(result.detected).toBe(true);
      expect(result.severity).toBe('severe');
      expect(result.matchedPatterns).toContain('i want to kill myself');
    });
  });

  describe('moderate patterns', () => {
    it('detects "no one cares"', () => {
      const result = detectCrisis('No one cares about me');
      expect(result.detected).toBe(true);
      expect(result.severity).toBe('moderate');
      expect(result.matchedPatterns).toContain('no one cares');
    });

    it('detects "nothing matters"', () => {
      const result = detectCrisis('Nothing matters anymore');
      expect(result.detected).toBe(true);
      expect(result.severity).toBe('moderate');
      expect(result.matchedPatterns).toContain('nothing matters');
    });

    it('detects "i hate myself"', () => {
      const result = detectCrisis('I hate myself so much');
      expect(result.detected).toBe(true);
      expect(result.severity).toBe('moderate');
      expect(result.matchedPatterns).toContain('i hate myself');
    });

    it('detects "cant go on" without apostrophe', () => {
      const result = detectCrisis('I cant go on like this');
      expect(result.detected).toBe(true);
      expect(result.severity).toBe('moderate');
      expect(result.matchedPatterns).toContain('cant go on');
    });
  });

  describe('no patterns matched', () => {
    it('returns not detected for normal text', () => {
      const result = detectCrisis('I had a good day studying for my exam');
      expect(result.detected).toBe(false);
      expect(result.severity).toBe('none');
      expect(result.matchedPatterns).toEqual([]);
    });

    it('returns not detected for stress-related but non-crisis text', () => {
      const result = detectCrisis('I feel stressed about my upcoming exam');
      expect(result.detected).toBe(false);
      expect(result.severity).toBe('none');
      expect(result.matchedPatterns).toEqual([]);
    });
  });

  describe('severity priority', () => {
    it('returns severe when both severe and moderate patterns match', () => {
      const result = detectCrisis('I want to die because no one cares about me');
      expect(result.detected).toBe(true);
      expect(result.severity).toBe('severe');
      expect(result.matchedPatterns).toContain('i want to die');
      expect(result.matchedPatterns).toContain('no one cares');
    });

    it('includes all matched patterns from both lists', () => {
      const result = detectCrisis('I want to die and nothing matters');
      expect(result.matchedPatterns).toContain('i want to die');
      expect(result.matchedPatterns).toContain('nothing matters');
    });
  });

  describe('long strings', () => {
    it('detects patterns in long text', () => {
      const longText = 'a'.repeat(5000) + ' i want to die ' + 'b'.repeat(5000);
      const result = detectCrisis(longText);
      expect(result.detected).toBe(true);
      expect(result.severity).toBe('severe');
    });
  });
});
