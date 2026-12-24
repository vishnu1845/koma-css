import { sameValue } from './judge';

describe('sameValue', () => {
  it('forgives tiny differences in numbers', () => {
    expect(sameValue('matrix(1, 0, 0, 1, 10, 20)', 'matrix(1, 0, 0, 1, 10.1, 20)')).toBe(true);
    expect(sameValue('polygon(0px 0px, 100% 60%)', 'polygon(0px 0px, 100% 61%)')).toBe(true);
  });
  it('keeps real differences', () => {
    expect(sameValue('polygon(0px 0px, 100% 60%)', 'polygon(0px 0px, 100% 70%)')).toBe(false);
    expect(sameValue('rotate(12deg)', 'rotate(-12deg)')).toBe(false);
    expect(sameValue('10px', '10px 10px')).toBe(false);
    expect(sameValue('block', 'flex')).toBe(false);
  });
});
