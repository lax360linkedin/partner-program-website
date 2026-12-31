import React from 'react';
import {
  ReferralEarningsCalculator,
  AuthorizedBusinessCalculator,
  FranchiseRoiCalculator,
} from '../calculators/BusinessCalculators';

/**
 * Unified entry point delegating to the three purpose-built, model-specific
 * business planning calculators.
 */
export function ScenarioSliderCard({ mode = 'franchise', accentHex = '#D4B475', showHeader = true }) {
  if (mode === 'referral') {
    return <ReferralEarningsCalculator showHeader={showHeader} accentHex={accentHex} />;
  }
  if (mode === 'authorized') {
    return <AuthorizedBusinessCalculator showHeader={showHeader} accentHex={accentHex} />;
  }
  return <FranchiseRoiCalculator showHeader={showHeader} accentHex={accentHex} />;
}
