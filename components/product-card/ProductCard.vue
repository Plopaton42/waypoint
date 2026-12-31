<script setup lang="ts">
import Button from "../button/Button.vue"
import Price from "../price/Price.vue"
import Rating from "../rating/Rating.vue"
import Tag from "../tag/Tag.vue"

withDefaults(
  defineProps<{
    variant?: "vertical" | "horizontal"
    title: string
    overline?: string
    description?: string
    tag?: string
    rating?: number
    reviewCount?: number
    amount: number
    previousAmount?: number
    priceLabel?: string
    href?: string
    level?: 1 | 2 | 3 | 4 | 5 | 6
    addLabel?: string
    ratingLabel?: string
    reviewsLabel?: string
    previousPriceLabel?: string
    locale?: string
  }>(),
  {
    variant: "vertical",
    level: 3,
    reviewsLabel: "avis",
    previousPriceLabel: "Ancien prix :",
    locale: "fr-FR",
  },
)
defineEmits<{ add: [] }>()
</script>

<template>
  <article class="rt-product-card" :class="`rt-product-card--${variant}`">
    <div class="rt-product-card__media">
      <slot name="media" />
      <Tag v-if="tag" class="rt-product-card__tag" size="sm" :label="tag" />
    </div>
    <div class="rt-product-card__body">
      <span v-if="overline" class="rt-product-card__overline">{{ overline }}</span>
      <component :is="`h${level}`" class="rt-product-card__title">
        <a v-if="href" class="rt-product-card__link" :href="href">{{ title }}</a>
        <template v-else>{{ title }}</template>
      </component>
      <p v-if="description" class="rt-product-card__description">{{ description }}</p>
      <Rating
        v-if="rating !== undefined"
        class="rt-product-card__rating"
        :value="rating"
        :count="reviewCount"
        :aria-label="ratingLabel"
        :reviews-label="reviewsLabel"
        :locale="locale"
      />
      <div class="rt-product-card__buy">
        <Price
          :amount="amount"
          :previous-amount="previousAmount"
          :label="priceLabel"
          :previous-label="previousPriceLabel"
          :locale="locale"
        />
        <Button
          v-if="addLabel"
          class="rt-product-card__add"
          size="sm"
          :label="addLabel"
          :aria-label="`${addLabel}, ${title}`"
          @click="$emit('add')"
        />
      </div>
    </div>
  </article>
</template>
