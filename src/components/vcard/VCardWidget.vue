<script setup lang="ts">
import { ref, computed, watch, onMounted } from "vue";
import QRCode from "qrcode";
import { buildVCard, type VCardSocialEntry } from "../../lib/vcard";

interface Entry {
  id: string;
  name: string;
  handle: string;
  url: string;
}

const emailEntries: Entry[] = [
  {
    id: "email-1",
    name: "Email",
    handle: "mail@fuzzyma.de",
    url: "mailto:mail@fuzzyma.de",
  },
];

const phoneEntries: Entry[] = [
  {
    id: "phone-1",
    name: "Phone",
    handle: "+49 151 10 29 42 67",
    url: "tel:+4915110294267",
  },
];

const socialEntries: Entry[] = [
  {
    id: "social-github",
    name: "GitHub",
    handle: "Fuzzyma",
    url: "https://github.com/Fuzzyma",
  },
  {
    id: "social-linkedin",
    name: "LinkedIn",
    handle: "ulima",
    url: "https://linkedin.com/in/ulima",
  },
  {
    id: "social-bluesky",
    name: "Bluesky",
    handle: "fuzzyma.bsky.social",
    url: "https://bsky.app/profile/fuzzyma.bsky.social",
  },
];

const includeName = ref(true);
const includeWebsite = ref(true);
const includeBio = ref(true);

const checked = ref<Record<string, boolean>>({
  "email-1": true,
  "phone-1": true,
  "social-github": false,
  "social-linkedin": true,
  "social-bluesky": false,
});

const vcardString = computed(() => {
  const selectedEmails = emailEntries
    .filter((e) => checked.value[e.id])
    .map((e) => e.url.replace("mailto:", ""));

  const selectedPhones = phoneEntries
    .filter((e) => checked.value[e.id])
    .map((e) => e.url.replace("tel:", ""));

  const selectedSocials: VCardSocialEntry[] = socialEntries
    .filter((e) => checked.value[e.id])
    .map((e) => ({ name: e.name, url: e.url }));

  return buildVCard(
    {
      name: includeName.value,
      website: includeWebsite.value,
      bio: includeBio.value,
    },
    selectedEmails,
    selectedPhones,
    selectedSocials,
  );
});

const qrDataUrl = ref("");
const qrError = ref(false);
const isMounted = ref(false);

async function generateQrCode() {
  try {
    qrError.value = false;
    qrDataUrl.value = await QRCode.toDataURL(vcardString.value, {
      width: 400,
      margin: 2,
      color: {
        dark: "#0c1421",
        light: "#ffffff",
      },
      errorCorrectionLevel: "M",
    });
  } catch {
    qrDataUrl.value = "";
    qrError.value = true;
  }
}

onMounted(() => {
  isMounted.value = true;
  generateQrCode();
});

watch(vcardString, () => {
  if (isMounted.value) {
    generateQrCode();
  }
});
</script>

<template>
  <div class="vcard-widget">
    <!-- QR Code -->
    <div class="qr-wrap">
      <div class="qr-box">
        <img
          v-if="qrDataUrl"
          alt="QR code encoding a vCard for Ulrich-Matthias Schäfer"
          class="qr-img"
          :src="qrDataUrl"
        />
        <p v-else-if="qrError" class="qr-msg">Failed to generate QR code.</p>
        <p v-else class="qr-msg dim">Generating QR code…</p>
      </div>
    </div>

    <!-- Checkbox groups -->
    <div class="groups">
      <!-- Fixed info -->
      <fieldset class="group">
        <legend class="group-legend">Contact Info</legend>
        <div class="group-list">
          <label class="vcard-row">
            <span class="row-label">Name (Ulrich-Matthias Schäfer)</span>
            <input
              v-model="includeName"
              class="vcard-checkbox"
              type="checkbox"
            />
          </label>
          <label class="vcard-row">
            <span class="row-label">Website (fuzzyma.de)</span>
            <input
              v-model="includeWebsite"
              class="vcard-checkbox"
              type="checkbox"
            />
          </label>
          <label class="vcard-row">
            <span class="row-label">Bio / Description</span>
            <input
              v-model="includeBio"
              class="vcard-checkbox"
              type="checkbox"
            />
          </label>
        </div>
      </fieldset>

      <!-- Communication -->
      <fieldset class="group">
        <legend class="group-legend">Communication</legend>
        <div class="group-list">
          <label
            v-for="entry in [...emailEntries, ...phoneEntries]"
            :key="entry.id"
            class="vcard-row"
          >
            <span class="row-label">{{ entry.name }} ({{ entry.handle }})</span>
            <input
              v-model="checked[entry.id]"
              class="vcard-checkbox"
              type="checkbox"
            />
          </label>
        </div>
      </fieldset>

      <!-- Social profiles -->
      <fieldset class="group">
        <legend class="group-legend">Social Profiles</legend>
        <div class="group-list">
          <label
            v-for="social in socialEntries"
            :key="social.id"
            class="vcard-row"
          >
            <span class="row-label"
              >{{ social.name }} ({{ social.handle }})</span
            >
            <input
              v-model="checked[social.id]"
              class="vcard-checkbox"
              type="checkbox"
            />
          </label>
        </div>
      </fieldset>
    </div>
  </div>
</template>

<style scoped>
.vcard-widget {
  display: grid;
  grid-template-columns: 20rem minmax(0, 1fr);
  gap: 2.5rem clamp(2.5rem, 6vw, 5rem);
  align-items: start;
}

.qr-box {
  display: grid;
  place-items: center;
  width: 100%;
  max-width: 20rem;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 0.5rem;
  background: #ffffff;
}

.qr-img {
  width: 100%;
  height: 100%;
}

.qr-msg {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--muted);
}

.groups {
  display: grid;
  gap: 2rem;
  max-width: 36rem;
}

.group {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.group-legend {
  padding: 0;
  margin-bottom: 0.5rem;
  font-size: 1.0625rem;
  font-weight: 600;
}

.vcard-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: 3rem;
  padding-block: 0.5rem;
  border-top: 1px solid rgb(128 166 204 / 0.28);
  cursor: pointer;
}

.row-label {
  flex: 1;
  min-width: 0;
  color: var(--on-dark-muted);
  transition: color 0.15s ease;
}

.vcard-row:hover .row-label,
.vcard-row:has(:checked) .row-label {
  color: var(--on-dark);
}

.vcard-checkbox {
  flex: none;
  width: 1.375rem;
  height: 1.375rem;
  margin: 0;
  color-scheme: dark;
  accent-color: var(--pale);
  cursor: pointer;
}

@media (max-width: 47.99rem) {
  .vcard-widget {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
