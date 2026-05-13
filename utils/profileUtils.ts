import { APIRequestContext } from '@playwright/test';

export interface ManufacturerProfile {
    profileId: number;
    clientVisibleName: string;
    type: string;
    cccEligible: boolean;
    zipCodeEligible: boolean;
}

export async function getEligibleManufacturerProfile(
    request: APIRequestContext,
    baseUrl: string
): Promise<ManufacturerProfile> {

    const response = await request.get(
        `${baseUrl}/ugbservice/api/v1/profiles`
    );

    if (!response.ok()) {
        throw new Error(
            `Failed to fetch profiles: ${response.status()}`
        );
    }

     const responseBody = await response.json();

    const profiles = responseBody.data;

    const matchingProfile = profiles.find(
        (profile: ManufacturerProfile) =>
            profile.type === 'manufacturer' &&
            profile.cccEligible === true &&
            profile.zipCodeEligible === true
    );

    if (!matchingProfile) {
        throw new Error(
            'No eligible manufacturer profile found'
        );
    }

    return matchingProfile;
}