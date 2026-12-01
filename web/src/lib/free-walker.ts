export type FreeWalkMotionState = 'cruise' | 'curve' | 'corner';

export interface BayesianWalkState {
  stepDistM: number;
  nextDecisionDistM: number;
  distSinceCornerM: number;
  recentTurnRad: number;
  rightAlpha: number;
  leftBeta: number;
}

export interface WalkPosterior {
  cruise: number;
  curve: number;
  corner: number;
}

const DEG_TO_RAD = Math.PI / 180;
const BASE_PRIOR: WalkPosterior = {
  cruise: 0.76,
  curve: 0.21,
  corner: 0.03,
};

const INITIAL_BETA_STRENGTH = 1.5;

export function createBayesianWalkState(rng: () => number = Math.random): BayesianWalkState {
  return {
    stepDistM: 0,
    nextDecisionDistM: 5.0 + rng() * 5.0,
    distSinceCornerM: 30.0,
    recentTurnRad: 0,
    rightAlpha: INITIAL_BETA_STRENGTH,
    leftBeta: INITIAL_BETA_STRENGTH,
  };
}

/**
 * Computes Bayesian posterior probabilities P(S | E) for each motion state
 * given distance since last corner and recent cumulative curvature.
 */
export function computeWalkStatePosterior(state: BayesianWalkState): WalkPosterior {
  let wCruise = BASE_PRIOR.cruise;
  let wCurve = BASE_PRIOR.curve;
  let wCorner = BASE_PRIOR.corner;

  // Evidence 1: Distance since last sharp corner
  if (state.distSinceCornerM < 40) {
    // Cooldown right after a corner: strongly suppress another sharp turn
    wCruise *= 1.5;
    wCurve *= 0.6;
    wCorner *= 0.02;
  } else if (state.distSinceCornerM > 80) {
    // Long straight run: gradually increase likelihood of curves and intersections
    const straightFactor = Math.min(1, (state.distSinceCornerM - 80) / 100);
    wCurve *= 1 + 0.7 * straightFactor;
    wCorner *= 1 + 1.0 * straightFactor;
  }

  // Evidence 2: Recent cumulative turn magnitude (prevent tight looping)
  const recentDeg = (Math.abs(state.recentTurnRad) * 180) / Math.PI;
  if (recentDeg > 60) {
    const excess = Math.min(1, (recentDeg - 60) / 60);
    wCruise *= 1 + 0.6 * excess;
    wCurve *= 1 - 0.6 * excess;
    wCorner *= 1 - 0.75 * excess;
  }

  const total = wCruise + wCurve + wCorner;
  return {
    cruise: wCruise / total,
    curve: wCurve / total,
    corner: wCorner / total,
  };
}

function sampleTriangular(minVal: number, maxVal: number, rng: () => number): number {
  const u = (rng() + rng()) * 0.5;
  return minVal + u * (maxVal - minVal);
}

/**
 * Samples the next heading delta and returns the updated Bayesian walk state.
 */
export function sampleTurnDeltaRad(
  state: BayesianWalkState,
  rng: () => number = Math.random
): { deltaRad: number; chosenState: FreeWalkMotionState; nextState: BayesianWalkState } {
  const posterior = computeWalkStatePosterior(state);
  const r = rng();

  let chosenState: FreeWalkMotionState = 'cruise';
  if (r < posterior.cruise) {
    chosenState = 'cruise';
  } else if (r < posterior.cruise + posterior.curve) {
    chosenState = 'curve';
  } else {
    chosenState = 'corner';
  }

  let deltaRad = 0;
  let rightAlpha = state.rightAlpha;
  let leftBeta = state.leftBeta;
  let distSinceCornerM = state.distSinceCornerM;
  let nextDecisionDistM = 6.0;

  if (chosenState === 'cruise') {
    const sign = rng() < 0.5 ? 1 : -1;
    deltaRad = sign * sampleTriangular(0, 8 * DEG_TO_RAD, rng);
    // Gently decay directional inertia back toward neutral while cruising
    rightAlpha = INITIAL_BETA_STRENGTH + (rightAlpha - INITIAL_BETA_STRENGTH) * 0.7;
    leftBeta = INITIAL_BETA_STRENGTH + (leftBeta - INITIAL_BETA_STRENGTH) * 0.7;
    nextDecisionDistM = 6.0 + rng() * 5.0;
  } else if (chosenState === 'curve') {
    // Beta-Bernoulli directional inertia for smooth arcs
    const pRight = rightAlpha / (rightAlpha + leftBeta);
    const turnRight = rng() < pRight;
    const sign = turnRight ? 1 : -1;
    deltaRad = sign * sampleTriangular(18 * DEG_TO_RAD, 45 * DEG_TO_RAD, rng);

    rightAlpha = INITIAL_BETA_STRENGTH + (rightAlpha - INITIAL_BETA_STRENGTH) * 0.7 + (turnRight ? 1.2 : 0);
    leftBeta = INITIAL_BETA_STRENGTH + (leftBeta - INITIAL_BETA_STRENGTH) * 0.7 + (turnRight ? 0 : 1.2);
    nextDecisionDistM = 5.0 + rng() * 4.0;
  } else {
    // Intersection / corner turn
    const sign = rng() < 0.5 ? 1 : -1;
    deltaRad = sign * sampleTriangular(75 * DEG_TO_RAD, 110 * DEG_TO_RAD, rng);
    distSinceCornerM = 0;
    rightAlpha = INITIAL_BETA_STRENGTH;
    leftBeta = INITIAL_BETA_STRENGTH;
    nextDecisionDistM = 8.0 + rng() * 4.0;
  }

  const nextState: BayesianWalkState = {
    stepDistM: 0,
    nextDecisionDistM,
    distSinceCornerM,
    recentTurnRad: state.recentTurnRad * 0.6 + deltaRad,
    rightAlpha,
    leftBeta,
  };

  return { deltaRad, chosenState, nextState };
}
