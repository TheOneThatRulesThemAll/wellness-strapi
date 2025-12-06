"use server";

import { ProfilesApi, ApiKeySession, ListsApi } from "klaviyo-api";

const USERS_LIST_ID = "R6HAbq";

const getKlaviyoUser = async (email: string) => {
  const session = new ApiKeySession(process.env.KLAVIYO_SECRET_KEY);
  const profilesApi = new ProfilesApi(session);

  try {
    const profiles = await profilesApi.getProfiles({
      filter: `equals(email,"${email}")`,
    });

    let profileId = profiles.body.data[0]?.id;

    // create a new profile if it doesn't exist
    if (!profileId) {
      const newProfile = await profilesApi.createProfile({
        data: {
          type: "profile",
          attributes: {
            email,
          },
        },
      });

      profileId = newProfile.body.data.id;
    }

    return profileId ?? null;
  } catch (error) {
    console.log("throwed klavyio:", error);
    return null;
  }
};


export const klaviyoAddUserProfile = async (email: string) => {
  const session = new ApiKeySession(process.env.KLAVIYO_SECRET_KEY);
  const listsApi = new ListsApi(session);

  try {
    const profileId = await getKlaviyoUser(email)

    if (!profileId) {
      return false;
    }

    await listsApi.createListRelationships(USERS_LIST_ID, {
      data: [{ type: "profile", id: profileId }],
    });
  } catch (error) {
    console.log("[KLAVIYO] Failed to add profile to users list:", error);
  }
};
