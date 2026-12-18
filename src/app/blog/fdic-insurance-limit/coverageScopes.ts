export function coverageScopes(joint: number, jointConfirmed: boolean, trust: number, trustConfirmed: boolean) {
    const jointSupported = joint === 0 || jointConfirmed;
    const trustSupported = trust === 0 || trustConfirmed;
    return { jointSupported, trustSupported, showCoverage: jointSupported && trustSupported };
}
