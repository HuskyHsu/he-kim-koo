import { describe, expect, it } from 'vitest';
import {
  computeWalkStatePosterior,
  createBayesianWalkState,
  sampleTurnDeltaRad,
} from './free-walker';

describe('Bayesian Free Walker', () => {
  it('suppresses sharp corner posterior right after a corner', () => {
    const state = createBayesianWalkState(() => 0.5);
    const justTurned = computeWalkStatePosterior({
      ...state,
      distSinceCornerM: 10,
    });
    const longStraight = computeWalkStatePosterior({
      ...state,
      distSinceCornerM: 120,
    });

    expect(justTurned.cruise).toBeGreaterThan(0.8);
    expect(justTurned.corner).toBeLessThan(0.01);
    expect(longStraight.corner).toBeGreaterThan(justTurned.corner * 10);
    expect(justTurned.cruise + justTurned.curve + justTurned.corner).toBeCloseTo(1, 6);
  });

  it('increases directional Beta inertia when curving', () => {
    const state = {
      ...createBayesianWalkState(() => 0.5),
      distSinceCornerM: 50,
    };

    // Force choosing 'curve' (r = 0.85) and turning right (rng < pRight = 0.5 -> 0.1)
    const seq = [0.85, 0.1, 0.5, 0.5, 0.5];
    let idx = 0;
    const rng = () => seq[idx++ % seq.length];

    const { chosenState, deltaRad, nextState } = sampleTurnDeltaRad(state, rng);
    expect(chosenState).toBe('curve');
    expect(deltaRad).toBeGreaterThan(0);
    expect(nextState.rightAlpha).toBeGreaterThan(nextState.leftBeta);
  });

  it('resets distSinceCornerM and Beta inertia on a corner turn', () => {
    const state = {
      ...createBayesianWalkState(() => 0.5),
      distSinceCornerM: 100,
      rightAlpha: 4.0,
      leftBeta: 1.5,
    };

    // Force choosing 'corner' (r = 0.99)
    const seq = [0.99, 0.2, 0.5, 0.5, 0.5];
    let idx = 0;
    const rng = () => seq[idx++ % seq.length];

    const { chosenState, deltaRad, nextState } = sampleTurnDeltaRad(state, rng);
    expect(chosenState).toBe('corner');
    expect(Math.abs(deltaRad)).toBeGreaterThanOrEqual((75 * Math.PI) / 180);
    expect(nextState.distSinceCornerM).toBe(0);
    expect(nextState.rightAlpha).toBe(nextState.leftBeta);
  });
});
