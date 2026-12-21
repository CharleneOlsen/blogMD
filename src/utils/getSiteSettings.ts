import { getEntry } from "astro:content";
import { SETTINGS_FILE, SETTINGS_PATH } from "@/content.config";

const getSiteSettings = async () => {
  const entry = await getEntry("settings", "settings");
  if (!entry) {
    throw new Error(
      `Site settings not found: ${SETTINGS_PATH}/${SETTINGS_FILE} is missing.`
    );
  }
  return entry.data;
};

export default getSiteSettings;
