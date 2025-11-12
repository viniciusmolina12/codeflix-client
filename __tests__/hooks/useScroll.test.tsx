import { useScroll } from '@/app/hooks/useScroll';
import { fireEvent, renderHook, act } from '@testing-library/react';

describe('useScroll', () => {
    it('should respond to scroll events', () => {
        const { result } = renderHook(() => useScroll());
        expect(result.current).toBe(false);
        act(() => {
            fireEvent.scroll(window, { target: { scrollY: 100 } });
        });
        expect(result.current).toBe(true);
    });
});