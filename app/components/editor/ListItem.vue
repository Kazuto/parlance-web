<script setup lang="ts">
import { Tooltip } from "@thkzt/eunoia";

// A row in the editor's list: the item's label, plus how many of the selected
// languages are still missing, wait for review or are outdated, and optionally a
// detail line under it.
defineProps<{
  label: string;
  /** Sets the label in monospace, e.g. for keys. */
  mono?: boolean;
  /** A muted second line, e.g. the default text twins share. */
  detail?: string;
  missingCount: number;
  unsaved?: boolean;
  missingLabel: string;
  draftCount?: number;
  draftLabel?: string;
  outdatedCount?: number;
  outdatedLabel?: string;
}>();
defineSlots<{
  /** Shown when the pointer rests on the label; replaces the plain title. */
  tooltip?: () => unknown;
}>();

const { t } = useI18n();
</script>

<template>
  <span class="flex w-full min-w-0 flex-col">
    <span class="flex w-full min-w-0 items-center gap-2">
      <!-- A short delay, so moving through the list does not open each row's tooltip.
         The list is virtualized and moves its rows, which would clip the tooltip
         and place it under later rows, so it renders at the end of the page.
         The tooltip anchors to the label's text, not the whole row, so it sits
         right above the key however short it is. -->
      <template v-if="$slots.tooltip">
        <Tooltip
          :delay="300"
          placement="top-start"
          teleport-to="body"
          class="min-w-0"
        >
          <span
            class="min-w-0 truncate"
            :class="{ 'font-mono text-[12.5px]': mono }"
          >
            {{ label }}
          </span>
          <template #content><slot name="tooltip" /></template>
        </Tooltip>
        <span class="flex-1" aria-hidden="true" />
      </template>
      <span
        v-else
        class="min-w-0 flex-1 truncate"
        :class="{ 'font-mono text-[12.5px]': mono }"
        :title="label"
      >
        {{ label }}
      </span>
      <span
        v-if="unsaved"
        class="shrink-0 text-xs font-medium text-yellow-700 dark:text-amber-300"
        :title="t('entries.unsavedTranslations')"
      >
        {{ t("common.unsaved") }}
      </span>
      <template v-else>
        <Tooltip v-if="draftCount" :content="draftLabel">
          <span
            class="grid h-4 min-w-4 shrink-0 place-items-center rounded-[6px] bg-yellow-50 px-1 text-[10px] font-bold text-yellow-700 squircle dark:bg-amber-400/15 dark:text-amber-300"
            :aria-label="draftLabel"
          >
            {{ draftCount }}
          </span>
        </Tooltip>
        <Tooltip v-if="outdatedCount" :content="outdatedLabel">
          <span
            class="grid h-4 min-w-4 shrink-0 place-items-center rounded-[6px] bg-orange-50 px-1 text-[10px] font-bold text-orange-700 squircle dark:bg-orange-400/15 dark:text-orange-300"
            :aria-label="outdatedLabel"
          >
            {{ outdatedCount }}
          </span>
        </Tooltip>
        <Tooltip v-if="missingCount > 0" :content="missingLabel">
          <span
            class="grid h-4 min-w-4 shrink-0 place-items-center rounded-[6px] bg-red-50 px-1 text-[10px] font-bold text-red-500 squircle dark:bg-rose-500/15 dark:text-rose-300"
            :aria-label="missingLabel"
          >
            {{ missingCount }}
          </span>
        </Tooltip>
      </template>
    </span>
    <span
      v-if="detail"
      class="min-w-0 truncate text-[11px] text-neutral-500 dark:text-neutral-400"
    >
      {{ detail }}
    </span>
  </span>
</template>
